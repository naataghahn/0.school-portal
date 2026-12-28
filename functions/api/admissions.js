// Cloudflare Pages Function: /api/admissions
// Public POST to submit student admission & GET (?q=code_or_phone) to check application status.
import { sendLinePushNotification } from "../../lib/line.js";

async function ensureAdmissionsTable(db) {
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS portal_admissions (
        id TEXT PRIMARY KEY,
        student_name TEXT NOT NULL,
        birth_date TEXT NOT NULL DEFAULT '',
        level TEXT NOT NULL,
        parent_name TEXT NOT NULL,
        parent_phone TEXT NOT NULL,
        note TEXT NOT NULL DEFAULT '',
        status TEXT NOT NULL DEFAULT 'รอตรวจสอบ',
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )`
    )
    .run();
}

export async function onRequestGet(context) {
  const { request, env } = context;
  if (!env.DB) {
    return Response.json({ ok: false, error: "Database not configured" }, { status: 503 });
  }

  const url = new URL(request.url);
  const q = String(url.searchParams.get("q") || "").trim();
  if (!q) {
    return Response.json({ ok: false, error: "กรุณาระบุเลขที่ใบสมัคร หรือเบอร์โทรผู้ปกครอง" }, { status: 400 });
  }

  try {
    await ensureAdmissionsTable(env.DB);
    const { results } = await env.DB.prepare(
      "SELECT id, student_name, level, status, created_at FROM portal_admissions WHERE UPPER(id) = UPPER(?) OR parent_phone = ? ORDER BY created_at DESC LIMIT 5"
    )
      .bind(q, q)
      .all();

    return Response.json({ ok: true, results: results || [] });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}

function getThaiBeYear() {
  return new Date(Date.now() + 7 * 3600 * 1000).getUTCFullYear() + 543;
}

function generateNumericCode(digits = 4) {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  const mod = Math.pow(10, digits);
  return String(arr[0] % mod).padStart(digits, "0");
}

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!env.DB) {
    return Response.json({ ok: false, error: "Database not configured" }, { status: 503 });
  }

  try {
    await ensureAdmissionsTable(env.DB);
    const body = await request.json();

    // Basic honeypot anti-spam check
    if (body?.website && String(body.website).trim() !== "") {
      return Response.json({ ok: false, error: "ไม่สามารถส่งใบสมัครได้" }, { status: 400 });
    }

    const studentName = String(body?.studentName || "").trim();
    const birthDate = String(body?.birthDate || "").trim();
    const level = String(body?.level || "").trim();
    const parentName = String(body?.parentName || "").trim();
    const parentPhone = String(body?.parentPhone || "").trim();
    const note = String(body?.note || "").trim();

    if (!studentName || !level || !parentName || !parentPhone) {
      return Response.json({ ok: false, error: "กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน" }, { status: 400 });
    }
    if (studentName.length > 150 || parentName.length > 150 || parentPhone.length > 30 || birthDate.length > 40 || note.length > 1000) {
      return Response.json({ ok: false, error: "ข้อมูลยาวเกินกำหนด กรุณาตรวจสอบอีกครั้ง" }, { status: 400 });
    }

    const beYear = getThaiBeYear();
    let id = "";
    for (let attempt = 0; attempt < 5; attempt++) {
      const candidate = `ADM-${beYear}-${generateNumericCode(4)}`;
      try {
        await env.DB.prepare(
          `INSERT INTO portal_admissions (id, student_name, birth_date, level, parent_name, parent_phone, note, status)
           VALUES (?, ?, ?, ?, ?, ?, ?, 'รอตรวจสอบ')`
        )
          .bind(candidate, studentName, birthDate, level, parentName, parentPhone, note)
          .run();
        id = candidate;
        break;
      } catch (insertErr) {
        if (attempt === 4) throw insertErr;
      }
    }

    const notifyTask = sendLinePushNotification(
      env,
      `📝 มีใบสมัครเรียนออนไลน์ใหม่!\nเลขที่: ${id}\nนักเรียน: ${studentName}\nระดับชั้น: ${level}\nผู้ปกครอง: ${parentName} (${parentPhone})`
    );
    if (typeof context.waitUntil === "function") context.waitUntil(notifyTask);
    else await notifyTask;

    return Response.json({ ok: true, id, status: "รอตรวจสอบ" });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}
