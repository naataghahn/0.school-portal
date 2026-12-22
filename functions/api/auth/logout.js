// Cloudflare Pages Function: POST /api/auth/logout
// Clears the shared `wtn_sso` cookie.
import { buildSsoCookieHeader } from "../../../lib/auth.js";

export async function onRequestPost(context) {
  const { request } = context;
  return Response.json(
    { ok: true },
    {
      status: 200,
      headers: {
        "Set-Cookie": buildSsoCookieHeader(request, "", 0),
      },
    }
  );
}
