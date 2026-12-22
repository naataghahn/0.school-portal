// Cloudflare Pages Function: POST /api/auth/google
// Verifies Google ID Token via oauth2.googleapis.com/tokeninfo (checks aud & email_verified),
// then matches email against the `Teachers` table in school-db and checks `Role` for admin permission.
import { buildSsoCookieHeader, isAdminRole, signAdminToken, signSsoToken } from "../../../lib/auth.js";

const DEFAULT_GOOGLE_CLIENT_ID = "369001727441-qtqh8v5mm0964b3niuaphh6pgtn5kdae.apps.googleusercontent.com";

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

export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    const body = await request.json();
    const credential = String(body?.credential || "").trim();
    if (!credential) {
      return Response.json({ ok: false, error: "ไม่พบ Google ID Token" }, { status: 400 });
    }

    const expectedAud = (env && env.GOOGLE_CLIENT_ID) || DEFAULT_GOOGLE_CLIENT_ID;
    const tokenRes = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`
    );

    if (!tokenRes.ok) {
      return Response.json({ ok: false, error: "ไม่สามารถยืนยัน Google ID Token ได้" }, { status: 401 });
    }

    const info = await tokenRes.json();
    if (info.aud !== expectedAud) {
      return Response.json({ ok: false, error: "Google Client ID (aud) ไม่ตรงกัน" }, { status: 401 });
    }

    const emailVerified = info.email_verified === true || info.email_verified === "true";
    const email = String(info.email || "").trim().toLowerCase();
    if (!emailVerified || !email) {
      return Response.json({ ok: false, error: "อีเมล Google ยังไม่ได้รับการยืนยัน" }, { status: 401 });
    }

    if (!env.DB) {
      return Response.json({ ok: false, error: "ไม่พบการเชื่อมต่อฐานข้อมูล school-db" }, { status: 503 });
    }

    const { results: teachers } = await env.DB.prepare("SELECT * FROM Teachers").all();
    const matched = (teachers || []).find((t) => {
      const u = String(t.Username || "").trim().toLowerCase();
      const id = String(t.TeacherID || "").trim().toLowerCase();
      return u === email || id === email;
    });

    if (!matched) {
      return Response.json(
        { ok: false, error: `ไม่พบอีเมล ${email} ในตาราง Teachers ของ school-db` },
        { status: 403 }
      );
    }

    const rowID = String(matched.TeacherID || "").trim();
    const adminFlag = isAdminRole(matched.Role);
    const role = adminFlag ? "admin" : "teacher";
    const subParts = [];
    if (matched.Role) subParts.push(String(matched.Role));
    if (matched.Assigned_Class && matched.Assigned_Class !== "-") subParts.push(`ที่ปรึกษา ${matched.Assigned_Class}`);
    if (rowID) subParts.push(rowID);
    const sub = subParts.join(" • ") || "Teacher";

    const token = adminFlag ? await signAdminToken(env, { teacherId: rowID, role: matched.Role }) : undefined;
    const ssoToken = await signSsoToken(env, { id: rowID, teacherId: rowID, role, dbRole: matched.Role || "Teacher", name: matched.Name || info.name || email });

    return Response.json(
      {
        ok: true,
        role,
        token,
        ssoToken,
        user: {
          id: rowID,
          role,
          dbRole: matched.Role || "Teacher",
          thName: matched.Name || info.name || email,
          enName: matched.Name || info.name || email,
          thSub: sub,
          enSub: sub,
          pic: convertDriveUrl(matched.Pic || "") || info.picture || "",
        },
      },
      { headers: { "Set-Cookie": buildSsoCookieHeader(request, ssoToken) } }
    );
  } catch (err) {
    return Response.json({ ok: false, error: err.message || "Google login failed" }, { status: 500 });
  }
}
