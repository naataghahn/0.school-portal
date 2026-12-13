// Cloudflare Pages Function: POST /api/auth
// Automatically detects user role from school-db (`portal_users` if present) or ADMIN_PASSCODE.
import { getAdminPasscode, signAdminToken } from "../../lib/auth.js";

export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    const body = await request.json();
    const identifier = String(body?.identifier || body?.username || "").trim();
    const password = String(body?.password || "");

    if (!identifier) {
      return Response.json({ ok: false, error: "Please enter your email or ID" }, { status: 400 });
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
            return Response.json({ ok: false, error: "Invalid password" }, { status: 401 });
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
        // `portal_users` table may not exist yet — continue to admin/auto-role check
      }
    }

    // 2. Check Admin passcode (works with "admin", ADMIN_EMAIL, or any email when ADMIN_EMAIL is not restricted)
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
      return Response.json({ ok: false, error: "Invalid admin passcode" }, { status: 401 });
    }

    // 3. Fallback auto-role detection for standard school IDs/emails
    let detectedRole = "student";
    if (lower.startsWith("t-") || lower.includes("teacher")) {
      detectedRole = "teacher";
    } else if (lower.startsWith("p-") || lower.includes("parent")) {
      detectedRole = "parent";
    }

    return Response.json({
      ok: true,
      role: detectedRole,
      user: {
        role: detectedRole,
        thName: identifier,
        enName: identifier,
      },
    });
  } catch {
    return Response.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }
}
