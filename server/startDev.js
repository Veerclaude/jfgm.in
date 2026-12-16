import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const serverProc = spawn('node', [path.join(__dirname, 'visitorServer.js')], {
  cwd: rootDir,
  stdio: 'inherit',
});

const viteProc = spawn('cmd.exe', ['/c', 'npx', 'vite'], {
  cwd: rootDir,
  stdio: 'inherit',
});

function stopAll() {
  try { serverProc.kill(); } catch {}
  try { viteProc.kill(); } catch {}
  process.exit(0);
}

process.on('SIGINT', stopAll);
process.on('SIGTERM', stopAll);
serverProc.on('exit', stopAll);
viteProc.on('exit', stopAll);
