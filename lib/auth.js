// Shared HMAC-SHA256 token & role helper for Cloudflare Pages Functions (Web Crypto API)

export function getAdminPasscode(env) {
  return (env && env.ADMIN_PASSCODE) || "";
}

function getSigningSecret(env) {
  const secret = env && (env.ADMIN_SECRET || env.ADMIN_PASSCODE);
  if (!secret) {
    throw new Error("Missing ADMIN_SECRET environment variable");
  }
  return secret;
}

export function isAdminRole(rawRole) {
  const r = String(rawRole || "").trim().toLowerCase();
  return r.includes("admin") || r === "ผู้ดูแลระบบ" || r.includes("ผู้อำนวยการ") || r.includes("director");
}

function toBase64Url(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str) {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function importHmacKey(secret) {
  const enc = new TextEncoder();
  return crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

export async function signAdminToken(env, extra = {}, ttlSeconds = 60 * 60 * 24 * 7) {
  return signSsoToken(
    env,
    {
      ...extra,
      dbRole: extra.dbRole || extra.role || "Admin",
      role: "admin",
      teacherId: extra.teacherId || "",
    },
    ttlSeconds
  );
}

export async function signSsoToken(env, userPayload = {}, ttlSeconds = 60 * 60 * 24 * 7) {
  const payload = JSON.stringify({
    ...userPayload,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  });
  const payloadB64 = toBase64Url(new TextEncoder().encode(payload));
  const key = await importHmacKey(getSigningSecret(env));
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payloadB64));
  const sigB64 = toBase64Url(new Uint8Array(sig));
  return `${payloadB64}.${sigB64}`;
}

export async function verifySsoToken(token, env) {
  const parts = String(token || "").split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sigB64] = parts;
  try {
    const key = await importHmacKey(getSigningSecret(env));
    const ok = await crypto.subtle.verify(
      "HMAC",
      key,
      fromBase64Url(sigB64),
      new TextEncoder().encode(payloadB64)
    );
    if (!ok) return null;
    const payload = JSON.parse(new TextDecoder().decode(fromBase64Url(payloadB64)));
    if (!payload.exp || payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

export function buildSsoCookieHeader(request, token, maxAgeSeconds = 60 * 60 * 24 * 7) {
  const url = new URL(request.url);
  const host = url.hostname.toLowerCase();
  const domainPart = host === "wtn.ac.th" || host.endsWith(".wtn.ac.th") ? "; Domain=.wtn.ac.th" : "";
  const securePart = url.protocol === "https:" ? "; Secure" : "";
  return `wtn_sso=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSeconds}${domainPart}${securePart}`;
}

export async function getAdminActor(request, env) {
  const auth = request.headers.get("Authorization") || "";
  if (!auth.startsWith("Bearer ")) return null;
  const token = auth.slice(7).trim();
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [payloadB64, sigB64] = parts;
  try {
    const key = await importHmacKey(getSigningSecret(env));
    const ok = await crypto.subtle.verify(
      "HMAC",
      key,
      fromBase64Url(sigB64),
      new TextEncoder().encode(payloadB64)
    );
    if (!ok) return null;

    const payload = JSON.parse(new TextDecoder().decode(fromBase64Url(payloadB64)));
    if (payload.role !== "admin" && !isAdminRole(payload.role)) return null;
    if (!payload.exp || payload.exp < Math.floor(Date.now() / 1000)) return null;

    let actorName = payload.name || payload.teacherId || "Admin";
    let actorRole = payload.dbRole || payload.role || "Admin";

    // Verify Teachers.Role in school-db when token belongs to a teacher record
    if (payload.teacherId && env?.DB) {
      const t = await env.DB.prepare("SELECT Role, Name FROM Teachers WHERE TeacherID = ? LIMIT 1")
        .bind(String(payload.teacherId))
        .first();
      if (!t || !isAdminRole(t.Role)) {
        return null;
      }
      if (t.Name) actorName = String(t.Name);
      if (t.Role) actorRole = String(t.Role);
    }

    return {
      teacherId: String(payload.teacherId || ""),
      name: actorName,
      role: actorRole,
    };
  } catch {
    return null;
  }
}

export async function verifyAdminToken(request, env) {
  return Boolean(await getAdminActor(request, env));
}

function extractCookieToken(request, cookieName = "wtn_sso") {
  const cookieHeader = request.headers.get("Cookie") || "";
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${cookieName}=([^;]+)`));
  return match ? decodeURIComponent(match[1]) : "";
}

export async function getTeacherActor(request, env) {
  const auth = request.headers.get("Authorization") || "";
  const bearer = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  const token = bearer || extractCookieToken(request, "wtn_sso");
  if (!token) return null;

  const payload = await verifySsoToken(token, env);
  if (!payload) return null;

  const roleLower = String(payload.role || "").toLowerCase();
  const isStaffToken = roleLower === "teacher" || roleLower === "admin" || isAdminRole(payload.role);
  if (!isStaffToken) return null;

  const teacherId = String(payload.teacherId || payload.id || "").trim();
  let actorName = String(payload.name || teacherId || "ครู/บุคลากร");
  let actorRole = String(payload.dbRole || payload.role || "Teacher");
  let pic = "";
  let isAdmin = roleLower === "admin" || isAdminRole(actorRole);

  if (teacherId && env?.DB) {
    try {
      const t = await env.DB.prepare("SELECT TeacherID, Name, Role, Pic FROM Teachers WHERE TeacherID = ? LIMIT 1")
        .bind(teacherId)
        .first();
      if (!t) return null;
      if (t.Name) actorName = String(t.Name);
      if (t.Role) {
        actorRole = String(t.Role);
        isAdmin = isAdminRole(t.Role);
      }
      if (t.Pic) pic = String(t.Pic);
    } catch {
      return null;
    }
  } else if (!isAdmin) {
    return null;
  }

  return {
    teacherId,
    name: actorName,
    role: actorRole,
    pic,
    isAdmin,
  };
}
