// Cloudflare Pages Function: GET /api/portal
// Reads shared tables (Config, TT_Config, Period_Settings, Teachers) AND portal_* tables from school-db.

function convertDriveUrl(url, size = "w1000") {
  if (!url) return "";
  const str = String(url).trim();
  if (str.includes("drive.google.com") || str.includes("docs.google.com")) {
    const match = str.match(/(?:id=|\/d\/)([a-zA-Z0-9_-]{25,45})/);
    if (match && match[1]) {
      return `https://drive.google.com/thumbnail?id=${match[1]}&sz=${size}`;
    }
  }
  return str;
}

async function safeAll(db, sql) {
  try {
    const res = await db.prepare(sql).all();
    return res.results || [];
  } catch {
    return null;
  }
}

function safeJsonArray(raw) {
  try {
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed) ? parsed.map((u) => convertDriveUrl(u, "w1000")).filter(Boolean) : [];
  } catch {
    return [];
  }
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const reqUrl = new URL(request.url);
  const bypassCache = reqUrl.searchParams.has("_t");

  if (!env.DB) {
    return Response.json(
      { source: "fallback", message: "D1 binding 'DB' (school-db) is not configured yet." },
      { status: 200 }
    );
  }

  try {
    const [
      mainConfigRows,
      ttConfigRows,
      periodRows,
      teacherRows,
      portalSettingsRows,
      servicesRows,
      announcementsRowsV3,
      eventsRows,
      slidesRows,
      galleryRows,
      extraStaffRows,
      documentsRowsV2,
      menusRows,
      teacherSitesRows,
      awardsRows,
      videosRows,
    ] = await Promise.all([
      safeAll(env.DB, "SELECT Key, Value FROM Config"),
      safeAll(env.DB, "SELECT Key, Value FROM TT_Config"),
      safeAll(env.DB, "SELECT Period_Number, Start_Time, End_Time, Period_Type FROM Period_Settings ORDER BY CAST(Period_Number AS INTEGER) ASC"),
      safeAll(env.DB, "SELECT TeacherID, Name, Role, Assigned_Class, Pic FROM Teachers ORDER BY Role ASC, Name ASC"),
      safeAll(env.DB, "SELECT key, value FROM portal_settings"),
      safeAll(env.DB, "SELECT id, icon, category, roles, th_title, en_title, th_desc, en_desc, url, color, sort_order, is_active FROM portal_services ORDER BY sort_order ASC"),
      safeAll(
        env.DB,
        "SELECT id, cat, th_date, en_date, th_title, en_title, th_summary, en_summary, th_body, en_body, cover_image, gallery_json, is_pinned, is_active, video_url, attachment_url, submitted_by FROM portal_announcements ORDER BY is_pinned DESC, created_at DESC LIMIT 40"
      ),
      safeAll(env.DB, "SELECT id, event_date, event_time, th_title, en_title FROM portal_events ORDER BY event_date ASC LIMIT 50"),
      safeAll(env.DB, "SELECT id, image_url, th_title, en_title, th_subtitle, en_subtitle, cta_label_th, cta_label_en, cta_target, sort_order, is_active FROM portal_slides ORDER BY sort_order ASC"),
      safeAll(env.DB, "SELECT id, album, image_url, th_caption, en_caption, event_date, sort_order FROM portal_gallery ORDER BY sort_order ASC, event_date DESC"),
      safeAll(env.DB, "SELECT id, group_name, name, position, department, photo_url, sort_order FROM portal_staff_extra ORDER BY sort_order ASC, name ASC"),
      safeAll(env.DB, "SELECT id, category, ita_code, title, description, file_url, doc_date, sort_order, download_count FROM portal_documents ORDER BY sort_order ASC, doc_date DESC"),
      safeAll(env.DB, "SELECT id, parent_id, th_label, en_label, url, target_blank, sort_order, is_active FROM portal_menus ORDER BY sort_order ASC, th_label ASC"),
      safeAll(env.DB, "SELECT id, teacher_name, position, department, site_type, title, description, url, photo_url, sort_order, is_active FROM portal_teacher_sites ORDER BY sort_order ASC, teacher_name ASC"),
      safeAll(env.DB, "SELECT id, academic_year, category, level, title, recipient, description, image_url, award_date, sort_order, is_active FROM portal_awards ORDER BY sort_order ASC, academic_year DESC, award_date DESC"),
      safeAll(env.DB, "SELECT id, category, title, youtube_url, description, sort_order, is_active FROM portal_videos ORDER BY sort_order ASC"),
    ]);

    let documentsRows = documentsRowsV2;
    if (documentsRows === null) {
      documentsRows = await safeAll(
        env.DB,
        "SELECT id, category, ita_code, title, description, file_url, doc_date, sort_order FROM portal_documents ORDER BY sort_order ASC, doc_date DESC"
      );
    }

    // Fallback query if portal_announcements doesn't have newer columns yet
    let announcementsRows = announcementsRowsV3;
    if (announcementsRows === null) {
      announcementsRows = await safeAll(
        env.DB,
        "SELECT id, cat, th_date, en_date, th_title, en_title, th_summary, en_summary, th_body, en_body, cover_image, gallery_json, is_pinned, is_active, video_url, attachment_url FROM portal_announcements ORDER BY is_pinned DESC, created_at DESC LIMIT 40"
      );
    }
    if (announcementsRows === null) {
      announcementsRows = await safeAll(
        env.DB,
        "SELECT id, cat, th_date, en_date, th_title, en_title, th_summary, en_summary, th_body, en_body, cover_image, gallery_json FROM portal_announcements ORDER BY created_at DESC LIMIT 40"
      );
    }
    if (announcementsRows === null) {
      announcementsRows = await safeAll(
        env.DB,
        "SELECT id, cat, th_date, en_date, th_title, en_title, th_summary, en_summary, th_body, en_body FROM portal_announcements ORDER BY created_at DESC LIMIT 40"
      );
    }

    const settings = {};
    for (const row of mainConfigRows || []) {
      if (row.Key === "Site_Name" && row.Value) {
        const parts = String(row.Value).split("-");
        if (parts.length > 1) settings.schoolNameTh = parts[parts.length - 1].trim();
      }
      if (row.Key === "School_Logo_Link" && row.Value && !String(row.Value).includes("วาง_URL_")) {
        settings.logoUrl = convertDriveUrl(row.Value, "w500");
      }
    }

    let term = "";
    let year = "";
    for (const row of ttConfigRows || []) {
      const k = String(row.Key || "").toUpperCase();
      if (k === "SCHOOL_NAME" && row.Value) settings.schoolNameTh = String(row.Value).trim();
      if (k === "LOGO" && row.Value) settings.logoUrl = convertDriveUrl(row.Value, "w500");
      if (k === "ACTIVE_TERM" && row.Value) term = String(row.Value).trim();
      if (k === "ACTIVE_YEAR" && row.Value) year = String(row.Value).trim();
    }
    if (term && year) {
      settings.semesterTh = `ภาคเรียนที่ ${term} / ${year}`;
      settings.semesterEn = `Semester ${term} / ${year}`;
    }

    for (const row of portalSettingsRows || []) {
      if (row.key === "lineChannelToken") {
        // Never leak LINE Channel Access Token publicly — only expose whether one is saved
        if (row.value && String(row.value).trim()) settings.hasLineChannelToken = "1";
        continue;
      }
      if (row.value !== undefined && row.value !== null && row.value !== "") {
        settings[row.key] =
          row.key === "logoUrl" || row.key === "principalPhoto"
            ? convertDriveUrl(row.value, "w800")
            : row.key === "orgChartImage" || row.key === "popupImage" || row.key === "seoImage"
            ? convertDriveUrl(row.value, "w1600")
            : row.value;
      }
    }

    const bellSchedule = (periodRows || [])
      .filter((p) => p.Start_Time || p.End_Time)
      .map((p) => {
        const typeStr = String(p.Period_Type || "").trim();
        const isBreak = typeStr.includes("พัก") || typeStr.toLowerCase().includes("break");
        return {
          time: `${p.Start_Time || ""} - ${p.End_Time || ""}`.trim(),
          th: isBreak ? typeStr || `พัก (คาบ ${p.Period_Number})` : `คาบที่ ${p.Period_Number}${typeStr ? ` (${typeStr})` : ""}`,
          en: isBreak ? `Break (P${p.Period_Number})` : `Period ${p.Period_Number}`,
        };
      });

    const teachers = (teacherRows || []).map((t) => ({
      id: t.TeacherID || "",
      name: t.Name || "",
      role: t.Role || "Teacher",
      assignedClass: t.Assigned_Class || "-",
      pic: convertDriveUrl(t.Pic || "", "w500"),
    }));

    const extraStaff = (extraStaffRows || []).map((r) => ({
      id: r.id,
      groupName: r.group_name || "คณะกรรมการสถานศึกษา",
      name: r.name || "",
      position: r.position || "",
      department: r.department || "",
      pic: convertDriveUrl(r.photo_url || "", "w500"),
      sortOrder: r.sort_order ?? 0,
    }));

    const documents = (documentsRows || []).map((d) => ({
      id: d.id,
      category: d.category || "เอกสารทั่วไป",
      itaCode: d.ita_code || "",
      title: d.title || "",
      description: d.description || "",
      fileUrl: d.file_url || "",
      docDate: d.doc_date || "",
      sortOrder: d.sort_order ?? 0,
      downloadCount: Number(d.download_count || 0),
    }));

    const awards = (awardsRows || []).map((a) => ({
      id: a.id,
      academicYear: a.academic_year || "2569",
      category: a.category || "วิชาการ",
      level: a.level || "ระดับเขตพื้นที่",
      title: a.title || "",
      recipient: a.recipient || "",
      description: a.description || "",
      imageUrl: convertDriveUrl(a.image_url || "", "w1000"),
      awardDate: a.award_date || "",
      sortOrder: a.sort_order ?? 0,
      isActive: a.is_active ?? 1,
    }));

    const videos = (videosRows || []).map((v) => ({
      id: v.id,
      category: v.category || "กิจกรรมโรงเรียน",
      title: v.title || "",
      youtubeUrl: v.youtube_url || "",
      description: v.description || "",
      sortOrder: v.sort_order ?? 0,
      isActive: v.is_active ?? 1,
    }));

    const menus = (menusRows || []).map((m) => ({
      id: m.id,
      parentId: m.parent_id || "",
      thLabel: m.th_label || "",
      enLabel: m.en_label || m.th_label || "",
      url: m.url || "#",
      targetBlank: m.target_blank ?? 0,
      sortOrder: m.sort_order ?? 0,
      isActive: m.is_active ?? 1,
    }));

    const teacherSites = (teacherSitesRows || []).map((t) => ({
      id: t.id,
      teacherName: t.teacher_name || "",
      position: t.position || "",
      department: t.department || "กลุ่มสาระทั่วไป",
      siteType: t.site_type || "เว็บไซต์/สื่อการสอน",
      title: t.title || "",
      description: t.description || "",
      url: t.url || "",
      pic: convertDriveUrl(t.photo_url || "", "w500"),
      sortOrder: t.sort_order ?? 0,
      isActive: t.is_active ?? 1,
    }));

    return Response.json(
      {
        source: "d1",
        services: mapServices(servicesRows || []),
        announcements: mapAnnouncements(announcementsRows || []),
        events: mapEvents(eventsRows || []),
        slides: mapSlides(slidesRows || []),
        gallery: mapGallery(galleryRows || []),
        teachers,
        extraStaff,
        documents,
        menus,
        teacherSites,
        awards,
        videos,
        bellSchedule,
        settings,
      },
      {
        headers: {
          "Cache-Control": bypassCache ? "no-store" : "public, max-age=15, stale-while-revalidate=60",
        },
      }
    );
  } catch (err) {
    return Response.json({ source: "fallback", error: err.message }, { status: 200 });
  }
}

function mapServices(rows) {
  return rows.map((row) => ({
    id: row.id,
    icon: row.icon,
    category: row.category,
    roles: safeParseRoles(row.roles),
    thTitle: row.th_title,
    enTitle: row.en_title,
    thDesc: row.th_desc,
    enDesc: row.en_desc,
    url: row.url,
    color: row.color || "#eab308",
    sortOrder: row.sort_order ?? 0,
    isActive: row.is_active ?? 1,
  }));
}

function mapAnnouncements(rows) {
  return rows.map((row) => ({
    id: row.id,
    cat: row.cat,
    thDate: row.th_date,
    enDate: row.en_date,
    thTitle: row.th_title,
    enTitle: row.en_title,
    thSummary: row.th_summary,
    enSummary: row.en_summary,
    thBody: row.th_body,
    enBody: row.en_body,
    coverImage: convertDriveUrl(row.cover_image || "", "w1200"),
    gallery: safeJsonArray(row.gallery_json),
    isPinned: row.is_pinned ?? 0,
    isActive: row.is_active ?? 1,
    videoUrl: row.video_url || "",
    attachmentUrl: row.attachment_url || "",
    submittedBy: row.submitted_by || "",
  }));
}

function mapEvents(rows) {
  return rows.map((row) => ({
    id: row.id,
    date: row.event_date,
    time: row.event_time,
    th: row.th_title,
    en: row.en_title,
  }));
}

function mapSlides(rows) {
  return rows.map((row) => ({
    id: row.id,
    imageUrl: convertDriveUrl(row.image_url || "", "w1600"),
    thTitle: row.th_title,
    enTitle: row.en_title,
    thSubtitle: row.th_subtitle,
    enSubtitle: row.en_subtitle,
    ctaLabelTh: row.cta_label_th || "ระบบบริการออนไลน์",
    ctaLabelEn: row.cta_label_en || "Online Services",
    ctaTarget: row.cta_target || "portal",
    sortOrder: row.sort_order ?? 0,
    isActive: row.is_active ?? 1,
  }));
}

function mapGallery(rows) {
  return rows.map((row) => ({
    id: row.id,
    album: row.album || "กิจกรรม",
    imageUrl: convertDriveUrl(row.image_url || "", "w1200"),
    thCaption: row.th_caption,
    enCaption: row.en_caption,
    eventDate: row.event_date || "",
    sortOrder: row.sort_order ?? 0,
  }));
}

function safeParseRoles(raw) {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : ["student", "teacher", "parent"];
  } catch {
    return ["student", "teacher", "parent"];
  }
}
