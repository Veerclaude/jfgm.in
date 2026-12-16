const SESSION_ID_KEY = 'jfgm_visitor_session_id';
const VISIT_RECORDED_KEY = 'jfgm_visit_recorded_for_session';
const STATS_STORAGE_KEY = 'jfgm_visitor_stats';
const CHANNEL_NAME = 'jfgm_visitor_channel';

let fallbackSessionId = null;
let recordedSessionInMemory = null;

function getIstDateString(date = new Date()) {
  const istOffsetMs = 5.5 * 60 * 60 * 1000;
  return new Date(date.getTime() + istOffsetMs).toISOString().slice(0, 10);
}

function getOrCreateSessionId() {
  if (typeof window === 'undefined') {
    return 'ssr-session';
  }
  try {
    const existing = window.sessionStorage.getItem(SESSION_ID_KEY);
    if (existing) return existing;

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
  if (recordedSessionInMemory === sessionId) return true;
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
    // Ignore storage restrictions in private mode.
  }
}

function readLocalStats() {
  const today = getIstDateString();
  try {
    const raw = window.localStorage.getItem(STATS_STORAGE_KEY);
    if (!raw) {
      return { totalVisits: 0, todayDate: today, todayVisits: 0 };
    }
    const parsed = JSON.parse(raw);
    const totalVisits = Math.max(0, Number(parsed.totalVisits) || 0);
    const todayVisits =
      parsed.todayDate === today ? Math.max(0, Number(parsed.todayVisits) || 0) : 0;
    return { totalVisits, todayDate: today, todayVisits };
  } catch {
    return { totalVisits: 0, todayDate: today, todayVisits: 0 };
  }
}

function writeLocalStats(stats) {
  try {
    window.localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage quota or private-mode restrictions.
  }
}

function toPublicState(stats) {
  return {
    status: 'online',
    totalVisits: stats.totalVisits,
    todayVisits: stats.todayVisits,
    activeVisitors: 1,
    todayDate: stats.todayDate,
    lastUpdated: new Date().toISOString(),
  };
}

/**
 * Pure frontend visitor counter using localStorage + sessionStorage deduplication
 * and cross-tab BroadcastChannel/storage synchronization (no backend required).
 */
export function recordAndSubscribeVisitorStats(onUpdate) {
  if (typeof window === 'undefined') {
    return () => {};
  }

  let isDisposed = false;
  const sessionId = getOrCreateSessionId();
  let channel = null;

  try {
    if (typeof window.BroadcastChannel === 'function') {
      channel = new window.BroadcastChannel(CHANNEL_NAME);
    }
  } catch {
    channel = null;
  }

  let stats = readLocalStats();
  if (!isVisitRecordedForSession(sessionId)) {
    stats = {
      totalVisits: stats.totalVisits + 1,
      todayDate: getIstDateString(),
      todayVisits: stats.todayVisits + 1,
    };
    writeLocalStats(stats);
    markVisitRecorded(sessionId);
    try {
      channel?.postMessage(stats);
    } catch {
      // ignore
    }
  }

  onUpdate(toPublicState(stats));

  function handleStorage(event) {
    if (isDisposed || event.key !== STATS_STORAGE_KEY) return;
    onUpdate(toPublicState(readLocalStats()));
  }

  function handleChannelMessage(event) {
    if (isDisposed || !event?.data) return;
    onUpdate(toPublicState(event.data));
  }

  window.addEventListener('storage', handleStorage);
  channel?.addEventListener('message', handleChannelMessage);

  return () => {
    isDisposed = true;
    window.removeEventListener('storage', handleStorage);
    channel?.removeEventListener('message', handleChannelMessage);
    try {
      channel?.close();
    } catch {
      // ignore
    }
  };
}
