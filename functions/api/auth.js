// Cloudflare Pages Function: POST /api/auth
import { getAdminPasscode, signAdminToken } from "../../lib/auth.js";

export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    const body = await request.json();
    const role = body?.role;
    const password = String(body?.password || "");

    if (role !== "admin") {
      return Response.json({ ok: false, error: "Unsupported role for server auth" }, { status: 400 });
    }

    const expected = getAdminPasscode(env);
    if (password !== expected) {
      return Response.json({ ok: false, error: "Invalid admin passcode" }, { status: 401 });
    }

    const token = await signAdminToken(env);
    const usingDefaultPasscode = !(env && env.ADMIN_PASSCODE);
    return Response.json({ ok: true, token, usingDefaultPasscode });
  } catch {
    return Response.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }
}
