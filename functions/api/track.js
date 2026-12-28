// Cloudflare Pages Function: POST /api/track
// Lightweight visitor counter (Bangkok UTC+7 daily buckets) & document download counter in school-db.

function getThaiDateIso() {
  const d = new Date(Date.now() + 7 * 3600 * 1000);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
}

async function ensureStatsTables(db) {
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS portal_stats_daily (
        stat_date TEXT PRIMARY KEY,
        views INTEGER NOT NULL DEFAULT 0
      )`
    )
    .run();
  try {
    await db.prepare("ALTER TABLE portal_documents ADD COLUMN download_count INTEGER NOT NULL DEFAULT 0").run();
  } catch {
    // Column already exists or table not created yet
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!env.DB) {
    return Response.json({ ok: false, error: "Database not configured" }, { status: 503 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  const type = String(body?.type || "pageview");

  try {
    await ensureStatsTables(env.DB);

    if (type === "doc_download") {
      const docId = String(body?.docId || "").trim();
      if (!docId || docId.length > 100) {
        return Response.json({ ok: false, error: "Invalid docId" }, { status: 400 });
      }
      await env.DB.prepare("UPDATE portal_documents SET download_count = COALESCE(download_count, 0) + 1 WHERE id = ?")
        .bind(docId)
        .run();
      const row = await env.DB.prepare("SELECT download_count FROM portal_documents WHERE id = ? LIMIT 1")
        .bind(docId)
        .first();
      return Response.json({ ok: true, docId, downloadCount: Number(row?.download_count || 0) });
    }

    // Default: pageview (or stats_only when count=false)
    const today = getThaiDateIso();
    const monthPrefix = today.slice(0, 7);
    const shouldIncrement = body?.increment !== false;

    if (shouldIncrement) {
      await env.DB.prepare(
        `INSERT INTO portal_stats_daily (stat_date, views) VALUES (?, 1)
         ON CONFLICT(stat_date) DO UPDATE SET views = views + 1`
      )
        .bind(today)
        .run();
    }

    const [todayRow, monthRow, totalRow] = await Promise.all([
      env.DB.prepare("SELECT views FROM portal_stats_daily WHERE stat_date = ?").bind(today).first(),
      env.DB.prepare("SELECT SUM(views) as s FROM portal_stats_daily WHERE stat_date LIKE ?").bind(`${monthPrefix}%`).first(),
      env.DB.prepare("SELECT SUM(views) as s FROM portal_stats_daily").first(),
    ]);

    return Response.json({
      ok: true,
      todayViews: Number(todayRow?.views || 0),
      monthViews: Number(monthRow?.s || 0),
      totalViews: Number(totalRow?.s || 0),
    });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}
