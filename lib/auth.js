// Shared HMAC-SHA256 token & role helper for Cloudflare Pages Functions (Web Crypto API)

const DEFAULT_SECRET = "school-portal-default-secret-change-in-cf-env";

export function getAdminPasscode(env) {
  return (env && env.ADMIN_PASSCODE) || "";
}

function getSigningSecret(env) {
  return (env && (env.ADMIN_SECRET || env.ADMIN_PASSCODE)) || DEFAULT_SECRET;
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

export async function signAdminToken(env, extra = {}, ttlSeconds = 60 * 60 * 24) {
  const payload = JSON.stringify({
    role: "admin",
    teacherId: extra.teacherId || "",
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  });
  const payloadB64 = toBase64Url(new TextEncoder().encode(payload));
  const key = await importHmacKey(getSigningSecret(env));
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payloadB64));
  const sigB64 = toBase64Url(new Uint8Array(sig));
  return `${payloadB64}.${sigB64}`;
}

export async function verifyAdminToken(request, env) {
  const auth = request.headers.get("Authorization") || "";
  if (!auth.startsWith("Bearer ")) return false;
  const token = auth.slice(7).trim();
  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [payloadB64, sigB64] = parts;
  try {
    const key = await importHmacKey(getSigningSecret(env));
    const ok = await crypto.subtle.verify(
      "HMAC",
      key,
      fromBase64Url(sigB64),
      new TextEncoder().encode(payloadB64)
    );
    if (!ok) return false;

    const payload = JSON.parse(new TextDecoder().decode(fromBase64Url(payloadB64)));
    if (payload.role !== "admin") return false;
    if (!payload.exp || payload.exp < Math.floor(Date.now() / 1000)) return false;

    // Verify Teachers.Role in school-db when token belongs to a teacher record
    if (payload.teacherId && env?.DB) {
      const t = await env.DB.prepare("SELECT Role FROM Teachers WHERE TeacherID = ? LIMIT 1")
        .bind(String(payload.teacherId))
        .first();
      if (!t || !isAdminRole(t.Role)) {
        return false;
      }
    }

    return true;
  } catch {
    return false;
  }
}
