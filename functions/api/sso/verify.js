// Cloudflare Pages Function: GET /api/sso/verify
// Verifies the shared `wtn_sso` cookie (or ?token=...) so other school apps on *.wtn.ac.th can read the logged-in user.
import { verifySsoToken } from "../../../lib/auth.js";

export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  let token = url.searchParams.get("token") || "";

  if (!token) {
    const cookie = request.headers.get("Cookie") || "";
    const match = cookie.match(/(?:^|;\s*)wtn_sso=([^;]+)/);
    if (match && match[1]) token = match[1];
  }

  if (!token) {
    return Response.json({ ok: false, authenticated: false }, { status: 401 });
  }

  const payload = await verifySsoToken(token, env);
  if (!payload) {
    return Response.json({ ok: false, authenticated: false }, { status: 401 });
  }

  return Response.json({
    ok: true,
    authenticated: true,
    user: {
      id: payload.id || payload.teacherId || "",
      role: payload.role || "student",
      dbRole: payload.dbRole || "",
      name: payload.name || "",
    },
  });
}
