// Cloudflare Pages Function: POST /api/auth
// Checks school-db (`portal_users`) and ADMIN_PASSCODE. Does NOT silently assign Student role to unknown emails.
import { getAdminPasscode, signAdminToken } from "../../lib/auth.js";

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

    // 1. Check `portal_users` table in school-db if it exists
    if (env.DB) {
      try {
        const userRow = await env.DB.prepare(
          "SELECT id, email, user_code, password, role, th_name, en_name, sub_info FROM portal_users WHERE LOWER(email) = ? OR LOWER(user_code) = ? LIMIT 1"
        )
          .bind(lower, lower)
          .first();

        if (userRow) {
          if (userRow.password && userRow.password !== password) {
            return Response.json({ ok: false, error: "รหัสผ่านไม่ถูกต้อง" }, { status: 401 });
          }
          const role = userRow.role || "student";
          const token = role === "admin" ? await signAdminToken(env) : undefined;
          return Response.json({
            ok: true,
            role,
            token,
            usingDefaultPasscode: role === "admin" && !(env && env.ADMIN_PASSCODE),
            user: {
              role,
              thName: userRow.th_name || identifier,
              enName: userRow.en_name || userRow.th_name || identifier,
              thSub: userRow.sub_info || userRow.email || userRow.user_code,
              enSub: userRow.sub_info || userRow.email || userRow.user_code,
            },
          });
        }
      } catch {
        // `portal_users` table may not exist yet — continue to Admin check
      }
    }

    // 2. Check Admin passcode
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
        },
      });
    }

    if (isAdminTarget) {
      return Response.json({ ok: false, error: "รหัสผ่าน Admin ไม่ถูกต้อง" }, { status: 401 });
    }

    // 3. Allow explicit demo IDs only
    const demoMap = {
      "660412": "student",
      student: "student",
      "t-104": "teacher",
      teacher: "teacher",
      parent: "parent",
    };
    if (demoMap[lower]) {
      return Response.json({
        ok: true,
        role: demoMap[lower],
        user: { role: demoMap[lower] },
      });
    }

    return Response.json(
      {
        ok: false,
        error: "ไม่พบบัญชีนี้ในระบบ หรือรหัสผ่านไม่ถูกต้อง (หากเป็น Admin ให้ใช้รหัสผ่าน admin1234 หรือค่าที่ตั้งใน ADMIN_PASSCODE)",
      },
      { status: 401 }
    );
  } catch {
    return Response.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }
}
