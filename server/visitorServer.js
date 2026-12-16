import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.VISITOR_PORT || process.env.PORT || 5050);
const HOST = process.env.VISITOR_HOST || '127.0.0.1';
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'visitorStats.json');
const DIST_DIR = path.resolve(__dirname, '..', 'dist');
const SERVE_DIST = process.env.SERVE_DIST === 'true' || process.argv.includes('--serve-dist');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon',
};

function getIstDateString(date = new Date()) {
  const istOffsetMs = 5.5 * 60 * 60 * 1000;
  return new Date(date.getTime() + istOffsetMs).toISOString().slice(0, 10);
}

function ensureStatsFile() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DATA_FILE)) {
    const initial = {
      totalVisits: 0,
      todayDate: getIstDateString(),
      todayVisits: 0,
      lastUpdated: new Date().toISOString(),
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), 'utf8');
  }
}

function readStats() {
  ensureStatsFile();
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    const today = getIstDateString();
    if (parsed.todayDate !== today) {
      return {
        totalVisits: Number(parsed.totalVisits) || 0,
        todayDate: today,
        todayVisits: 0,
        lastUpdated: parsed.lastUpdated || new Date().toISOString(),
      };
    }
    return {
      totalVisits: Number(parsed.totalVisits) || 0,
      todayDate: parsed.todayDate || today,
      todayVisits: Number(parsed.todayVisits) || 0,
      lastUpdated: parsed.lastUpdated || new Date().toISOString(),
    };
  } catch {
    return {
      totalVisits: 0,
      todayDate: getIstDateString(),
      todayVisits: 0,
      lastUpdated: new Date().toISOString(),
    };
  }
}

function writeStats(stats) {
  ensureStatsFile();
  const tmpFile = `${DATA_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(stats, null, 2), 'utf8');
  fs.renameSync(tmpFile, DATA_FILE);
}

// Track recent session IDs to guard against duplicate StrictMode/rapid hits
const recentSessions = new Map();
const SESSION_TTL_MS = 1000 * 60 * 30; // 30 minutes dedup window per session ID

function pruneRecentSessions() {
  const now = Date.now();
  for (const [sid, ts] of recentSessions.entries()) {
    if (now - ts > SESSION_TTL_MS) {
      recentSessions.delete(sid);
    }
  }
}

const sseClients = new Set();

function getPublicPayload(stats = readStats()) {
  return {
    ...stats,
    activeVisitors: sseClients.size,
  };
}

function broadcastStats(stats) {
  const data = `event: stats\ndata: ${JSON.stringify(getPublicPayload(stats))}\n\n`;
  for (const res of sseClients) {
    try {
      res.write(data);
    } catch {
      sseClients.delete(res);
    }
  }
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(payload));
}

function parseJsonBody(req) {
  return new Promise((resolve) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 16384) req.destroy();
    });
    req.on('end', () => {
      if (!body.trim()) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch {
        resolve({});
      }
    });
    req.on('error', () => resolve({}));
  });
}

function serveStaticFile(reqPath, res) {
  const safePath = path.normalize(reqPath === '/' ? '/index.html' : reqPath).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(DIST_DIR, safePath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end('Not Found');
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }

  if (req.method === 'GET' && pathname === '/api/health') {
    sendJson(res, 200, { ok: true, service: 'visitor-counter' });
    return;
  }

  if (req.method === 'GET' && pathname === '/api/visitors') {
    sendJson(res, 200, getPublicPayload());
    return;
  }

  if (req.method === 'POST' && pathname === '/api/visitors/hit') {
    const body = await parseJsonBody(req);
    const sessionId = typeof body.sessionId === 'string' ? body.sessionId.slice(0, 80) : '';

    pruneRecentSessions();
    let stats = readStats();
    let counted = false;

    if (!sessionId || !recentSessions.has(sessionId)) {
      stats = {
        totalVisits: stats.totalVisits + 1,
        todayDate: getIstDateString(),
        todayVisits: stats.todayVisits + 1,
        lastUpdated: new Date().toISOString(),
      };
      writeStats(stats);
      if (sessionId) {
        recentSessions.set(sessionId, Date.now());
      }
      counted = true;
      broadcastStats(stats);
    }

    sendJson(res, 200, {
      counted,
      ...getPublicPayload(stats),
    });
    return;
  }

  if (req.method === 'GET' && pathname === '/api/visitors/stream') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'Access-Control-Allow-Origin': '*',
    });

    if (typeof res.flushHeaders === 'function') {
      res.flushHeaders();
    }

    sseClients.add(res);
    const current = readStats();
    res.write(`event: stats\ndata: ${JSON.stringify(getPublicPayload(current))}\n\n`);
    broadcastStats(current);

    const heartbeat = setInterval(() => {
      try {
        res.write(': keepalive\n\n');
      } catch {
        cleanupSse();
      }
    }, 25000);

    let cleanedUp = false;
    function cleanupSse() {
      if (cleanedUp) return;
      cleanedUp = true;
      clearInterval(heartbeat);
      if (sseClients.delete(res)) {
        broadcastStats(readStats());
      }
    }

    req.on('close', cleanupSse);
    res.on('close', cleanupSse);
    return;
  }

  if (SERVE_DIST) {
    serveStaticFile(pathname, res);
    return;
  }

  sendJson(res, 404, { error: 'Endpoint not found' });
});

ensureStatsFile();

server.listen(PORT, HOST, () => {
  console.log(`[Visitor Counter Server] Running at http://${HOST}:${PORT}`);
});

function shutdown() {
  for (const client of sseClients) {
    try {
      client.end();
    } catch {
      // ignore
    }
  }
  server.close(() => process.exit(0));
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
