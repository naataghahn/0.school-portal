// Cloudflare Pages Function: POST /api/auth
// Aligned with 1.school-system checkLogin on school-db (Teachers & Students)
import { buildSsoCookieHeader, getAdminPasscode, isAdminRole, signAdminToken, signSsoToken } from "../../lib/auth.js";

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
  const s = String(stored ?? "").trim();
  const inp = String(input ?? "").trim();
  if (!s) return false;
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

function isStudentActive(s) {
  const status = String(s.Status || "กำลังศึกษา").trim();
  if (status && status !== "กำลังศึกษา" && status !== "ปกติ" && status !== "Active") {
    return false;
  }
  if (s.Resign_Date && String(s.Resign_Date).trim()) {
    const resignMs = Date.parse(String(s.Resign_Date).trim());
    if (!Number.isNaN(resignMs) && Date.now() >= resignMs) return false;
  }
  return true;
}

export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    const body = await request.json();
    const inputUser = String(body?.identifier || body?.username || "").trim();
    const inputPass = String(body?.password || "").trim();

    if (!inputUser || !inputPass) {
      return Response.json({ ok: false, error: "กรุณากรอกรหัสประจำตัว / ชื่อผู้ใช้ และรหัสผ่าน" }, { status: 400 });
    }

    const lower = inputUser.toLowerCase();
    const adminPass = getAdminPasscode(env);

    if (env.DB) {
      // 1. Check Teachers (matching 1.school-system: TeacherID or Username)
      try {
        const { results: teachers } = await env.DB.prepare("SELECT * FROM Teachers").all();
        for (const t of teachers || []) {
          const rowID = String(t.TeacherID || "").trim();
          const rowEmail = String(t.Username || "").trim().toLowerCase();
          if (!rowID && !rowEmail) continue;

          if (inputUser === rowID || lower === rowID.toLowerCase() || lower === rowEmail) {
            const valid = await matchPassword(t.Password, inputPass);
            if (!valid) {
              return Response.json({ ok: false, error: "รหัสประจำตัว หรือ รหัสผ่าน ไม่ถูกต้อง" }, { status: 401 });
            }

            const adminFlag = isAdminRole(t.Role);
            const role = adminFlag ? "admin" : "teacher";
            const subParts = [];
            if (t.Role) subParts.push(String(t.Role));
            if (t.Assigned_Class && t.Assigned_Class !== "-") subParts.push(`ที่ปรึกษา ${t.Assigned_Class}`);
            if (rowID) subParts.push(rowID);
            const sub = subParts.join(" • ") || "Teacher";

            const token = adminFlag ? await signAdminToken(env, { teacherId: rowID, role: t.Role }) : undefined;
            const ssoToken = await signSsoToken(env, { id: rowID, teacherId: rowID, role, dbRole: t.Role || "Teacher", name: t.Name || rowID });
            return Response.json(
              {
                ok: true,
                role,
                token,
                ssoToken,
                user: {
                  id: rowID,
                  role,
                  dbRole: t.Role || "Teacher",
                  thName: t.Name || rowID,
                  enName: t.Name || rowID,
                  thSub: sub,
                  enSub: sub,
                  pic: convertDriveUrl(t.Pic || ""),
                },
              },
              { headers: { "Set-Cookie": buildSsoCookieHeader(request, ssoToken) } }
            );
          }
        }
      } catch {
        // Ignore if Teachers table doesn't exist
      }

      // 2. Check Students (matching 1.school-system: Student_ID + Password + Status)
      try {
        const s = await env.DB.prepare("SELECT * FROM Students WHERE Student_ID = ? OR LOWER(Student_ID) = ? LIMIT 1")
          .bind(inputUser, lower)
          .first();

        if (s) {
          const valid = await matchPassword(s.Password, inputPass);
          if (!valid) {
            return Response.json({ ok: false, error: "รหัสประจำตัว หรือ รหัสผ่าน ไม่ถูกต้อง" }, { status: 401 });
          }

          if (!isStudentActive(s)) {
            return Response.json(
              { ok: false, error: `บัญชีนักเรียนนี้พ้นสภาพการศึกษาแล้ว (${s.Status || "ลาออก"})` },
              { status: 403 }
            );
          }

          const fullName = `${s.Prefix || ""}${s.First_Name || ""} ${s.Last_Name || ""}`.trim() || inputUser;
          const classStr = [s.Grade, s.Room].filter(Boolean).join("/");
          const sub = [classStr, s.Student_ID].filter(Boolean).join(" • ") || "Student";

          const ssoToken = await signSsoToken(env, { id: s.Student_ID, role: "student", dbRole: "Student", name: fullName });
          return Response.json(
            {
              ok: true,
              role: "student",
              ssoToken,
              user: {
                id: s.Student_ID,
                role: "student",
                dbRole: "Student",
                thName: fullName,
                enName: fullName,
                thSub: sub,
                enSub: sub,
                pic: convertDriveUrl(s.Pic || s.Profile_Pic || ""),
              },
            },
            { headers: { "Set-Cookie": buildSsoCookieHeader(request, ssoToken) } }
          );
        }
      } catch {
        // Ignore if Students table doesn't exist
      }
    }

    // 3. Emergency fallback ONLY when ADMIN_PASSCODE env var is explicitly configured
    if (adminPass && lower === "admin" && inputPass === adminPass) {
      const token = await signAdminToken(env, { teacherId: "", role: "Admin" });
      return Response.json({
        ok: true,
        role: "admin",
        token,
        user: {
          role: "admin",
          dbRole: "Admin",
          thName: "ผู้ดูแลระบบพอร์ทัล",
          enName: "Portal Administrator",
          thSub: "สิทธิ์จัดการข้อมูล school-db",
          enSub: "school-db Administrator",
          pic: "",
        },
      });
    }

    return Response.json({ ok: false, error: "รหัสประจำตัว หรือ รหัสผ่าน ไม่ถูกต้อง" }, { status: 401 });
  } catch (err) {
    return Response.json({ ok: false, error: err.message || "เกิดข้อผิดพลาดระบบล็อกอิน" }, { status: 400 });
  }
}
