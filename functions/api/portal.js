// Cloudflare Pages Function: GET /api/portal
// Reads portal_services, portal_announcements, portal_events, and portal_settings from D1 binding `DB` (school-db).

export async function onRequestGet(context) {
  const { env } = context;

  if (!env.DB) {
    return Response.json(
      { source: "fallback", message: "D1 binding 'DB' (school-db) is not configured yet." },
      { status: 200 }
    );
  }

  try {
    const [servicesRes, announcementsRes, eventsRes, settingsRes] = await env.DB.batch([
      env.DB.prepare(
        "SELECT id, icon, category, roles, th_title, en_title, th_desc, en_desc, url, color, sort_order, is_active FROM portal_services ORDER BY sort_order ASC"
      ),
      env.DB.prepare(
        "SELECT id, cat, th_date, en_date, th_title, en_title, th_summary, en_summary, th_body, en_body FROM portal_announcements ORDER BY created_at DESC LIMIT 20"
      ),
      env.DB.prepare(
        "SELECT id, event_date, event_time, th_title, en_title FROM portal_events ORDER BY event_date ASC LIMIT 50"
      ),
      env.DB.prepare("SELECT key, value FROM portal_settings"),
    ]);

    const settings = {};
    for (const row of settingsRes.results || []) {
      settings[row.key] = row.value;
    }

    return Response.json({
      source: "d1",
      services: mapServices(servicesRes.results),
      announcements: mapAnnouncements(announcementsRes.results),
      events: mapEvents(eventsRes.results),
      settings,
    });
  } catch (err) {
    // Graceful fallback if migration_v2.sql hasn't been executed yet
    try {
      const [servicesRes, announcementsRes, eventsRes] = await env.DB.batch([
        env.DB.prepare(
          "SELECT id, icon, category, roles, th_title, en_title, th_desc, en_desc, url, sort_order, is_active FROM portal_services ORDER BY sort_order ASC"
        ),
        env.DB.prepare(
          "SELECT id, cat, th_date, en_date, th_title, en_title, th_summary, en_summary, th_body, en_body FROM portal_announcements ORDER BY created_at DESC LIMIT 20"
        ),
        env.DB.prepare(
          "SELECT id, event_date, event_time, th_title, en_title FROM portal_events ORDER BY event_date ASC LIMIT 50"
        ),
      ]);
      return Response.json({
        source: "d1",
        services: mapServices(servicesRes.results),
        announcements: mapAnnouncements(announcementsRes.results),
        events: mapEvents(eventsRes.results),
        settings: {},
      });
    } catch {
      return Response.json({ source: "fallback", error: err.message }, { status: 200 });
    }
  }
}

function mapServices(rows) {
  return (rows || []).map((row) => ({
    id: row.id,
    icon: row.icon,
    category: row.category,
    roles: safeParseRoles(row.roles),
    thTitle: row.th_title,
    enTitle: row.en_title,
    thDesc: row.th_desc,
    enDesc: row.en_desc,
    url: row.url,
    color: row.color || "#2563eb",
    sortOrder: row.sort_order ?? 0,
    isActive: row.is_active ?? 1,
  }));
}

function mapAnnouncements(rows) {
  return (rows || []).map((row) => ({
    id: row.id,
    cat: row.cat,
    thDate: row.th_date,
    enDate: row.en_date,
    thTitle: row.th_title,
    enTitle: row.en_title,
    thSummary: row.th_summary,
    enSummary: row.en_summary,
    thBody: row.th_body,
    enBody: row.en_body,
  }));
}

function mapEvents(rows) {
  return (rows || []).map((row) => ({
    id: row.id,
    date: row.event_date,
    time: row.event_time,
    th: row.th_title,
    en: row.en_title,
  }));
}

function safeParseRoles(raw) {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : ["student", "teacher", "parent"];
  } catch {
    return ["student", "teacher", "parent"];
  }
}
