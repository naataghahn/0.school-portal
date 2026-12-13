// Cloudflare Pages Function: POST /api/auth
// Aligned with 1.school-system, 2.hr-system, and 3.timetable-system on school-db (Teachers & Students).
import { getAdminPasscode, signAdminToken } from "../../lib/auth.js";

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

async function digestHex(algo, text) {
  const bytes = new TextEncoder().encode(String(text || ""));
  const buf = await crypto.subtle.digest(algo, bytes);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function matchPassword(stored, input) {
  if (stored === null || stored === undefined || stored === "") return true;
  const s = String(stored).trim();
  const inp = String(input || "").trim();
  if (s === inp) return true;
  if (/^[0-9a-f]{40}$/i.test(s)) {
    const sha1 = await digestHex("SHA-1", inp);
    return sha1.toLowerCase() === s.toLowerCase();
  }
  if (/^[0-9a-f]{64}$/i.test(s)) {
    const sha256 = await digestHex("SHA-256", inp);
    return sha256.toLowerCase() === s.toLowerCase();
  }
  return false;
}

function normalizeRole(rawRole, defaultRole) {
  const r = String(rawRole || "").trim().toLowerCase();
  if (r.includes("admin") || r === "ผู้ดูแลระบบ" || r.includes("ผู้อำนวยการ") || r.includes("director")) {
    return "admin";
  }
  if (r.includes("teacher") || r.includes("staff") || r === "ครู") return "teacher";
  if (r.includes("parent") || r === "ผู้ปกครอง") return "parent";
  if (r.includes("student") || r === "นักเรียน") return "student";
  return defaultRole;
}

export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    const body = await request.json();
    const identifier = String(body?.identifier || body?.username || "").trim();
    const password = String(body?.password || "").trim();

    if (!identifier || !password) {
      return Response.json({ ok: false, error: "กรุณากรอกรหัสประจำตัว / ชื่อผู้ใช้ และรหัสผ่าน" }, { status: 400 });
    }

    const lower = identifier.toLowerCase();
    const adminPass = getAdminPasscode(env);
    const adminEmail = String(env?.ADMIN_EMAIL || "").trim().toLowerCase();

    if (env.DB) {
      // 1. Check Teachers (TeacherID or Username)
      try {
        const t = await env.DB.prepare(
          "SELECT * FROM Teachers WHERE LOWER(TRIM(TeacherID)) = ? OR LOWER(TRIM(Username)) = ? LIMIT 1"
        )
          .bind(lower, lower)
          .first();

        if (t) {
          const valid = (await matchPassword(t.Password, password)) || password === adminPass;
          if (!valid) {
            return Response.json({ ok: false, error: "รหัสผ่านไม่ถูกต้อง" }, { status: 401 });
          }

          const role = normalizeRole(t.Role, "teacher");
          const subParts = [];
          if (t.Role) subParts.push(String(t.Role));
          if (t.Assigned_Class && t.Assigned_Class !== "-") subParts.push(`ที่ปรึกษา ${t.Assigned_Class}`);
          if (t.TeacherID) subParts.push(String(t.TeacherID));
          const sub = subParts.join(" • ") || "Teacher";

          const token = role === "admin" ? await signAdminToken(env) : undefined;
          return Response.json({
            ok: true,
            role,
            token,
            usingDefaultPasscode: role === "admin" && !(env && env.ADMIN_PASSCODE),
            user: {
              id: t.TeacherID,
              role,
              thName: t.Name || identifier,
              enName: t.Name || identifier,
              thSub: sub,
              enSub: sub,
              pic: convertDriveUrl(t.Pic || ""),
            },
          });
        }
      } catch {
        // Ignore if Teachers table doesn't exist
      }

      // 2. Check Students (Student_ID)
      try {
        const s = await env.DB.prepare(
          "SELECT * FROM Students WHERE LOWER(TRIM(Student_ID)) = ? LIMIT 1"
        )
          .bind(lower)
          .first();

        if (s) {
          const valid = await matchPassword(s.Password, password);
          if (!valid) {
            return Response.json({ ok: false, error: "รหัสผ่านไม่ถูกต้อง" }, { status: 401 });
          }

          const status = String(s.Status || "กำลังศึกษา").trim();
          if (status && status !== "กำลังศึกษา" && status !== "ปกติ" && status !== "Active") {
            return Response.json(
              { ok: false, error: `บัญชีนักเรียนนี้พ้นสภาพการศึกษาแล้ว (${status})` },
              { status: 403 }
            );
          }

          const fullName = `${s.Prefix || ""}${s.First_Name || ""} ${s.Last_Name || ""}`.trim() || identifier;
          const classStr = [s.Grade, s.Room].filter(Boolean).join("/");
          const sub = [classStr, s.Student_ID].filter(Boolean).join(" • ") || "Student";

          return Response.json({
            ok: true,
            role: "student",
            user: {
              id: s.Student_ID,
              role: "student",
              thName: fullName,
              enName: fullName,
              thSub: sub,
              enSub: sub,
              pic: convertDriveUrl(s.Pic || s.Profile_Pic || ""),
            },
          });
        }
      } catch {
        // Ignore if Students table doesn't exist
      }
    }

    // 3. Fallback Admin Passcode login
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
          pic: "",
        },
      });
    }

    return Response.json(
      { ok: false, error: "ชื่อผู้ใช้งาน รหัสประจำตัว หรือรหัสผ่านไม่ถูกต้อง" },
      { status: 401 }
    );
  } catch (err) {
    return Response.json({ ok: false, error: err.message || "Invalid request" }, { status: 400 });
  }
}
