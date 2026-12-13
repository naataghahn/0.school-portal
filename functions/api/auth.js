// Cloudflare Pages Function: POST /api/auth
// Checks school-db `teacher` and `student` tables dynamically using PRAGMA table_info,
// plus `portal_users` and ADMIN_PASSCODE fallback.
import { getAdminPasscode, signAdminToken } from "../../lib/auth.js";

const ID_CANDIDATES = [
  "email",
  "teacher_email",
  "student_email",
  "username",
  "user_code",
  "teacher_id",
  "student_id",
  "student_code",
  "teacher_code",
  "code",
  "id",
];

const PASS_CANDIDATES = ["password", "password_hash", "pass", "pin", "citizen_id", "id_card"];
const ROLE_CANDIDATES = ["role", "user_role", "position", "is_admin"];

async function sha256Hex(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function matchPassword(stored, input) {
  if (stored === null || stored === undefined || stored === "") return true;
  const s = String(stored);
  if (s === input) return true;
  if (/^[0-9a-f]{64}$/i.test(s)) {
    const hashed = await sha256Hex(input);
    return hashed.toLowerCase() === s.toLowerCase();
  }
  return false;
}

function extractName(row, fallback) {
  if (row.th_name || row.full_name || row.name) {
    return row.th_name || row.full_name || row.name;
  }
  const first = row.first_name || row.fname || row.firstname || "";
  const last = row.last_name || row.lname || row.lastname || "";
  const combined = `${first} ${last}`.trim();
  return combined || fallback;
}

function normalizeRole(rawRole, defaultRole) {
  if (rawRole === 1 || rawRole === true) return "admin";
  const r = String(rawRole || "").trim().toLowerCase();
  if (r.includes("admin") || r === "ผู้ดูแลระบบ") return "admin";
  if (r.includes("teacher") || r.includes("staff") || r === "ครู") return "teacher";
  if (r.includes("parent") || r === "ผู้ปกครอง") return "parent";
  if (r.includes("student") || r === "นักเรียน") return "student";
  return defaultRole;
}

async function findInTable(db, tableName, lowerIdentifier) {
  try {
    const info = await db.prepare(`PRAGMA table_info(${tableName})`).all();
    const cols = (info.results || []).map((c) => c.name);
    if (cols.length === 0) return null;

    const idCols = ID_CANDIDATES.filter((c) => cols.includes(c));
    if (idCols.length === 0) return null;

    const where = idCols.map((c) => `LOWER(CAST(${c} AS TEXT)) = ?`).join(" OR ");
    const binds = idCols.map(() => lowerIdentifier);
    const row = await db
      .prepare(`SELECT * FROM ${tableName} WHERE ${where} LIMIT 1`)
      .bind(...binds)
      .first();

    if (!row) return null;
    return { row, cols };
  } catch {
    return null;
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    const body = await request.json();
    const identifier = String(body?.identifier || body?.username || "").trim();
    const password = String(body?.password || "");

    if (!identifier) {
      return Response.json({ ok: false, error: "กรุณากรอกอีเมลหรือรหัสประจำตัว" }, { status: 400 });
    }

    const lower = identifier.toLowerCase();
    const adminPass = getAdminPasscode(env);
    const adminEmail = String(env?.ADMIN_EMAIL || "").trim().toLowerCase();

    if (env.DB) {
      // 1. Check `teacher` table in school-db
      const teacherMatch = await findInTable(env.DB, "teacher", lower);
      if (teacherMatch) {
        const { row, cols } = teacherMatch;
        const passCol = PASS_CANDIDATES.find((c) => cols.includes(c));
        if (passCol) {
          const valid = await matchPassword(row[passCol], password);
          if (!valid && password !== adminPass) {
            return Response.json({ ok: false, error: "รหัสผ่านไม่ถูกต้อง" }, { status: 401 });
          }
        }
        const roleCol = ROLE_CANDIDATES.find((c) => cols.includes(c));
        const role = normalizeRole(roleCol ? row[roleCol] : "", "teacher");
        const name = extractName(row, identifier);
        const sub = row.email || row.department || row.subject || row.teacher_id || "Teacher";
        const token = role === "admin" ? await signAdminToken(env) : undefined;
        return Response.json({
          ok: true,
          role,
          token,
          usingDefaultPasscode: role === "admin" && !(env && env.ADMIN_PASSCODE),
          user: {
            role,
            thName: name,
            enName: row.en_name || name,
            thSub: String(sub),
            enSub: String(sub),
          },
        });
      }

      // 2. Check `student` table in school-db
      const studentMatch = await findInTable(env.DB, "student", lower);
      if (studentMatch) {
        const { row, cols } = studentMatch;
        const passCol = PASS_CANDIDATES.find((c) => cols.includes(c));
        if (passCol) {
          const valid = await matchPassword(row[passCol], password);
          if (!valid) {
            return Response.json({ ok: false, error: "รหัสผ่านไม่ถูกต้อง" }, { status: 401 });
          }
        }
        const roleCol = ROLE_CANDIDATES.find((c) => cols.includes(c));
        const role = normalizeRole(roleCol ? row[roleCol] : "", "student");
        const name = extractName(row, identifier);
        const classInfo = row.classroom || row.class || row.grade || "";
        const codeInfo = row.student_id || row.student_code || row.code || row.email || "";
        const sub = [classInfo, codeInfo].filter(Boolean).join(" • ") || "Student";
        return Response.json({
          ok: true,
          role,
          user: {
            role,
            thName: name,
            enName: row.en_name || name,
            thSub: sub,
            enSub: sub,
          },
        });
      }

      // 3. Check `portal_users` table if present
      const portalMatch = await findInTable(env.DB, "portal_users", lower);
      if (portalMatch) {
        const { row } = portalMatch;
        if (row.password && !(await matchPassword(row.password, password))) {
          return Response.json({ ok: false, error: "รหัสผ่านไม่ถูกต้อง" }, { status: 401 });
        }
        const role = normalizeRole(row.role, "student");
        const token = role === "admin" ? await signAdminToken(env) : undefined;
        return Response.json({
          ok: true,
          role,
          token,
          usingDefaultPasscode: role === "admin" && !(env && env.ADMIN_PASSCODE),
          user: {
            role,
            thName: row.th_name || identifier,
            enName: row.en_name || row.th_name || identifier,
            thSub: row.sub_info || row.email || row.user_code || "",
            enSub: row.sub_info || row.email || row.user_code || "",
          },
        });
      }
    }

    // 4. Fallback Admin Passcode login
    const isAdminTarget = lower === "admin" || (adminEmail && lower === adminEmail);
    if (password === adminPass && (isAdminTarget || (!adminEmail && identifier.includes("@")))) {
      const token = await signAdminToken(env);
      return Response.json({
        ok: true,
        role: "admin",
        token,
        usingDefaultPasscode: !(env && env.ADMIN_PASSCODE),
        user: {
          role: "admin",
          thName: identifier === "admin" ? "ผู้ดูแลระบบพอร์ทัล" : identifier,
          enName: identifier === "admin" ? "Portal Administrator" : identifier,
          thSub: "สิทธิ์จัดการข้อมูล school-db",
          enSub: "school-db Administrator",
        },
      });
    }

    return Response.json(
      {
        ok: false,
        error: "ไม่พบบัญชีนี้ในตาราง teacher / student หรือรหัสผ่านไม่ถูกต้อง",
      },
      { status: 401 }
    );
  } catch (err) {
    return Response.json({ ok: false, error: err.message || "Invalid request" }, { status: 400 });
  }
}
