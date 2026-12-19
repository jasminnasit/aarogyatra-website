/**
 * First-party analytics & visitor journey tracker for Aarogyatra Global Care.
 * Captures:
 * - Visitor ID & Session ID (30-min idle expiry)
 * - Referrer & UTM campaign parameters
 * - Page views & exact active time spent per page
 * - Scroll depth per page
 * - WhatsApp / Phone / Email click events
 * - Beacon flush on tab close / visibility hide
 */

const VISITOR_KEY = 'ag_visitor_id';
const SESSION_KEY = 'ag_session_id';
const SESSION_LAST_KEY = 'ag_session_last_ts';
const LANDING_KEY = 'ag_landing_page';
const REFERRER_KEY = 'ag_initial_referrer';
const UTM_KEY = 'ag_initial_utms';
const SESSION_IDLE_MS = 30 * 60 * 1000;

let activePageViewId = null;
let activePagePath = '';
let activePageEnteredAt = 0;
let activeAccumulatedMs = 0;
let visibleSinceMs = 0;
let maxScrollDepth = 0;
let heartbeatTimer = null;
let listenersAttached = false;
let currentPageCount = 0;

function randomId(prefix) {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `${prefix}_${crypto.randomUUID().replace(/-/g, '')}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

function getStorage(type) {
  try {
    return type === 'local' ? window.localStorage : window.sessionStorage;
  } catch {
    return null;
  }
}

export function isAdminPath(pathname = window.location.pathname) {
  return typeof pathname === 'string' && pathname.startsWith('/admin');
}

function ensureIds() {
  if (typeof window === 'undefined') return { visitorId: '', sessionId: '' };
  const ls = getStorage('local');
  const ss = getStorage('session');

  let visitorId = ls?.getItem(VISITOR_KEY);
  if (!visitorId) {
    visitorId = randomId('v');
    ls?.setItem(VISITOR_KEY, visitorId);
  }

  const now = Date.now();
  const lastTs = Number(ss?.getItem(SESSION_LAST_KEY) || 0);
  let sessionId = ss?.getItem(SESSION_KEY);
  if (!sessionId || (lastTs && now - lastTs > SESSION_IDLE_MS)) {
    sessionId = randomId('s');
    ss?.setItem(SESSION_KEY, sessionId);
    ss?.setItem(LANDING_KEY, window.location.pathname || '/');
    ss?.setItem(REFERRER_KEY, document.referrer || '');
    const params = new URLSearchParams(window.location.search || '');
    const utms = {
      utmSource: params.get('utm_source') || '',
      utmMedium: params.get('utm_medium') || '',
      utmCampaign: params.get('utm_campaign') || '',
      utmTerm: params.get('utm_term') || '',
      utmContent: params.get('utm_content') || ''
    };
    ss?.setItem(UTM_KEY, JSON.stringify(utms));
    currentPageCount = 0;
  }
  ss?.setItem(SESSION_LAST_KEY, String(now));

  return { visitorId, sessionId };
}

function getInitialAttribution() {
  const ss = getStorage('session');
  let utms = { utmSource: '', utmMedium: '', utmCampaign: '', utmTerm: '', utmContent: '' };
  try {
    const raw = ss?.getItem(UTM_KEY);
    if (raw) utms = { ...utms, ...JSON.parse(raw) };
  } catch {
    // ignore parse error
  }
  return {
    landingPage: ss?.getItem(LANDING_KEY) || window.location.pathname || '/',
    referrer: ss?.getItem(REFERRER_KEY) || document.referrer || '',
    ...utms
  };
}

function getCurrentDurationSec() {
  const running = visibleSinceMs > 0 ? Math.max(0, Date.now() - visibleSinceMs) : 0;
  return Math.round((activeAccumulatedMs + running) / 1000);
}

function updateScrollDepth() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
  const winHeight = window.innerHeight || document.documentElement.clientHeight || 1;
  const docHeight = Math.max(
    document.body?.scrollHeight || 0,
    document.documentElement?.scrollHeight || 0,
    winHeight
  );
  const depth = Math.min(100, Math.round(((scrollTop + winHeight) / docHeight) * 100));
  if (depth > maxScrollDepth) maxScrollDepth = depth;
}

function sendHeartbeat(useBeacon = false) {
  if (typeof window === 'undefined' || isAdminPath(activePagePath)) return;
  if (!activePageViewId) return;

  const { sessionId } = ensureIds();
  const payload = JSON.stringify({
    sessionId,
    pageViewId: activePageViewId,
    path: activePagePath,
    durationSec: getCurrentDurationSec(),
    scrollDepth: maxScrollDepth
  });

  if (useBeacon && typeof navigator !== 'undefined' && navigator.sendBeacon) {
    const blob = new Blob([payload], { type: 'text/plain' });
    navigator.sendBeacon('/api/track/heartbeat', blob);
    return;
  }

  fetch('/api/track/heartbeat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: payload,
    keepalive: true
  }).catch(() => {
    // silent fail — analytics must never break the user experience
  });
}

function handleVisibilityChange() {
  if (document.visibilityState === 'hidden') {
    if (visibleSinceMs > 0) {
      activeAccumulatedMs += Date.now() - visibleSinceMs;
      visibleSinceMs = 0;
    }
    sendHeartbeat(true);
  } else if (document.visibilityState === 'visible') {
    visibleSinceMs = Date.now();
  }
}

function handlePageHide() {
  if (visibleSinceMs > 0) {
    activeAccumulatedMs += Date.now() - visibleSinceMs;
    visibleSinceMs = 0;
  }
  sendHeartbeat(true);
}

function handleGlobalClick(e) {
  if (isAdminPath()) return;
  const anchor = e.target?.closest?.('a');
  if (!anchor || !anchor.href) return;

  const href = anchor.href;
  const label = (anchor.innerText || anchor.getAttribute('aria-label') || '').trim().slice(0, 120);

  if (href.includes('wa.me')) {
    sendCustomEvent('whatsapp_click', label || 'WhatsApp Link', href);
  } else if (href.startsWith('tel:')) {
    sendCustomEvent('phone_click', label || 'Phone Link', href);
  } else if (href.startsWith('mailto:')) {
    sendCustomEvent('email_click', label || 'Email Link', href);
  }
}

export function initTracker() {
  if (typeof window === 'undefined' || listenersAttached) return;
  listenersAttached = true;

  document.addEventListener('visibilitychange', handleVisibilityChange);
  window.addEventListener('pagehide', handlePageHide);
  window.addEventListener('scroll', updateScrollDepth, { passive: true });
  document.addEventListener('click', handleGlobalClick, true);

  heartbeatTimer = window.setInterval(() => {
    if (document.visibilityState === 'visible' && !isAdminPath()) {
      sendHeartbeat(false);
    }
  }, 15000);
}

export function trackBackendPageView(path, title) {
  if (typeof window === 'undefined' || isAdminPath(path)) return;
  initTracker();

  const prevId = activePageViewId;
  const prevDur = getCurrentDurationSec();
  const prevScroll = maxScrollDepth;

  // Reset timers for the new page
  activePageViewId = null;
  activePagePath = path || '/';
  activePageEnteredAt = Date.now();
  activeAccumulatedMs = 0;
  visibleSinceMs = document.visibilityState === 'visible' ? Date.now() : 0;
  maxScrollDepth = 0;
  currentPageCount += 1;

  const { visitorId, sessionId } = ensureIds();
  const attr = getInitialAttribution();

  let timezone = '';
  try {
    timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    timezone = '';
  }

  const payload = {
    visitorId,
    sessionId,
    path: activePagePath,
    title: title || document.title,
    referrer: attr.referrer,
    utmSource: attr.utmSource,
    utmMedium: attr.utmMedium,
    utmCampaign: attr.utmCampaign,
    utmTerm: attr.utmTerm,
    utmContent: attr.utmContent,
    screenSize: `${window.screen?.width || 0}x${window.screen?.height || 0}`,
    language: navigator.language || '',
    timezone,
    previousPageViewId: prevId,
    previousPageDurationSec: prevDur,
    previousScrollDepth: prevScroll
  };

  fetch('/api/track/pageview', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    keepalive: true
  })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (data?.pageViewId && activePagePath === (path || '/')) {
        activePageViewId = data.pageViewId;
        window.setTimeout(updateScrollDepth, 400);
      }
    })
    .catch(() => {
      // silent fail
    });
}

export function sendCustomEvent(eventType, eventLabel = '', destination = '', metadata = null) {
  if (typeof window === 'undefined' || isAdminPath()) return;
  const { visitorId, sessionId } = ensureIds();
  const attr = getInitialAttribution();

  fetch('/api/track/event', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      visitorId,
      sessionId,
      eventType,
      eventLabel,
      pagePath: window.location.pathname || '/',
      destination,
      referrer: attr.referrer,
      utmSource: attr.utmSource,
      utmMedium: attr.utmMedium,
      utmCampaign: attr.utmCampaign,
      metadata
    }),
    keepalive: true
  }).catch(() => {
    // silent fail
  });
}

export function getTrackingContext() {
  if (typeof window === 'undefined') return {};
  const { visitorId, sessionId } = ensureIds();
  const attr = getInitialAttribution();
  return {
    visitorId,
    sessionId,
    pagePath: window.location.pathname || '/',
    landingPage: attr.landingPage,
    referrer: attr.referrer,
    utmSource: attr.utmSource,
    utmMedium: attr.utmMedium,
    utmCampaign: attr.utmCampaign,
    timeOnSiteSec: getCurrentDurationSec(),
    pagesViewed: currentPageCount || 1
  };
}
