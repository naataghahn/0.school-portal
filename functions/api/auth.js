// Cloudflare Pages Function: POST /api/auth
// Checks school-db `Teachers` and `Students` tables (case-insensitive column matching),
// plus `portal_users` and ADMIN_PASSCODE fallback.
import { getAdminPasscode, signAdminToken } from "../../lib/auth.js";

const ID_CANDIDATES = [
  "username",
  "email",
  "teacherid",
  "studentid",
  "teacher_email",
  "student_email",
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

function buildColMap(cols) {
  const map = {};
  for (const c of cols) {
    map[c.toLowerCase()] = c;
  }
  return map;
}

function getField(row, colMap, ...candidates) {
  for (const key of candidates) {
    const actual = colMap[key.toLowerCase()];
    if (actual !== undefined && row[actual] !== undefined && row[actual] !== null) {
      return row[actual];
    }
  }
  return undefined;
}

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

function extractName(row, colMap, fallback) {
  const direct = getField(row, colMap, "th_name", "full_name", "name", "fullname");
  if (direct) return String(direct);
  const first = getField(row, colMap, "first_name", "fname", "firstname") || "";
  const last = getField(row, colMap, "last_name", "lname", "lastname") || "";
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

    const colMap = buildColMap(cols);
    const idCols = ID_CANDIDATES.map((c) => colMap[c]).filter(Boolean);
    if (idCols.length === 0) return null;

    const where = idCols.map((c) => `LOWER(CAST("${c}" AS TEXT)) = ?`).join(" OR ");
    const binds = idCols.map(() => lowerIdentifier);
    const row = await db
      .prepare(`SELECT * FROM "${tableName}" WHERE ${where} LIMIT 1`)
      .bind(...binds)
      .first();

    if (!row) return null;
    return { row, colMap };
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
      return Response.json({ ok: false, error: "กรุณากรอก Username หรือรหัสประจำตัว" }, { status: 400 });
    }

    const lower = identifier.toLowerCase();
    const adminPass = getAdminPasscode(env);
    const adminEmail = String(env?.ADMIN_EMAIL || "").trim().toLowerCase();

    if (env.DB) {
      // 1. Check `Teachers` (and fallback lowercase `teacher`) in school-db
      const teacherMatch =
        (await findInTable(env.DB, "Teachers", lower)) ||
        (await findInTable(env.DB, "teacher", lower));

      if (teacherMatch) {
        const { row, colMap } = teacherMatch;
        const storedPass = getField(row, colMap, ...PASS_CANDIDATES);
        if (storedPass !== undefined) {
          const valid = await matchPassword(storedPass, password);
          if (!valid && password !== adminPass) {
            return Response.json({ ok: false, error: "รหัสผ่านไม่ถูกต้อง" }, { status: 401 });
          }
        }

        const rawRole = getField(row, colMap, ...ROLE_CANDIDATES);
        const role = normalizeRole(rawRole, "teacher");
        const name = extractName(row, colMap, identifier);
        const assignedClass = getField(row, colMap, "assigned_class");
        const teacherId = getField(row, colMap, "teacherid", "teacher_id");
        const pic = getField(row, colMap, "pic");

        const subParts = [];
        if (rawRole) subParts.push(String(rawRole));
        if (assignedClass && assignedClass !== "-") subParts.push(`ที่ปรึกษา ${assignedClass}`);
        if (teacherId) subParts.push(String(teacherId));
        const sub = subParts.join(" • ") || "Teacher";

        const token = role === "admin" ? await signAdminToken(env) : undefined;
        return Response.json({
          ok: true,
          role,
          token,
          usingDefaultPasscode: role === "admin" && !(env && env.ADMIN_PASSCODE),
          user: {
            role,
            thName: name,
            enName: getField(row, colMap, "en_name") || name,
            thSub: sub,
            enSub: sub,
            pic: pic ? String(pic) : "",
          },
        });
      }

      // 2. Check `Students` (and fallback lowercase `student`) in school-db
      const studentMatch =
        (await findInTable(env.DB, "Students", lower)) ||
        (await findInTable(env.DB, "student", lower));

      if (studentMatch) {
        const { row, colMap } = studentMatch;
        const storedPass = getField(row, colMap, ...PASS_CANDIDATES);
        if (storedPass !== undefined) {
          const valid = await matchPassword(storedPass, password);
          if (!valid) {
            return Response.json({ ok: false, error: "รหัสผ่านไม่ถูกต้อง" }, { status: 401 });
          }
        }

        const rawRole = getField(row, colMap, ...ROLE_CANDIDATES);
        const role = normalizeRole(rawRole, "student");
        const name = extractName(row, colMap, identifier);
        const classInfo = getField(row, colMap, "assigned_class", "classroom", "class", "room", "grade");
        const codeInfo = getField(row, colMap, "studentid", "student_id", "student_code", "code");
        const pic = getField(row, colMap, "pic");
        const sub = [classInfo, codeInfo].filter(Boolean).join(" • ") || "Student";

        return Response.json({
          ok: true,
          role,
          user: {
            role,
            thName: name,
            enName: getField(row, colMap, "en_name") || name,
            thSub: sub,
            enSub: sub,
            pic: pic ? String(pic) : "",
          },
        });
      }

      // 3. Check `portal_users` table if present
      const portalMatch = await findInTable(env.DB, "portal_users", lower);
      if (portalMatch) {
        const { row, colMap } = portalMatch;
        const storedPass = getField(row, colMap, "password");
        if (storedPass && !(await matchPassword(storedPass, password))) {
          return Response.json({ ok: false, error: "รหัสผ่านไม่ถูกต้อง" }, { status: 401 });
        }
        const role = normalizeRole(getField(row, colMap, "role"), "student");
        const token = role === "admin" ? await signAdminToken(env) : undefined;
        const name = extractName(row, colMap, identifier);
        const sub = getField(row, colMap, "sub_info", "email", "user_code") || "";
        return Response.json({
          ok: true,
          role,
          token,
          usingDefaultPasscode: role === "admin" && !(env && env.ADMIN_PASSCODE),
          user: {
            role,
            thName: name,
            enName: getField(row, colMap, "en_name") || name,
            thSub: String(sub),
            enSub: String(sub),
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
        error: "ไม่พบบัญชีนี้ในตาราง Teachers / Students หรือรหัสผ่านไม่ถูกต้อง",
      },
      { status: 401 }
    );
  } catch (err) {
    return Response.json({ ok: false, error: err.message || "Invalid request" }, { status: 400 });
  }
}
