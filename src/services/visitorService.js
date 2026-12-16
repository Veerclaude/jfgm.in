const SESSION_ID_KEY = 'jfgm_visitor_session_id';
const VISIT_RECORDED_KEY = 'jfgm_visit_recorded_for_session';

let fallbackSessionId = null;
let recordedSessionInMemory = null;
let inFlightHitPromise = null;

function getApiBaseUrl() {
  const configured = import.meta.env?.VITE_VISITOR_API_URL || '';
  return configured.replace(/\/$/, '');
}

function getOrCreateSessionId() {
  if (typeof window === 'undefined') {
    return 'ssr-session';
  }

  try {
    const existing = window.sessionStorage.getItem(SESSION_ID_KEY);
    if (existing) {
      return existing;
    }

    const generated =
      typeof window.crypto?.randomUUID === 'function'
        ? window.crypto.randomUUID()
        : `v_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;

    window.sessionStorage.setItem(SESSION_ID_KEY, generated);
    return generated;
  } catch {
    if (!fallbackSessionId) {
      fallbackSessionId = `v_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    }
    return fallbackSessionId;
  }
}

function isVisitRecordedForSession(sessionId) {
  if (recordedSessionInMemory === sessionId) {
    return true;
  }
  try {
    return window.sessionStorage.getItem(VISIT_RECORDED_KEY) === sessionId;
  } catch {
    return false;
  }
}

function markVisitRecorded(sessionId) {
  recordedSessionInMemory = sessionId;
  try {
    window.sessionStorage.setItem(VISIT_RECORDED_KEY, sessionId);
  } catch {
    // Ignore storage quota or private-mode restrictions; memory guard remains active.
  }
}

async function fetchStatsOnly(baseUrl) {
  const response = await fetch(`${baseUrl}/api/visitors`, {
    method: 'GET',
    cache: 'no-store',
  });
  if (!response.ok) {
    throw new Error(`Visitor stats request failed with status ${response.status}`);
  }
  return response.json();
}

async function postVisitorHitOnce(baseUrl, sessionId) {
  if (inFlightHitPromise) {
    return inFlightHitPromise;
  }

  inFlightHitPromise = (async () => {
    const response = await fetch(`${baseUrl}/api/visitors/hit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ sessionId }),
    });

    if (!response.ok) {
      throw new Error(`Visitor hit request failed with status ${response.status}`);
    }

    const payload = await response.json();
    markVisitRecorded(sessionId);
    return payload;
  })();

  try {
    return await inFlightHitPromise;
  } finally {
    inFlightHitPromise = null;
  }
}

async function recordOrFetchVisitorStats(baseUrl, sessionId) {
  if (isVisitRecordedForSession(sessionId)) {
    return fetchStatsOnly(baseUrl);
  }
  return postVisitorHitOnce(baseUrl, sessionId);
}

/**
 * Records a page visit once per browser session and subscribes to live server-side
 * visitor statistics updates via Server-Sent Events with periodic fallback polling.
 */
export function recordAndSubscribeVisitorStats(onUpdate) {
  const baseUrl = getApiBaseUrl();
  const sessionId = getOrCreateSessionId();
  let closed = false;
  let eventSource = null;

  const emitOnline = (data) => {
    if (closed || !data || typeof data.totalVisits !== 'number') {
      return;
    }
    onUpdate({
      status: 'online',
      totalVisits: data.totalVisits,
      todayDate: data.todayDate || null,
      todayVisits: typeof data.todayVisits === 'number' ? data.todayVisits : 0,
      activeVisitors: typeof data.activeVisitors === 'number' ? data.activeVisitors : 0,
      lastUpdated: data.lastUpdated || null,
    });
  };

  const emitOffline = () => {
    if (!closed) {
      onUpdate({ status: 'offline' });
    }
  };

  const syncNow = async () => {
    try {
      const data = await recordOrFetchVisitorStats(baseUrl, sessionId);
      emitOnline(data);
    } catch {
      emitOffline();
    }
  };

  void syncNow();

  let pollTimer = null;
  let handlePageHide = null;

  if (typeof window !== 'undefined') {
    if (typeof window.EventSource === 'function') {
      eventSource = new window.EventSource(`${baseUrl}/api/visitors/stream`);

      eventSource.addEventListener('stats', (event) => {
        if (closed) return;
        try {
          const data = JSON.parse(event.data);
          if (!isVisitRecordedForSession(sessionId)) {
            void syncNow();
          } else {
            emitOnline(data);
          }
        } catch {
          // Ignore malformed SSE payload
        }
      });

      eventSource.onerror = () => {
        if (closed) return;
        void fetchStatsOnly(baseUrl)
          .then((data) => emitOnline(data))
          .catch(() => emitOffline());
      };
    }

    handlePageHide = () => {
      if (eventSource) {
        eventSource.close();
        eventSource = null;
      }
    };
    window.addEventListener('pagehide', handlePageHide);

    pollTimer = window.setInterval(() => {
      if (!closed) {
        void syncNow();
      }
    }, 30000);
  }

  return () => {
    closed = true;
    if (pollTimer !== null) {
      window.clearInterval(pollTimer);
    }
    if (handlePageHide && typeof window !== 'undefined') {
      window.removeEventListener('pagehide', handlePageHide);
    }
    if (eventSource) {
      eventSource.close();
    }
  };
}
