// Cloudflare Pages Function: GET /api/portal
// Reads shared tables (Config, TT_Config, Period_Settings) AND portal_* tables from school-db.

function convertDriveUrl(url) {
  if (!url) return "";
  const str = String(url).trim();
  if (str.includes("drive.google.com") || str.includes("docs.google.com")) {
    const match = str.match(/(?:id=|\/d\/)([a-zA-Z0-9_-]{25,45})/);
    if (match && match[1]) {
      return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w500`;
    }
  }
  return str;
}

async function safeAll(db, sql) {
  try {
    const res = await db.prepare(sql).all();
    return res.results || [];
  } catch {
    return [];
  }
}

export async function onRequestGet(context) {
  const { env } = context;

  if (!env.DB) {
    return Response.json(
      { source: "fallback", message: "D1 binding 'DB' (school-db) is not configured yet." },
      { status: 200 }
    );
  }

  try {
    const [
      mainConfigRows,
      ttConfigRows,
      periodRows,
      portalSettingsRows,
      servicesRows,
      announcementsRows,
      eventsRows,
    ] = await Promise.all([
      safeAll(env.DB, "SELECT Key, Value FROM Config"),
      safeAll(env.DB, "SELECT Key, Value FROM TT_Config"),
      safeAll(env.DB, "SELECT Period_Number, Start_Time, End_Time, Period_Type FROM Period_Settings ORDER BY CAST(Period_Number AS INTEGER) ASC"),
      safeAll(env.DB, "SELECT key, value FROM portal_settings"),
      safeAll(env.DB, "SELECT id, icon, category, roles, th_title, en_title, th_desc, en_desc, url, color, sort_order, is_active FROM portal_services ORDER BY sort_order ASC"),
      safeAll(env.DB, "SELECT id, cat, th_date, en_date, th_title, en_title, th_summary, en_summary, th_body, en_body FROM portal_announcements ORDER BY created_at DESC LIMIT 20"),
      safeAll(env.DB, "SELECT id, event_date, event_time, th_title, en_title FROM portal_events ORDER BY event_date ASC LIMIT 50"),
    ]);

    // Build baseline settings from Config & TT_Config in school-db
    const settings = {};
    for (const row of mainConfigRows) {
      if (row.Key === "Site_Name" && row.Value) {
        const parts = String(row.Value).split("-");
        if (parts.length > 1) {
          settings.schoolNameTh = parts[parts.length - 1].trim();
        }
      }
      if (row.Key === "School_Logo_Link" && row.Value && !String(row.Value).includes("วาง_URL_")) {
        settings.logoUrl = convertDriveUrl(row.Value);
      }
    }

    let term = "";
    let year = "";
    for (const row of ttConfigRows) {
      const k = String(row.Key || "").toUpperCase();
      if (k === "SCHOOL_NAME" && row.Value) settings.schoolNameTh = String(row.Value).trim();
      if (k === "LOGO" && row.Value) settings.logoUrl = convertDriveUrl(row.Value);
      if (k === "PRIMARY_COLOR" && row.Value) settings.primaryColor = String(row.Value).trim();
      if (k === "ACTIVE_TERM" && row.Value) term = String(row.Value).trim();
      if (k === "ACTIVE_YEAR" && row.Value) year = String(row.Value).trim();
    }
    if (term && year) {
      settings.semesterTh = `ภาคเรียนที่ ${term} / ${year}`;
      settings.semesterEn = `Semester ${term} / ${year}`;
    }

    // Override with explicit portal_settings saved from Admin Console
    for (const row of portalSettingsRows) {
      if (row.value !== undefined && row.value !== null && row.value !== "") {
        settings[row.key] = row.value;
      }
    }

    // Map real Period_Settings into bell schedule if present
    const bellSchedule = periodRows
      .filter((p) => p.Start_Time || p.End_Time)
      .map((p) => {
        const typeStr = String(p.Period_Type || "").trim();
        const isBreak = typeStr.includes("พัก") || typeStr.toLowerCase().includes("break");
        return {
          time: `${p.Start_Time || ""} - ${p.End_Time || ""}`.trim(),
          th: isBreak ? typeStr || `พัก (คาบ ${p.Period_Number})` : `คาบที่ ${p.Period_Number}${typeStr ? ` (${typeStr})` : ""}`,
          en: isBreak ? `Break (P${p.Period_Number})` : `Period ${p.Period_Number}`,
        };
      });

    return Response.json({
      source: "d1",
      services: mapServices(servicesRows),
      announcements: mapAnnouncements(announcementsRows),
      events: mapEvents(eventsRows),
      bellSchedule,
      settings,
    });
  } catch (err) {
    return Response.json({ source: "fallback", error: err.message }, { status: 200 });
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
