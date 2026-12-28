// Cloudflare Pages Function: POST /api/teacher
// Teacher Self-Service API: manage own Teacher Website/Portfolio cards & submit News drafts awaiting Admin approval.
import { getTeacherActor } from "../../lib/auth.js";
import { sendLinePushNotification } from "../../lib/line.js";

function convertDriveUrl(url, size = "w1000") {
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

async function ensureTeacherSelfSchema(db) {
  const ddl = [
    `CREATE TABLE IF NOT EXISTS portal_teacher_sites (
      id TEXT PRIMARY KEY, teacher_name TEXT NOT NULL, position TEXT NOT NULL DEFAULT '',
      department TEXT NOT NULL DEFAULT 'กลุ่มสาระทั่วไป', site_type TEXT NOT NULL DEFAULT 'เว็บไซต์/สื่อการสอน',
      title TEXT NOT NULL, description TEXT NOT NULL DEFAULT '', url TEXT NOT NULL,
      photo_url TEXT NOT NULL DEFAULT '', sort_order INTEGER NOT NULL DEFAULT 0, is_active INTEGER NOT NULL DEFAULT 1,
      owner_teacher_id TEXT NOT NULL DEFAULT ''
    )`,
    `CREATE TABLE IF NOT EXISTS portal_announcements (
      id TEXT PRIMARY KEY, cat TEXT NOT NULL, th_date TEXT NOT NULL, en_date TEXT NOT NULL,
      th_title TEXT NOT NULL, en_title TEXT NOT NULL, th_summary TEXT NOT NULL, en_summary TEXT NOT NULL,
      th_body TEXT NOT NULL, en_body TEXT NOT NULL, cover_image TEXT NOT NULL DEFAULT '',
      gallery_json TEXT NOT NULL DEFAULT '[]', is_pinned INTEGER NOT NULL DEFAULT 0,
      is_active INTEGER NOT NULL DEFAULT 1, video_url TEXT NOT NULL DEFAULT '',
      attachment_url TEXT NOT NULL DEFAULT '', submitted_by TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
  ];
  for (const sql of ddl) await db.prepare(sql).run();

  const alters = [
    "ALTER TABLE portal_teacher_sites ADD COLUMN owner_teacher_id TEXT NOT NULL DEFAULT ''",
    "ALTER TABLE portal_announcements ADD COLUMN is_pinned INTEGER NOT NULL DEFAULT 0",
    "ALTER TABLE portal_announcements ADD COLUMN is_active INTEGER NOT NULL DEFAULT 1",
    "ALTER TABLE portal_announcements ADD COLUMN video_url TEXT NOT NULL DEFAULT ''",
    "ALTER TABLE portal_announcements ADD COLUMN attachment_url TEXT NOT NULL DEFAULT ''",
    "ALTER TABLE portal_announcements ADD COLUMN submitted_by TEXT NOT NULL DEFAULT ''",
  ];
  for (const sql of alters) {
    try {
      await db.prepare(sql).run();
    } catch {
      // Column already exists
    }
  }
}

function formatThaiDateNow() {
  const now = new Date(Date.now() + 7 * 3600 * 1000);
  const months = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
  return `${now.getUTCDate()} ${months[now.getUTCMonth()]} ${now.getUTCFullYear() + 543}`;
}

export async function onRequestPost(context) {
  const { request, env } = context;

  if (!env.DB) {
    return Response.json({ ok: false, error: "Database not configured" }, { status: 503 });
  }

  const actor = await getTeacherActor(request, env);
  if (!actor) {
    return Response.json({ ok: false, error: "เฉพาะครูและบุคลากรที่เข้าสู่ระบบแล้วเท่านั้น" }, { status: 401 });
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
    await ensureTeacherSelfSchema(env.DB);

    if (action === "list_my_items") {
      const [sitesRes, newsRes] = await Promise.all([
        env.DB.prepare(
          `SELECT id, teacher_name, position, department, site_type, title, description, url, photo_url, sort_order, is_active, owner_teacher_id
           FROM portal_teacher_sites
           WHERE owner_teacher_id = ? OR teacher_name = ?
           ORDER BY sort_order ASC`
        )
          .bind(actor.teacherId, actor.name)
          .all(),
        env.DB.prepare(
          `SELECT id, cat, th_date, th_title, th_summary, is_active, created_at
           FROM portal_announcements
           WHERE submitted_by = ?
           ORDER BY created_at DESC LIMIT 20`
        )
          .bind(actor.teacherId || actor.name)
          .all(),
      ]);

      return Response.json({
        ok: true,
        actor: { teacherId: actor.teacherId, name: actor.name, role: actor.role, pic: convertDriveUrl(actor.pic, "w500") },
        sites: (sitesRes?.results || []).map((t) => ({
          id: t.id,
          teacherName: t.teacher_name,
          position: t.position,
          department: t.department,
          siteType: t.site_type,
          title: t.title,
          description: t.description,
          url: t.url,
          pic: convertDriveUrl(t.photo_url || "", "w500"),
          isActive: t.is_active ?? 1,
        })),
        submissions: (newsRes?.results || []).map((n) => ({
          id: n.id,
          cat: n.cat,
          thDate: n.th_date,
          thTitle: n.th_title,
          thSummary: n.th_summary,
          isActive: n.is_active ?? 0,
        })),
      });
    }

    if (action === "upsert_my_site") {
      const id = String(data.id || "").trim() || `tsite-${Date.now()}`;
      if (data.id) {
        const existing = await env.DB.prepare(
          "SELECT owner_teacher_id, teacher_name FROM portal_teacher_sites WHERE id = ? LIMIT 1"
        )
          .bind(id)
          .first();
        if (existing && !actor.isAdmin) {
          const isOwner =
            (existing.owner_teacher_id && existing.owner_teacher_id === actor.teacherId) ||
            (!existing.owner_teacher_id && existing.teacher_name === actor.name);
          if (!isOwner) {
            return Response.json({ ok: false, error: "คุณไม่มีสิทธิ์แก้ไขเว็บไซต์ของครูท่านอื่น" }, { status: 403 });
          }
        }
      }

      const teacherName = String(data.teacherName || actor.name).trim();
      const position = String(data.position || actor.role || "").trim();
      const department = String(data.department || "กลุ่มสาระทั่วไป").trim();
      const siteType = String(data.siteType || "เว็บไซต์/สื่อการสอน").trim();
      const title = String(data.title || "").trim();
      const description = String(data.description || "").trim();
      const url = String(data.url || "").trim();
      const photoUrl = convertDriveUrl(data.photoUrl || actor.pic || "", "w500");

      if (!title || !url || !/^https?:\/\//i.test(url)) {
        return Response.json({ ok: false, error: "กรุณากรอกชื่อเว็บและลิงก์ URL (ขึ้นต้นด้วย https://)" }, { status: 400 });
      }

      await env.DB.prepare(
        `INSERT INTO portal_teacher_sites (id, teacher_name, position, department, site_type, title, description, url, photo_url, sort_order, is_active, owner_teacher_id)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 99, 1, ?)
         ON CONFLICT(id) DO UPDATE SET
           teacher_name = excluded.teacher_name,
           position = excluded.position,
           department = excluded.department,
           site_type = excluded.site_type,
           title = excluded.title,
           description = excluded.description,
           url = excluded.url,
           photo_url = excluded.photo_url,
           owner_teacher_id = excluded.owner_teacher_id`
      )
        .bind(id, teacherName, position, department, siteType, title, description, url, photoUrl, actor.teacherId)
        .run();

      return Response.json({ ok: true, id });
    }

    if (action === "delete_my_site") {
      const id = String(data.id || "").trim();
      if (!id) return Response.json({ ok: false, error: "Missing site id" }, { status: 400 });
      const existing = await env.DB.prepare(
        "SELECT owner_teacher_id, teacher_name FROM portal_teacher_sites WHERE id = ? LIMIT 1"
      )
        .bind(id)
        .first();
      if (!existing) return Response.json({ ok: false, error: "ไม่พบรายการนี้" }, { status: 404 });
      if (!actor.isAdmin) {
        const isOwner =
          (existing.owner_teacher_id && existing.owner_teacher_id === actor.teacherId) ||
          (!existing.owner_teacher_id && existing.teacher_name === actor.name);
        if (!isOwner) {
          return Response.json({ ok: false, error: "คุณไม่มีสิทธิ์ลบเว็บไซต์ของครูท่านอื่น" }, { status: 403 });
        }
      }
      await env.DB.prepare("DELETE FROM portal_teacher_sites WHERE id = ?").bind(id).run();
      return Response.json({ ok: true });
    }

    if (action === "submit_news_draft") {
      const id = `ann-${Date.now()}`;
      const cat = ["urgent", "academic", "activity"].includes(data.cat) ? data.cat : "activity";
      const thDate = formatThaiDateNow();
      const thTitle = String(data.thTitle || "").trim();
      const thSummary = String(data.thSummary || "").trim();
      const thBody = String(data.thBody || thSummary).trim();
      const coverImage = convertDriveUrl(data.coverImage || "", "w1200");
      const videoUrl = String(data.videoUrl || "").trim();

      if (!thTitle || !thBody) {
        return Response.json({ ok: false, error: "กรุณากรอกหัวข้อข่าวและรายละเอียด" }, { status: 400 });
      }

      // Always save as draft (is_active = 0) awaiting Admin approval!
      await env.DB.prepare(
        `INSERT INTO portal_announcements (id, cat, th_date, en_date, th_title, en_title, th_summary, en_summary, th_body, en_body, cover_image, gallery_json, is_pinned, is_active, video_url, attachment_url, submitted_by)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '[]', 0, 0, ?, '', ?)`
      )
        .bind(id, cat, thDate, thDate, thTitle, thTitle, thSummary || thTitle, thSummary || thTitle, thBody, thBody, coverImage, videoUrl, actor.teacherId || actor.name)
        .run();

      const notifyTask = sendLinePushNotification(
        env,
        `📰 มีข่าวใหม่รอ Admin อนุมัติ\nโดย: ${actor.name}\nหัวข้อ: ${thTitle}\nกรุณาเข้า admin.html → ข่าวสาร เพื่อตรวจสอบและกดเผยแพร่`
      );
      if (typeof context.waitUntil === "function") context.waitUntil(notifyTask);
      else await notifyTask;

      return Response.json({ ok: true, id, status: "รออนุมัติ (ฉบับร่าง)" });
    }

    return Response.json({ ok: false, error: "Unknown action" }, { status: 400 });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}
