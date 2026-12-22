// Cloudflare Pages Function: /api/feedback
// Public POST to submit feedback / complaint to Director & GET (?q=FB-...) to track status & reply.

async function ensureFeedbackTable(db) {
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS portal_feedback (
        id TEXT PRIMARY KEY,
        topic_type TEXT NOT NULL DEFAULT 'ข้อเสนอแนะ',
        sender_name TEXT NOT NULL DEFAULT 'ไม่ประสงค์ออกนาม',
        contact TEXT NOT NULL DEFAULT '',
        subject TEXT NOT NULL,
        message TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'รับเรื่องแล้ว',
        reply_note TEXT NOT NULL DEFAULT '',
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )`
    )
    .run();
}

export async function onRequestGet(context) {
  const { request, env } = context;
  if (!env.DB) return Response.json({ ok: false, error: "Database not configured" }, { status: 503 });

  const url = new URL(request.url);
  const q = String(url.searchParams.get("q") || "").trim();
  if (!q) return Response.json({ ok: false, error: "กรุณาระบุเลขที่อ้างอิง (FB-...)" }, { status: 400 });

  try {
    await ensureFeedbackTable(env.DB);
    const row = await env.DB.prepare(
      "SELECT id, topic_type, subject, status, reply_note, created_at FROM portal_feedback WHERE UPPER(id) = UPPER(?) LIMIT 1"
    )
      .bind(q)
      .first();

    if (!row) {
      return Response.json({ ok: false, error: "ไม่พบข้อมูลเลขที่อ้างอิงนี้" }, { status: 404 });
    }
    return Response.json({ ok: true, item: row });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!env.DB) return Response.json({ ok: false, error: "Database not configured" }, { status: 503 });

  try {
    await ensureFeedbackTable(env.DB);
    const body = await request.json();
    const topicType = String(body?.topicType || "ข้อเสนอแนะ").trim();
    const senderName = String(body?.senderName || "").trim() || "ไม่ประสงค์ออกนาม";
    const contact = String(body?.contact || "").trim();
    const subject = String(body?.subject || "").trim();
    const message = String(body?.message || "").trim();

    if (!subject || !message) {
      return Response.json({ ok: false, error: "กรุณากรอกหัวข้อเรื่องและรายละเอียด" }, { status: 400 });
    }

    const rand = Math.floor(1000 + Math.random() * 9000);
    const id = `FB-2569-${rand}`;

    await env.DB.prepare(
      `INSERT INTO portal_feedback (id, topic_type, sender_name, contact, subject, message, status)
       VALUES (?, ?, ?, ?, ?, ?, 'รับเรื่องแล้ว')`
    )
      .bind(id, topicType, senderName, contact, subject, message)
      .run();

    return Response.json({ ok: true, id, status: "รับเรื่องแล้ว" });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}
