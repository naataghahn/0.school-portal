// Cloudflare Pages Function: GET /api/portal
// Reads portal_services, portal_announcements, and portal_events from D1 binding `DB` (school-db).

export async function onRequestGet(context) {
  const { env } = context;

  if (!env.DB) {
    return Response.json(
      { source: "fallback", message: "D1 binding 'DB' (school-db) is not configured yet." },
      { status: 200 }
    );
  }

  try {
    const [servicesRes, announcementsRes, eventsRes] = await env.DB.batch([
      env.DB.prepare(
        "SELECT id, icon, category, roles, th_title, en_title, th_desc, en_desc, url, sort_order, is_active FROM portal_services WHERE is_active = 1 ORDER BY sort_order ASC"
      ),
      env.DB.prepare(
        "SELECT id, cat, th_date, en_date, th_title, en_title, th_summary, en_summary, th_body, en_body FROM portal_announcements ORDER BY created_at DESC LIMIT 20"
      ),
      env.DB.prepare(
        "SELECT id, event_date, event_time, th_title, en_title FROM portal_events ORDER BY event_date ASC LIMIT 50"
      ),
    ]);

    const services = (servicesRes.results || []).map((row) => ({
      id: row.id,
      icon: row.icon,
      category: row.category,
      roles: safeParseRoles(row.roles),
      thTitle: row.th_title,
      enTitle: row.en_title,
      thDesc: row.th_desc,
      enDesc: row.en_desc,
      url: row.url,
      sortOrder: row.sort_order,
      isActive: row.is_active,
    }));

    const announcements = (announcementsRes.results || []).map((row) => ({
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

    const events = (eventsRes.results || []).map((row) => ({
      id: row.id,
      date: row.event_date,
      time: row.event_time,
      th: row.th_title,
      en: row.en_title,
    }));

    return Response.json({
      source: "d1",
      services,
      announcements,
      events,
    });
  } catch (err) {
    return Response.json(
      { source: "fallback", error: err.message },
      { status: 200 }
    );
  }
}

function safeParseRoles(raw) {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : ["student", "teacher", "parent"];
  } catch {
    return ["student", "teacher", "parent"];
  }
}
