import React, { useState, useEffect, useCallback } from 'react';
import {
  Activity,
  BarChart3,
  Clock,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Globe,
  Loader2,
  Lock,
  LogOut,
  MapPin,
  MessageCircle,
  Monitor,
  MousePointerClick,
  Phone,
  RefreshCw,
  Search,
  Shield,
  Smartphone,
  Trash2,
  Users,
  X
} from 'lucide-react';

const STATUS_OPTIONS = ['New', 'Contacted', 'In Review', 'Quoted', 'Closed', 'Spam'];

const STATUS_BADGE = {
  New: 'bg-teal-50 text-teal-800 border-teal-200',
  Contacted: 'bg-blue-50 text-blue-800 border-blue-200',
  'In Review': 'bg-amber-50 text-amber-800 border-amber-200',
  Quoted: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  Closed: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Spam: 'bg-rose-50 text-rose-800 border-rose-200'
};

function formatDuration(sec) {
  const s = Math.max(0, Math.round(Number(sec || 0)));
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  const rem = s % 60;
  if (m < 60) return rem > 0 ? `${m}m ${rem}s` : `${m}m`;
  const h = Math.floor(m / 60);
  return `${h}h ${m % 60}m`;
}

function formatDateTime(iso) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return iso;
  }
}

function formatLocation(city, region, country) {
  const parts = [city, region, country].filter((p) => p && p !== 'Unknown');
  return parts.length > 0 ? parts.join(', ') : 'Unknown';
}

async function apiFetch(url, options = {}) {
  const res = await fetch(url, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });
  if (res.status === 401) {
    const err = new Error('UNAUTHORIZED');
    err.status = 401;
    throw err;
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

function LoginScreen({ onLoggedIn }) {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Login failed.');
        return;
      }
      onLoggedIn(data.user);
    } catch {
      setError('Unable to reach server. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 p-8 space-y-6">
        <div className="text-center space-y-3">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-900 text-teal-400 flex items-center justify-center shadow-md">
            <Lock className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold font-outfit text-slate-900">
              Aarogyatra Admin
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Private Analytics &amp; Lead Console
            </p>
          </div>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-700 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-username" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Username
            </label>
            <input
              id="admin-username"
              type="text"
              autoComplete="username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-teal-500"
            />
          </div>
          <div>
            <label htmlFor="admin-password" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-teal-500"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Shield className="w-4 h-4" />}
            <span>{loading ? 'Signing in...' : 'Sign In'}</span>
          </button>
        </form>

        <div className="pt-2 border-t border-slate-100 text-center">
          <a href="/" className="text-xs font-semibold text-slate-500 hover:text-teal-700">
            ← Back to Aarogyatra Global Care
          </a>
        </div>
      </div>
    </div>
  );
}

function JourneyTimeline({ pageViews = [], events = [] }) {
  const combined = [
    ...pageViews.map((pv) => ({
      kind: 'pageview',
      ts: pv.entered_at,
      path: pv.path,
      title: pv.title,
      durationSec: pv.duration_sec,
      scrollDepth: pv.scroll_depth
    })),
    ...events.map((ev) => ({
      kind: 'event',
      ts: ev.created_at,
      eventType: ev.event_type,
      label: ev.event_label,
      path: ev.page_path,
      destination: ev.destination
    }))
  ].sort((a, b) => String(a.ts).localeCompare(String(b.ts)));

  if (combined.length === 0) {
    return <p className="text-sm text-slate-500 italic">No recorded journey events for this session.</p>;
  }

  return (
    <div className="space-y-2.5">
      {combined.map((item, idx) => (
        <div
          key={`${item.kind}-${item.ts}-${idx}`}
          className={`flex items-start gap-3 p-3 rounded-xl border text-sm ${
            item.kind === 'event'
              ? 'bg-teal-50/70 border-teal-200'
              : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className={`mt-0.5 shrink-0 ${item.kind === 'event' ? 'text-teal-700' : 'text-slate-500'}`}>
            {item.kind === 'event' ? <MousePointerClick className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </div>
          <div className="flex-1 min-w-0">
            {item.kind === 'pageview' ? (
              <>
                <div className="font-semibold text-slate-900 break-all">{item.path}</div>
                <div className="flex flex-wrap gap-3 text-xs text-slate-600 mt-1">
                  <span>{formatDateTime(item.ts)}</span>
                  <span className="font-semibold text-slate-800">Time: {formatDuration(item.durationSec)}</span>
                  <span>Scroll: {item.scrollDepth || 0}%</span>
                </div>
              </>
            ) : (
              <>
                <div className="font-semibold text-teal-900">
                  {item.eventType} {item.label ? `— ${item.label}` : ''}
                </div>
                <div className="text-xs text-teal-800/80 mt-0.5 break-all">
                  {formatDateTime(item.ts)} · {item.path || '/'}
                  {item.destination ? ` → ${item.destination}` : ''}
                </div>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AdminPage() {
  const [authState, setAuthState] = useState('checking'); // checking | unauthenticated | authenticated
  const [adminUser, setAdminUser] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [days, setDays] = useState('30');
  const [customStart, setCustomStart] = useState(() => new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10));
  const [customEnd, setCustomEnd] = useState(() => new Date().toISOString().slice(0, 10));
  const [hideBots, setHideBots] = useState(true);
  const [loading, setLoading] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [bannerMsg, setBannerMsg] = useState('');

  // Overview state
  const [overview, setOverview] = useState(null);

  // Leads state
  const [leadsData, setLeadsData] = useState({ leads: [], total: 0 });
  const [leadFilters, setLeadFilters] = useState({ status: 'All', formType: 'All', search: '' });
  const [selectedLeadDetail, setSelectedLeadDetail] = useState(null);
  const [editStatus, setEditStatus] = useState('New');
  const [editNotes, setEditNotes] = useState('');

  // Sessions state
  const [sessionsData, setSessionsData] = useState({ sessions: [], total: 0 });
  const [sessionFilters, setSessionFilters] = useState({ search: '', device: 'All', onlyLeads: false });
  const [selectedSessionDetail, setSelectedSessionDetail] = useState(null);

  // Events state
  const [eventsData, setEventsData] = useState({ events: [], total: 0 });
  const [eventFilter, setEventFilter] = useState('All');

  // Security / Audit state
  const [auditLogs, setAuditLogs] = useState([]);
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [pwStatus, setPwStatus] = useState({ type: '', message: '' });

  const handleUnauthorized = useCallback(() => {
    setAdminUser(null);
    setAuthState('unauthenticated');
  }, []);

  useEffect(() => {
    fetch('/api/auth/me', { credentials: 'include' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.user) {
          setAdminUser(data.user);
          setAuthState('authenticated');
        } else {
          setAuthState('unauthenticated');
        }
      })
      .catch(() => setAuthState('unauthenticated'));
  }, []);

  const loadActiveTab = useCallback(async () => {
    if (authState !== 'authenticated') return;
    setLoading(true);
    try {
      if (activeTab === 'overview') {
        const qs = new URLSearchParams({
          days,
          hideBots: String(hideBots)
        });
        if (days === 'custom') {
          qs.set('startDate', customStart);
          qs.set('endDate', customEnd);
        }
        const data = await apiFetch(`/api/admin/overview?${qs}`);
        setOverview(data);
      } else if (activeTab === 'leads') {
        const qs = new URLSearchParams({
          status: leadFilters.status,
          formType: leadFilters.formType,
          search: leadFilters.search,
          limit: '50'
        });
        const data = await apiFetch(`/api/admin/leads?${qs}`);
        setLeadsData(data);
      } else if (activeTab === 'sessions') {
        const qs = new URLSearchParams({
          search: sessionFilters.search,
          device: sessionFilters.device,
          onlyLeads: String(sessionFilters.onlyLeads),
          hideBots: String(hideBots),
          limit: '50'
        });
        const data = await apiFetch(`/api/admin/sessions?${qs}`);
        setSessionsData(data);
      } else if (activeTab === 'events') {
        const data = await apiFetch(`/api/admin/events?type=${encodeURIComponent(eventFilter)}&limit=60`);
        setEventsData(data);
      } else if (activeTab === 'security') {
        const data = await apiFetch('/api/admin/audit');
        setAuditLogs(data.logs || []);
      }
    } catch (err) {
      if (err.status === 401) handleUnauthorized();
      else setBannerMsg(err.message);
    } finally {
      setLoading(false);
    }
  }, [authState, activeTab, days, customStart, customEnd, hideBots, leadFilters, sessionFilters, eventFilter, handleUnauthorized]);

  const downloadPdfReport = async (overridePreset = null) => {
    const preset = overridePreset || days;
    setBannerMsg('');
    if (preset === 'custom' && (!customStart || !customEnd || customStart > customEnd)) {
      setBannerMsg('Please pick a valid start and end date (start date must be before or equal to end date).');
      return;
    }
    setDownloadingPdf(true);
    try {
      const qs = new URLSearchParams({
        preset,
        hideBots: String(hideBots)
      });
      if (preset === 'custom') {
        qs.set('startDate', customStart);
        qs.set('endDate', customEnd);
      }
      const res = await fetch(`/api/admin/reports/pdf?${qs}`, {
        credentials: 'include'
      });
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to generate PDF report.');
      }
      const blob = await res.blob();
      const cd = res.headers.get('content-disposition') || '';
      const match = cd.match(/filename="([^"]+)"/);
      const filename = match ? match[1] : `aarogyatra-report-${preset}.pdf`;

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      setBannerMsg(err.message || 'Unable to download PDF report.');
    } finally {
      setDownloadingPdf(false);
    }
  };

  useEffect(() => {
    loadActiveTab();
  }, [loadActiveTab]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    setAdminUser(null);
    setAuthState('unauthenticated');
  };

  const openLeadDetail = async (id) => {
    try {
      const data = await apiFetch(`/api/admin/leads/${id}`);
      setSelectedLeadDetail(data);
      setEditStatus(data.lead.status);
      setEditNotes(data.lead.notes || '');
    } catch (err) {
      if (err.status === 401) handleUnauthorized();
    }
  };

  const saveLeadUpdate = async () => {
    if (!selectedLeadDetail) return;
    try {
      const data = await apiFetch(`/api/admin/leads/${selectedLeadDetail.lead.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: editStatus, notes: editNotes })
      });
      setSelectedLeadDetail((prev) => ({ ...prev, lead: data.lead }));
      loadActiveTab();
    } catch (err) {
      setBannerMsg(err.message);
    }
  };

  const deleteLead = async (id) => {
    if (!window.confirm(`Delete lead #${id}? This cannot be undone.`)) return;
    try {
      await apiFetch(`/api/admin/leads/${id}`, { method: 'DELETE' });
      setSelectedLeadDetail(null);
      loadActiveTab();
    } catch (err) {
      setBannerMsg(err.message);
    }
  };

  const openSessionDetail = async (sessionId) => {
    try {
      const data = await apiFetch(`/api/admin/sessions/${encodeURIComponent(sessionId)}`);
      setSelectedSessionDetail(data);
    } catch (err) {
      if (err.status === 401) handleUnauthorized();
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPwStatus({ type: '', message: '' });
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      setPwStatus({ type: 'error', message: 'New passwords do not match.' });
      return;
    }
    try {
      const data = await apiFetch('/api/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({
          currentPassword: pwForm.currentPassword,
          newPassword: pwForm.newPassword
        })
      });
      setPwStatus({ type: 'success', message: data.message || 'Password updated.' });
      setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      loadActiveTab();
    } catch (err) {
      setPwStatus({ type: 'error', message: err.message });
    }
  };

  if (authState === 'checking') {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <Loader2 className="w-8 h-8 animate-spin text-teal-400" />
      </div>
    );
  }

  if (authState === 'unauthenticated') {
    return (
      <LoginScreen
        onLoggedIn={(user) => {
          setAdminUser(user);
          setAuthState('authenticated');
        }}
      />
    );
  }

  const maxSessionsInChart = Math.max(
    1,
    ...(overview?.timeseries || []).map((d) => Number(d.sessions || 0))
  );

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src="/logo.jpg" alt="Aarogyatra" className="h-9 w-9 rounded-lg bg-white p-0.5 object-contain" />
            <div>
              <div className="font-outfit font-bold text-base leading-tight">Aarogyatra Admin</div>
              <div className="text-[11px] text-teal-300">Signed in as {adminUser?.username}</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadActiveTab}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Live Site</span>
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600/90 hover:bg-rose-600 text-xs font-semibold cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Tabs & Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-xs">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'leads', label: 'Leads', icon: FileText },
              { id: 'sessions', label: 'Visitors & Sessions', icon: Users },
              { id: 'events', label: 'Clicks & Events', icon: MousePointerClick },
              { id: 'reports', label: 'Reports (PDF)', icon: Download },
              { id: 'security', label: 'Security & Audit', icon: Shield }
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    active ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {(activeTab === 'overview' || activeTab === 'sessions') && (
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
              <label className="inline-flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hideBots}
                  onChange={(e) => setHideBots(e.target.checked)}
                  className="rounded text-teal-600"
                />
                <span>Hide Bots</span>
              </label>
              {activeTab === 'overview' && (
                <>
                  <select
                    value={days}
                    onChange={(e) => setDays(e.target.value)}
                    className="bg-white px-3 py-2 rounded-xl border border-slate-200 text-slate-800"
                  >
                    <option value="7">Last 7 days</option>
                    <option value="15">Last 15 days</option>
                    <option value="30">Last 30 days</option>
                    <option value="90">Last 90 days</option>
                    <option value="all">All time</option>
                    <option value="custom">Custom range</option>
                  </select>
                  {days === 'custom' && (
                    <div className="flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-xl border border-slate-200">
                      <input
                        type="date"
                        value={customStart}
                        max={customEnd}
                        onChange={(e) => setCustomStart(e.target.value)}
                        className="text-xs text-slate-800 focus:outline-hidden"
                      />
                      <span className="text-slate-400">to</span>
                      <input
                        type="date"
                        value={customEnd}
                        min={customStart}
                        onChange={(e) => setCustomEnd(e.target.value)}
                        className="text-xs text-slate-800 focus:outline-hidden"
                      />
                    </div>
                  )}
                  <button
                    type="button"
                    disabled={downloadingPdf}
                    onClick={() => downloadPdfReport()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {downloadingPdf ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
                    <span>{downloadingPdf ? 'Generating...' : 'Download PDF'}</span>
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {bannerMsg && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center justify-between">
            <span>{bannerMsg}</span>
            <button type="button" onClick={() => setBannerMsg('')} className="cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && overview && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Unique Visitors', value: overview.kpis.uniqueVisitors, icon: Users, color: 'text-teal-700 bg-teal-50' },
                { label: 'Total Sessions', value: overview.kpis.totalSessions, icon: Activity, color: 'text-blue-700 bg-blue-50' },
                { label: 'Pageviews', value: overview.kpis.totalPageviews, icon: Eye, color: 'text-indigo-700 bg-indigo-50' },
                { label: 'Avg Time / Session', value: formatDuration(overview.kpis.avgSessionDurationSec), icon: Clock, color: 'text-amber-700 bg-amber-50' },
                { label: 'Total Leads', value: overview.kpis.totalLeads, icon: FileText, color: 'text-emerald-700 bg-emerald-50', sub: `${overview.kpis.newLeads} New` },
                { label: 'Conversion Rate', value: `${overview.kpis.conversionRate}%`, icon: BarChart3, color: 'text-purple-700 bg-purple-50' },
                { label: 'WhatsApp Clicks', value: overview.kpis.whatsappClicks, icon: MessageCircle, color: 'text-green-700 bg-green-50' },
                { label: 'Phone Clicks', value: overview.kpis.phoneClicks, icon: Phone, color: 'text-slate-700 bg-slate-100' }
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.label} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{card.label}</span>
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${card.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="text-2xl sm:text-3xl font-extrabold font-outfit text-slate-900">
                      {card.value}
                    </div>
                    {card.sub && <div className="text-xs font-semibold text-teal-700">{card.sub}</div>}
                  </div>
                );
              })}
            </div>

            {/* Daily Trend */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold font-outfit text-slate-900">Daily Sessions &amp; Leads</h2>
                <div className="flex items-center gap-4 text-xs font-semibold text-slate-600">
                  <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-xs bg-teal-600" /> Sessions</span>
                  <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-xs bg-amber-500" /> Leads</span>
                </div>
              </div>
              {overview.timeseries.length === 0 ? (
                <p className="text-sm text-slate-500 py-8 text-center">No visitor data yet for this period.</p>
              ) : (
                <div className="flex items-end gap-1.5 h-44 overflow-x-auto pb-2 pt-4">
                  {overview.timeseries.map((d) => {
                    const hPct = Math.max(4, Math.round((Number(d.sessions) / maxSessionsInChart) * 100));
                    return (
                      <div key={d.day} className="flex-1 min-w-[24px] flex flex-col items-center gap-1 group">
                        <div className="w-full flex items-end justify-center gap-0.5 h-32">
                          <div
                            title={`${d.day}: ${d.sessions} sessions, ${d.visitors} visitors`}
                            style={{ height: `${hPct}%` }}
                            className="w-full max-w-[20px] bg-teal-600/90 group-hover:bg-teal-700 rounded-t-sm transition-all"
                          />
                          {d.leads > 0 && (
                            <div
                              title={`${d.day}: ${d.leads} leads`}
                              style={{ height: `${Math.min(100, Math.max(12, Math.round((d.leads / maxSessionsInChart) * 100)))}%` }}
                              className="w-2 bg-amber-500 rounded-t-sm"
                            />
                          )}
                        </div>
                        <span className="text-[10px] text-slate-500 whitespace-nowrap">{d.day.slice(5)}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Breakdown Grids */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Top Pages */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
                <h2 className="text-lg font-bold font-outfit text-slate-900">Top Pages &amp; Avg Time Spent</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs uppercase text-slate-500 border-b border-slate-200">
                      <tr>
                        <th className="py-2 pr-3">Page</th>
                        <th className="py-2 px-2 text-right">Views</th>
                        <th className="py-2 px-2 text-right">Avg Time</th>
                        <th className="py-2 pl-2 text-right">Scroll</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {overview.topPages.map((p) => (
                        <tr key={p.path}>
                          <td className="py-2.5 pr-3 font-medium text-slate-800 break-all">{p.path}</td>
                          <td className="py-2.5 px-2 text-right font-semibold tabular-nums">{p.views}</td>
                          <td className="py-2.5 px-2 text-right text-slate-600 tabular-nums">{formatDuration(p.avg_duration_sec)}</td>
                          <td className="py-2.5 pl-2 text-right text-slate-600 tabular-nums">{p.avg_scroll_depth}%</td>
                        </tr>
                      ))}
                      {overview.topPages.length === 0 && (
                        <tr><td colSpan="4" className="py-6 text-center text-slate-500">No pageviews yet.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Countries & Traffic Sources */}
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-3">
                  <h2 className="text-lg font-bold font-outfit text-slate-900 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-teal-700" /> Top Countries
                  </h2>
                  <div className="space-y-2 text-sm">
                    {overview.topCountries.map((c) => (
                      <div key={`${c.country}-${c.country_code}`} className="flex items-center justify-between py-1.5 border-b border-slate-100 last:border-0">
                        <span className="font-medium text-slate-800">{c.country}</span>
                        <span className="text-slate-600 tabular-nums font-semibold">{c.sessions} sessions ({c.visitors} unique)</span>
                      </div>
                    ))}
                    {overview.topCountries.length === 0 && <p className="text-slate-500 text-sm">No data yet.</p>}
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-3">
                  <h2 className="text-lg font-bold font-outfit text-slate-900">Traffic Sources / UTMs</h2>
                  <div className="space-y-2 text-sm">
                    {overview.topSources.map((s) => (
                      <div key={s.source} className="flex items-center justify-between py-1.5 border-b border-slate-100 last:border-0">
                        <span className="font-medium text-slate-800 break-all">{s.source}</span>
                        <span className="text-slate-600 tabular-nums font-semibold">{s.sessions}</span>
                      </div>
                    ))}
                    {overview.topSources.length === 0 && <p className="text-slate-500 text-sm">No data yet.</p>}
                  </div>
                </div>
              </div>
            </div>

            {/* Devices & Recent Leads */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-3">
                <h2 className="text-lg font-bold font-outfit text-slate-900">Devices &amp; Browsers</h2>
                <div className="space-y-2 text-sm">
                  {overview.devices.map((d) => (
                    <div key={d.device} className="flex items-center justify-between py-1">
                      <span className="inline-flex items-center gap-2 capitalize font-medium text-slate-800">
                        {d.device === 'mobile' ? <Smartphone className="w-4 h-4 text-slate-500" /> : <Monitor className="w-4 h-4 text-slate-500" />}
                        {d.device}
                      </span>
                      <span className="font-semibold tabular-nums">{d.sessions}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs">
                  {overview.browsers.map((b) => (
                    <div key={b.browser} className="flex items-center justify-between text-slate-600">
                      <span>{b.browser}</span>
                      <span className="font-semibold">{b.sessions}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold font-outfit text-slate-900">Recent Leads</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('leads')}
                    className="text-xs font-semibold text-teal-700 hover:text-teal-800 cursor-pointer"
                  >
                    View all →
                  </button>
                </div>
                <div className="divide-y divide-slate-100">
                  {overview.recentLeads.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        setActiveTab('leads');
                        openLeadDetail(l.id);
                      }}
                      className="w-full py-3 flex flex-wrap items-center justify-between gap-2 text-left hover:bg-slate-50 px-2 rounded-xl cursor-pointer"
                    >
                      <div>
                        <div className="font-semibold text-sm text-slate-900">
                          {l.name} <span className="text-xs font-normal text-slate-500">· {l.country}</span>
                        </div>
                        <div className="text-xs text-slate-500">
                          {l.treatment_category || l.form_type} · IP: {l.ip_address || '—'} · {formatDuration(l.time_on_site_sec)}
                        </div>
                      </div>
                      <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${STATUS_BADGE[l.status] || STATUS_BADGE.New}`}>
                        {l.status}
                      </span>
                    </button>
                  ))}
                  {overview.recentLeads.length === 0 && <p className="text-sm text-slate-500 py-4">No leads submitted yet.</p>}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LEADS TAB */}
        {activeTab === 'leads' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5 flex-1">
                <div className="relative flex-1 min-w-[200px] max-w-sm">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search name, email, phone, IP, country..."
                    value={leadFilters.search}
                    onChange={(e) => setLeadFilters((p) => ({ ...p, search: e.target.value }))}
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-300 bg-slate-50 focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <select
                  value={leadFilters.status}
                  onChange={(e) => setLeadFilters((p) => ({ ...p, status: e.target.value }))}
                  className="px-3 py-2 text-sm rounded-xl border border-slate-300 bg-slate-50"
                >
                  <option value="All">All Statuses</option>
                  {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <select
                  value={leadFilters.formType}
                  onChange={(e) => setLeadFilters((p) => ({ ...p, formType: e.target.value }))}
                  className="px-3 py-2 text-sm rounded-xl border border-slate-300 bg-slate-50"
                >
                  <option value="All">All Forms</option>
                  <option value="Enquiry Form">Enquiry Form</option>
                  <option value="Free Medical Opinion">Free Medical Opinion</option>
                </select>
              </div>
              <a
                href="/api/admin/leads/export/csv"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold"
              >
                <Download className="w-4 h-4" />
                <span>Export CSV ({leadsData.total})</span>
              </a>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Patient</th>
                    <th className="py-3 px-4">Treatment / Form</th>
                    <th className="py-3 px-4">IP &amp; Location</th>
                    <th className="py-3 px-4">Submitted From</th>
                    <th className="py-3 px-4">Time Spent</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {leadsData.leads.map((l) => (
                    <tr
                      key={l.id}
                      onClick={() => openLeadDetail(l.id)}
                      className="hover:bg-teal-50/40 cursor-pointer"
                    >
                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-900">{l.name}</div>
                        <div className="text-xs text-slate-500">{l.phone_whatsapp || l.email || '—'}</div>
                        <div className="text-xs text-slate-400">{l.country}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-medium text-slate-800">{l.treatment_category || '—'}</div>
                        <div className="text-xs text-slate-500">{l.form_type}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-mono text-xs text-slate-800">{l.ip_address || '—'}</div>
                        <div className="text-xs text-slate-500">{formatLocation(l.geo_city, l.geo_region, l.geo_country)}</div>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-700 break-all max-w-[180px]">
                        <div>{l.page_path || '—'}</div>
                        {l.utm_source && <div className="text-teal-700 font-semibold">UTM: {l.utm_source}</div>}
                      </td>
                      <td className="py-3 px-4 text-xs font-semibold text-slate-700 tabular-nums">
                        {formatDuration(l.time_on_site_sec)} ({l.pages_viewed || 0}p)
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-block text-[11px] font-bold px-2.5 py-1 rounded-full border ${STATUS_BADGE[l.status] || STATUS_BADGE.New}`}>
                          {l.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-500 whitespace-nowrap">{formatDateTime(l.created_at)}</td>
                    </tr>
                  ))}
                  {leadsData.leads.length === 0 && (
                    <tr><td colSpan="7" className="py-10 text-center text-slate-500">No leads match your filters.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SESSIONS TAB */}
        {activeTab === 'sessions' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[200px] max-w-sm">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search IP, country, city, page, source..."
                  value={sessionFilters.search}
                  onChange={(e) => setSessionFilters((p) => ({ ...p, search: e.target.value }))}
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-300 bg-slate-50"
                />
              </div>
              <select
                value={sessionFilters.device}
                onChange={(e) => setSessionFilters((p) => ({ ...p, device: e.target.value }))}
                className="px-3 py-2 text-sm rounded-xl border border-slate-300 bg-slate-50"
              >
                <option value="All">All Devices</option>
                <option value="desktop">Desktop</option>
                <option value="mobile">Mobile</option>
                <option value="tablet">Tablet</option>
              </select>
              <label className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={sessionFilters.onlyLeads}
                  onChange={(e) => setSessionFilters((p) => ({ ...p, onlyLeads: e.target.checked }))}
                />
                <span>Converted Leads Only</span>
              </label>
              <span className="text-xs font-semibold text-slate-500 ml-auto">{sessionsData.total} sessions</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">IP &amp; Location</th>
                    <th className="py-3 px-4">Device / Browser</th>
                    <th className="py-3 px-4">Source / UTM</th>
                    <th className="py-3 px-4">Landing → Last Page</th>
                    <th className="py-3 px-4 text-right">Pages</th>
                    <th className="py-3 px-4 text-right">Duration</th>
                    <th className="py-3 px-4">Last Seen</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sessionsData.sessions.map((s) => (
                    <tr
                      key={s.session_id}
                      onClick={() => openSessionDetail(s.session_id)}
                      className="hover:bg-teal-50/40 cursor-pointer"
                    >
                      <td className="py-3 px-4">
                        <div className="font-mono text-xs font-semibold text-slate-900 flex items-center gap-1.5">
                          <span>{s.ip_address || '—'}</span>
                          {s.lead_count > 0 && (
                            <span className="font-sans text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                              LEAD
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-500">{formatLocation(s.city, s.region, s.country)}</div>
                      </td>
                      <td className="py-3 px-4 text-xs">
                        <div className="font-medium capitalize text-slate-800">{s.device_type} · {s.os}</div>
                        <div className="text-slate-500">{s.browser}</div>
                      </td>
                      <td className="py-3 px-4 text-xs">
                        <div className="font-medium text-slate-800 break-all">{s.utm_source || s.referrer_domain || 'Direct'}</div>
                        {s.utm_campaign && <div className="text-teal-700">{s.utm_campaign}</div>}
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-700 break-all max-w-[220px]">
                        {s.landing_page} {s.last_page && s.last_page !== s.landing_page ? `→ ${s.last_page}` : ''}
                      </td>
                      <td className="py-3 px-4 text-right font-semibold tabular-nums">{s.page_count}</td>
                      <td className="py-3 px-4 text-right font-semibold tabular-nums">{formatDuration(s.total_duration_sec)}</td>
                      <td className="py-3 px-4 text-xs text-slate-500 whitespace-nowrap">{formatDateTime(s.last_seen_at)}</td>
                    </tr>
                  ))}
                  {sessionsData.sessions.length === 0 && (
                    <tr><td colSpan="7" className="py-10 text-center text-slate-500">No sessions recorded yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* EVENTS TAB */}
        {activeTab === 'events' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between gap-3">
              <select
                value={eventFilter}
                onChange={(e) => setEventFilter(e.target.value)}
                className="px-3 py-2 text-sm rounded-xl border border-slate-300 bg-slate-50"
              >
                <option value="All">All Event Types</option>
                <option value="whatsapp_click">WhatsApp Clicks</option>
                <option value="phone_click">Phone Clicks</option>
                <option value="email_click">Email Clicks</option>
                <option value="form_submit">Form Submissions</option>
              </select>
              <span className="text-xs font-semibold text-slate-500">{eventsData.total} events</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Event</th>
                    <th className="py-3 px-4">Label / Destination</th>
                    <th className="py-3 px-4">Page</th>
                    <th className="py-3 px-4">IP &amp; Location</th>
                    <th className="py-3 px-4">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {eventsData.events.map((ev) => (
                    <tr key={ev.id}>
                      <td className="py-3 px-4">
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-200">
                          {ev.event_type}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-xs">
                        <div className="font-semibold text-slate-900">{ev.event_label || '—'}</div>
                        <div className="text-slate-500 break-all">{ev.destination}</div>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-700 break-all">{ev.page_path || '—'}</td>
                      <td className="py-3 px-4 text-xs">
                        <div className="font-mono text-slate-800">{ev.ip_address || '—'}</div>
                        <div className="text-slate-500">{formatLocation(ev.city, '', ev.country)}</div>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-500 whitespace-nowrap">{formatDateTime(ev.created_at)}</td>
                    </tr>
                  ))}
                  {eventsData.events.length === 0 && (
                    <tr><td colSpan="5" className="py-10 text-center text-slate-500">No events recorded yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* REPORTS (PDF) TAB */}
        {activeTab === 'reports' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
              <div>
                <h2 className="text-xl font-bold font-outfit text-slate-900">
                  Generate PDF Analytics &amp; Leads Report
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Download a formatted landscape PDF containing traffic KPIs, daily trends, top pages, countries/cities, UTMs, devices, full submitted leads, visitor sessions, and click events.
                </p>
              </div>

              <div className="space-y-2.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                  Select Report Period
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: '7', label: 'Last 7 Days' },
                    { id: '15', label: 'Last 15 Days' },
                    { id: '30', label: 'Last 30 Days' },
                    { id: '90', label: 'Last 90 Days' },
                    { id: 'all', label: 'All Time' },
                    { id: 'custom', label: 'Custom Date Range' }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDays(opt.id)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                        days === opt.id
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {days === 'custom' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <div>
                    <label htmlFor="report-start-date" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      From Date
                    </label>
                    <input
                      id="report-start-date"
                      type="date"
                      value={customStart}
                      max={customEnd}
                      onChange={(e) => setCustomStart(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-900"
                    />
                  </div>
                  <div>
                    <label htmlFor="report-end-date" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      To Date
                    </label>
                    <input
                      id="report-end-date"
                      type="date"
                      value={customEnd}
                      min={customStart}
                      onChange={(e) => setCustomEnd(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-900"
                    />
                  </div>
                </div>
              )}

              <label className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hideBots}
                  onChange={(e) => setHideBots(e.target.checked)}
                  className="rounded text-teal-600 w-4 h-4"
                />
                <span>Exclude search engine &amp; automated bots from traffic totals</span>
              </label>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  disabled={downloadingPdf}
                  onClick={() => downloadPdfReport()}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer disabled:opacity-60"
                >
                  {downloadingPdf ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                  <span>{downloadingPdf ? 'Generating PDF Report...' : 'Download PDF Report'}</span>
                </button>
                <a
                  href="/api/admin/leads/export/csv"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>Export Raw Leads CSV</span>
                </a>
              </div>
            </div>

            <div className="bg-slate-900 text-white rounded-2xl p-6 space-y-4 border border-slate-800">
              <h3 className="text-base font-bold font-outfit text-white">What&apos;s Included in the PDF</h3>
              <ul className="space-y-2.5 text-sm text-slate-200">
                {[
                  'Executive Summary KPIs (Visitors, Sessions, Pageviews, Avg Time, Leads, Conv. Rate, WhatsApp/Phone/Email clicks)',
                  'Daily Traffic & Leads Trend table',
                  'Top Pages with Views, Avg Time Spent & Scroll Depth',
                  'Country & City geographic breakdown',
                  'Traffic Sources, Referrers & UTM campaigns',
                  'Devices & Browsers breakdown',
                  'Complete Submitted Leads table (IP, Location, Page, Time, Status & Notes)',
                  'Visitor Sessions log (latest 150 sessions)',
                  'Conversion & Click Events log (WhatsApp, Phone, Email, Forms)'
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-teal-400 font-bold mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-slate-400 pt-2 border-t border-slate-800">
                All timestamps in the PDF are formatted in IST (`Asia/Kolkata`).
              </p>
            </div>
          </div>
        )}

        {/* SECURITY & AUDIT TAB */}
        {activeTab === 'security' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-lg font-bold font-outfit text-slate-900">Change Admin Password</h2>
              {pwStatus.message && (
                <div className={`p-3 rounded-xl text-xs font-semibold ${pwStatus.type === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'}`}>
                  {pwStatus.message}
                </div>
              )}
              <form onSubmit={handlePasswordChange} className="space-y-3">
                <input
                  type="password"
                  required
                  placeholder="Current password"
                  value={pwForm.currentPassword}
                  onChange={(e) => setPwForm((p) => ({ ...p, currentPassword: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm"
                />
                <input
                  type="password"
                  required
                  minLength={10}
                  placeholder="New password (min 10 chars)"
                  value={pwForm.newPassword}
                  onChange={(e) => setPwForm((p) => ({ ...p, newPassword: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm"
                />
                <input
                  type="password"
                  required
                  placeholder="Confirm new password"
                  value={pwForm.confirmPassword}
                  onChange={(e) => setPwForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold cursor-pointer"
                >
                  Update Password
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-lg font-bold font-outfit text-slate-900">Admin Audit Log</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="text-slate-500 uppercase border-b border-slate-200">
                    <tr>
                      <th className="py-2 pr-3">Action</th>
                      <th className="py-2 px-2">User</th>
                      <th className="py-2 px-2">IP</th>
                      <th className="py-2 px-2">Details</th>
                      <th className="py-2 pl-2">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {auditLogs.map((log) => (
                      <tr key={log.id}>
                        <td className="py-2 pr-3 font-semibold text-slate-800">{log.action}</td>
                        <td className="py-2 px-2">{log.admin_username}</td>
                        <td className="py-2 px-2 font-mono">{log.ip_address}</td>
                        <td className="py-2 px-2 text-slate-600">{log.details}</td>
                        <td className="py-2 pl-2 whitespace-nowrap text-slate-500">{formatDateTime(log.created_at)}</td>
                      </tr>
                    ))}
                    {auditLogs.length === 0 && (
                      <tr><td colSpan="5" className="py-6 text-center text-slate-500">No audit entries yet.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* LEAD DETAIL DRAWER */}
      {selectedLeadDetail && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex justify-end">
          <div className="w-full max-w-2xl bg-white h-full overflow-y-auto shadow-2xl p-6 space-y-6">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-teal-700">
                  Lead #{selectedLeadDetail.lead.id} · {selectedLeadDetail.lead.form_type}
                </div>
                <h2 className="text-2xl font-bold font-outfit text-slate-900">
                  {selectedLeadDetail.lead.name}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">{formatDateTime(selectedLeadDetail.lead.created_at)}</p>
              </div>
              <button type="button" onClick={() => setSelectedLeadDetail(null)} className="p-2 rounded-lg hover:bg-slate-100 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div><span className="text-xs text-slate-500 block">Country</span><strong>{selectedLeadDetail.lead.country || '—'}</strong></div>
              <div><span className="text-xs text-slate-500 block">Phone / WhatsApp</span><strong>{selectedLeadDetail.lead.phone_whatsapp || '—'}</strong></div>
              <div><span className="text-xs text-slate-500 block">Email</span><strong>{selectedLeadDetail.lead.email || '—'}</strong></div>
              <div><span className="text-xs text-slate-500 block">Treatment</span><strong>{selectedLeadDetail.lead.treatment_category || '—'}</strong></div>
              <div><span className="text-xs text-slate-500 block">Preferred Contact</span><strong>{selectedLeadDetail.lead.preferred_contact_method || '—'}</strong></div>
              <div><span className="text-xs text-slate-500 block">Language</span><strong>{selectedLeadDetail.lead.language || '—'}</strong></div>
            </div>

            {selectedLeadDetail.lead.message && (
              <div className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Message / Clinical Note</h3>
                <p className="text-sm text-slate-800 whitespace-pre-wrap bg-white p-4 rounded-xl border border-slate-200">
                  {selectedLeadDetail.lead.message}
                </p>
              </div>
            )}

            {/* Attribution & Analytics Metadata */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-teal-700" /> Tracking &amp; Attribution Metadata
              </h3>
              <div className="grid grid-cols-2 gap-3 text-xs bg-teal-50/50 p-4 rounded-2xl border border-teal-200/80">
                <div><span className="text-slate-500 block">IP Address</span><strong className="font-mono">{selectedLeadDetail.lead.ip_address || '—'}</strong></div>
                <div><span className="text-slate-500 block">Approx Location</span><strong>{formatLocation(selectedLeadDetail.lead.geo_city, selectedLeadDetail.lead.geo_region, selectedLeadDetail.lead.geo_country)}</strong></div>
                <div><span className="text-slate-500 block">Time Spent on Site</span><strong>{formatDuration(selectedLeadDetail.lead.time_on_site_sec)}</strong></div>
                <div><span className="text-slate-500 block">Pages Viewed</span><strong>{selectedLeadDetail.lead.pages_viewed || 0}</strong></div>
                <div><span className="text-slate-500 block">Submitted From</span><strong className="break-all">{selectedLeadDetail.lead.page_path || '—'}</strong></div>
                <div><span className="text-slate-500 block">Landing Page</span><strong className="break-all">{selectedLeadDetail.lead.landing_page || '—'}</strong></div>
                <div><span className="text-slate-500 block">Referrer</span><strong className="break-all">{selectedLeadDetail.lead.referrer || 'Direct'}</strong></div>
                <div><span className="text-slate-500 block">UTM Campaign</span><strong>{[selectedLeadDetail.lead.utm_source, selectedLeadDetail.lead.utm_medium, selectedLeadDetail.lead.utm_campaign].filter(Boolean).join(' / ') || 'None'}</strong></div>
                <div><span className="text-slate-500 block">Device / OS</span><strong className="capitalize">{selectedLeadDetail.lead.device_type} · {selectedLeadDetail.lead.os}</strong></div>
                <div><span className="text-slate-500 block">Browser</span><strong>{selectedLeadDetail.lead.browser || '—'}</strong></div>
              </div>
            </div>

            {/* Status & Notes Editor */}
            <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Status &amp; Internal Notes</h3>
              <select
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold"
              >
                {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <textarea
                rows={3}
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                placeholder="Add follow-up notes, hospital sent to, quote details..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm"
              />
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => deleteLead(selectedLeadDetail.lead.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-rose-700 hover:bg-rose-50 text-xs font-semibold cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" /> Delete Lead
                </button>
                <button
                  type="button"
                  onClick={saveLeadUpdate}
                  className="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </div>

            {/* Journey Timeline */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Visitor Page Journey &amp; Events</h3>
              <JourneyTimeline pageViews={selectedLeadDetail.pageViews} events={selectedLeadDetail.events} />
            </div>
          </div>
        </div>
      )}

      {/* SESSION JOURNEY DRAWER */}
      {selectedSessionDetail && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex justify-end">
          <div className="w-full max-w-2xl bg-white h-full overflow-y-auto shadow-2xl p-6 space-y-6">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-teal-700">Visitor Session</div>
                <h2 className="text-xl font-bold font-mono text-slate-900">{selectedSessionDetail.session.ip_address || 'Unknown IP'}</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {formatLocation(selectedSessionDetail.session.city, selectedSessionDetail.session.region, selectedSessionDetail.session.country)} · {formatDateTime(selectedSessionDetail.session.started_at)}
                </p>
              </div>
              <button type="button" onClick={() => setSelectedSessionDetail(null)} className="p-2 rounded-lg hover:bg-slate-100 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div><span className="text-slate-500 block">Total Time Spent</span><strong>{formatDuration(selectedSessionDetail.session.total_duration_sec)}</strong></div>
              <div><span className="text-slate-500 block">Pages Viewed</span><strong>{selectedSessionDetail.session.page_count}</strong></div>
              <div><span className="text-slate-500 block">Device / OS</span><strong className="capitalize">{selectedSessionDetail.session.device_type} · {selectedSessionDetail.session.os}</strong></div>
              <div><span className="text-slate-500 block">Browser / Screen</span><strong>{selectedSessionDetail.session.browser} · {selectedSessionDetail.session.screen_size}</strong></div>
              <div><span className="text-slate-500 block">Referrer</span><strong className="break-all">{selectedSessionDetail.session.referrer || 'Direct'}</strong></div>
              <div><span className="text-slate-500 block">UTMs</span><strong>{[selectedSessionDetail.session.utm_source, selectedSessionDetail.session.utm_medium, selectedSessionDetail.session.utm_campaign].filter(Boolean).join(' / ') || 'None'}</strong></div>
              <div><span className="text-slate-500 block">Language</span><strong>{selectedSessionDetail.session.language || '—'}</strong></div>
              <div><span className="text-slate-500 block">Timezone</span><strong>{selectedSessionDetail.session.timezone || '—'}</strong></div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Page-by-Page Journey</h3>
              <JourneyTimeline pageViews={selectedSessionDetail.pageViews} events={selectedSessionDetail.events} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
