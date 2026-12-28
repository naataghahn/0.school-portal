// Cloudflare Pages Function: POST /api/admin
// Protected CRUD endpoint for school website & portal tables in school-db.
import { getAdminActor } from "../../lib/auth.js";
import { sendLinePushNotification } from "../../lib/line.js";

function convertDriveUrl(url, size = "w1200") {
  if (!url) return "";
  const str = String(url).trim();
  if (str.includes("drive.google.com") || str.includes("docs.google.com")) {
    const match = str.match(/(?:id=|\/d\/)([a-zA-Z0-9_-]{25,45})/);
    if (match && match[1]) {
      return `https://drive.google.com/thumbnail?id=${match[1]}&sz=${size}`;
    }
  }
  return str;
}

async function ensurePortalSchema(db) {
  const ddl = [
    `CREATE TABLE IF NOT EXISTS portal_services (
      id TEXT PRIMARY KEY, icon TEXT NOT NULL, category TEXT NOT NULL, roles TEXT NOT NULL,
      th_title TEXT NOT NULL, en_title TEXT NOT NULL, th_desc TEXT NOT NULL, en_desc TEXT NOT NULL,
      url TEXT NOT NULL, color TEXT NOT NULL DEFAULT '#eab308', sort_order INTEGER NOT NULL DEFAULT 0, is_active INTEGER NOT NULL DEFAULT 1
    )`,
    `CREATE TABLE IF NOT EXISTS portal_announcements (
      id TEXT PRIMARY KEY, cat TEXT NOT NULL, th_date TEXT NOT NULL, en_date TEXT NOT NULL,
      th_title TEXT NOT NULL, en_title TEXT NOT NULL, th_summary TEXT NOT NULL, en_summary TEXT NOT NULL,
      th_body TEXT NOT NULL, en_body TEXT NOT NULL, cover_image TEXT NOT NULL DEFAULT '',
      gallery_json TEXT NOT NULL DEFAULT '[]', created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS portal_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT, event_date TEXT NOT NULL, event_time TEXT NOT NULL,
      th_title TEXT NOT NULL, en_title TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS portal_settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)`,
    `CREATE TABLE IF NOT EXISTS portal_slides (
      id TEXT PRIMARY KEY, image_url TEXT NOT NULL, th_title TEXT NOT NULL, en_title TEXT NOT NULL,
      th_subtitle TEXT NOT NULL, en_subtitle TEXT NOT NULL, cta_label_th TEXT NOT NULL DEFAULT 'เข้าสู่ระบบบริการ',
      cta_label_en TEXT NOT NULL DEFAULT 'Online Services', cta_target TEXT NOT NULL DEFAULT 'portal',
      sort_order INTEGER NOT NULL DEFAULT 0, is_active INTEGER NOT NULL DEFAULT 1
    )`,
    `CREATE TABLE IF NOT EXISTS portal_gallery (
      id TEXT PRIMARY KEY, album TEXT NOT NULL, image_url TEXT NOT NULL, th_caption TEXT NOT NULL,
      en_caption TEXT NOT NULL, event_date TEXT NOT NULL DEFAULT '', sort_order INTEGER NOT NULL DEFAULT 0
    )`,
    `CREATE TABLE IF NOT EXISTS portal_staff_extra (
      id TEXT PRIMARY KEY, group_name TEXT NOT NULL DEFAULT 'คณะกรรมการสถานศึกษา',
      name TEXT NOT NULL, position TEXT NOT NULL, department TEXT NOT NULL DEFAULT '',
      photo_url TEXT NOT NULL DEFAULT '', sort_order INTEGER NOT NULL DEFAULT 0
    )`,
    `CREATE TABLE IF NOT EXISTS portal_admissions (
      id TEXT PRIMARY KEY, student_name TEXT NOT NULL, birth_date TEXT NOT NULL DEFAULT '',
      level TEXT NOT NULL, parent_name TEXT NOT NULL, parent_phone TEXT NOT NULL,
      note TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'รอตรวจสอบ',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS portal_documents (
      id TEXT PRIMARY KEY, category TEXT NOT NULL DEFAULT 'เอกสารทั่วไป', ita_code TEXT NOT NULL DEFAULT '',
      title TEXT NOT NULL, description TEXT NOT NULL DEFAULT '', file_url TEXT NOT NULL,
      doc_date TEXT NOT NULL DEFAULT '', sort_order INTEGER NOT NULL DEFAULT 0
    )`,
    `CREATE TABLE IF NOT EXISTS portal_feedback (
      id TEXT PRIMARY KEY, topic_type TEXT NOT NULL DEFAULT 'ข้อเสนอแนะ',
      sender_name TEXT NOT NULL DEFAULT 'ไม่ประสงค์ออกนาม', contact TEXT NOT NULL DEFAULT '',
      subject TEXT NOT NULL, message TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'รับเรื่องแล้ว',
      reply_note TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS portal_menus (
      id TEXT PRIMARY KEY, parent_id TEXT NOT NULL DEFAULT '',
      th_label TEXT NOT NULL, en_label TEXT NOT NULL DEFAULT '',
      url TEXT NOT NULL, target_blank INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0, is_active INTEGER NOT NULL DEFAULT 1
    )`,
    `CREATE TABLE IF NOT EXISTS portal_teacher_sites (
      id TEXT PRIMARY KEY, teacher_name TEXT NOT NULL, position TEXT NOT NULL DEFAULT '',
      department TEXT NOT NULL DEFAULT 'กลุ่มสาระทั่วไป', site_type TEXT NOT NULL DEFAULT 'เว็บไซต์/สื่อการสอน',
      title TEXT NOT NULL, description TEXT NOT NULL DEFAULT '', url TEXT NOT NULL,
      photo_url TEXT NOT NULL DEFAULT '', sort_order INTEGER NOT NULL DEFAULT 0, is_active INTEGER NOT NULL DEFAULT 1
    )`,
    `CREATE TABLE IF NOT EXISTS portal_audit_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      actor_id TEXT NOT NULL DEFAULT '',
      actor_name TEXT NOT NULL DEFAULT '',
      action TEXT NOT NULL,
      target_id TEXT NOT NULL DEFAULT '',
      summary TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS portal_awards (
      id TEXT PRIMARY KEY, academic_year TEXT NOT NULL DEFAULT '2569',
      category TEXT NOT NULL DEFAULT 'วิชาการ', level TEXT NOT NULL DEFAULT 'ระดับเขตพื้นที่',
      title TEXT NOT NULL, recipient TEXT NOT NULL DEFAULT '', description TEXT NOT NULL DEFAULT '',
      image_url TEXT NOT NULL DEFAULT '', award_date TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0, is_active INTEGER NOT NULL DEFAULT 1
    )`,
    `CREATE TABLE IF NOT EXISTS portal_videos (
      id TEXT PRIMARY KEY, category TEXT NOT NULL DEFAULT 'กิจกรรมโรงเรียน',
      title TEXT NOT NULL, youtube_url TEXT NOT NULL, description TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0, is_active INTEGER NOT NULL DEFAULT 1
    )`,
    `CREATE TABLE IF NOT EXISTS portal_stats_daily (
      stat_date TEXT PRIMARY KEY, views INTEGER NOT NULL DEFAULT 0
    )`,
  ];
  for (const sql of ddl) {
    await db.prepare(sql).run();
  }
  const alters = [
    "ALTER TABLE portal_services ADD COLUMN color TEXT NOT NULL DEFAULT '#eab308'",
    "ALTER TABLE portal_announcements ADD COLUMN cover_image TEXT NOT NULL DEFAULT ''",
    "ALTER TABLE portal_announcements ADD COLUMN gallery_json TEXT NOT NULL DEFAULT '[]'",
    "ALTER TABLE portal_announcements ADD COLUMN is_pinned INTEGER NOT NULL DEFAULT 0",
    "ALTER TABLE portal_announcements ADD COLUMN is_active INTEGER NOT NULL DEFAULT 1",
    "ALTER TABLE portal_announcements ADD COLUMN video_url TEXT NOT NULL DEFAULT ''",
    "ALTER TABLE portal_announcements ADD COLUMN attachment_url TEXT NOT NULL DEFAULT ''",
    "ALTER TABLE portal_announcements ADD COLUMN submitted_by TEXT NOT NULL DEFAULT ''",
    "ALTER TABLE portal_teacher_sites ADD COLUMN owner_teacher_id TEXT NOT NULL DEFAULT ''",
    "ALTER TABLE portal_documents ADD COLUMN download_count INTEGER NOT NULL DEFAULT 0",
  ];
  for (const sql of alters) {
    try {
      await db.prepare(sql).run();
    } catch {
      // Column already exists
    }
  }
}

async function writeAuditLog(db, actor, action, targetId = "", summary = "") {
  try {
    await db
      .prepare(
        "INSERT INTO portal_audit_logs (actor_id, actor_name, action, target_id, summary) VALUES (?, ?, ?, ?, ?)"
      )
      .bind(
        String(actor?.teacherId || ""),
        String(actor?.name || "Admin"),
        String(action || ""),
        String(targetId || ""),
        String(summary || "").slice(0, 240)
      )
      .run();
  } catch {
    // Non-fatal
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;

  if (!env.DB) {
    return Response.json({ ok: false, error: "D1 binding 'DB' (school-db) is not configured" }, { status: 503 });
  }

  const actor = await getAdminActor(request, env);
  if (!actor) {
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
    await ensurePortalSchema(env.DB);

    if (action === "get_dashboard_meta") {
      const thNow = new Date(Date.now() + 7 * 3600 * 1000);
      const todayIso = `${thNow.getUTCFullYear()}-${String(thNow.getUTCMonth() + 1).padStart(2, "0")}-${String(thNow.getUTCDate()).padStart(2, "0")}`;
      const monthPrefix = todayIso.slice(0, 7);

      const [admRows, fbRows, auditRows, todayViewRow, monthViewRow, totalViewRow, docDlRow] = await Promise.all([
        env.DB.prepare("SELECT status, COUNT(*) as cnt FROM portal_admissions GROUP BY status").all(),
        env.DB.prepare("SELECT status, COUNT(*) as cnt FROM portal_feedback GROUP BY status").all(),
        env.DB.prepare(
          "SELECT id, actor_id, actor_name, action, target_id, summary, created_at FROM portal_audit_logs ORDER BY id DESC LIMIT 30"
        ).all(),
        env.DB.prepare("SELECT views FROM portal_stats_daily WHERE stat_date = ?").bind(todayIso).first(),
        env.DB.prepare("SELECT SUM(views) as s FROM portal_stats_daily WHERE stat_date LIKE ?").bind(`${monthPrefix}%`).first(),
        env.DB.prepare("SELECT SUM(views) as s FROM portal_stats_daily").first(),
        env.DB.prepare("SELECT SUM(COALESCE(download_count, 0)) as s FROM portal_documents").first(),
      ]);
      let totalAdmissions = 0;
      let pendingAdmissions = 0;
      for (const r of admRows?.results || []) {
        const c = Number(r.cnt || 0);
        totalAdmissions += c;
        if (r.status === "รอตรวจสอบ") pendingAdmissions += c;
      }
      let totalFeedback = 0;
      let pendingFeedback = 0;
      for (const r of fbRows?.results || []) {
        const c = Number(r.cnt || 0);
        totalFeedback += c;
        if (r.status === "รับเรื่องแล้ว" || r.status === "กำลังดำเนินการ") pendingFeedback += c;
      }
      return Response.json({
        ok: true,
        pendingAdmissions,
        totalAdmissions,
        pendingFeedback,
        totalFeedback,
        todayViews: Number(todayViewRow?.views || 0),
        monthViews: Number(monthViewRow?.s || 0),
        totalViews: Number(totalViewRow?.s || 0),
        totalDocDownloads: Number(docDlRow?.s || 0),
        auditLogs: auditRows?.results || [],
      });
    }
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
      const color = /^#[0-9a-fA-F]{3,8}$/.test(String(data.color || "")) ? String(data.color) : "#eab308";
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

      await writeAuditLog(env.DB, actor, "upsert_service", id, `บันทึกระบบบริการ: ${thTitle}`);
      return Response.json({ ok: true, id });
    }

    if (action === "delete_service") {
      const id = String(data.id || "").trim();
      if (!id) return Response.json({ ok: false, error: "Missing service id" }, { status: 400 });
      await env.DB.prepare("DELETE FROM portal_services WHERE id = ?").bind(id).run();
      await writeAuditLog(env.DB, actor, "delete_service", id, "ลบระบบบริการ");
      return Response.json({ ok: true });
    }

    if (action === "toggle_service_active") {
      const id = String(data.id || "").trim();
      const isActive = data.isActive === 0 || data.isActive === false ? 0 : 1;
      if (!id) return Response.json({ ok: false, error: "Missing service id" }, { status: 400 });
      await env.DB.prepare("UPDATE portal_services SET is_active = ? WHERE id = ?").bind(isActive, id).run();
      await writeAuditLog(env.DB, actor, "toggle_service_active", id, isActive ? "แสดงระบบบริการ" : "ซ่อนระบบบริการ");
      return Response.json({ ok: true });
    }

    if (action === "reorder_services") {
      const items = Array.isArray(data.order) ? data.order : [];
      const stmts = items
        .filter((it) => it && it.id)
        .map((it, idx) =>
          env.DB.prepare("UPDATE portal_services SET sort_order = ? WHERE id = ?").bind(Number(it.sortOrder ?? idx + 1), String(it.id))
        );
      if (stmts.length > 0) await env.DB.batch(stmts);
      await writeAuditLog(env.DB, actor, "reorder_services", "", `จัดเรียงระบบบริการ (${stmts.length} รายการ)`);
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
      const coverImage = convertDriveUrl(data.coverImage || "", "w1200");
      const isPinned = data.isPinned === 1 || data.isPinned === true || data.isPinned === "1" ? 1 : 0;
      const isActive = data.isActive === 0 || data.isActive === false || data.isActive === "0" ? 0 : 1;
      const videoUrl = String(data.videoUrl || "").trim();
      const attachmentUrl = String(data.attachmentUrl || "").trim();
      const rawGallery = Array.isArray(data.gallery)
        ? data.gallery
        : String(data.gallery || "")
            .split(/\r?\n|,/)
            .map((s) => s.trim())
            .filter(Boolean);
      const galleryJson = JSON.stringify(rawGallery.map((u) => convertDriveUrl(u, "w1000")));

      if (!thTitle) {
        return Response.json({ ok: false, error: "Announcement title is required" }, { status: 400 });
      }

      await env.DB.prepare(
        `INSERT INTO portal_announcements (id, cat, th_date, en_date, th_title, en_title, th_summary, en_summary, th_body, en_body, cover_image, gallery_json, is_pinned, is_active, video_url, attachment_url)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           cat = excluded.cat,
           th_date = excluded.th_date,
           en_date = excluded.en_date,
           th_title = excluded.th_title,
           en_title = excluded.en_title,
           th_summary = excluded.th_summary,
           en_summary = excluded.en_summary,
           th_body = excluded.th_body,
           en_body = excluded.en_body,
           cover_image = excluded.cover_image,
           gallery_json = excluded.gallery_json,
           is_pinned = excluded.is_pinned,
           is_active = excluded.is_active,
           video_url = excluded.video_url,
           attachment_url = excluded.attachment_url`
      )
        .bind(id, cat, thDate, enDate, thTitle, enTitle, thSummary, enSummary, thBody, enBody, coverImage, galleryJson, isPinned, isActive, videoUrl, attachmentUrl)
        .run();

      await writeAuditLog(env.DB, actor, "upsert_announcement", id, `${isActive ? "เผยแพร่" : "ฉบับร่าง"}ข่าว: ${thTitle}`);
      return Response.json({ ok: true, id });
    }

    if (action === "toggle_announcement_active") {
      const id = String(data.id || "").trim();
      const isActive = data.isActive === 0 || data.isActive === false ? 0 : 1;
      if (!id) return Response.json({ ok: false, error: "Missing announcement id" }, { status: 400 });
      await env.DB.prepare("UPDATE portal_announcements SET is_active = ? WHERE id = ?").bind(isActive, id).run();
      await writeAuditLog(env.DB, actor, "toggle_announcement_active", id, isActive ? "เผยแพร่ข่าว" : "ซ่อนข่าว (ฉบับร่าง)");
      return Response.json({ ok: true });
    }

    if (action === "toggle_announcement_pin") {
      const id = String(data.id || "").trim();
      const isPinned = data.isPinned === 1 || data.isPinned === true ? 1 : 0;
      if (!id) return Response.json({ ok: false, error: "Missing announcement id" }, { status: 400 });
      await env.DB.prepare("UPDATE portal_announcements SET is_pinned = ? WHERE id = ?").bind(isPinned, id).run();
      await writeAuditLog(env.DB, actor, "toggle_announcement_pin", id, isPinned ? "ปักหมุดข่าวเด่น" : "เลิกปักหมุดข่าว");
      return Response.json({ ok: true });
    }

    if (action === "delete_announcement") {
      const id = String(data.id || "").trim();
      if (!id) return Response.json({ ok: false, error: "Missing announcement id" }, { status: 400 });
      await env.DB.prepare("DELETE FROM portal_announcements WHERE id = ?").bind(id).run();
      await writeAuditLog(env.DB, actor, "delete_announcement", id, "ลบข่าวประชาสัมพันธ์");
      return Response.json({ ok: true });
    }

    if (action === "upsert_slide") {
      const id = String(data.id || "").trim() || `slide-${Date.now()}`;
      const imageUrl = convertDriveUrl(data.imageUrl || "", "w1600");
      const thTitle = String(data.thTitle || "").trim();
      const enTitle = String(data.enTitle || thTitle).trim();
      const thSubtitle = String(data.thSubtitle || "").trim();
      const enSubtitle = String(data.enSubtitle || thSubtitle).trim();
      const ctaLabelTh = String(data.ctaLabelTh || "ระบบบริการออนไลน์").trim();
      const ctaLabelEn = String(data.ctaLabelEn || "Online Services").trim();
      const ctaTarget = String(data.ctaTarget || "portal").trim();
      const sortOrder = Number.isFinite(Number(data.sortOrder)) ? Number(data.sortOrder) : 1;
      const isActive = data.isActive === 0 || data.isActive === false ? 0 : 1;

      if (!imageUrl || !thTitle) {
        return Response.json({ ok: false, error: "Slide image URL and title are required" }, { status: 400 });
      }

      await env.DB.prepare(
        `INSERT INTO portal_slides (id, image_url, th_title, en_title, th_subtitle, en_subtitle, cta_label_th, cta_label_en, cta_target, sort_order, is_active)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           image_url = excluded.image_url,
           th_title = excluded.th_title,
           en_title = excluded.en_title,
           th_subtitle = excluded.th_subtitle,
           en_subtitle = excluded.en_subtitle,
           cta_label_th = excluded.cta_label_th,
           cta_label_en = excluded.cta_label_en,
           cta_target = excluded.cta_target,
           sort_order = excluded.sort_order,
           is_active = excluded.is_active`
      )
        .bind(id, imageUrl, thTitle, enTitle, thSubtitle, enSubtitle, ctaLabelTh, ctaLabelEn, ctaTarget, sortOrder, isActive)
        .run();

      await writeAuditLog(env.DB, actor, "upsert_slide", id, `บันทึกสไลด์: ${thTitle}`);
      return Response.json({ ok: true, id });
    }

    if (action === "delete_slide") {
      const id = String(data.id || "").trim();
      if (!id) return Response.json({ ok: false, error: "Missing slide id" }, { status: 400 });
      await env.DB.prepare("DELETE FROM portal_slides WHERE id = ?").bind(id).run();
      await writeAuditLog(env.DB, actor, "delete_slide", id, "ลบสไลด์หน้าแรก");
      return Response.json({ ok: true });
    }

    if (action === "toggle_slide_active") {
      const id = String(data.id || "").trim();
      const isActive = data.isActive === 0 || data.isActive === false ? 0 : 1;
      if (!id) return Response.json({ ok: false, error: "Missing slide id" }, { status: 400 });
      await env.DB.prepare("UPDATE portal_slides SET is_active = ? WHERE id = ?").bind(isActive, id).run();
      await writeAuditLog(env.DB, actor, "toggle_slide_active", id, isActive ? "แสดงสไลด์" : "ซ่อนสไลด์");
      return Response.json({ ok: true });
    }

    if (action === "reorder_slides") {
      const items = Array.isArray(data.order) ? data.order : [];
      const stmts = items
        .filter((it) => it && it.id)
        .map((it, idx) =>
          env.DB.prepare("UPDATE portal_slides SET sort_order = ? WHERE id = ?").bind(Number(it.sortOrder ?? idx + 1), String(it.id))
        );
      if (stmts.length > 0) await env.DB.batch(stmts);
      await writeAuditLog(env.DB, actor, "reorder_slides", "", `จัดเรียงสไลด์ (${stmts.length} รายการ)`);
      return Response.json({ ok: true });
    }

    if (action === "upsert_gallery") {
      const id = String(data.id || "").trim() || `gal-${Date.now()}`;
      const album = String(data.album || "กิจกรรม").trim();
      const imageUrl = convertDriveUrl(data.imageUrl || "", "w1200");
      const thCaption = String(data.thCaption || "").trim();
      const enCaption = String(data.enCaption || thCaption).trim();
      const eventDate = String(data.eventDate || "").trim();
      const sortOrder = Number.isFinite(Number(data.sortOrder)) ? Number(data.sortOrder) : 1;

      if (!imageUrl || !thCaption) {
        return Response.json({ ok: false, error: "Gallery image URL and caption are required" }, { status: 400 });
      }

      await env.DB.prepare(
        `INSERT INTO portal_gallery (id, album, image_url, th_caption, en_caption, event_date, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           album = excluded.album,
           image_url = excluded.image_url,
           th_caption = excluded.th_caption,
           en_caption = excluded.en_caption,
           event_date = excluded.event_date,
           sort_order = excluded.sort_order`
      )
        .bind(id, album, imageUrl, thCaption, enCaption, eventDate, sortOrder)
        .run();

      await writeAuditLog(env.DB, actor, "upsert_gallery", id, `บันทึกภาพคลังกิจกรรม: ${thCaption}`);
      return Response.json({ ok: true, id });
    }

    if (action === "delete_gallery") {
      const id = String(data.id || "").trim();
      if (!id) return Response.json({ ok: false, error: "Missing gallery id" }, { status: 400 });
      await env.DB.prepare("DELETE FROM portal_gallery WHERE id = ?").bind(id).run();
      await writeAuditLog(env.DB, actor, "delete_gallery", id, "ลบภาพกิจกรรม");
      return Response.json({ ok: true });
    }

    if (action === "reorder_gallery") {
      const items = Array.isArray(data.order) ? data.order : [];
      const stmts = items
        .filter((it) => it && it.id)
        .map((it, idx) =>
          env.DB.prepare("UPDATE portal_gallery SET sort_order = ? WHERE id = ?").bind(Number(it.sortOrder ?? idx + 1), String(it.id))
        );
      if (stmts.length > 0) await env.DB.batch(stmts);
      await writeAuditLog(env.DB, actor, "reorder_gallery", "", `จัดเรียงคลังภาพ (${stmts.length} รายการ)`);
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

      await writeAuditLog(env.DB, actor, "create_event", eventDate, `เพิ่มกิจกรรมปฏิทิน: ${thTitle}`);
      return Response.json({ ok: true });
    }

    if (action === "delete_event") {
      const id = Number(data.id);
      if (!Number.isFinite(id)) return Response.json({ ok: false, error: "Invalid event id" }, { status: 400 });
      await env.DB.prepare("DELETE FROM portal_events WHERE id = ?").bind(id).run();
      await writeAuditLog(env.DB, actor, "delete_event", String(id), "ลบกิจกรรมปฏิทิน");
      return Response.json({ ok: true });
    }

    if (action === "upsert_staff_extra") {
      const id = String(data.id || "").trim() || `ext-${Date.now()}`;
      const groupName = String(data.groupName || "คณะกรรมการสถานศึกษา").trim();
      const name = String(data.name || "").trim();
      const position = String(data.position || "").trim();
      const department = String(data.department || "").trim();
      const photoUrl = convertDriveUrl(data.photoUrl || "", "w500");
      const sortOrder = Number.isFinite(Number(data.sortOrder)) ? Number(data.sortOrder) : 1;

      if (!name || !position) {
        return Response.json({ ok: false, error: "กรุณากรอกชื่อและตำแหน่ง" }, { status: 400 });
      }

      await env.DB.prepare(
        `INSERT INTO portal_staff_extra (id, group_name, name, position, department, photo_url, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           group_name = excluded.group_name,
           name = excluded.name,
           position = excluded.position,
           department = excluded.department,
           photo_url = excluded.photo_url,
           sort_order = excluded.sort_order`
      )
        .bind(id, groupName, name, position, department, photoUrl, sortOrder)
        .run();

      return Response.json({ ok: true, id });
    }

    if (action === "delete_staff_extra") {
      const id = String(data.id || "").trim();
      if (!id) return Response.json({ ok: false, error: "Missing staff id" }, { status: 400 });
      await env.DB.prepare("DELETE FROM portal_staff_extra WHERE id = ?").bind(id).run();
      return Response.json({ ok: true });
    }

    if (action === "list_admissions") {
      const { results } = await env.DB.prepare(
        "SELECT id, student_name, birth_date, level, parent_name, parent_phone, note, status, created_at FROM portal_admissions ORDER BY created_at DESC LIMIT 200"
      ).all();
      return Response.json({ ok: true, admissions: results || [] });
    }

    if (action === "update_admission_status") {
      const id = String(data.id || "").trim();
      const status = String(data.status || "รอตรวจสอบ").trim();
      if (!id) return Response.json({ ok: false, error: "Missing admission id" }, { status: 400 });
      await env.DB.prepare("UPDATE portal_admissions SET status = ? WHERE id = ?").bind(status, id).run();
      await writeAuditLog(env.DB, actor, "update_admission_status", id, `ปรับสถานะใบสมัครเป็น: ${status}`);
      return Response.json({ ok: true });
    }

    if (action === "delete_admission") {
      const id = String(data.id || "").trim();
      if (!id) return Response.json({ ok: false, error: "Missing admission id" }, { status: 400 });
      await env.DB.prepare("DELETE FROM portal_admissions WHERE id = ?").bind(id).run();
      await writeAuditLog(env.DB, actor, "delete_admission", id, "ลบใบสมัครเรียน");
      return Response.json({ ok: true });
    }

    if (action === "upsert_document") {
      const id = String(data.id || "").trim() || `doc-${Date.now()}`;
      const category = String(data.category || "เอกสารทั่วไป").trim();
      const itaCode = String(data.itaCode || "").trim().toUpperCase();
      const title = String(data.title || "").trim();
      const description = String(data.description || "").trim();
      const fileUrl = String(data.fileUrl || "").trim();
      const docDate = String(data.docDate || "").trim();
      const sortOrder = Number.isFinite(Number(data.sortOrder)) ? Number(data.sortOrder) : 1;

      if (!title || !fileUrl) {
        return Response.json({ ok: false, error: "กรุณากรอกชื่อเอกสารและลิงก์ไฟล์" }, { status: 400 });
      }

      await env.DB.prepare(
        `INSERT INTO portal_documents (id, category, ita_code, title, description, file_url, doc_date, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           category = excluded.category,
           ita_code = excluded.ita_code,
           title = excluded.title,
           description = excluded.description,
           file_url = excluded.file_url,
           doc_date = excluded.doc_date,
           sort_order = excluded.sort_order`
      )
        .bind(id, category, itaCode, title, description, fileUrl, docDate, sortOrder)
        .run();

      return Response.json({ ok: true, id });
    }

    if (action === "delete_document") {
      const id = String(data.id || "").trim();
      if (!id) return Response.json({ ok: false, error: "Missing document id" }, { status: 400 });
      await env.DB.prepare("DELETE FROM portal_documents WHERE id = ?").bind(id).run();
      await writeAuditLog(env.DB, actor, "delete_document", id, "ลบเอกสาร / ข้อมูล ITA");
      return Response.json({ ok: true });
    }

    if (action === "reorder_documents") {
      const items = Array.isArray(data.order) ? data.order : [];
      const stmts = items
        .filter((it) => it && it.id)
        .map((it, idx) =>
          env.DB.prepare("UPDATE portal_documents SET sort_order = ? WHERE id = ?").bind(Number(it.sortOrder ?? idx + 1), String(it.id))
        );
      if (stmts.length > 0) await env.DB.batch(stmts);
      await writeAuditLog(env.DB, actor, "reorder_documents", "", `จัดเรียงเอกสาร (${stmts.length} รายการ)`);
      return Response.json({ ok: true });
    }

    if (action === "list_feedback") {
      const { results } = await env.DB.prepare(
        "SELECT id, topic_type, sender_name, contact, subject, message, status, reply_note, created_at FROM portal_feedback ORDER BY created_at DESC LIMIT 200"
      ).all();
      return Response.json({ ok: true, feedback: results || [] });
    }

    if (action === "update_feedback") {
      const id = String(data.id || "").trim();
      const status = String(data.status || "รับเรื่องแล้ว").trim();
      const replyNote = String(data.replyNote || "").trim();
      if (!id) return Response.json({ ok: false, error: "Missing feedback id" }, { status: 400 });
      await env.DB.prepare("UPDATE portal_feedback SET status = ?, reply_note = ? WHERE id = ?")
        .bind(status, replyNote, id)
        .run();
      await writeAuditLog(env.DB, actor, "update_feedback", id, `ตอบกลับสายตรง ผอ. (${status})`);
      return Response.json({ ok: true });
    }

    if (action === "delete_feedback") {
      const id = String(data.id || "").trim();
      if (!id) return Response.json({ ok: false, error: "Missing feedback id" }, { status: 400 });
      await env.DB.prepare("DELETE FROM portal_feedback WHERE id = ?").bind(id).run();
      await writeAuditLog(env.DB, actor, "delete_feedback", id, "ลบเรื่องสายตรง ผอ.");
      return Response.json({ ok: true });
    }

    if (action === "upsert_menu") {
      const id = String(data.id || "").trim() || `menu-${Date.now()}`;
      const parentId = String(data.parentId || "").trim();
      if (parentId && parentId === id) {
        return Response.json({ ok: false, error: "เมนูไม่สามารถเป็นเมนูย่อยของตัวเองได้" }, { status: 400 });
      }
      const thLabel = String(data.thLabel || "").trim();
      const enLabel = String(data.enLabel || thLabel).trim();
      const url = String(data.url || "#").trim();
      const targetBlank = data.targetBlank === 1 || data.targetBlank === true || data.targetBlank === "1" ? 1 : 0;
      const sortOrder = Number.isFinite(Number(data.sortOrder)) ? Number(data.sortOrder) : 1;
      const isActive = data.isActive === 0 || data.isActive === false || data.isActive === "0" ? 0 : 1;

      if (!thLabel || !url) {
        return Response.json({ ok: false, error: "กรุณากรอกชื่อเมนูและลิงก์" }, { status: 400 });
      }

      await env.DB.prepare(
        `INSERT INTO portal_menus (id, parent_id, th_label, en_label, url, target_blank, sort_order, is_active)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           parent_id = excluded.parent_id,
           th_label = excluded.th_label,
           en_label = excluded.en_label,
           url = excluded.url,
           target_blank = excluded.target_blank,
           sort_order = excluded.sort_order,
           is_active = excluded.is_active`
      )
        .bind(id, parentId, thLabel, enLabel, url, targetBlank, sortOrder, isActive)
        .run();

      await writeAuditLog(env.DB, actor, "upsert_menu", id, `บันทึกเมนู: ${thLabel}`);
      return Response.json({ ok: true, id });
    }

    if (action === "delete_menu") {
      const id = String(data.id || "").trim();
      if (!id) return Response.json({ ok: false, error: "Missing menu id" }, { status: 400 });
      await env.DB.batch([
        env.DB.prepare("DELETE FROM portal_menus WHERE parent_id = ?").bind(id),
        env.DB.prepare("DELETE FROM portal_menus WHERE id = ?").bind(id),
      ]);
      await writeAuditLog(env.DB, actor, "delete_menu", id, "ลบเมนู");
      return Response.json({ ok: true });
    }

    if (action === "toggle_menu_active") {
      const id = String(data.id || "").trim();
      const isActive = data.isActive === 0 || data.isActive === false ? 0 : 1;
      if (!id) return Response.json({ ok: false, error: "Missing menu id" }, { status: 400 });
      await env.DB.prepare("UPDATE portal_menus SET is_active = ? WHERE id = ?").bind(isActive, id).run();
      await writeAuditLog(env.DB, actor, "toggle_menu_active", id, isActive ? "แสดงเมนู" : "ซ่อนเมนู");
      return Response.json({ ok: true });
    }

    if (action === "reorder_menus") {
      const items = Array.isArray(data.order) ? data.order : [];
      const stmts = items
        .filter((it) => it && it.id)
        .map((it, idx) =>
          env.DB.prepare("UPDATE portal_menus SET sort_order = ? WHERE id = ?").bind(Number(it.sortOrder ?? idx + 1), String(it.id))
        );
      if (stmts.length > 0) await env.DB.batch(stmts);
      await writeAuditLog(env.DB, actor, "reorder_menus", "", `จัดเรียงเมนู (${stmts.length} รายการ)`);
      return Response.json({ ok: true });
    }

    if (action === "seed_default_menus") {
      const defaults = [
        ["m-home", "", "หน้าแรก", "Home", "/", 0, 1, 1],
        ["m-about", "", "เกี่ยวกับโรงเรียน", "About", "/about", 0, 2, 1],
        ["m-news", "", "ข่าวและแกลเลอรี", "News & Gallery", "/news", 0, 3, 1],
        ["m-staff", "", "บุคลากร", "Staff", "/staff", 0, 4, 1],
        ["m-teachers", "", "เว็บครู & สื่อการสอน", "Teacher Sites", "/teachers", 0, 5, 1],
        ["m-awards", "", "รางวัล & ผลงาน", "Awards", "/awards", 0, 6, 1],
        ["m-docs", "", "เอกสาร & ITA", "Docs & ITA", "/docs", 0, 7, 1],
        ["m-portal", "", "ระบบบริการ", "Services Portal", "/portal", 0, 8, 1],
        ["m-contact", "", "ติดต่อเรา", "Contact", "/contact", 0, 9, 1],
      ];
      const stmts = defaults.map((d) =>
        env.DB.prepare(
          `INSERT OR IGNORE INTO portal_menus (id, parent_id, th_label, en_label, url, target_blank, sort_order, is_active)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
        ).bind(...d)
      );
      await env.DB.batch(stmts);
      await writeAuditLog(env.DB, actor, "seed_default_menus", "menus", "นำเข้าเมนูมาตรฐาน");
      return Response.json({ ok: true });
    }

    if (action === "migrate_wtn_data") {
      const settingsEntries = [
        ["schoolNameTh", "โรงเรียนวัฒนศึกษา"],
        ["schoolNameEn", "Wattanasuksa School"],
        ["taglineTh", "อำเภอพาน จังหวัดเชียงราย • 公立中华学校"],
        ["taglineEn", "Phan, Chiang Rai • 公立中华学校"],
        ["heroMottoTh", "จรรยาดี มีวินัย ใฝ่ศึกษา พัฒนาสังคม"],
        ["heroMottoEn", "Good Conduct, Discipline, Lifelong Learning, Community Development"],
        ["statFounded", "2491"],
        ["historyTh", "พ.ศ. 2491 ก่อตั้งโดยคณะพ่อค้าชาวจีนตลาดอำเภอพาน ในชื่อโรงเรียนจงหัว (中国教学) เปิดสอน ป.1–ป.4 โดยมีภาษาจีนกลางเป็นวิชาเลือก\nพ.ศ. 2497 เปลี่ยนชื่อเป็นโรงเรียนวัฒนศึกษา\nพ.ศ. 2521 ขยายชั้นเรียนถึง ป.6 และมีภาษาอังกฤษเป็นวิชาเลือก\nปัจจุบัน เปิดสอนระดับชั้น ป.1 – ม.3 เน้นการสอนภาษาจีน มีอาคารเรียน 6 หลัง พร้อมอาคารศูนย์การเรียนรู้และศูนย์วัฒนธรรมภาษาจีน"],
        ["visionTh", "1. พัฒนางานวิชาการ\n2. สร้างสรรค์สังคมแห่งการเรียนรู้ควบคู่เทคโนโลยี\n3. ส่งเสริมความมีระเบียบวินัย คุณธรรม จริยธรรม\n4. มีการจัดการอย่างเป็นระบบโดยการมีส่วนร่วมของทุกฝ่าย\n5. รักษ์ความเป็นประชาธิปไตย\n6. จัดการศึกษาที่เน้นการสอนภาษาจีน"],
        ["missionTh", "1. ส่งเสริมผู้เรียนให้มีทักษะชีวิตตามที่หลักสูตรกำหนด\n2. พัฒนาการจัดการเรียนรู้ให้ผู้เรียนกล้าพูดกล้าแสดงออก คิดเป็น ทำเป็น แก้ปัญหาได้มีความคิดสร้างสรรค์\n3. ส่งเสริมผู้เรียนให้มีคุณธรรม จริยธรรมและค่านิยมที่พึงประสงค์\n4. ส่งเสริมให้ผู้เรียนมีทักษะการใช้ภาษาต่างประเทศในการสื่อสารได้อย่างเหมาะสม\n5. พัฒนากระบวนการบริหารและการจัดการศึกษาที่เป็นระบบอย่างมีคุณภาพ\n6. ส่งเสริมให้ครูผู้สอนพัฒนากระบวนการจัดการเรียนรู้ที่เน้นผู้เรียนเป็นสำคัญ"],
        ["principalNameTh", "นางอรทัย ชุมพลกุล"],
        ["principalTitleTh", "ผู้อำนวยการโรงเรียนวัฒนศึกษา"],
        ["contactAddressTh", "1221 หมู่ที่ 12 ถนนพหลโยธิน ตำบลเมืองพาน อำเภอพาน จังหวัดเชียงราย 57120"],
        ["contactPhone", "053-721266"],
        ["contactEmail", "office@wtn.ac.th"],
        ["facebookUrl", "https://www.facebook.com/WattanasuksaOfficials"],
        ["youtubeUrl", "https://www.youtube.com/channel/UCJx5m3xT_7IFmWSRijkXAug"],
        ["admissionsBannerEnabled", "1"],
        ["admissionsBannerTitle", "เปิดรับสมัครนักเรียนใหม่ ระดับ ป.1 – ม.3 (เน้นภาษาจีน)"],
        ["admissionsBannerSub", "สมัครด้วยตนเองได้ที่ห้องธุรการ หรือกรอกใบสมัครออนไลน์ตลอด 24 ชม. • โทร. 053-721266"],
        ["programsJson", "📘 | ประถมศึกษาตอนต้น (ป.1–ป.3) | ปูพื้นฐานวิชาหลักควบคู่ภาษาจีนกลางโดยครูเจ้าของภาษา และทักษะการใช้ชีวิต\n🧪 | ประถมศึกษาตอนปลาย (ป.4–ป.6) | พัฒนาการคิดวิเคราะห์ ภาษาอังกฤษ–จีน วิทยาศาสตร์ และเทคโนโลยีดิจิทัล\n🎓 | มัธยมศึกษาตอนต้น (ม.1–ม.3) | เรียนรู้เชิงรุก (Active Learning) โครงงานนวัตกรรม และการสื่อสารภาษาต่างประเทศ\n🇨🇳 | เอกลักษณ์ภาษาจีน | เน้นการทักทายและการสื่อสารภาษาจีนขั้นพื้นฐาน พร้อมอาคารศูนย์วัฒนธรรมภาษาจีน"],
        ["seoDescription", "โรงเรียนวัฒนศึกษา (Wattanasuksa School) อ.พาน จ.เชียงราย เปิดสอน ป.1–ม.3 เน้นภาษาจีน จรรยาดี มีวินัย ใฝ่ศึกษา พัฒนาสังคม"],
      ];

      const stmts = settingsEntries.map(([k, v]) =>
        env.DB.prepare(
          "INSERT INTO portal_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
        ).bind(k, v)
      );

      // Foundation & school executive board
      const execs = [
        ["ext-wtn-1", "ผู้บริหารมูลนิธิเมืองพานสงเคราะห์", "นายสุรพัฒน์ ศรีธรรม", "ประธานฝ่ายการศึกษามูลนิธิเมืองพานสงเคราะห์", "มูลนิธิเมืองพานสงเคราะห์", "", 1],
        ["ext-wtn-2", "ผู้บริหารโรงเรียน", "นางรัชนีกร วณิชกุลวิริยะ", "ผู้รับใบอนุญาตโรงเรียนวัฒนศึกษา", "ฝ่ายบริหาร", "", 2],
        ["ext-wtn-3", "ผู้บริหารโรงเรียน", "นายรังสรรค์ จันทร์ประสิทธิ์", "ผู้จัดการโรงเรียนวัฒนศึกษา", "ฝ่ายบริหาร", "", 3],
      ];
      for (const e of execs) {
        stmts.push(
          env.DB.prepare(
            `INSERT OR IGNORE INTO portal_staff_extra (id, group_name, name, position, department, photo_url, sort_order)
             VALUES (?, ?, ?, ?, ?, ?, ?)`
          ).bind(...e)
        );
      }

      // Real external school systems
      const services = [
        ["wtn-mis", "book", "academic", '["student","teacher","parent"]', "ระบบสารสนเทศโรงเรียน (MIS)", "MIS School System", "เช็กชื่อ ผลการเรียน ข้อมูลนักเรียน และงานวิชาการ", "Attendance, grades, and academic records", "https://mis.wtn.ac.th/", "#ca8a04", 1, 1],
        ["wtn-hr", "users", "admin", '["teacher"]', "ระบบบุคลากร (HR System)", "HR & Staff Portal", "ลงเวลาปฏิบัติงาน ยื่นใบลา และงานพัสดุบุคลากร", "Staff check-in, leave, and inventory", "https://hr.wtn.ac.th/", "#18181b", 2, 1],
        ["wtn-kiosk", "shield", "campus", '["student","teacher","parent"]', "ระบบสแกนบัตร (Kiosk)", "Card Scan Kiosk", "ตรวจสอบเวลาเข้า–ออกโรงเรียนของนักเรียน", "Student campus check-in kiosk", "https://mis.wtn.ac.th/Page_Kiosk.html", "#0f766e", 3, 1],
        ["wtn-sis", "clipboard", "campus", '["teacher","parent"]', "ระบบเยี่ยมบ้านนักเรียน (SIS)", "Home Visit System", "บันทึกข้อมูลและปักหมุดพิกัดเยี่ยมบ้านนักเรียน", "Home visit logs and GPS pins", "https://www.wtn.ac.th/sis", "#d97706", 4, 1],
      ];
      for (const s of services) {
        stmts.push(
          env.DB.prepare(
            `INSERT OR IGNORE INTO portal_services (id, icon, category, roles, th_title, en_title, th_desc, en_desc, url, color, sort_order, is_active)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          ).bind(...s)
        );
      }

      // Real documents (SAR 2568 PDF)
      stmts.push(
        env.DB.prepare(
          `INSERT OR IGNORE INTO portal_documents (id, category, ita_code, title, description, file_url, doc_date, sort_order, download_count)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0)`
        ).bind(
          "doc-sar-2568",
          "ITA / ข้อมูลสาธารณะ",
          "O1",
          "รายงานการประเมินตนเองของสถานศึกษา (SAR) ปีการศึกษา 2568",
          "เอกสารรายงานผลการประเมินตนเอง (PDF 37 หน้า) โรงเรียนวัฒนศึกษา",
          "https://drive.google.com/file/d/1p78aBjSKjsh0l5-5JqwcgaKPLUNDg7PS/view",
          "2026-05-01",
          1
        )
      );

      await env.DB.batch(stmts);
      await writeAuditLog(env.DB, actor, "migrate_wtn_data", "school-db", "นำเข้าข้อมูลจริงจาก www.wtn.ac.th สำเร็จ");
      return Response.json({ ok: true });
    }

    if (action === "upsert_teacher_site") {
      const id = String(data.id || "").trim() || `tsite-${Date.now()}`;
      const teacherName = String(data.teacherName || "").trim();
      const position = String(data.position || "").trim();
      const department = String(data.department || "กลุ่มสาระทั่วไป").trim();
      const siteType = String(data.siteType || "เว็บไซต์/สื่อการสอน").trim();
      const title = String(data.title || "").trim();
      const description = String(data.description || "").trim();
      const url = String(data.url || "").trim();
      const photoUrl = convertDriveUrl(data.photoUrl || "", "w500");
      const sortOrder = Number.isFinite(Number(data.sortOrder)) ? Number(data.sortOrder) : 1;
      const isActive = data.isActive === 0 || data.isActive === false || data.isActive === "0" ? 0 : 1;

      if (!teacherName || !title) {
        return Response.json({ ok: false, error: "กรุณากรอกชื่อครูและชื่อเว็บไซต์" }, { status: 400 });
      }

      await env.DB.prepare(
        `INSERT INTO portal_teacher_sites (id, teacher_name, position, department, site_type, title, description, url, photo_url, sort_order, is_active)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           teacher_name = excluded.teacher_name,
           position = excluded.position,
           department = excluded.department,
           site_type = excluded.site_type,
           title = excluded.title,
           description = excluded.description,
           url = excluded.url,
           photo_url = excluded.photo_url,
           sort_order = excluded.sort_order,
           is_active = excluded.is_active`
      )
        .bind(id, teacherName, position, department, siteType, title, description, url, photoUrl, sortOrder, isActive)
        .run();

      await writeAuditLog(env.DB, actor, "upsert_teacher_site", id, `บันทึกเว็บครู: ${teacherName} - ${title}`);
      return Response.json({ ok: true, id });
    }

    if (action === "delete_teacher_site") {
      const id = String(data.id || "").trim();
      if (!id) return Response.json({ ok: false, error: "Missing teacher site id" }, { status: 400 });
      await env.DB.prepare("DELETE FROM portal_teacher_sites WHERE id = ?").bind(id).run();
      await writeAuditLog(env.DB, actor, "delete_teacher_site", id, "ลบเว็บครู");
      return Response.json({ ok: true });
    }

    if (action === "toggle_teacher_site_active") {
      const id = String(data.id || "").trim();
      const isActive = data.isActive === 0 || data.isActive === false ? 0 : 1;
      if (!id) return Response.json({ ok: false, error: "Missing teacher site id" }, { status: 400 });
      await env.DB.prepare("UPDATE portal_teacher_sites SET is_active = ? WHERE id = ?").bind(isActive, id).run();
      await writeAuditLog(env.DB, actor, "toggle_teacher_site_active", id, isActive ? "แสดงเว็บครู" : "ซ่อนเว็บครู");
      return Response.json({ ok: true });
    }

    if (action === "reorder_teacher_sites") {
      const items = Array.isArray(data.order) ? data.order : [];
      const stmts = items
        .filter((it) => it && it.id)
        .map((it, idx) =>
          env.DB.prepare("UPDATE portal_teacher_sites SET sort_order = ? WHERE id = ?").bind(Number(it.sortOrder ?? idx + 1), String(it.id))
        );
      if (stmts.length > 0) await env.DB.batch(stmts);
      await writeAuditLog(env.DB, actor, "reorder_teacher_sites", "", `จัดเรียงเว็บครู (${stmts.length} รายการ)`);
      return Response.json({ ok: true });
    }

    if (action === "seed_teacher_sites_from_teachers") {
      const { results: teachers } = await env.DB.prepare(
        "SELECT TeacherID, Name, Assigned_Class, Pic FROM Teachers ORDER BY Name ASC"
      ).all();
      const rows = teachers || [];
      if (rows.length === 0) {
        return Response.json({ ok: false, error: "ไม่พบรายชื่อครูในตาราง Teachers" }, { status: 404 });
      }
      const stmts = [];
      let idx = 0;
      for (const tc of rows) {
        idx++;
        const tid = String(tc.TeacherID || "").trim();
        const name = String(tc.Name || "").trim();
        if (!name) continue;
        const rawClass = String(tc.Assigned_Class || "").trim();
        const isValidClass = rawClass && rawClass !== "-" && rawClass.toLowerCase() !== "all";
        const isDirector = /ผ\.?อ\.?|ผู้อำนวยการ/.test(name);
        const position = isDirector
          ? "ผู้อำนวยการสถานศึกษา"
          : isValidClass
          ? `ครูประจำชั้น ${rawClass}`
          : "ครูและบุคลากรทางการศึกษา";
        const id = tid ? `ts-${tid}` : `ts-auto-${idx}`;
        const photoUrl = convertDriveUrl(tc.Pic || "", "w500");
        stmts.push(
          env.DB.prepare(
            `INSERT OR IGNORE INTO portal_teacher_sites (id, teacher_name, position, department, site_type, title, description, url, photo_url, sort_order, is_active, owner_teacher_id)
             VALUES (?, ?, ?, 'กลุ่มสาระทั่วไป', 'เว็บไซต์/สื่อการสอน', ?, '', '', ?, ?, 1, ?)`
          ).bind(id, name, position, `เว็บไซต์และสื่อการสอน ${name}`, photoUrl, isDirector ? 0 : idx, tid)
        );
      }
      if (stmts.length > 0) await env.DB.batch(stmts);
      await writeAuditLog(env.DB, actor, "seed_teacher_sites_from_teachers", "teachers", `ดึงรายชื่อครูเข้าหน้าเว็บครู (${stmts.length} ท่าน)`);
      return Response.json({ ok: true, count: stmts.length });
    }

    if (action === "upsert_award") {
      const id = String(data.id || "").trim() || `award-${Date.now()}`;
      const academicYear = String(data.academicYear || "2569").trim();
      const category = String(data.category || "วิชาการ").trim();
      const level = String(data.level || "ระดับเขตพื้นที่").trim();
      const title = String(data.title || "").trim();
      const recipient = String(data.recipient || "").trim();
      const description = String(data.description || "").trim();
      const imageUrl = convertDriveUrl(data.imageUrl || "", "w1000");
      const awardDate = String(data.awardDate || "").trim();
      const sortOrder = Number.isFinite(Number(data.sortOrder)) ? Number(data.sortOrder) : 1;
      const isActive = data.isActive === 0 || data.isActive === false || data.isActive === "0" ? 0 : 1;

      if (!title) {
        return Response.json({ ok: false, error: "กรุณากรอกชื่อรางวัล / ผลงาน" }, { status: 400 });
      }

      await env.DB.prepare(
        `INSERT INTO portal_awards (id, academic_year, category, level, title, recipient, description, image_url, award_date, sort_order, is_active)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           academic_year = excluded.academic_year,
           category = excluded.category,
           level = excluded.level,
           title = excluded.title,
           recipient = excluded.recipient,
           description = excluded.description,
           image_url = excluded.image_url,
           award_date = excluded.award_date,
           sort_order = excluded.sort_order,
           is_active = excluded.is_active`
      )
        .bind(id, academicYear, category, level, title, recipient, description, imageUrl, awardDate, sortOrder, isActive)
        .run();

      await writeAuditLog(env.DB, actor, "upsert_award", id, `บันทึกรางวัล: ${title}`);
      return Response.json({ ok: true, id });
    }

    if (action === "delete_award") {
      const id = String(data.id || "").trim();
      if (!id) return Response.json({ ok: false, error: "Missing award id" }, { status: 400 });
      await env.DB.prepare("DELETE FROM portal_awards WHERE id = ?").bind(id).run();
      await writeAuditLog(env.DB, actor, "delete_award", id, "ลบรางวัล / ผลงาน");
      return Response.json({ ok: true });
    }

    if (action === "toggle_award_active") {
      const id = String(data.id || "").trim();
      const isActive = data.isActive === 0 || data.isActive === false ? 0 : 1;
      if (!id) return Response.json({ ok: false, error: "Missing award id" }, { status: 400 });
      await env.DB.prepare("UPDATE portal_awards SET is_active = ? WHERE id = ?").bind(isActive, id).run();
      await writeAuditLog(env.DB, actor, "toggle_award_active", id, isActive ? "แสดงรางวัล" : "ซ่อนรางวัล");
      return Response.json({ ok: true });
    }

    if (action === "reorder_awards") {
      const items = Array.isArray(data.order) ? data.order : [];
      const stmts = items
        .filter((it) => it && it.id)
        .map((it, idx) =>
          env.DB.prepare("UPDATE portal_awards SET sort_order = ? WHERE id = ?").bind(Number(it.sortOrder ?? idx + 1), String(it.id))
        );
      if (stmts.length > 0) await env.DB.batch(stmts);
      await writeAuditLog(env.DB, actor, "reorder_awards", "", `จัดเรียงรางวัล (${stmts.length} รายการ)`);
      return Response.json({ ok: true });
    }

    if (action === "upsert_video") {
      const id = String(data.id || "").trim() || `vid-${Date.now()}`;
      const category = String(data.category || "กิจกรรมโรงเรียน").trim();
      const title = String(data.title || "").trim();
      const youtubeUrl = String(data.youtubeUrl || "").trim();
      const description = String(data.description || "").trim();
      const sortOrder = Number.isFinite(Number(data.sortOrder)) ? Number(data.sortOrder) : 1;
      const isActive = data.isActive === 0 || data.isActive === false || data.isActive === "0" ? 0 : 1;

      if (!title || !youtubeUrl) {
        return Response.json({ ok: false, error: "กรุณากรอกชื่อวิดีโอและลิงก์ YouTube" }, { status: 400 });
      }

      await env.DB.prepare(
        `INSERT INTO portal_videos (id, category, title, youtube_url, description, sort_order, is_active)
         VALUES (?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           category = excluded.category,
           title = excluded.title,
           youtube_url = excluded.youtube_url,
           description = excluded.description,
           sort_order = excluded.sort_order,
           is_active = excluded.is_active`
      )
        .bind(id, category, title, youtubeUrl, description, sortOrder, isActive)
        .run();

      await writeAuditLog(env.DB, actor, "upsert_video", id, `บันทึกวิดีโอ: ${title}`);
      return Response.json({ ok: true, id });
    }

    if (action === "delete_video") {
      const id = String(data.id || "").trim();
      if (!id) return Response.json({ ok: false, error: "Missing video id" }, { status: 400 });
      await env.DB.prepare("DELETE FROM portal_videos WHERE id = ?").bind(id).run();
      await writeAuditLog(env.DB, actor, "delete_video", id, "ลบวิดีโอ");
      return Response.json({ ok: true });
    }

    if (action === "toggle_video_active") {
      const id = String(data.id || "").trim();
      const isActive = data.isActive === 0 || data.isActive === false ? 0 : 1;
      if (!id) return Response.json({ ok: false, error: "Missing video id" }, { status: 400 });
      await env.DB.prepare("UPDATE portal_videos SET is_active = ? WHERE id = ?").bind(isActive, id).run();
      await writeAuditLog(env.DB, actor, "toggle_video_active", id, isActive ? "แสดงวิดีโอ" : "ซ่อนวิดีโอ");
      return Response.json({ ok: true });
    }

    if (action === "reorder_videos") {
      const items = Array.isArray(data.order) ? data.order : [];
      const stmts = items
        .filter((it) => it && it.id)
        .map((it, idx) =>
          env.DB.prepare("UPDATE portal_videos SET sort_order = ? WHERE id = ?").bind(Number(it.sortOrder ?? idx + 1), String(it.id))
        );
      if (stmts.length > 0) await env.DB.batch(stmts);
      await writeAuditLog(env.DB, actor, "reorder_videos", "", `จัดเรียงวิดีโอ (${stmts.length} รายการ)`);
      return Response.json({ ok: true });
    }

    if (action === "test_line_notify") {
      const result = await sendLinePushNotification(
        env,
        `✅ ทดสอบแจ้งเตือน LINE จากระบบหลังบ้านโรงเรียน\nส่งโดย: ${actor.name}\nเวลา: ${new Date(Date.now() + 7 * 3600 * 1000).toISOString().replace("T", " ").slice(0, 16)} น.`,
        { force: true }
      );
      if (result.sent > 0) {
        await writeAuditLog(env.DB, actor, "test_line_notify", "line", `ทดสอบส่งแจ้งเตือน LINE สำเร็จ (${result.sent} ปลายทาง)`);
        return Response.json({ ok: true, sent: result.sent, total: result.total });
      }
      return Response.json(
        { ok: false, error: result.reason || (result.errors && result.errors.join("; ")) || "ส่งข้อความ LINE ไม่สำเร็จ" },
        { status: 400 }
      );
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
        "heroMottoTh",
        "heroMottoEn",
        "visionTh",
        "visionEn",
        "missionTh",
        "missionEn",
        "historyTh",
        "historyEn",
        "principalNameTh",
        "principalNameEn",
        "principalTitleTh",
        "principalTitleEn",
        "principalPhoto",
        "principalQuoteTh",
        "principalQuoteEn",
        "statStudents",
        "statTeachers",
        "statAwards",
        "statFounded",
        "contactEmail",
        "contactPhone",
        "contactAddressTh",
        "contactAddressEn",
        "mapEmbedUrl",
        "orgChartImage",
        "facebookUrl",
        "lineUrl",
        "youtubeUrl",
        "tickerEnabled",
        "tickerText",
        "popupEnabled",
        "popupTitle",
        "popupImage",
        "popupLink",
        "popupButtonText",
        "admissionsBannerEnabled",
        "admissionsBannerTitle",
        "admissionsBannerSub",
        "programsJson",
        "agenciesJson",
        "seoDescription",
        "seoImage",
        "lineNotifyEnabled",
        "lineChannelToken",
        "lineNotifyTargets",
        "lineNotifyAdmins",
      ];
      const stmts = [];
      for (const k of allowedKeys) {
        if (k in data) {
          let val = String(data[k] ?? "");
          if (k === "lineChannelToken" && !val.trim()) {
            continue; // Keep existing secret token unless admin explicitly types a new one
          }
          if (k === "logoUrl" || k === "principalPhoto") {
            val = convertDriveUrl(val, "w800");
          } else if (k === "orgChartImage" || k === "popupImage" || k === "seoImage") {
            val = convertDriveUrl(val, "w1600");
          } else if (k === "mapEmbedUrl" && val) {
            const iframeMatch = val.match(/src=["']([^"']+)["']/i);
            if (iframeMatch && iframeMatch[1]) val = iframeMatch[1];
            if (val.includes("maps.app.goo.gl") || val.includes("goo.gl/maps")) {
              try {
                const resolved = await fetch(val, { method: "GET", redirect: "follow" });
                if (resolved && resolved.url) val = resolved.url;
              } catch {
                // ignore redirect failure
              }
            }
            if (!val.includes("/maps/embed") && !val.includes("output=embed")) {
              const pinMatch = val.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/) || val.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
              const placeMatch = val.match(/\/maps\/place\/([^/@]+)/);
              if (pinMatch && placeMatch) {
                val = `https://maps.google.com/maps?q=${placeMatch[1]}&ll=${pinMatch[1]},${pinMatch[2]}&z=17&output=embed`;
              } else if (pinMatch) {
                val = `https://maps.google.com/maps?q=${pinMatch[1]},${pinMatch[2]}&z=17&output=embed`;
              }
            }
          }
          stmts.push(
            env.DB.prepare(
              "INSERT INTO portal_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
            ).bind(k, val)
          );
        }
      }
      if (stmts.length > 0) {
        await env.DB.batch(stmts);
      }
      await writeAuditLog(env.DB, actor, "upsert_settings", "site-config", `อัปเดตตั้งค่าเว็บ (${stmts.length} รายการ)`);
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
