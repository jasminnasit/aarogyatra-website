import PDFDocument from 'pdfkit';

const COLORS = {
  navy: '#0f172a',
  teal: '#0d9488',
  tealLight: '#f0fdfa',
  slate: '#334155',
  muted: '#64748b',
  border: '#cbd5e1',
  rowAlt: '#f8fafc',
  white: '#ffffff',
  emerald: '#047857'
};

function fmtDuration(sec) {
  const s = Math.max(0, Math.round(Number(sec || 0)));
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  const rem = s % 60;
  if (m < 60) return rem > 0 ? `${m}m ${rem}s` : `${m}m`;
  const h = Math.floor(m / 60);
  return `${h}h ${m % 60}m`;
}

function fmtDateTime(iso) {
  if (!iso) return '-';
  try {
    return new Date(iso).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Kolkata'
    });
  } catch {
    return String(iso).slice(0, 16);
  }
}

function safeStr(val, max = 90) {
  if (val === null || val === undefined || val === '') return '-';
  const s = String(val).replace(/\s+/g, ' ').trim();
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
}

function formatLocation(city, region, country) {
  const parts = [city, region, country].filter((p) => p && p !== 'Unknown');
  return parts.length > 0 ? parts.join(', ') : 'Unknown';
}

export function buildAnalyticsPdfBuffer(report) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'A4',
      layout: 'landscape',
      margin: 36,
      bufferPages: true,
      info: {
        Title: `Aarogyatra Global Care Analytics Report (${report.meta.rangeLabel})`,
        Author: 'Aarogyatra Global Care Admin Console',
        Subject: 'Website Analytics, Traffic Sources, Visitor Sessions & Leads Report'
      }
    });

    const chunks = [];
    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const pageWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;
    const leftX = doc.page.margins.left;
    const bottomLimit = doc.page.height - doc.page.margins.bottom - 22;

    const ensureSpace = (needed = 40) => {
      if (doc.y + needed > bottomLimit) {
        doc.addPage();
        doc.y = doc.page.margins.top;
      }
    };

    const drawSectionTitle = (title, subtitle = '') => {
      ensureSpace(46);
      doc.moveDown(0.7);
      const y = doc.y;
      doc.rect(leftX, y, 4, 16).fill(COLORS.teal);
      doc
        .fillColor(COLORS.navy)
        .font('Helvetica-Bold')
        .fontSize(13)
        .text(title, leftX + 12, y + 1, { width: pageWidth - 12 });
      doc.y = y + 20;
      if (subtitle) {
        doc
          .fillColor(COLORS.muted)
          .font('Helvetica')
          .fontSize(8.5)
          .text(subtitle, leftX + 12, doc.y, { width: pageWidth - 12 });
        doc.moveDown(0.35);
      } else {
        doc.moveDown(0.2);
      }
    };

    const drawTable = (columns, rows, emptyMsg = 'No records found for this period.') => {
      const totalWidth = columns.reduce((acc, c) => acc + c.width, 0);
      const rowPadY = 5;
      const headerHeight = 20;

      const drawHeader = () => {
        const hy = doc.y;
        doc.rect(leftX, hy, totalWidth, headerHeight).fill(COLORS.navy);
        let cx = leftX;
        doc.font('Helvetica-Bold').fontSize(7.5).fillColor(COLORS.white);
        for (const col of columns) {
          doc.text(col.label, cx + 5, hy + 6, {
            width: col.width - 10,
            align: col.align || 'left',
            ellipsis: true
          });
          cx += col.width;
        }
        doc.y = hy + headerHeight;
      };

      ensureSpace(headerHeight + 24);
      drawHeader();

      if (!rows || rows.length === 0) {
        const ey = doc.y;
        doc.rect(leftX, ey, totalWidth, 24).fill(COLORS.rowAlt);
        doc
          .font('Helvetica-Oblique')
          .fontSize(8.5)
          .fillColor(COLORS.muted)
          .text(emptyMsg, leftX + 8, ey + 7, { width: totalWidth - 16 });
        doc.y = ey + 28;
        return;
      }

      doc.font('Helvetica').fontSize(7.5);
      rows.forEach((row, idx) => {
        // Compute dynamic row height based on wrapped cell text
        let rowHeight = 18;
        columns.forEach((col) => {
          const text = String(row[col.key] ?? '-');
          const h = doc.heightOfString(text, {
            width: col.width - 10,
            align: col.align || 'left'
          });
          if (h + rowPadY * 2 > rowHeight) {
            rowHeight = Math.min(82, Math.ceil(h + rowPadY * 2));
          }
        });

        if (doc.y + rowHeight > bottomLimit) {
          doc.addPage();
          doc.y = doc.page.margins.top;
          drawHeader();
        }

        const ry = doc.y;
        doc.rect(leftX, ry, totalWidth, rowHeight).fill(idx % 2 === 1 ? COLORS.rowAlt : COLORS.white);
        doc
          .moveTo(leftX, ry + rowHeight)
          .lineTo(leftX + totalWidth, ry + rowHeight)
          .lineWidth(0.4)
          .strokeColor(COLORS.border)
          .stroke();

        let cx = leftX;
        for (const col of columns) {
          const text = String(row[col.key] ?? '-');
          doc
            .font(col.bold ? 'Helvetica-Bold' : 'Helvetica')
            .fontSize(7.5)
            .fillColor(col.color || COLORS.slate)
            .text(text, cx + 5, ry + rowPadY, {
              width: col.width - 10,
              height: rowHeight - rowPadY * 1.4,
              align: col.align || 'left',
              ellipsis: true
            });
          cx += col.width;
        }
        doc.y = ry + rowHeight;
      });
      doc.moveDown(0.35);
    };

    // ==================== COVER / HEADER BAND ====================
    doc.rect(0, 0, doc.page.width, 86).fill(COLORS.navy);
    doc.rect(0, 82, doc.page.width, 4).fill(COLORS.teal);

    doc
      .fillColor(COLORS.teal)
      .font('Helvetica-Bold')
      .fontSize(9)
      .text('AAROGYATRA GLOBAL CARE LLP  |  PRIVATE ANALYTICS REPORT', leftX, 22);

    doc
      .fillColor(COLORS.white)
      .font('Helvetica-Bold')
      .fontSize(20)
      .text('Website Analytics & Patient Leads Report', leftX, 36);

    doc
      .fillColor('#cbd5e1')
      .font('Helvetica')
      .fontSize(9)
      .text(
        `Period: ${report.meta.rangeLabel}   •   Bots: ${report.meta.hideBots ? 'Excluded' : 'Included'}   •   Generated: ${fmtDateTime(report.meta.generatedAt)} IST   •   Generated by: ${report.meta.generatedBy}`,
        leftX,
        62,
        { width: pageWidth }
      );

    doc.y = 104;

    // ==================== EXECUTIVE KPI GRID ====================
    drawSectionTitle('Executive Summary', 'Key traffic, engagement, conversion, and outreach metrics for the selected period.');

    const k = report.kpis;
    const kpiCards = [
      { label: 'Unique Visitors', value: String(k.uniqueVisitors) },
      { label: 'Total Sessions', value: String(k.totalSessions) },
      { label: 'Total Pageviews', value: String(k.totalPageviews) },
      { label: 'Avg Time / Session', value: fmtDuration(k.avgSessionDurationSec) },
      { label: 'Total Leads', value: String(k.totalLeads), sub: `${k.newLeads} New` },
      { label: 'Conversion Rate', value: `${k.conversionRate}%` },
      { label: 'WhatsApp Clicks', value: String(k.whatsappClicks) },
      { label: 'Phone / Email Clicks', value: `${k.phoneClicks} / ${k.emailClicks}` }
    ];

    const cols = 4;
    const gap = 10;
    const cardW = (pageWidth - gap * (cols - 1)) / cols;
    const cardH = 52;
    const gridStartY = doc.y;

    kpiCards.forEach((card, i) => {
      const colIdx = i % cols;
      const rowIdx = Math.floor(i / cols);
      const x = leftX + colIdx * (cardW + gap);
      const y = gridStartY + rowIdx * (cardH + gap);

      doc.roundedRect(x, y, cardW, cardH, 6).fillAndStroke(COLORS.tealLight, '#99f6e4');
      doc
        .fillColor(COLORS.muted)
        .font('Helvetica-Bold')
        .fontSize(7.5)
        .text(card.label.toUpperCase(), x + 12, y + 10, { width: cardW - 24 });
      doc
        .fillColor(COLORS.navy)
        .font('Helvetica-Bold')
        .fontSize(17)
        .text(card.value, x + 12, y + 23, { width: cardW - 24 });
      if (card.sub) {
        doc
          .fillColor(COLORS.teal)
          .font('Helvetica-Bold')
          .fontSize(7.5)
          .text(card.sub, x + cardW - 60, y + 30, { width: 48, align: 'right' });
      }
    });

    doc.y = gridStartY + cardH * 2 + gap + 10;

    // ==================== DAILY TREND ====================
    drawSectionTitle('Daily Traffic & Lead Trend');
    drawTable(
      [
        { key: 'day', label: 'Date', width: pageWidth * 0.25, bold: true },
        { key: 'sessions', label: 'Sessions', width: pageWidth * 0.2, align: 'right' },
        { key: 'visitors', label: 'Unique Visitors', width: pageWidth * 0.2, align: 'right' },
        { key: 'leads', label: 'Leads Submitted', width: pageWidth * 0.2, align: 'right', bold: true, color: COLORS.emerald },
        { key: 'rate', label: 'Conv. Rate', width: pageWidth * 0.15, align: 'right' }
      ],
      report.timeseries.map((d) => ({
        day: d.day,
        sessions: d.sessions,
        visitors: d.visitors,
        leads: d.leads,
        rate: d.sessions > 0 ? `${((d.leads / d.sessions) * 100).toFixed(1)}%` : '0%'
      })),
      'No daily traffic recorded in this period.'
    );

    // ==================== TOP PAGES ====================
    drawSectionTitle('Top Pages & Engagement', 'Ranked by pageviews with average time spent and average scroll depth.');
    drawTable(
      [
        { key: 'path', label: 'Page Path', width: pageWidth * 0.48, bold: true },
        { key: 'views', label: 'Views', width: pageWidth * 0.13, align: 'right' },
        { key: 'unique', label: 'Unique Sessions', width: pageWidth * 0.15, align: 'right' },
        { key: 'avgTime', label: 'Avg Time Spent', width: pageWidth * 0.13, align: 'right' },
        { key: 'scroll', label: 'Avg Scroll', width: pageWidth * 0.11, align: 'right' }
      ],
      report.topPages.map((p) => ({
        path: safeStr(p.path, 80),
        views: p.views,
        unique: p.unique_sessions,
        avgTime: fmtDuration(p.avg_duration_sec),
        scroll: `${p.avg_scroll_depth || 0}%`
      })),
      'No page views recorded in this period.'
    );

    // ==================== GEOGRAPHY & SOURCES ====================
    drawSectionTitle('Geographic Breakdown — Countries & Cities');
    drawTable(
      [
        { key: 'country', label: 'Country', width: pageWidth * 0.45, bold: true },
        { key: 'sessions', label: 'Sessions', width: pageWidth * 0.18, align: 'right' },
        { key: 'visitors', label: 'Unique Visitors', width: pageWidth * 0.19, align: 'right' },
        { key: 'share', label: 'Share', width: pageWidth * 0.18, align: 'right' }
      ],
      report.topCountries.map((c) => ({
        country: c.country || 'Unknown',
        sessions: c.sessions,
        visitors: c.visitors,
        share: k.totalSessions > 0 ? `${((c.sessions / k.totalSessions) * 100).toFixed(1)}%` : '0%'
      })),
      'No geographic data recorded.'
    );

    if (report.topCities && report.topCities.length > 0) {
      drawTable(
        [
          { key: 'city', label: 'City / Region', width: pageWidth * 0.55, bold: true },
          { key: 'country', label: 'Country', width: pageWidth * 0.25 },
          { key: 'sessions', label: 'Sessions', width: pageWidth * 0.2, align: 'right' }
        ],
        report.topCities.map((c) => ({
          city: safeStr([c.city, c.region].filter(Boolean).join(', ') || 'Unknown', 50),
          country: c.country || 'Unknown',
          sessions: c.sessions
        })),
        'No city-level data recorded.'
      );
    }

    drawSectionTitle('Traffic Sources, UTMs, Devices & Browsers');
    drawTable(
      [
        { key: 'source', label: 'Source / Medium / Referrer', width: pageWidth * 0.62, bold: true },
        { key: 'sessions', label: 'Sessions', width: pageWidth * 0.19, align: 'right' },
        { key: 'share', label: 'Share', width: pageWidth * 0.19, align: 'right' }
      ],
      report.topSources.map((s) => ({
        source: safeStr(s.source, 70),
        sessions: s.sessions,
        share: k.totalSessions > 0 ? `${((s.sessions / k.totalSessions) * 100).toFixed(1)}%` : '0%'
      })),
      'No traffic source data recorded.'
    );

    drawTable(
      [
        { key: 'kind', label: 'Category', width: pageWidth * 0.22, bold: true },
        { key: 'name', label: 'Device / Browser', width: pageWidth * 0.44 },
        { key: 'sessions', label: 'Sessions', width: pageWidth * 0.17, align: 'right' },
        { key: 'share', label: 'Share', width: pageWidth * 0.17, align: 'right' }
      ],
      [
        ...report.devices.map((d) => ({
          kind: 'Device',
          name: String(d.device || 'unknown').toUpperCase(),
          sessions: d.sessions,
          share: k.totalSessions > 0 ? `${((d.sessions / k.totalSessions) * 100).toFixed(1)}%` : '0%'
        })),
        ...report.browsers.map((b) => ({
          kind: 'Browser',
          name: safeStr(b.browser, 40),
          sessions: b.sessions,
          share: k.totalSessions > 0 ? `${((b.sessions / k.totalSessions) * 100).toFixed(1)}%` : '0%'
        }))
      ],
      'No device/browser data recorded.'
    );

    // ==================== FULL LEADS DETAIL TABLE ====================
    doc.addPage();
    doc.y = doc.page.margins.top;
    drawSectionTitle(
      `Submitted Leads Detail (${report.leads.length} total)`,
      'Includes contact details, treatment category, IP address, location, source/UTM, time spent, and lead status.'
    );
    drawTable(
      [
        { key: 'date', label: 'Date (IST)', width: 78 },
        { key: 'patient', label: 'Patient / Contact', width: 122, bold: true },
        { key: 'treatment', label: 'Treatment / Form', width: 100 },
        { key: 'ipGeo', label: 'IP & Location', width: 112 },
        { key: 'source', label: 'From Page / Source', width: 122 },
        { key: 'time', label: 'Time', width: 58, align: 'right' },
        { key: 'status', label: 'Status', width: 58, bold: true, color: COLORS.teal },
        { key: 'notes', label: 'Message / Notes', width: pageWidth - 650 }
      ],
      report.leads.map((l) => ({
        date: fmtDateTime(l.created_at),
        patient: `${safeStr(l.name, 26)}\n${safeStr(l.phone_whatsapp || l.email || '-', 28)}\n${safeStr(l.country, 24)}`,
        treatment: `${safeStr(l.treatment_category || '-', 28)}\n${safeStr(l.form_type, 24)}`,
        ipGeo: `${safeStr(l.ip_address, 22)}\n${safeStr(formatLocation(l.geo_city, l.geo_region, l.geo_country), 32)}`,
        source: `${safeStr(l.page_path || '/', 28)}\n${safeStr(l.utm_source || l.referrer || 'Direct', 28)}`,
        time: `${fmtDuration(l.time_on_site_sec)}\n(${l.pages_viewed || 0}p)`,
        status: l.status || 'New',
        notes: safeStr(l.notes || l.message || '-', 75)
      })),
      'No leads were submitted during the selected date range.'
    );

    // ==================== VISITOR SESSIONS LOG ====================
    drawSectionTitle(
      `Visitor Sessions Log (Showing latest ${report.sessions.length} of ${k.totalSessions})`,
      'IP addresses, approximate locations, device/browser, traffic sources, landing/exit pages, page counts, and durations.'
    );
    drawTable(
      [
        { key: 'time', label: 'Started (IST)', width: 84 },
        { key: 'ip', label: 'IP Address', width: 88, bold: true },
        { key: 'location', label: 'Location', width: 120 },
        { key: 'device', label: 'Device / Browser', width: 112 },
        { key: 'source', label: 'Source / UTM', width: 108 },
        { key: 'pages', label: 'Landing -> Last Page', width: pageWidth - 610 },
        { key: 'count', label: 'Pages', width: 42, align: 'right' },
        { key: 'dur', label: 'Duration', width: 56, align: 'right', bold: true }
      ],
      report.sessions.map((s) => ({
        time: fmtDateTime(s.started_at),
        ip: `${safeStr(s.ip_address, 20)}${s.lead_count > 0 ? ' [LEAD]' : ''}`,
        location: safeStr(formatLocation(s.city, s.region, s.country), 34),
        device: `${safeStr(s.device_type, 10)} / ${safeStr(s.browser, 20)}`,
        source: safeStr(s.utm_source ? `${s.utm_source}${s.utm_medium ? `/${s.utm_medium}` : ''}` : s.referrer_domain || 'Direct', 30),
        pages: `${safeStr(s.landing_page, 28)}${s.last_page && s.last_page !== s.landing_page ? ` -> ${safeStr(s.last_page, 26)}` : ''}`,
        count: s.page_count || 0,
        dur: fmtDuration(s.total_duration_sec)
      })),
      'No visitor sessions recorded during the selected date range.'
    );

    // ==================== CONVERSION & CLICK EVENTS ====================
    drawSectionTitle(
      `Conversion & Click Events (${report.events.length} latest)`,
      'WhatsApp clicks, phone clicks, email clicks, and form submissions.'
    );
    drawTable(
      [
        { key: 'time', label: 'Time (IST)', width: 88 },
        { key: 'type', label: 'Event Type', width: 98, bold: true, color: COLORS.teal },
        { key: 'label', label: 'Label', width: 120 },
        { key: 'page', label: 'Page', width: 150 },
        { key: 'ip', label: 'IP & Location', width: 130 },
        { key: 'dest', label: 'Destination', width: pageWidth - 586 }
      ],
      report.events.map((ev) => ({
        time: fmtDateTime(ev.created_at),
        type: ev.event_type,
        label: safeStr(ev.event_label, 32),
        page: safeStr(ev.page_path, 38),
        ip: `${safeStr(ev.ip_address, 20)} (${safeStr(ev.country || '-', 18)})`,
        dest: safeStr(ev.destination, 42)
      })),
      'No click or conversion events recorded in this period.'
    );

    // ==================== FOOTER PAGE NUMBERS ====================
    const range = doc.bufferedPageRange();
    for (let i = range.start; i < range.start + range.count; i++) {
      doc.switchToPage(i);
      const prevBottomMargin = doc.page.margins.bottom;
      doc.page.margins.bottom = 0;
      const fy = doc.page.height - 24;
      doc
        .font('Helvetica')
        .fontSize(7.5)
        .fillColor(COLORS.muted)
        .text(
          'Confidential — Aarogyatra Global Care LLP Internal Analytics Report',
          leftX,
          fy,
          { width: pageWidth * 0.7, align: 'left', lineBreak: false }
        );
      doc
        .font('Helvetica')
        .fontSize(7.5)
        .fillColor(COLORS.muted)
        .text(
          `Page ${i + 1} of ${range.count}`,
          leftX + pageWidth * 0.7,
          fy,
          { width: pageWidth * 0.3, align: 'right', lineBreak: false }
        );
      doc.page.margins.bottom = prevBottomMargin;
    }

    doc.end();
  });
}
