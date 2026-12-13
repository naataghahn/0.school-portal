// Cloudflare Pages Function: POST /api/admin
// Protected CRUD endpoint for portal_services, portal_announcements, and portal_events in school-db.
import { verifyAdminToken } from "../../lib/auth.js";

export async function onRequestPost(context) {
  const { request, env } = context;

  if (!env.DB) {
    return Response.json({ ok: false, error: "D1 binding 'DB' (school-db) is not configured" }, { status: 503 });
  }

  const isAuthorized = await verifyAdminToken(request, env);
  if (!isAuthorized) {
    return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const action = body?.action;
  const data = body?.data || {};

  try {
    if (action === "upsert_service") {
      const id = String(data.id || "").trim() || `svc-${Date.now()}`;
      const icon = String(data.icon || "book");
      const category = String(data.category || "academic");
      const roles = JSON.stringify(Array.isArray(data.roles) && data.roles.length ? data.roles : ["student", "teacher", "parent"]);
      const thTitle = String(data.thTitle || "").trim();
      const enTitle = String(data.enTitle || thTitle).trim();
      const thDesc = String(data.thDesc || "").trim();
      const enDesc = String(data.enDesc || thDesc).trim();
      const url = String(data.url || "#").trim();
      const color = /^#[0-9a-fA-F]{3,8}$/.test(String(data.color || "")) ? String(data.color) : "#2563eb";
      const sortOrder = Number.isFinite(Number(data.sortOrder)) ? Number(data.sortOrder) : 99;
      const isActive = data.isActive === 0 || data.isActive === false ? 0 : 1;

      if (!thTitle || !url) {
        return Response.json({ ok: false, error: "Service title and URL are required" }, { status: 400 });
      }

      await env.DB.prepare(
        `INSERT INTO portal_services (id, icon, category, roles, th_title, en_title, th_desc, en_desc, url, color, sort_order, is_active)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           icon = excluded.icon,
           category = excluded.category,
           roles = excluded.roles,
           th_title = excluded.th_title,
           en_title = excluded.en_title,
           th_desc = excluded.th_desc,
           en_desc = excluded.en_desc,
           url = excluded.url,
           color = excluded.color,
           sort_order = excluded.sort_order,
           is_active = excluded.is_active`
      )
        .bind(id, icon, category, roles, thTitle, enTitle, thDesc, enDesc, url, color, sortOrder, isActive)
        .run();

      return Response.json({ ok: true, id });
    }

    if (action === "delete_service") {
      const id = String(data.id || "").trim();
      if (!id) return Response.json({ ok: false, error: "Missing service id" }, { status: 400 });
      await env.DB.prepare("DELETE FROM portal_services WHERE id = ?").bind(id).run();
      return Response.json({ ok: true });
    }

    if (action === "upsert_announcement") {
      const id = String(data.id || "").trim() || `ann-${Date.now()}`;
      const cat = ["urgent", "academic", "activity"].includes(data.cat) ? data.cat : "academic";
      const thDate = String(data.thDate || "").trim() || formatDateLabel("th");
      const enDate = String(data.enDate || "").trim() || formatDateLabel("en");
      const thTitle = String(data.thTitle || "").trim();
      const enTitle = String(data.enTitle || thTitle).trim();
      const thSummary = String(data.thSummary || "").trim();
      const enSummary = String(data.enSummary || thSummary).trim();
      const thBody = String(data.thBody || thSummary).trim();
      const enBody = String(data.enBody || thBody).trim();

      if (!thTitle) {
        return Response.json({ ok: false, error: "Announcement title is required" }, { status: 400 });
      }

      await env.DB.prepare(
        `INSERT INTO portal_announcements (id, cat, th_date, en_date, th_title, en_title, th_summary, en_summary, th_body, en_body)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           cat = excluded.cat,
           th_date = excluded.th_date,
           en_date = excluded.en_date,
           th_title = excluded.th_title,
           en_title = excluded.en_title,
           th_summary = excluded.th_summary,
           en_summary = excluded.en_summary,
           th_body = excluded.th_body,
           en_body = excluded.en_body`
      )
        .bind(id, cat, thDate, enDate, thTitle, enTitle, thSummary, enSummary, thBody, enBody)
        .run();

      return Response.json({ ok: true, id });
    }

    if (action === "delete_announcement") {
      const id = String(data.id || "").trim();
      if (!id) return Response.json({ ok: false, error: "Missing announcement id" }, { status: 400 });
      await env.DB.prepare("DELETE FROM portal_announcements WHERE id = ?").bind(id).run();
      return Response.json({ ok: true });
    }

    if (action === "create_event") {
      const eventDate = String(data.date || "").trim();
      const eventTime = String(data.time || "08:30 - 15:30").trim();
      const thTitle = String(data.th || "").trim();
      const enTitle = String(data.en || thTitle).trim();

      if (!eventDate || !thTitle) {
        return Response.json({ ok: false, error: "Event date and title are required" }, { status: 400 });
      }

      await env.DB.prepare(
        "INSERT INTO portal_events (event_date, event_time, th_title, en_title) VALUES (?, ?, ?, ?)"
      )
        .bind(eventDate, eventTime, thTitle, enTitle)
        .run();

      return Response.json({ ok: true });
    }

    if (action === "delete_event") {
      const id = Number(data.id);
      if (!Number.isFinite(id)) return Response.json({ ok: false, error: "Invalid event id" }, { status: 400 });
      await env.DB.prepare("DELETE FROM portal_events WHERE id = ?").bind(id).run();
      return Response.json({ ok: true });
    }

    if (action === "upsert_settings") {
      const allowedKeys = [
        "schoolNameTh",
        "schoolNameEn",
        "taglineTh",
        "taglineEn",
        "semesterTh",
        "semesterEn",
        "primaryColor",
        "accentColor",
        "logoUrl",
        "contactEmail",
        "contactPhone",
        "contactAddressTh",
        "contactAddressEn",
      ];
      const stmts = [];
      for (const k of allowedKeys) {
        if (k in data) {
          stmts.push(
            env.DB.prepare(
              "INSERT INTO portal_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
            ).bind(k, String(data[k] ?? ""))
          );
        }
      }
      if (stmts.length > 0) {
        await env.DB.batch(stmts);
      }
      return Response.json({ ok: true });
    }

    return Response.json({ ok: false, error: "Unknown action" }, { status: 400 });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}

function formatDateLabel(lang) {
  const now = new Date();
  return now.toLocaleDateString(lang === "th" ? "th-TH" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
