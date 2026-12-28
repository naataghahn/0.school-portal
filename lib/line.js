// Shared LINE Messaging API Push helper (reads Channel Access Token & targets from school-db or CF env)
import { isAdminRole } from "./auth.js";

async function loadLineConfig(env) {
  const cfg = {
    enabled: false,
    token: String(env?.LINE_CHANNEL_ACCESS_TOKEN || "").trim(),
    targets: [],
    notifyAdmins: true,
  };

  if (!env?.DB) return cfg;

  try {
    const { results } = await env.DB.prepare(
      "SELECT key, value FROM portal_settings WHERE key IN ('lineNotifyEnabled','lineChannelToken','lineNotifyTargets','lineNotifyAdmins')"
    ).all();

    const map = {};
    for (const r of results || []) map[r.key] = String(r.value ?? "");

    cfg.enabled = map.lineNotifyEnabled === "1";
    if (map.lineChannelToken && map.lineChannelToken.trim()) {
      cfg.token = map.lineChannelToken.trim();
    }
    cfg.notifyAdmins = map.lineNotifyAdmins !== "0";

    const rawTargets = String(map.lineNotifyTargets || "")
      .split(/[\r\n,;\s]+/)
      .map((s) => s.trim())
      .filter((s) => /^[UCR][0-9a-fA-F]{10,}$/.test(s));

    const targetSet = new Set(rawTargets);

    // Also pull LINE_UID from Admin rows in Teachers table when enabled
    if (cfg.notifyAdmins) {
      try {
        const { results: teachers } = await env.DB.prepare("SELECT Role, LINE_UID FROM Teachers").all();
        for (const t of teachers || []) {
          const uid = String(t.LINE_UID || "").trim();
          if (uid && /^[UCR][0-9a-fA-F]{10,}$/.test(uid) && isAdminRole(t.Role)) {
            targetSet.add(uid);
          }
        }
      } catch {
        // Ignore if Teachers table or LINE_UID column does not exist
      }
    }

    cfg.targets = Array.from(targetSet);
  } catch {
    // Ignore missing portal_settings table
  }

  return cfg;
}

export async function sendLinePushNotification(env, messageText, options = {}) {
  const cfg = await loadLineConfig(env);
  if (!options.force && !cfg.enabled) {
    return { sent: 0, skipped: true, reason: "LINE notification is disabled" };
  }
  if (!cfg.token) {
    return { sent: 0, skipped: true, reason: "ยังไม่ได้ตั้งค่า LINE Channel Access Token" };
  }
  if (cfg.targets.length === 0) {
    return { sent: 0, skipped: true, reason: "ไม่พบ LINE User ID / Group ID ปลายทาง" };
  }

  const text = String(messageText || "").trim().slice(0, 1900);
  if (!text) return { sent: 0, skipped: true, reason: "Empty message" };

  let sent = 0;
  const errors = [];

  for (const to of cfg.targets) {
    try {
      const res = await fetch("https://api.line.me/v2/bot/message/push", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${cfg.token}`,
        },
        body: JSON.stringify({
          to,
          messages: [{ type: "text", text }],
        }),
      });
      if (res.ok) {
        sent++;
      } else {
        const errBody = await res.text().catch(() => "");
        errors.push(`${to}: HTTP ${res.status} ${errBody.slice(0, 120)}`);
      }
    } catch (err) {
      errors.push(`${to}: ${err.message}`);
    }
  }

  return { sent, total: cfg.targets.length, errors };
}
