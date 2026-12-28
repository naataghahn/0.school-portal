// Dedicated Full-Screen Admin CMS (admin.html)
(function () {
  "use strict";

  const GOOGLE_CLIENT_ID = "369001727441-qtqh8v5mm0964b3niuaphh6pgtn5kdae.apps.googleusercontent.com";
  const SERVICE_COLORS = ["#ca8a04", "#18181b", "#d97706", "#0f766e", "#059669", "#2563eb", "#dc2626", "#7c3aed", "#52525b"];
  const ICON_LIST = ["book", "award", "calendar", "library", "mail", "shield", "wallet", "users", "clipboard", "lifeBuoy", "bus", "utensils"];

  const TAB_META = {
    overview: { title: "ภาพรวมระบบ (Dashboard)", desc: "สรุปข้อมูลหน้าเว็บไซต์โรงเรียนและทางลัดเข้าจัดการแต่ละส่วน" },
    slides: { title: "สไลด์แบนเนอร์หน้าแรก", desc: "เพิ่ม แก้ไข หรือจัดลำดับภาพสไลด์ขนาดใหญ่บนหน้าแรก" },
    announcements: { title: "ข่าวสารและรูปปก", desc: "โพสต์ข่าวประชาสัมพันธ์ พร้อมรูปหน้าปกและแกลเลอรีรูปภาพในข่าว" },
    gallery: { title: "คลังภาพกิจกรรม (Gallery)", desc: "เพิ่มและจัดหมวดหมู่ภาพกิจกรรมโรงเรียน (รองรับลิงก์ Google Drive)" },
    awards: { title: "ผลงานและรางวัลความภาคภูมิใจ (Awards)", desc: "บันทึกเกียรติบัตร รางวัลนักเรียน ครู และสถานศึกษา แยกตามปีการศึกษาและระดับรางวัล" },
    videos: { title: "คลังวิดีโอแนะนำโรงเรียน / กิจกรรม (YouTube)", desc: "เพิ่มคลิปวิดีโอ YouTube เพื่อแสดงบนหน้าแรกและหน้าข่าวสาร-แกลเลอรี" },
    staff: { title: "บุคลากรภายนอก & แผนผังองค์กร", desc: "เพิ่มรายชื่อคณะกรรมการ/บุคคลภายนอก และอัปโหลดลิงก์รูปแผนผังองค์กร" },
    teacherSites: { title: "พอร์ทัลเว็บไซต์ครู สื่อการสอน & Portfolio", desc: "เพิ่มลิงก์เว็บไซต์ สื่อการสอน หรือ Portfolio ของครูแต่ละคน พร้อมรูปโปรไฟล์" },
    menus: { title: "จัดการเมนูหลัก & เมนูย่อย (Navbar)", desc: "เพิ่มเมนูย่อยแบบ Dropdown เชื่อมโยงได้ทั้งหน้าภายในเว็บและลิงก์ภายนอก" },
    services: { title: "ระบบบริการและลิงก์พอร์ทัล", desc: "จัดการการ์ดบริการ สีประจำการ์ด และลิงก์ไปยังระบบย่อยทั้ง 3 โปรแกรม" },
    events: { title: "ปฏิทินการศึกษา", desc: "เพิ่มหรือลบกำหนดการและวันสำคัญบนปฏิทินโรงเรียน" },
    admissions: { title: "ใบสมัครเรียนออนไลน์ (Admissions)", desc: "ตรวจสอบรายชื่อผู้สมัครเรียนใหม่และอัปเดตสถานะการคัดเลือก" },
    documents: { title: "ศูนย์ดาวน์โหลดเอกสาร & งาน ITA", desc: "เพิ่มไฟล์เอกสาร PDF / Google Drive และรหัสตัวชี้วัด ITA (O1–O37)" },
    feedback: { title: "สายตรงผู้อำนวยการ & ข้อเสนอแนะ", desc: "รับเรื่องร้องเรียน ข้อเสนอแนะ และบันทึกคำชี้แจงตอบกลับ" },
    settings: { title: "ตั้งค่าเว็บไซต์ & ข้อมูลโรงเรียน", desc: "แก้ไขชื่อโรงเรียน โลโก้ สีหลัก คำขวัญ ประวัติ วิสัยทัศน์ ผู้บริหาร และแผนที่" },
  };

  const state = {
    user: JSON.parse(localStorage.getItem("portal_user") || "null"),
    token: localStorage.getItem("portal_admin_token") || "",
    tab: new URLSearchParams(window.location.search).get("tab") || "overview",
    slides: [],
    announcements: [],
    gallery: [],
    services: [],
    events: [],
    extraStaff: [],
    admissions: [],
    documents: [],
    feedback: [],
    menus: [],
    teacherSites: [],
    awards: [],
    videos: [],
    teachers: [],
    teachersCount: 0,
    settings: {
      schoolNameTh: "โรงเรียนวัฒนศึกษา",
      schoolNameEn: "Watthanashuksa School",
      taglineTh: "ศูนย์รวมระบบบริการการศึกษา",
      semesterTh: "ภาคเรียนที่ 1 / 2569",
      primaryColor: "#eab308",
      logoUrl: "https://drive.google.com/thumbnail?id=1I9gfOYHPcNMftZabvUzLgbctmOvkTbVt&sz=w500",
      heroMottoTh: "วิชาการเด่น เน้นคุณธรรม ก้าวล้ำเทคโนโลยี",
      visionTh: "",
      missionTh: "",
      historyTh: "",
      principalNameTh: "",
      principalTitleTh: "",
      principalPhoto: "",
      principalQuoteTh: "",
      statStudents: "850+",
      statTeachers: "65+",
      statAwards: "120+",
      statFounded: "2535",
      contactAddressTh: "",
      contactPhone: "",
      contactEmail: "",
      mapEmbedUrl: "",
      orgChartImage: "",
      facebookUrl: "",
      lineUrl: "",
      youtubeUrl: "",
      tickerEnabled: "1",
      tickerText: "",
      popupEnabled: "0",
      popupTitle: "",
      popupImage: "",
      popupLink: "",
      popupButtonText: "ดูรายละเอียดเพิ่มเติม",
      admissionsBannerEnabled: "1",
      admissionsBannerTitle: "เปิดรับสมัครนักเรียนใหม่ ประจำปีการศึกษา 2570",
      admissionsBannerSub: "เปิดรับสมัครระดับชั้นอนุบาล ประถมศึกษา และมัธยมศึกษา สมัครออนไลน์หรือตรวจสอบสถานะได้ตลอด 24 ชั่วโมง",
      programsJson: "",
      agenciesJson: "",
      seoDescription: "เว็บไซต์อย่างเป็นทางการโรงเรียนวัฒนศึกษา ศูนย์รวมข่าวสาร กิจกรรม ระบบบริการออนไลน์ เอกสาร ITA และระบบรับสมัครนักเรียน",
      seoImage: "",
      lineNotifyEnabled: "0",
      hasLineChannelToken: "",
      lineNotifyTargets: "",
      lineNotifyAdmins: "1",
    },
    search: {
      slides: "",
      announcements: "",
      announcementsStatus: "all",
      gallery: "",
      services: "",
      documents: "",
      staff: "",
      admissions: "",
      admissionsStatus: "all",
      feedback: "",
      feedbackStatus: "all",
      menus: "",
      teacherSites: "",
      awards: "",
      videos: "",
    },
    dashboard: {
      pendingAdmissions: 0,
      totalAdmissions: 0,
      pendingFeedback: 0,
      totalFeedback: 0,
      todayViews: 0,
      monthViews: 0,
      totalViews: 0,
      totalDocDownloads: 0,
      auditLogs: [],
    },
    editingSlideId: null,
    editingNewsId: null,
    editingGalleryId: null,
    editingStaffId: null,
    editingDocId: null,
    editingServiceId: null,
    editingMenuId: null,
    editingTeacherSiteId: null,
    editingAwardId: null,
    editingVideoId: null,
  };

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function convertDriveUrlClient(url, size = "w1200") {
    if (!url) return "";
    const str = String(url).trim();
    if (str.includes("drive.google.com") || str.includes("docs.google.com")) {
      const m = str.match(/(?:id=|\/d\/)([a-zA-Z0-9_-]{25,45})/);
      if (m && m[1]) return `https://drive.google.com/thumbnail?id=${m[1]}&sz=${size}`;
    }
    return str;
  }

  function todayISO() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function downloadCsv(filename, headers, rows) {
    const csvCell = (val) => {
      const s = String(val ?? "").replace(/"/g, '""');
      return `"${s}"`;
    };
    const lines = [headers.map(csvCell).join(","), ...rows.map((r) => r.map(csvCell).join(","))];
    const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function bindImagePreview(root, inputSel, previewSel, driveSize = "w800") {
    const inp = root.querySelector(inputSel);
    const box = root.querySelector(previewSel);
    if (!inp || !box) return;
    let reqId = 0;

    const renderPreview = () => {
      const raw = String(inp.value || "").trim();
      if (!raw) {
        box.innerHTML = "";
        return;
      }
      const converted = convertDriveUrlClient(raw, driveSize);
      const isDrive = raw.includes("drive.google.com") || raw.includes("docs.google.com");
      const curReq = ++reqId;
      box.innerHTML = `
        <div class="img-preview-card">
          <img class="img-preview-thumb" src="${esc(converted)}" alt="Preview" />
          <div class="img-preview-meta">
            <div class="img-preview-status">กำลังตรวจสอบรูปภาพ...</div>
            ${isDrive ? '<div class="img-preview-hint">แปลงลิงก์ Google Drive อัตโนมัติแล้ว</div>' : ""}
          </div>
        </div>
      `;
      const img = box.querySelector("img");
      const statusEl = box.querySelector(".img-preview-status");
      img.addEventListener("load", () => {
        if (curReq !== reqId) return;
        statusEl.textContent = `✓ โหลดรูปสำเร็จ (${img.naturalWidth}×${img.naturalHeight} px)`;
        statusEl.className = "img-preview-status ok";
      });
      img.addEventListener("error", () => {
        if (curReq !== reqId) return;
        img.style.display = "none";
        statusEl.textContent = isDrive
          ? "⚠️ โหลดรูปไม่ขึ้น — กรุณาตั้งค่าแชร์ไฟล์ใน Google Drive เป็น “ทุกคนที่มีลิงก์” (Anyone with the link)"
          : "⚠️ โหลดรูปไม่ขึ้น — กรุณาตรวจสอบลิงก์ URL รูปภาพอีกครั้ง";
        statusEl.className = "img-preview-status err";
      });
    };

    inp.addEventListener("input", renderPreview);
    inp.addEventListener("change", renderPreview);
    renderPreview();
  }

  function attachRichToolbar(root, textareaSel) {
    const ta = root.querySelector(textareaSel);
    if (!ta) return;
    root.querySelectorAll("[data-fmt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const fmt = btn.dataset.fmt;
        const start = ta.selectionStart ?? ta.value.length;
        const end = ta.selectionEnd ?? ta.value.length;
        const selected = ta.value.slice(start, end);
        let insert = "";
        if (fmt === "bold") insert = `**${selected || "ข้อความตัวหนา"}**`;
        else if (fmt === "heading") insert = `\n### ${selected || "หัวข้อย่อย"}\n`;
        else if (fmt === "bullet") insert = `\n- ${selected || "รายการที่ 1"}`;
        else if (fmt === "link") insert = `[${selected || "คลิกดูรายละเอียด"}](https://)`;
        ta.value = ta.value.slice(0, start) + insert + ta.value.slice(end);
        ta.focus();
        const pos = start + insert.length;
        ta.setSelectionRange(pos, pos);
      });
    });
  }

  function showStatus(msg, isError = false) {
    const el = $("#adminStatusBanner");
    if (!el) return;
    el.textContent = msg;
    el.className = isError ? "form-error" : "form-status";
    el.classList.remove("hidden");
    setTimeout(() => el.classList.add("hidden"), isError ? 8000 : 3500);
  }

  function isAuthenticatedAdmin() {
    return Boolean(state.user && state.user.role === "admin" && state.token);
  }

  function updateShellVisibility() {
    const ok = isAuthenticatedAdmin();
    $("#adminLoginGate").classList.toggle("hidden", ok);
    $("#adminWorkspace").classList.toggle("hidden", !ok);

    if (!ok) {
      initGoogleGate();
      return;
    }

    $("#adminUserName").textContent = state.user.thName || state.user.enName || "Admin";
    $("#adminUserRole").textContent = state.user.dbRole || "Admin";
    const av = $("#adminUserAvatar");
    if (state.user.pic) {
      av.classList.add("has-img");
      av.innerHTML = `<img src="${esc(state.user.pic)}" alt="Avatar" />`;
      av.querySelector("img")?.addEventListener("error", () => {
        av.classList.remove("has-img");
        av.textContent = (state.user.thName || "AD").slice(0, 2);
      });
    } else {
      av.classList.remove("has-img");
      av.textContent = (state.user.thName || "AD").slice(0, 2);
    }
  }

  async function loadPortalData() {
    try {
      const res = await fetch(`/api/portal?_t=${Date.now()}`, {
        headers: { Accept: "application/json" },
        cache: "no-store",
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data.source !== "d1") return;
      state.slides = data.slides || [];
      state.announcements = data.announcements || [];
      state.gallery = data.gallery || [];
      state.services = data.services || [];
      state.events = data.events || [];
      state.extraStaff = data.extraStaff || [];
      state.documents = data.documents || [];
      state.menus = data.menus || [];
      state.teacherSites = data.teacherSites || [];
      state.awards = data.awards || [];
      state.videos = data.videos || [];
      state.teachers = Array.isArray(data.teachers) ? data.teachers : [];
      state.teachersCount = state.teachers.length;
      if (data.settings) Object.assign(state.settings, data.settings);

      if (state.settings.schoolNameTh) {
        $("#adminSidebarSchool").textContent = state.settings.schoolNameTh;
        $("#adminGateSchool").textContent = `${state.settings.schoolNameTh} — ตรวจสอบสิทธิ์จากตาราง Teachers`;
      }
      if (state.settings.logoUrl) {
        $("#adminSidebarLogo").src = state.settings.logoUrl;
        $("#adminGateLogo").src = state.settings.logoUrl;
      }
      renderTab();
    } catch {
      // ignore offline
    }
  }

  async function callAdminApi(action, data) {
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${state.token}`,
        },
        body: JSON.stringify({ action, data }),
      });
      const out = await res.json();
      if (!res.ok || !out.ok) {
        if (res.status === 401) {
          localStorage.removeItem("portal_admin_token");
          localStorage.removeItem("portal_user");
          state.token = "";
          state.user = null;
          updateShellVisibility();
          const errEl = $("#gateError");
          if (errEl) {
            errEl.textContent = "เซสชันหมดอายุหรือไม่มีสิทธิ์ Admin กรุณาเข้าสู่ระบบใหม่";
            errEl.classList.remove("hidden");
          }
          showStatus("เซสชันหมดอายุหรือไม่มีสิทธิ์ Admin กรุณาเข้าสู่ระบบใหม่", true);
        } else {
          showStatus(out.error || "บันทึกข้อมูลไม่สำเร็จ", true);
        }
        return null;
      }
      await loadPortalData();
      return out;
    } catch (err) {
      showStatus(err.message || "เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์", true);
      return null;
    }
  }

  function switchTab(tabName) {
    if (!TAB_META[tabName]) tabName = "overview";
    state.tab = tabName;
    $$("[data-tab]").forEach((btn) => btn.classList.toggle("active", btn.dataset.tab === tabName));
    $("#adminPageTitle").textContent = TAB_META[tabName].title;
    $("#adminPageDesc").textContent = TAB_META[tabName].desc;
    $("#adminSidebar")?.classList.remove("open");
    $("#adminSidebarBackdrop")?.classList.add("hidden");
    if (tabName === "overview") {
      loadDashboardMeta();
    } else if (tabName === "admissions") {
      loadAdmissions();
    } else if (tabName === "feedback") {
      loadFeedback();
    }
    renderTab();
  }

  async function loadDashboardMeta() {
    if (!state.token) return;
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${state.token}`,
        },
        body: JSON.stringify({ action: "get_dashboard_meta", data: {} }),
      });
      const out = await res.json();
      if (out.ok) {
        state.dashboard = {
          pendingAdmissions: Number(out.pendingAdmissions || 0),
          totalAdmissions: Number(out.totalAdmissions || 0),
          pendingFeedback: Number(out.pendingFeedback || 0),
          totalFeedback: Number(out.totalFeedback || 0),
          todayViews: Number(out.todayViews || 0),
          monthViews: Number(out.monthViews || 0),
          totalViews: Number(out.totalViews || 0),
          totalDocDownloads: Number(out.totalDocDownloads || 0),
          auditLogs: Array.isArray(out.auditLogs) ? out.auditLogs : [],
        };
        if (state.tab === "overview") renderTab();
      }
    } catch {
      // ignore
    }
  }

  async function loadFeedback() {
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${state.token}`,
        },
        body: JSON.stringify({ action: "list_feedback", data: {} }),
      });
      const out = await res.json();
      if (out.ok) {
        state.feedback = out.feedback || [];
        renderTab();
      }
    } catch {
      // ignore
    }
  }

  async function loadAdmissions() {
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${state.token}`,
        },
        body: JSON.stringify({ action: "list_admissions", data: {} }),
      });
      const out = await res.json();
      if (out.ok) {
        state.admissions = out.admissions || [];
        renderTab();
      }
    } catch {
      // ignore
    }
  }

  function renderTab() {
    if (!isAuthenticatedAdmin()) return;
    const area = $("#adminContentArea");
    if (!area) return;

    if (state.tab === "overview") {
      const d = state.dashboard;
      area.innerHTML = `
        <div class="admin-overview-grid">
          <div class="admin-stat-card" data-jump-tab="overview">
            <div class="admin-stat-num">${d.todayViews.toLocaleString()} <span class="admin-stat-small">/ เดือน ${d.monthViews.toLocaleString()}</span></div>
            <div class="admin-stat-lbl">👁️ ผู้เข้าชมวันนี้ (สะสม ${d.totalViews.toLocaleString()})</div>
          </div>
          <div class="admin-stat-card" data-jump-tab="documents">
            <div class="admin-stat-num">${d.totalDocDownloads.toLocaleString()}</div>
            <div class="admin-stat-lbl">📥 ยอดดาวน์โหลดเอกสาร ITA</div>
          </div>
          <div class="admin-stat-card ${d.pendingAdmissions > 0 ? "admin-stat-alert" : ""}" data-jump-tab="admissions">
            <div class="admin-stat-num">${d.pendingAdmissions} <span class="admin-stat-small">/ ${d.totalAdmissions}</span></div>
            <div class="admin-stat-lbl">📝 ใบสมัครรอตรวจ</div>
          </div>
          <div class="admin-stat-card ${d.pendingFeedback > 0 ? "admin-stat-alert" : ""}" data-jump-tab="feedback">
            <div class="admin-stat-num">${d.pendingFeedback} <span class="admin-stat-small">/ ${d.totalFeedback}</span></div>
            <div class="admin-stat-lbl">📢 สายตรง ผอ. รอตอบ</div>
          </div>
          <div class="admin-stat-card" data-jump-tab="announcements">
            <div class="admin-stat-num">${state.announcements.length}</div>
            <div class="admin-stat-lbl">📰 ข่าวสารและประกาศ</div>
          </div>
          <div class="admin-stat-card" data-jump-tab="awards">
            <div class="admin-stat-num">${state.awards.length}</div>
            <div class="admin-stat-lbl">🏆 รางวัล &amp; ผลงานเด่น</div>
          </div>
          <div class="admin-stat-card" data-jump-tab="videos">
            <div class="admin-stat-num">${state.videos.length}</div>
            <div class="admin-stat-lbl">📺 คลังวิดีโอ YouTube</div>
          </div>
          <div class="admin-stat-card" data-jump-tab="teacherSites">
            <div class="admin-stat-num">${state.teacherSites.length}</div>
            <div class="admin-stat-lbl">🧑‍🏫 เว็บครู &amp; Portfolio</div>
          </div>
          <div class="admin-stat-card" data-jump-tab="gallery">
            <div class="admin-stat-num">${state.gallery.length}</div>
            <div class="admin-stat-lbl">📷 ภาพกิจกรรมในคลัง</div>
          </div>
          <div class="admin-stat-card" data-jump-tab="staff">
            <div class="admin-stat-num">${state.teachersCount}</div>
            <div class="admin-stat-lbl">👩‍🏫 บุคลากร (Teachers)</div>
          </div>
        </div>
        <div class="panel" style="margin-bottom:20px">
          <h2 class="panel-title" style="margin-bottom:8px">ทางลัดการจัดการหน้าเว็บไซต์</h2>
          <p class="panel-desc" style="margin-bottom:16px">เลือกหัวข้อที่ต้องการแก้ไข หรือกลับไปชมหน้าเว็บจริงได้ตลอดโดยไม่หลุดออกจากระบบ</p>
          <div style="display:flex;flex-wrap:wrap;gap:10px">
            <button type="button" class="btn btn-primary btn-sm" data-jump-tab="announcements">+ โพสต์ข่าวใหม่พร้อมรูป</button>
            <button type="button" class="btn btn-secondary btn-sm" data-jump-tab="gallery">+ เพิ่มรูปภาพกิจกรรม</button>
            <button type="button" class="btn btn-secondary btn-sm" data-jump-tab="teacherSites">+ เพิ่มเว็บครู</button>
            <button type="button" class="btn btn-secondary btn-sm" data-jump-tab="menus">🧭 จัดการเมนูย่อย</button>
            <button type="button" class="btn btn-secondary btn-sm" data-jump-tab="admissions">📝 ตรวจใบสมัครเรียน</button>
            <button type="button" class="btn btn-secondary btn-sm" data-jump-tab="settings">⚙️ ตั้งค่าข้อมูลโรงเรียน</button>
            <button type="button" id="migrateWtnBtn" class="btn btn-dark btn-sm">📥 นำเข้าข้อมูลจริงจาก www.wtn.ac.th</button>
          </div>
        </div>
        <div class="panel">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap">
            <div>
              <h2 class="panel-title" style="margin:0">📜 ประวัติการแก้ไขระบบล่าสุด (Audit Log)</h2>
              <p class="panel-desc">บันทึกอัตโนมัติทุกครั้งที่มีการเพิ่ม แก้ไข ซ่อน/แสดง หรือลบข้อมูลใน school-db</p>
            </div>
            <button type="button" id="refreshAuditBtn" class="btn btn-secondary btn-sm">รีเฟรชประวัติ</button>
          </div>
          <div class="admin-list" style="max-height:360px">
            ${d.auditLogs
              .map(
                (log) => `
              <div class="admin-item">
                <div class="admin-item-info">
                  <div class="admin-item-title">${esc(log.summary || log.action)}</div>
                  <div class="admin-item-sub">โดย: ${esc(log.actor_name || "Admin")} • <code>${esc(log.action)}</code>${log.target_id ? ` • #${esc(log.target_id)}` : ""} • ${esc(log.created_at || "")}</div>
                </div>
              </div>`
              )
              .join("") || '<p class="panel-desc">ยังไม่มีประวัติการแก้ไข (จะเริ่มบันทึกอัตโนมัติตั้งแต่การบันทึกครั้งถัดไป)</p>'}
          </div>
        </div>
      `;
      area.querySelectorAll("[data-jump-tab]").forEach((el) =>
        el.addEventListener("click", () => switchTab(el.dataset.jumpTab))
      );
      area.querySelector("#refreshAuditBtn")?.addEventListener("click", loadDashboardMeta);
      area.querySelector("#migrateWtnBtn")?.addEventListener("click", async () => {
        if (!confirm("นำเข้าข้อมูลจริงจาก www.wtn.ac.th (ชื่ออังกฤษ, คำขวัญ, ประวัติ 2491, วิสัยทัศน์, พันธกิจ, ป.1–ม.3, ผู้บริหาร, MIS/HR/Kiosk/SIS, SAR 2568) ลง school-db ใช่ไหม?")) return;
        const btn = area.querySelector("#migrateWtnBtn");
        if (btn) btn.disabled = true;
        const out = await callAdminApi("migrate_wtn_data", {});
        if (btn) btn.disabled = false;
        if (out && out.ok) {
          showStatus("นำเข้าข้อมูลจริงจาก www.wtn.ac.th ลง school-db เรียบร้อยแล้ว!");
        }
      });
      return;
    }

    if (state.tab === "slides") {
      const editing = state.slides.find((s) => s.id === state.editingSlideId) || null;
      const q = (state.search.slides || "").trim().toLowerCase();
      const visibleSlides = q ? state.slides.filter((s) => `${s.thTitle} ${s.enTitle} ${s.ctaTarget}`.toLowerCase().includes(q)) : state.slides;
      area.innerHTML = `
        <div class="admin-split-wide">
          <div class="panel">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap">
              <div class="sub-heading" style="margin:0">รายการสไลด์ทั้งหมด (${state.slides.length})</div>
              <input type="search" id="searchSlides" class="inline-search" placeholder="ค้นหาสไลด์..." value="${esc(state.search.slides)}" />
            </div>
            <div class="admin-list">
              ${visibleSlides
                .map((s) => {
                  const idx = state.slides.findIndex((x) => x.id === s.id);
                  const hidden = s.isActive === 0;
                  return `
                <div class="admin-item ${hidden ? "admin-item-muted" : ""}">
                  <img class="admin-item-thumb" src="${esc(s.imageUrl)}" alt="" />
                  <div class="admin-item-info">
                    <div class="admin-item-title">${esc(s.thTitle)}${hidden ? '<span class="admin-badge-hidden">ซ่อนอยู่</span>' : ""}</div>
                    <div class="admin-item-sub">${esc(s.ctaTarget || "portal")} • ลำดับ ${idx + 1}</div>
                  </div>
                  <div class="admin-item-actions" style="flex-wrap:wrap">
                    <button type="button" class="btn btn-secondary btn-sm" data-move-slide="${esc(s.id)}" data-dir="-1" ${idx <= 0 ? "disabled" : ""} title="เลื่อนขึ้น">▲</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-move-slide="${esc(s.id)}" data-dir="1" ${idx >= state.slides.length - 1 ? "disabled" : ""} title="เลื่อนลง">▼</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-toggle-slide="${esc(s.id)}" data-next-active="${hidden ? 1 : 0}">${hidden ? "แสดง" : "ซ่อน"}</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-edit-slide="${esc(s.id)}">แก้ไข</button>
                    <button type="button" class="btn btn-ghost btn-sm" data-del-slide="${esc(s.id)}">ลบ</button>
                  </div>
                </div>`;
                })
                .join("") || '<p class="panel-desc">ไม่พบสไลด์ที่ตรงกับคำค้นหา</p>'}
            </div>
          </div>
          <form id="slideForm" class="admin-form panel">
            <h4>${editing ? "แก้ไขสไลด์หน้าแรก" : "เพิ่มสไลด์หน้าแรก"}</h4>
            <input type="hidden" name="id" value="${editing ? esc(editing.id) : ""}" />
            <div class="form-group"><label>ลิงก์รูปภาพแบนเนอร์ (วางลิงก์ Google Drive หรือ URL รูป)</label>
              <input type="url" id="slideImgInput" name="imageUrl" required value="${editing ? esc(editing.imageUrl) : ""}" placeholder="https://drive.google.com/file/d/.../view" />
              <div id="slideImgPreview"></div>
            </div>
            <div class="form-group"><label>หัวข้อสไลด์ (ไทย)</label><input type="text" name="thTitle" required value="${editing ? esc(editing.thTitle) : ""}" /></div>
            <div class="form-group"><label>Headline (English)</label><input type="text" name="enTitle" value="${editing ? esc(editing.enTitle) : ""}" /></div>
            <div class="form-group"><label>คำอธิบายสั้น (ไทย)</label><textarea name="thSubtitle" rows="2">${editing ? esc(editing.thSubtitle) : ""}</textarea></div>
            <div class="form-group"><label>ปุ่มกด &amp; ปลายทาง</label>
              <div style="display:grid;grid-template-columns:1fr 1fr 75px;gap:8px">
                <input type="text" name="ctaLabelTh" value="${editing ? esc(editing.ctaLabelTh || "เข้าสู่ระบบบริการ") : "เข้าสู่ระบบบริการ"}" />
                <select name="ctaTarget">
                  <option value="portal" ${editing?.ctaTarget === "portal" ? "selected" : ""}>ระบบบริการ (Portal)</option>
                  <option value="news" ${editing?.ctaTarget === "news" ? "selected" : ""}>ข่าวและแกลเลอรี</option>
                  <option value="about" ${editing?.ctaTarget === "about" ? "selected" : ""}>เกี่ยวกับโรงเรียน</option>
                  <option value="staff" ${editing?.ctaTarget === "staff" ? "selected" : ""}>บุคลากร</option>
                  <option value="contact" ${editing?.ctaTarget === "contact" ? "selected" : ""}>ติดต่อเรา</option>
                </select>
                <input type="number" name="sortOrder" value="${editing?.sortOrder ?? state.slides.length + 1}" min="1" />
              </div>
            </div>
            <div class="form-group">
              <label><input type="checkbox" name="isActive" value="1" ${editing?.isActive !== 0 ? "checked" : ""} /> แสดงสไลด์นี้บนหน้าแรก</label>
            </div>
            <div style="display:flex;gap:8px">
              <button type="submit" class="btn btn-primary" style="flex:1">${editing ? "บันทึกสไลด์" : "เพิ่มสไลด์"}</button>
              ${editing ? '<button type="button" id="cancelSlideEdit" class="btn btn-secondary">ยกเลิก</button>' : ""}
            </div>
          </form>
        </div>
      `;
      bindImagePreview(area, "#slideImgInput", "#slideImgPreview", "w1600");
      area.querySelector("#searchSlides")?.addEventListener("input", (e) => {
        state.search.slides = e.target.value;
        renderTab();
        const inp = area.querySelector("#searchSlides");
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      });
      area.querySelectorAll("[data-move-slide]").forEach((b) =>
        b.addEventListener("click", async () => {
          const dir = Number(b.dataset.dir);
          const list = [...state.slides];
          const idx = list.findIndex((x) => x.id === b.dataset.moveSlide);
          const targetIdx = idx + dir;
          if (idx < 0 || targetIdx < 0 || targetIdx >= list.length) return;
          const tmp = list[idx]; list[idx] = list[targetIdx]; list[targetIdx] = tmp;
          const order = list.map((x, i) => ({ id: x.id, sortOrder: i + 1 }));
          if (await callAdminApi("reorder_slides", { order })) showStatus("อัปเดตลำดับสไลด์เรียบร้อยแล้ว");
        })
      );
      area.querySelectorAll("[data-toggle-slide]").forEach((b) =>
        b.addEventListener("click", async () => {
          const next = Number(b.dataset.nextActive);
          if (await callAdminApi("toggle_slide_active", { id: b.dataset.toggleSlide, isActive: next })) {
            showStatus(next === 1 ? "แสดงสไลด์แล้ว" : "ซ่อนสไลด์แล้ว");
          }
        })
      );
      area.querySelectorAll("[data-edit-slide]").forEach((b) =>
        b.addEventListener("click", () => {
          state.editingSlideId = b.dataset.editSlide;
          renderTab();
        })
      );
      area.querySelectorAll("[data-del-slide]").forEach((b) =>
        b.addEventListener("click", async () => {
          if (!confirm("ยืนยันการลบสไลด์นี้?")) return;
          if (await callAdminApi("delete_slide", { id: b.dataset.delSlide })) showStatus("ลบสไลด์เรียบร้อยแล้ว");
        })
      );
      area.querySelector("#cancelSlideEdit")?.addEventListener("click", () => {
        state.editingSlideId = null;
        renderTab();
      });
      area.querySelector("#slideForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const payload = Object.fromEntries(fd.entries());
        payload.isActive = fd.get("isActive") === "1" ? 1 : 0;
        payload.imageUrl = convertDriveUrlClient(payload.imageUrl, "w1600");
        if (await callAdminApi("upsert_slide", payload)) {
          state.editingSlideId = null;
          showStatus("บันทึกสไลด์ลง school-db เรียบร้อยแล้ว");
        }
      });
      return;
    }

    if (state.tab === "announcements") {
      const editing = state.announcements.find((a) => a.id === state.editingNewsId) || null;
      const q = (state.search.announcements || "").trim().toLowerCase();
      const statusF = state.search.announcementsStatus || "all";
      const visibleNews = state.announcements.filter((a) => {
        const matchQ = !q || `${a.thTitle} ${a.enTitle} ${a.thSummary} ${a.cat}`.toLowerCase().includes(q);
        const matchSt =
          statusF === "all" ||
          (statusF === "published" && a.isActive !== 0) ||
          (statusF === "draft" && a.isActive === 0) ||
          (statusF === "pinned" && a.isPinned === 1);
        return matchQ && matchSt;
      });
      area.innerHTML = `
        <div class="admin-split-wide">
          <div class="panel">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap">
              <div class="sub-heading" style="margin:0">ข่าวและประกาศทั้งหมด (${state.announcements.length})</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap">
                <select id="filterNewsStatus" style="padding:6px 9px;border-radius:9px;border:1px solid var(--border);font-size:0.82rem">
                  <option value="all" ${statusF === "all" ? "selected" : ""}>ทุกสถานะ</option>
                  <option value="published" ${statusF === "published" ? "selected" : ""}>เผยแพร่แล้ว</option>
                  <option value="draft" ${statusF === "draft" ? "selected" : ""}>ฉบับร่าง/ซ่อน</option>
                  <option value="pinned" ${statusF === "pinned" ? "selected" : ""}>ปักหมุดเด่น</option>
                </select>
                <input type="search" id="searchAnnouncements" class="inline-search" placeholder="ค้นหาข่าว..." value="${esc(state.search.announcements)}" />
              </div>
            </div>
            <div class="admin-list" style="max-height:640px">
              ${visibleNews
                .map((a) => {
                  const isDraft = a.isActive === 0;
                  const isPinned = a.isPinned === 1;
                  return `
                <div class="admin-item ${isDraft ? "admin-item-muted" : ""}">
                  ${a.coverImage ? `<img class="admin-item-thumb" src="${esc(a.coverImage)}" alt="" />` : ""}
                  <div class="admin-item-info">
                    <div class="admin-item-title">${isPinned ? '<span class="admin-badge-pin">📌 ปักหมุด</span>' : ""}${esc(a.thTitle)}${isDraft ? '<span class="admin-badge-hidden">ฉบับร่าง</span>' : ""}${a.submittedBy ? '<span class="admin-badge-pin" style="margin-left:6px;background:#dbeafe;color:#1e40af">👩‍🏫 ส่งโดยครู</span>' : ""}</div>
                    <div class="admin-item-sub">${esc(a.cat)} • ${esc(a.thDate)}${a.videoUrl ? " • 📺 วิดีโอ" : ""}${a.attachmentUrl ? " • 📎 ไฟล์แนบ" : ""}</div>
                  </div>
                  <div class="admin-item-actions" style="flex-wrap:wrap">
                    <button type="button" class="btn btn-secondary btn-sm" data-pin-news="${esc(a.id)}" data-next-pin="${isPinned ? 0 : 1}" title="${isPinned ? "เลิกปักหมุด" : "ปักหมุดข่าวเด่น"}">${isPinned ? "เลิกปัก" : "📌 ปักหมุด"}</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-toggle-news="${esc(a.id)}" data-next-active="${isDraft ? 1 : 0}">${isDraft ? "เผยแพร่" : "ซ่อน"}</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-edit-news="${esc(a.id)}">แก้ไข</button>
                    <button type="button" class="btn btn-ghost btn-sm" data-del-news="${esc(a.id)}">ลบ</button>
                  </div>
                </div>`;
                })
                .join("") || '<p class="panel-desc">ไม่พบข่าวที่ตรงกับเงื่อนไข</p>'}
            </div>
          </div>
          <form id="newsForm" class="admin-form panel">
            <h4>${editing ? "แก้ไขข่าว / ประกาศ" : "โพสต์ข่าว / ประกาศใหม่"}</h4>
            <input type="hidden" name="id" value="${editing ? esc(editing.id) : ""}" />
            <div class="admin-grid-2">
              <div class="form-group"><label>ประเภทข่าว</label>
                <select name="cat">
                  <option value="urgent" ${editing?.cat === "urgent" ? "selected" : ""}>สำคัญ</option>
                  <option value="academic" ${editing?.cat === "academic" ? "selected" : ""}>วิชาการ</option>
                  <option value="activity" ${editing?.cat === "activity" ? "selected" : ""}>กิจกรรม</option>
                </select>
              </div>
              <div class="form-group"><label>วันที่ข่าว (ปล่อยว่างใช้วันนี้)</label>
                <input type="text" name="thDate" value="${editing ? esc(editing.thDate || "") : ""}" placeholder="เช่น 28 ธ.ค. 2569" />
              </div>
            </div>
            <div class="form-group"><label>หัวข้อข่าว (ไทย)</label><input type="text" name="thTitle" required value="${editing ? esc(editing.thTitle) : ""}" /></div>
            <div class="form-group"><label>Title (English)</label><input type="text" name="enTitle" value="${editing ? esc(editing.enTitle) : ""}" /></div>
            <div class="form-group"><label>ลิงก์รูปหน้าปกข่าว (Google Drive หรือ URL)</label>
              <input type="url" id="newsCoverInput" name="coverImage" value="${editing ? esc(editing.coverImage || "") : ""}" placeholder="https://drive.google.com/file/d/.../view" />
              <div id="newsCoverPreview"></div>
            </div>
            <div class="form-group"><label>รูปภาพเพิ่มเติมในข่าว (บรรทัดละ 1 ลิงก์)</label><textarea name="gallery" rows="2">${editing && editing.gallery ? esc(editing.gallery.join("\n")) : ""}</textarea></div>
            <div class="form-group"><label>สรุปสั้น</label><input type="text" name="thSummary" value="${editing ? esc(editing.thSummary) : ""}" /></div>
            <div class="form-group">
              <label>รายละเอียดข่าว</label>
              <div class="rich-toolbar">
                <button type="button" class="rich-btn" data-fmt="bold" title="ตัวหนา"><strong>B</strong> ตัวหนา</button>
                <button type="button" class="rich-btn" data-fmt="heading" title="หัวข้อย่อย">H หัวข้อ</button>
                <button type="button" class="rich-btn" data-fmt="bullet" title="รายการ">• รายการ</button>
                <button type="button" class="rich-btn" data-fmt="link" title="แทรกลิงก์">🔗 ลิงก์</button>
              </div>
              <textarea id="newsBodyTextarea" name="thBody" rows="5" placeholder="รองรับ **ตัวหนา**, ### หัวข้อ, - รายการ และ [ข้อความ](https://...)">${editing ? esc(editing.thBody) : ""}</textarea>
            </div>
            <div class="admin-grid-2">
              <div class="form-group"><label>ลิงก์วิดีโอ YouTube (ถ้ามี)</label><input type="url" name="videoUrl" value="${editing ? esc(editing.videoUrl || "") : ""}" placeholder="https://youtu.be/..." /></div>
              <div class="form-group"><label>ลิงก์ไฟล์แนบ PDF / เอกสาร (ถ้ามี)</label><input type="url" name="attachmentUrl" value="${editing ? esc(editing.attachmentUrl || "") : ""}" placeholder="https://drive.google.com/..." /></div>
            </div>
            <div class="form-group">
              <div class="role-checks">
                <label><input type="checkbox" name="isPinned" value="1" ${editing?.isPinned === 1 ? "checked" : ""} /> 📌 ปักหมุดข่าวเด่นไว้บนสุด</label>
                <label><input type="checkbox" name="isActive" value="1" ${editing?.isActive !== 0 ? "checked" : ""} /> เผยแพร่บนหน้าเว็บทันที (เอาออกเพื่อเก็บเป็นฉบับร่าง)</label>
              </div>
            </div>
            <div style="display:flex;gap:8px">
              <button type="submit" class="btn btn-primary" style="flex:1">${editing ? "บันทึกข่าว" : "โพสต์ข่าว"}</button>
              ${editing ? '<button type="button" id="cancelNewsEdit" class="btn btn-secondary">ยกเลิก</button>' : ""}
            </div>
          </form>
        </div>
      `;
      bindImagePreview(area, "#newsCoverInput", "#newsCoverPreview", "w1200");
      attachRichToolbar(area, "#newsBodyTextarea");
      area.querySelector("#searchAnnouncements")?.addEventListener("input", (e) => {
        state.search.announcements = e.target.value;
        renderTab();
        const inp = area.querySelector("#searchAnnouncements");
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      });
      area.querySelector("#filterNewsStatus")?.addEventListener("change", (e) => {
        state.search.announcementsStatus = e.target.value;
        renderTab();
      });
      area.querySelectorAll("[data-pin-news]").forEach((b) =>
        b.addEventListener("click", async () => {
          const next = Number(b.dataset.nextPin);
          if (await callAdminApi("toggle_announcement_pin", { id: b.dataset.pinNews, isPinned: next })) {
            showStatus(next === 1 ? "ปักหมุดข่าวเด่นแล้ว" : "เลิกปักหมุดข่าวแล้ว");
          }
        })
      );
      area.querySelectorAll("[data-toggle-news]").forEach((b) =>
        b.addEventListener("click", async () => {
          const next = Number(b.dataset.nextActive);
          if (await callAdminApi("toggle_announcement_active", { id: b.dataset.toggleNews, isActive: next })) {
            showStatus(next === 1 ? "เผยแพร่ข่าวแล้ว" : "เปลี่ยนเป็นฉบับร่าง/ซ่อนแล้ว");
          }
        })
      );
      area.querySelectorAll("[data-edit-news]").forEach((b) =>
        b.addEventListener("click", () => {
          state.editingNewsId = b.dataset.editNews;
          renderTab();
        })
      );
      area.querySelectorAll("[data-del-news]").forEach((b) =>
        b.addEventListener("click", async () => {
          if (!confirm("ยืนยันการลบข่าวนี้?")) return;
          if (await callAdminApi("delete_announcement", { id: b.dataset.delNews })) showStatus("ลบข่าวเรียบร้อยแล้ว");
        })
      );
      area.querySelector("#cancelNewsEdit")?.addEventListener("click", () => {
        state.editingNewsId = null;
        renderTab();
      });
      area.querySelector("#newsForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const payload = {
          id: fd.get("id"),
          cat: fd.get("cat"),
          thDate: fd.get("thDate"),
          thTitle: fd.get("thTitle"),
          enTitle: fd.get("enTitle") || fd.get("thTitle"),
          coverImage: fd.get("coverImage"),
          gallery: fd.get("gallery"),
          thSummary: fd.get("thSummary"),
          enSummary: fd.get("thSummary"),
          thBody: fd.get("thBody") || fd.get("thSummary"),
          enBody: fd.get("thBody") || fd.get("thSummary"),
          videoUrl: fd.get("videoUrl"),
          attachmentUrl: fd.get("attachmentUrl"),
          isPinned: fd.get("isPinned") === "1" ? 1 : 0,
          isActive: fd.get("isActive") === "1" ? 1 : 0,
        };
        if (await callAdminApi("upsert_announcement", payload)) {
          state.editingNewsId = null;
          showStatus("บันทึกข่าวสารลง school-db เรียบร้อยแล้ว");
        }
      });
      return;
    }

    if (state.tab === "gallery") {
      const editing = state.gallery.find((g) => g.id === state.editingGalleryId) || null;
      const q = (state.search.gallery || "").trim().toLowerCase();
      const visibleGal = q ? state.gallery.filter((g) => `${g.thCaption} ${g.enCaption} ${g.album} ${g.eventDate}`.toLowerCase().includes(q)) : state.gallery;
      area.innerHTML = `
        <div class="admin-split-wide">
          <div class="panel">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap">
              <div class="sub-heading" style="margin:0">คลังภาพทั้งหมด (${state.gallery.length})</div>
              <input type="search" id="searchGallery" class="inline-search" placeholder="ค้นหาภาพ / อัลบั้ม..." value="${esc(state.search.gallery)}" />
            </div>
            <div class="admin-list" style="max-height:600px">
              ${visibleGal
                .map((g) => {
                  const idx = state.gallery.findIndex((x) => x.id === g.id);
                  return `
                <div class="admin-item">
                  <img class="admin-item-thumb" src="${esc(g.imageUrl)}" alt="" />
                  <div class="admin-item-info">
                    <div class="admin-item-title">${esc(g.thCaption)}</div>
                    <div class="admin-item-sub">${esc(g.album)} • ${esc(g.eventDate || "")} • ลำดับ ${idx + 1}</div>
                  </div>
                  <div class="admin-item-actions" style="flex-wrap:wrap">
                    <button type="button" class="btn btn-secondary btn-sm" data-move-gal="${esc(g.id)}" data-dir="-1" ${idx <= 0 ? "disabled" : ""} title="เลื่อนขึ้น">▲</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-move-gal="${esc(g.id)}" data-dir="1" ${idx >= state.gallery.length - 1 ? "disabled" : ""} title="เลื่อนลง">▼</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-edit-gal="${esc(g.id)}">แก้ไข</button>
                    <button type="button" class="btn btn-ghost btn-sm" data-del-gal="${esc(g.id)}">ลบ</button>
                  </div>
                </div>`;
                })
                .join("") || '<p class="panel-desc">ไม่พบภาพในคลัง</p>'}
            </div>
          </div>
          <form id="galForm" class="admin-form panel">
            <h4>${editing ? "แก้ไขภาพกิจกรรม" : "เพิ่มภาพกิจกรรมใหม่"}</h4>
            <input type="hidden" name="id" value="${editing ? esc(editing.id) : ""}" />
            <div class="form-group"><label>หมวดหมู่ / อัลบั้ม</label><input type="text" name="album" required value="${editing ? esc(editing.album) : "กิจกรรม"}" /></div>
            <div class="form-group"><label>ลิงก์รูปภาพ (Google Drive หรือ URL)</label>
              <input type="url" id="galImgInput" name="imageUrl" required value="${editing ? esc(editing.imageUrl) : ""}" placeholder="https://drive.google.com/file/d/.../view" />
              <div id="galImgPreview"></div>
            </div>
            <div class="form-group"><label>คำบรรยายภาพ (ไทย)</label><input type="text" name="thCaption" required value="${editing ? esc(editing.thCaption) : ""}" /></div>
            <div class="form-group"><label>Caption (English)</label><input type="text" name="enCaption" value="${editing ? esc(editing.enCaption) : ""}" /></div>
            <div class="form-group"><label>วันที่กิจกรรม</label><input type="date" name="eventDate" value="${editing ? esc(editing.eventDate) : todayISO()}" /></div>
            <div style="display:flex;gap:8px">
              <button type="submit" class="btn btn-primary" style="flex:1">${editing ? "บันทึกภาพ" : "เพิ่มภาพเข้าคลัง"}</button>
              ${editing ? '<button type="button" id="cancelGalEdit" class="btn btn-secondary">ยกเลิก</button>' : ""}
            </div>
          </form>
        </div>
      `;
      bindImagePreview(area, "#galImgInput", "#galImgPreview", "w1200");
      area.querySelector("#searchGallery")?.addEventListener("input", (e) => {
        state.search.gallery = e.target.value;
        renderTab();
        const inp = area.querySelector("#searchGallery");
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      });
      area.querySelectorAll("[data-move-gal]").forEach((b) =>
        b.addEventListener("click", async () => {
          const dir = Number(b.dataset.dir);
          const list = [...state.gallery];
          const idx = list.findIndex((x) => x.id === b.dataset.moveGal);
          const targetIdx = idx + dir;
          if (idx < 0 || targetIdx < 0 || targetIdx >= list.length) return;
          const tmp = list[idx]; list[idx] = list[targetIdx]; list[targetIdx] = tmp;
          const order = list.map((x, i) => ({ id: x.id, sortOrder: i + 1 }));
          if (await callAdminApi("reorder_gallery", { order })) showStatus("อัปเดตลำดับคลังภาพเรียบร้อยแล้ว");
        })
      );
      area.querySelectorAll("[data-edit-gal]").forEach((b) =>
        b.addEventListener("click", () => {
          state.editingGalleryId = b.dataset.editGal;
          renderTab();
        })
      );
      area.querySelectorAll("[data-del-gal]").forEach((b) =>
        b.addEventListener("click", async () => {
          if (!confirm("ยืนยันการลบภาพนี้?")) return;
          if (await callAdminApi("delete_gallery", { id: b.dataset.delGal })) showStatus("ลบภาพเรียบร้อยแล้ว");
        })
      );
      area.querySelector("#cancelGalEdit")?.addEventListener("click", () => {
        state.editingGalleryId = null;
        renderTab();
      });
      area.querySelector("#galForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const payload = Object.fromEntries(new FormData(e.target).entries());
        payload.imageUrl = convertDriveUrlClient(payload.imageUrl, "w1200");
        if (await callAdminApi("upsert_gallery", payload)) {
          state.editingGalleryId = null;
          showStatus("บันทึกภาพกิจกรรมเรียบร้อยแล้ว");
        }
      });
      return;
    }

    if (state.tab === "staff") {
      const editing = state.extraStaff.find((x) => x.id === state.editingStaffId) || null;
      const orgUrl = state.settings.orgChartImage || "";
      area.innerHTML = `
        <div class="panel" style="margin-bottom:20px">
          <h4 style="margin:0 0 8px">🖼️ รูปแผนผังองค์กร (Organization Chart)</h4>
          <p class="panel-desc" style="margin-bottom:12px">ทำแผนผังใน Canva / PowerPoint แล้วนำลิงก์รูปจาก Google Drive หรือ URL มาวาง (แสดงทั้งในหน้าเกี่ยวกับโรงเรียนและหน้าบุคลากร)</p>
          <form id="orgChartForm" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">
            <input type="url" id="orgChartImgInput" name="orgChartImage" style="flex:1;min-width:240px;padding:10px 12px;border-radius:10px;border:1px solid var(--border);background:var(--surface-alt)" value="${esc(orgUrl)}" placeholder="https://drive.google.com/file/d/.../view" />
            <button type="submit" class="btn btn-primary btn-sm">บันทึกรูปผังองค์กร</button>
          </form>
          <div id="orgChartImgPreview"></div>
        </div>

        <div class="admin-split-wide">
          <div class="panel">
            <div class="sub-heading">บุคลากรภายนอก / คณะกรรมการเพิ่มเติม (${state.extraStaff.length})</div>
            <p class="panel-desc" style="margin-bottom:12px">รายชื่อครูในระบบหลักดึงจากตาราง Teachers อัตโนมัติ (${state.teachersCount} ท่าน) — ส่วนนี้สำหรับเพิ่มบุคคลภายนอกที่ไม่ได้ใช้ Login</p>
            <div class="admin-list">
              ${state.extraStaff
                .map(
                  (x) => `
                <div class="admin-item">
                  ${x.pic ? `<img class="admin-item-thumb" src="${esc(x.pic)}" alt="" style="border-radius:50%;width:40px;height:40px" />` : ""}
                  <div class="admin-item-info">
                    <div class="admin-item-title">${esc(x.name)}</div>
                    <div class="admin-item-sub">${esc(x.position)} • ${esc(x.groupName)}</div>
                  </div>
                  <div class="admin-item-actions">
                    <button type="button" class="btn btn-secondary btn-sm" data-edit-ext="${esc(x.id)}">แก้ไข</button>
                    <button type="button" class="btn btn-ghost btn-sm" data-del-ext="${esc(x.id)}">ลบ</button>
                  </div>
                </div>`
                )
                .join("") || '<p class="panel-desc">ยังไม่มีรายชื่อบุคคลภายนอกเพิ่มเติม</p>'}
            </div>
          </div>

          <form id="extStaffForm" class="admin-form panel">
            <h4>${editing ? "แก้ไขข้อมูลบุคคลภายนอก" : "เพิ่มบุคคลภายนอก / คณะกรรมการ"}</h4>
            <input type="hidden" name="id" value="${editing ? esc(editing.id) : ""}" />
            <div class="form-group"><label>กลุ่ม / หมวดหมู่</label>
              <select name="groupName">
                <option value="คณะกรรมการสถานศึกษา" ${editing?.groupName === "คณะกรรมการสถานศึกษา" ? "selected" : ""}>คณะกรรมการสถานศึกษา</option>
                <option value="ผู้บริหารเพิ่มเติม" ${editing?.groupName === "ผู้บริหารเพิ่มเติม" ? "selected" : ""}>ผู้บริหารเพิ่มเติม</option>
                <option value="ที่ปรึกษา / ผู้ทรงคุณวุฒิ" ${editing?.groupName === "ที่ปรึกษา / ผู้ทรงคุณวุฒิ" ? "selected" : ""}>ที่ปรึกษา / ผู้ทรงคุณวุฒิ</option>
                <option value="บุคลากรสนับสนุน / ภายนอก" ${editing?.groupName === "บุคลากรสนับสนุน / ภายนอก" ? "selected" : ""}>บุคลากรสนับสนุน / ภายนอก</option>
              </select>
            </div>
            <div class="form-group"><label>ชื่อ-นามสกุล</label><input type="text" name="name" required value="${editing ? esc(editing.name) : ""}" placeholder="เช่น นายสมชาย ใจดี" /></div>
            <div class="form-group"><label>ตำแหน่ง</label><input type="text" name="position" required value="${editing ? esc(editing.position) : ""}" placeholder="เช่น ประธานคณะกรรมการสถานศึกษา" /></div>
            <div class="admin-grid-2">
              <div class="form-group"><label>สังกัด / ฝ่าย (ถ้ามี)</label><input type="text" name="department" value="${editing ? esc(editing.department) : ""}" /></div>
              <div class="form-group"><label>ลำดับการแสดง</label><input type="number" name="sortOrder" value="${editing?.sortOrder ?? state.extraStaff.length + 1}" min="1" /></div>
            </div>
            <div class="form-group"><label>ลิงก์รูปภาพ (Google Drive หรือ URL)</label>
              <input type="url" id="extStaffPhotoInput" name="photoUrl" value="${editing ? esc(editing.pic || "") : ""}" placeholder="https://drive.google.com/file/d/.../view" />
              <div id="extStaffPhotoPreview"></div>
            </div>
            <div style="display:flex;gap:8px">
              <button type="submit" class="btn btn-primary" style="flex:1">${editing ? "บันทึกการแก้ไข" : "เพิ่มรายชื่อ"}</button>
              ${editing ? '<button type="button" id="cancelExtEdit" class="btn btn-secondary">ยกเลิก</button>' : ""}
            </div>
          </form>
        </div>
      `;

      bindImagePreview(area, "#orgChartImgInput", "#orgChartImgPreview", "w1600");
      bindImagePreview(area, "#extStaffPhotoInput", "#extStaffPhotoPreview", "w500");
      area.querySelector("#orgChartForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        if (await callAdminApi("upsert_settings", { orgChartImage: fd.get("orgChartImage") })) {
          showStatus("บันทึกรูปแผนผังองค์กรลง school-db เรียบร้อยแล้ว");
        }
      });
      area.querySelectorAll("[data-edit-ext]").forEach((b) =>
        b.addEventListener("click", () => {
          state.editingStaffId = b.dataset.editExt;
          renderTab();
        })
      );
      area.querySelectorAll("[data-del-ext]").forEach((b) =>
        b.addEventListener("click", async () => {
          if (!confirm("ยืนยันการลบรายชื่อนี้?")) return;
          if (await callAdminApi("delete_staff_extra", { id: b.dataset.delExt })) showStatus("ลบรายชื่อเรียบร้อยแล้ว");
        })
      );
      area.querySelector("#cancelExtEdit")?.addEventListener("click", () => {
        state.editingStaffId = null;
        renderTab();
      });
      area.querySelector("#extStaffForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const payload = Object.fromEntries(new FormData(e.target).entries());
        payload.photoUrl = convertDriveUrlClient(payload.photoUrl, "w500");
        if (await callAdminApi("upsert_staff_extra", payload)) {
          state.editingStaffId = null;
          showStatus("บันทึกรายชื่อบุคคลภายนอกเรียบร้อยแล้ว");
        }
      });
      return;
    }

    if (state.tab === "services") {
      const editing = state.services.find((s) => s.id === state.editingServiceId) || null;
      const roles = editing ? editing.roles : ["student", "teacher", "parent"];
      const iconOptions = ICON_LIST.map((k) => `<option value="${k}" ${editing && editing.icon === k ? "selected" : ""}>${k}</option>`).join("");
      const q = (state.search.services || "").trim().toLowerCase();
      const visibleServices = q ? state.services.filter((s) => `${s.thTitle} ${s.enTitle} ${s.url}`.toLowerCase().includes(q)) : state.services;

      area.innerHTML = `
        <div class="admin-split-wide">
          <div class="panel">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap">
              <div class="sub-heading" style="margin:0">ระบบบริการทั้งหมด (${state.services.length})</div>
              <input type="search" id="searchServices" class="inline-search" placeholder="ค้นหาระบบ..." value="${esc(state.search.services)}" />
            </div>
            <div class="admin-list">
              ${visibleServices
                .map((s) => {
                  const idx = state.services.findIndex((x) => x.id === s.id);
                  const hidden = s.isActive === 0;
                  return `
                <div class="admin-item ${hidden ? "admin-item-muted" : ""}" style="border-left:4px solid ${esc(s.color || "#eab308")}">
                  <div class="admin-item-info">
                    <div class="admin-item-title">${esc(s.thTitle)}${hidden ? '<span class="admin-badge-hidden">ซ่อนอยู่</span>' : ""}</div>
                    <div class="admin-item-sub">${esc(s.url)}</div>
                  </div>
                  <div class="admin-item-actions" style="flex-wrap:wrap">
                    <button type="button" class="btn btn-secondary btn-sm" data-move-svc="${esc(s.id)}" data-dir="-1" ${idx <= 0 ? "disabled" : ""} title="เลื่อนขึ้น">▲</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-move-svc="${esc(s.id)}" data-dir="1" ${idx >= state.services.length - 1 ? "disabled" : ""} title="เลื่อนลง">▼</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-toggle-svc="${esc(s.id)}" data-next-active="${hidden ? 1 : 0}">${hidden ? "แสดง" : "ซ่อน"}</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-edit-svc="${esc(s.id)}">แก้ไข</button>
                    <button type="button" class="btn btn-ghost btn-sm" data-del-svc="${esc(s.id)}">ลบ</button>
                  </div>
                </div>`;
                })
                .join("") || '<p class="panel-desc">ไม่พบระบบบริการที่ตรงกับคำค้นหา</p>'}
            </div>
          </div>
          <form id="svcForm" class="admin-form panel">
            <h4>${editing ? "แก้ไขระบบ / ลิงก์" : "เพิ่มระบบใหม่"}</h4>
            <input type="hidden" name="id" value="${editing ? esc(editing.id) : ""}" />
            <div class="form-group"><label>ชื่อระบบ (ไทย)</label><input type="text" name="thTitle" required value="${editing ? esc(editing.thTitle) : ""}" /></div>
            <div class="form-group"><label>Title (English)</label><input type="text" name="enTitle" value="${editing ? esc(editing.enTitle) : ""}" /></div>
            <div class="form-group"><label>ลิงก์ URL จริง</label><input type="url" name="url" required value="${editing ? esc(editing.url) : "https://"}" /></div>
            <div class="form-group"><label>คำอธิบาย (ไทย)</label><textarea name="thDesc" rows="2">${editing ? esc(editing.thDesc) : ""}</textarea></div>
            <div class="form-group"><label>สีการ์ดระบบ</label>
              <div class="color-row">
                <input type="color" name="color" id="svcColorInput" value="${esc(editing?.color || "#eab308")}" />
                <div class="color-presets">
                  ${SERVICE_COLORS.map((c) => `<button type="button" class="color-swatch" style="background:${c}" data-pick-color="${c}"></button>`).join("")}
                </div>
              </div>
            </div>
            <div class="form-group"><label>หมวดหมู่, ไอคอน &amp; ลำดับ</label>
              <div style="display:grid;grid-template-columns:1fr 1fr 75px;gap:8px">
                <select name="category">
                  <option value="academic" ${editing?.category === "academic" ? "selected" : ""}>การเรียนการสอน</option>
                  <option value="admin" ${editing?.category === "admin" ? "selected" : ""}>งานทะเบียนและธุรการ</option>
                  <option value="campus" ${editing?.category === "campus" ? "selected" : ""}>ชีวิตในโรงเรียน</option>
                  <option value="support" ${editing?.category === "support" ? "selected" : ""}>ช่วยเหลือ &amp; ไอที</option>
                </select>
                <select name="icon">${iconOptions}</select>
                <input type="number" name="sortOrder" value="${editing?.sortOrder ?? state.services.length + 1}" min="0" />
              </div>
            </div>
            <div class="form-group"><label>สิทธิ์การมองเห็น &amp; สถานะ</label>
              <div class="role-checks">
                <label><input type="checkbox" name="roles" value="student" ${roles.includes("student") ? "checked" : ""}/> นักเรียน</label>
                <label><input type="checkbox" name="roles" value="teacher" ${roles.includes("teacher") ? "checked" : ""}/> ครู/บุคลากร</label>
                <label><input type="checkbox" name="roles" value="parent" ${roles.includes("parent") ? "checked" : ""}/> ผู้ปกครอง</label>
                <label><input type="checkbox" name="isActive" value="1" ${editing?.isActive !== 0 ? "checked" : ""}/> เปิดใช้งาน</label>
              </div>
            </div>
            <div style="display:flex;gap:8px">
              <button type="submit" class="btn btn-primary" style="flex:1">${editing ? "บันทึกการแก้ไข" : "เพิ่มระบบ"}</button>
              ${editing ? '<button type="button" id="cancelSvcEdit" class="btn btn-secondary">ยกเลิก</button>' : ""}
            </div>
          </form>
        </div>
      `;
      area.querySelector("#searchServices")?.addEventListener("input", (e) => {
        state.search.services = e.target.value;
        renderTab();
        const inp = area.querySelector("#searchServices");
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      });
      area.querySelectorAll("[data-move-svc]").forEach((b) =>
        b.addEventListener("click", async () => {
          const dir = Number(b.dataset.dir);
          const list = [...state.services];
          const idx = list.findIndex((x) => x.id === b.dataset.moveSvc);
          const targetIdx = idx + dir;
          if (idx < 0 || targetIdx < 0 || targetIdx >= list.length) return;
          const tmp = list[idx]; list[idx] = list[targetIdx]; list[targetIdx] = tmp;
          const order = list.map((x, i) => ({ id: x.id, sortOrder: i + 1 }));
          if (await callAdminApi("reorder_services", { order })) showStatus("อัปเดตลำดับระบบบริการเรียบร้อยแล้ว");
        })
      );
      area.querySelectorAll("[data-toggle-svc]").forEach((b) =>
        b.addEventListener("click", async () => {
          const next = Number(b.dataset.nextActive);
          if (await callAdminApi("toggle_service_active", { id: b.dataset.toggleSvc, isActive: next })) {
            showStatus(next === 1 ? "เปิดแสดงระบบบริการแล้ว" : "ซ่อนระบบบริการแล้ว");
          }
        })
      );
      area.querySelectorAll("[data-pick-color]").forEach((sw) => sw.addEventListener("click", () => ($("#svcColorInput").value = sw.dataset.pickColor)));
      area.querySelectorAll("[data-edit-svc]").forEach((b) =>
        b.addEventListener("click", () => {
          state.editingServiceId = b.dataset.editSvc;
          renderTab();
        })
      );
      area.querySelectorAll("[data-del-svc]").forEach((b) =>
        b.addEventListener("click", async () => {
          if (!confirm("ยืนยันการลบระบบนี้?")) return;
          if (await callAdminApi("delete_service", { id: b.dataset.delSvc })) showStatus("ลบระบบเรียบร้อยแล้ว");
        })
      );
      area.querySelector("#cancelSvcEdit")?.addEventListener("click", () => {
        state.editingServiceId = null;
        renderTab();
      });
      area.querySelector("#svcForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const checkedRoles = fd.getAll("roles");
        const payload = {
          id: fd.get("id"),
          thTitle: fd.get("thTitle"),
          enTitle: fd.get("enTitle") || fd.get("thTitle"),
          thDesc: fd.get("thDesc"),
          enDesc: fd.get("thDesc"),
          url: fd.get("url"),
          color: fd.get("color") || "#eab308",
          category: fd.get("category"),
          icon: fd.get("icon"),
          sortOrder: Number(fd.get("sortOrder") || 1),
          isActive: fd.get("isActive") === "1" ? 1 : 0,
          roles: checkedRoles.length ? checkedRoles : ["student", "teacher", "parent"],
        };
        if (await callAdminApi("upsert_service", payload)) {
          state.editingServiceId = null;
          showStatus("บันทึกระบบบริการเรียบร้อยแล้ว");
        }
      });
      return;
    }

    if (state.tab === "events") {
      area.innerHTML = `
        <div class="admin-split-wide">
          <div class="panel">
            <div class="sub-heading">กำหนดการทั้งหมด (${state.events.length})</div>
            <div class="admin-list">
              ${state.events
                .map(
                  (ev) => `
                <div class="admin-item">
                  <div class="admin-item-info">
                    <div class="admin-item-title">${esc(ev.th)}</div>
                    <div class="admin-item-sub">${esc(ev.date)} • ${esc(ev.time)}</div>
                  </div>
                  <div class="admin-item-actions">
                    ${ev.id ? `<button type="button" class="btn btn-ghost btn-sm" data-del-ev="${ev.id}">ลบ</button>` : ""}
                  </div>
                </div>`
                )
                .join("") || '<p class="panel-desc">ยังไม่มีกำหนดการใน school-db</p>'}
            </div>
          </div>
          <form id="evForm" class="admin-form panel">
            <h4>เพิ่มกำหนดการในปฏิทิน</h4>
            <div class="form-group"><label>วันที่ (YYYY-MM-DD)</label><input type="date" name="date" required value="${todayISO()}" /></div>
            <div class="form-group"><label>เวลา</label><input type="text" name="time" required value="08:30 - 15:30" /></div>
            <div class="form-group"><label>ชื่อกิจกรรม (ไทย)</label><input type="text" name="th" required /></div>
            <div class="form-group"><label>Event Title (English)</label><input type="text" name="en" /></div>
            <button type="submit" class="btn btn-primary btn-full">เพิ่มกำหนดการ</button>
          </form>
        </div>
      `;
      area.querySelectorAll("[data-del-ev]").forEach((btn) =>
        btn.addEventListener("click", async () => {
          if (!confirm("ยืนยันการลบกำหนดการนี้?")) return;
          if (await callAdminApi("delete_event", { id: Number(btn.dataset.delEv) })) showStatus("ลบกำหนดการเรียบร้อยแล้ว");
        })
      );
      area.querySelector("#evForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        if (await callAdminApi("create_event", { date: fd.get("date"), time: fd.get("time"), th: fd.get("th"), en: fd.get("en") || fd.get("th") })) {
          showStatus("เพิ่มกำหนดการเรียบร้อยแล้ว");
        }
      });
      return;
    }

    if (state.tab === "admissions") {
      const q = (state.search.admissions || "").trim().toLowerCase();
      const statusF = state.search.admissionsStatus || "all";
      const visibleAdm = state.admissions.filter((ad) => {
        const matchQ = !q || `${ad.id} ${ad.student_name} ${ad.level} ${ad.parent_name} ${ad.parent_phone}`.toLowerCase().includes(q);
        const matchSt = statusF === "all" || ad.status === statusF;
        return matchQ && matchSt;
      });
      area.innerHTML = `
        <div class="panel">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:10px">
            <div>
              <h4 style="margin:0">รายชื่อผู้สมัครเรียนออนไลน์ (${visibleAdm.length} / ${state.admissions.length} รายการ)</h4>
              <p class="panel-desc">เปลี่ยนสถานะเพื่อให้ผู้ปกครองนำไปตรวจสอบด้วยเลขที่ใบสมัครได้ทันที</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
              <select id="filterAdmStatus" style="padding:6px 9px;border-radius:9px;border:1px solid var(--border);font-size:0.82rem">
                <option value="all" ${statusF === "all" ? "selected" : ""}>ทุกสถานะ</option>
                <option value="รอตรวจสอบ" ${statusF === "รอตรวจสอบ" ? "selected" : ""}>รอตรวจสอบ</option>
                <option value="นัดสอบ-สัมภาษณ์" ${statusF === "นัดสอบ-สัมภาษณ์" ? "selected" : ""}>นัดสอบ-สัมภาษณ์</option>
                <option value="ผ่านการคัดเลือก" ${statusF === "ผ่านการคัดเลือก" ? "selected" : ""}>ผ่านการคัดเลือก</option>
                <option value="ไม่ผ่าน" ${statusF === "ไม่ผ่าน" ? "selected" : ""}>ไม่ผ่าน</option>
              </select>
              <input type="search" id="searchAdmissions" class="inline-search" placeholder="ค้นหาชื่อนักเรียน / โทร / ADM..." value="${esc(state.search.admissions)}" />
              <button type="button" id="exportAdmissionsCsv" class="btn btn-primary btn-sm">📥 ส่งออก Excel (CSV)</button>
              <button type="button" id="refreshAdmissionsBtn" class="btn btn-secondary btn-sm">รีเฟรช</button>
            </div>
          </div>
          <div class="admin-list" style="max-height:600px">
            ${visibleAdm
              .map(
                (ad) => `
              <div class="admin-item" style="align-items:flex-start">
                <div class="admin-item-info">
                  <div class="admin-item-title">${esc(ad.id)} — ${esc(ad.student_name)} (${esc(ad.level)})</div>
                  <div class="admin-item-sub">ผู้ปกครอง: ${esc(ad.parent_name)} • โทร: ${esc(ad.parent_phone)}${ad.birth_date ? ` • วันเกิด: ${esc(ad.birth_date)}` : ""}</div>
                  ${ad.note ? `<div class="admin-item-sub">หมายเหตุ: ${esc(ad.note)}</div>` : ""}
                </div>
                <div class="admin-item-actions" style="align-items:center">
                  <select class="adm-status-sel" data-adm-id="${esc(ad.id)}" style="padding:5px 8px;border-radius:8px;border:1px solid var(--border);font-size:0.8rem">
                    <option value="รอตรวจสอบ" ${ad.status === "รอตรวจสอบ" ? "selected" : ""}>รอตรวจสอบ</option>
                    <option value="นัดสอบ-สัมภาษณ์" ${ad.status === "นัดสอบ-สัมภาษณ์" ? "selected" : ""}>นัดสอบ-สัมภาษณ์</option>
                    <option value="ผ่านการคัดเลือก" ${ad.status === "ผ่านการคัดเลือก" ? "selected" : ""}>ผ่านการคัดเลือก</option>
                    <option value="ไม่ผ่าน" ${ad.status === "ไม่ผ่าน" ? "selected" : ""}>ไม่ผ่าน</option>
                  </select>
                  <button type="button" class="btn btn-ghost btn-sm" data-del-adm="${esc(ad.id)}">ลบ</button>
                </div>
              </div>`
              )
              .join("") || '<p class="panel-desc">ไม่พบใบสมัครที่ตรงกับเงื่อนไข</p>'}
          </div>
        </div>
      `;
      area.querySelector("#searchAdmissions")?.addEventListener("input", (e) => {
        state.search.admissions = e.target.value;
        renderTab();
        const inp = area.querySelector("#searchAdmissions");
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      });
      area.querySelector("#filterAdmStatus")?.addEventListener("change", (e) => {
        state.search.admissionsStatus = e.target.value;
        renderTab();
      });
      area.querySelector("#exportAdmissionsCsv")?.addEventListener("click", () => {
        downloadCsv(
          `admissions_${todayISO()}.csv`,
          ["เลขที่ใบสมัคร", "ชื่อ-นามสกุลนักเรียน", "วันเกิด", "ระดับชั้น", "ชื่อผู้ปกครอง", "เบอร์โทร", "หมายเหตุ", "สถานะ", "วันที่สมัคร"],
          visibleAdm.map((ad) => [ad.id, ad.student_name, ad.birth_date, ad.level, ad.parent_name, ad.parent_phone, ad.note, ad.status, ad.created_at])
        );
      });
      area.querySelector("#refreshAdmissionsBtn")?.addEventListener("click", loadAdmissions);
      area.querySelectorAll(".adm-status-sel").forEach((sel) =>
        sel.addEventListener("change", async () => {
          if (await callAdminApi("update_admission_status", { id: sel.dataset.admId, status: sel.value })) {
            await loadAdmissions();
            showStatus("อัปเดตสถานะใบสมัครเรียบร้อยแล้ว");
          }
        })
      );
      area.querySelectorAll("[data-del-adm]").forEach((btn) =>
        btn.addEventListener("click", async () => {
          if (!confirm("ยืนยันการลบใบสมัครนี้?")) return;
          if (await callAdminApi("delete_admission", { id: btn.dataset.delAdm })) {
            await loadAdmissions();
            showStatus("ลบใบสมัครเรียบร้อยแล้ว");
          }
        })
      );
      return;
    }

    if (state.tab === "documents") {
      const editing = state.documents.find((d) => d.id === state.editingDocId) || null;
      const q = (state.search.documents || "").trim().toLowerCase();
      const visibleDocs = q ? state.documents.filter((d) => `${d.itaCode} ${d.title} ${d.category} ${d.description}`.toLowerCase().includes(q)) : state.documents;
      area.innerHTML = `
        <div class="admin-split-wide">
          <div class="panel">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap">
              <div class="sub-heading" style="margin:0">เอกสารและข้อมูล ITA ทั้งหมด (${state.documents.length})</div>
              <input type="search" id="searchDocuments" class="inline-search" placeholder="ค้นหาชื่อเอกสาร / O1..." value="${esc(state.search.documents)}" />
            </div>
            <div class="admin-list" style="max-height:600px">
              ${visibleDocs
                .map((d) => {
                  const idx = state.documents.findIndex((x) => x.id === d.id);
                  return `
                <div class="admin-item">
                  <div class="admin-item-info">
                    <div class="admin-item-title">${d.itaCode ? `[${esc(d.itaCode)}] ` : ""}${esc(d.title)}</div>
                    <div class="admin-item-sub">${esc(d.category)}${d.docDate ? ` • ${esc(d.docDate)}` : ""} • ลำดับ ${idx + 1}</div>
                  </div>
                  <div class="admin-item-actions" style="flex-wrap:wrap">
                    <button type="button" class="btn btn-secondary btn-sm" data-move-doc="${esc(d.id)}" data-dir="-1" ${idx <= 0 ? "disabled" : ""} title="เลื่อนขึ้น">▲</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-move-doc="${esc(d.id)}" data-dir="1" ${idx >= state.documents.length - 1 ? "disabled" : ""} title="เลื่อนลง">▼</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-edit-doc="${esc(d.id)}">แก้ไข</button>
                    <button type="button" class="btn btn-ghost btn-sm" data-del-doc="${esc(d.id)}">ลบ</button>
                  </div>
                </div>`;
                })
                .join("") || '<p class="panel-desc">ไม่พบเอกสารที่ตรงกับคำค้นหา</p>'}
            </div>
          </div>
          <form id="docForm" class="admin-form panel">
            <h4>${editing ? "แก้ไขเอกสาร / ลิงก์ ITA" : "เพิ่มเอกสาร / ข้อมูล ITA ใหม่"}</h4>
            <input type="hidden" name="id" value="${editing ? esc(editing.id) : ""}" />
            <div class="admin-grid-2">
              <div class="form-group"><label>หมวดหมู่</label>
                <select name="category">
                  <option value="ITA / ข้อมูลสาธารณะ" ${editing?.category === "ITA / ข้อมูลสาธารณะ" ? "selected" : ""}>ITA / ข้อมูลสาธารณะ</option>
                  <option value="วิชาการ" ${editing?.category === "วิชาการ" ? "selected" : ""}>วิชาการ</option>
                  <option value="การรับสมัคร" ${editing?.category === "การรับสมัคร" ? "selected" : ""}>การรับสมัคร</option>
                  <option value="จัดซื้อจัดจ้าง" ${editing?.category === "จัดซื้อจัดจ้าง" ? "selected" : ""}>จัดซื้อจัดจ้าง</option>
                  <option value="เอกสารทั่วไป" ${editing?.category === "เอกสารทั่วไป" ? "selected" : ""}>เอกสารทั่วไป</option>
                </select>
              </div>
              <div class="form-group"><label>รหัส ITA (ถ้ามี เช่น O1, O7)</label>
                <input type="text" name="itaCode" value="${editing ? esc(editing.itaCode) : ""}" placeholder="O1" />
              </div>
            </div>
            <div class="form-group"><label>ชื่อเอกสาร / หัวข้อ</label><input type="text" name="title" required value="${editing ? esc(editing.title) : ""}" /></div>
            <div class="form-group"><label>คำอธิบายสั้น</label><textarea name="description" rows="2">${editing ? esc(editing.description) : ""}</textarea></div>
            <div class="form-group"><label>ลิงก์ไฟล์ (Google Drive / PDF / เว็บปลายทาง)</label><input type="url" name="fileUrl" required value="${editing ? esc(editing.fileUrl) : ""}" placeholder="https://drive.google.com/..." /></div>
            <div class="admin-grid-2">
              <div class="form-group"><label>วันที่เอกสาร</label><input type="date" name="docDate" value="${editing ? esc(editing.docDate) : todayISO()}" /></div>
              <div class="form-group"><label>ลำดับการแสดง</label><input type="number" name="sortOrder" value="${editing?.sortOrder ?? state.documents.length + 1}" min="1" /></div>
            </div>
            <div style="display:flex;gap:8px">
              <button type="submit" class="btn btn-primary" style="flex:1">${editing ? "บันทึกเอกสาร" : "เพิ่มเอกสาร"}</button>
              ${editing ? '<button type="button" id="cancelDocEdit" class="btn btn-secondary">ยกเลิก</button>' : ""}
            </div>
          </form>
        </div>
      `;
      area.querySelector("#searchDocuments")?.addEventListener("input", (e) => {
        state.search.documents = e.target.value;
        renderTab();
        const inp = area.querySelector("#searchDocuments");
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      });
      area.querySelectorAll("[data-move-doc]").forEach((b) =>
        b.addEventListener("click", async () => {
          const dir = Number(b.dataset.dir);
          const list = [...state.documents];
          const idx = list.findIndex((x) => x.id === b.dataset.moveDoc);
          const targetIdx = idx + dir;
          if (idx < 0 || targetIdx < 0 || targetIdx >= list.length) return;
          const tmp = list[idx]; list[idx] = list[targetIdx]; list[targetIdx] = tmp;
          const order = list.map((x, i) => ({ id: x.id, sortOrder: i + 1 }));
          if (await callAdminApi("reorder_documents", { order })) showStatus("อัปเดตลำดับเอกสารเรียบร้อยแล้ว");
        })
      );
      area.querySelectorAll("[data-edit-doc]").forEach((b) =>
        b.addEventListener("click", () => {
          state.editingDocId = b.dataset.editDoc;
          renderTab();
        })
      );
      area.querySelectorAll("[data-del-doc]").forEach((b) =>
        b.addEventListener("click", async () => {
          if (!confirm("ยืนยันการลบเอกสารนี้?")) return;
          if (await callAdminApi("delete_document", { id: b.dataset.delDoc })) showStatus("ลบเอกสารเรียบร้อยแล้ว");
        })
      );
      area.querySelector("#cancelDocEdit")?.addEventListener("click", () => {
        state.editingDocId = null;
        renderTab();
      });
      area.querySelector("#docForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const payload = Object.fromEntries(new FormData(e.target).entries());
        if (await callAdminApi("upsert_document", payload)) {
          state.editingDocId = null;
          showStatus("บันทึกเอกสารลง school-db เรียบร้อยแล้ว");
        }
      });
      return;
    }

    if (state.tab === "feedback") {
      const q = (state.search.feedback || "").trim().toLowerCase();
      const statusF = state.search.feedbackStatus || "all";
      const visibleFb = state.feedback.filter((fb) => {
        const matchQ = !q || `${fb.id} ${fb.topic_type} ${fb.subject} ${fb.sender_name} ${fb.message}`.toLowerCase().includes(q);
        const matchSt = statusF === "all" || fb.status === statusF;
        return matchQ && matchSt;
      });
      area.innerHTML = `
        <div class="panel">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:10px">
            <div>
              <h4 style="margin:0">กล่องสายตรงผู้อำนวยการ &amp; ข้อเสนอแนะ (${visibleFb.length} / ${state.feedback.length} เรื่อง)</h4>
              <p class="panel-desc">อัปเดตสถานะและเขียนคำชี้แจงเพื่อให้ผู้แจ้งตรวจสอบผ่านเลขที่อ้างอิง (FB-...) ได้ทันที</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
              <select id="filterFbStatus" style="padding:6px 9px;border-radius:9px;border:1px solid var(--border);font-size:0.82rem">
                <option value="all" ${statusF === "all" ? "selected" : ""}>ทุกสถานะ</option>
                <option value="รับเรื่องแล้ว" ${statusF === "รับเรื่องแล้ว" ? "selected" : ""}>รับเรื่องแล้ว</option>
                <option value="กำลังดำเนินการ" ${statusF === "กำลังดำเนินการ" ? "selected" : ""}>กำลังดำเนินการ</option>
                <option value="ดำเนินการเสร็จสิ้น" ${statusF === "ดำเนินการเสร็จสิ้น" ? "selected" : ""}>ดำเนินการเสร็จสิ้น</option>
              </select>
              <input type="search" id="searchFeedback" class="inline-search" placeholder="ค้นหาหัวข้อ / FB-..." value="${esc(state.search.feedback)}" />
              <button type="button" id="exportFeedbackCsv" class="btn btn-primary btn-sm">📥 ส่งออก Excel (CSV)</button>
              <button type="button" id="refreshFeedbackBtn" class="btn btn-secondary btn-sm">รีเฟรช</button>
            </div>
          </div>
          <div class="admin-list" style="max-height:640px">
            ${visibleFb
              .map(
                (fb) => `
              <div class="admin-item" style="flex-direction:column;align-items:stretch;gap:8px">
                <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">
                  <div>
                    <div class="admin-item-title">${esc(fb.id)} [${esc(fb.topic_type)}] — ${esc(fb.subject)}</div>
                    <div class="admin-item-sub">ผู้ส่ง: ${esc(fb.sender_name)}${fb.contact ? ` • ติดต่อ: ${esc(fb.contact)}` : ""} • ${esc(fb.created_at || "")}</div>
                  </div>
                  <button type="button" class="btn btn-ghost btn-sm" data-del-fb="${esc(fb.id)}">ลบ</button>
                </div>
                <p style="margin:0;font-size:0.86rem;color:var(--text-muted);white-space:pre-line">${esc(fb.message)}</p>
                <form class="fb-reply-form" data-fb-id="${esc(fb.id)}" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding-top:6px;border-top:1px dashed var(--border)">
                  <select name="status" style="padding:6px 10px;border-radius:8px;border:1px solid var(--border);font-size:0.82rem">
                    <option value="รับเรื่องแล้ว" ${fb.status === "รับเรื่องแล้ว" ? "selected" : ""}>รับเรื่องแล้ว</option>
                    <option value="กำลังดำเนินการ" ${fb.status === "กำลังดำเนินการ" ? "selected" : ""}>กำลังดำเนินการ</option>
                    <option value="ดำเนินการเสร็จสิ้น" ${fb.status === "ดำเนินการเสร็จสิ้น" ? "selected" : ""}>ดำเนินการเสร็จสิ้น</option>
                  </select>
                  <input type="text" name="replyNote" value="${esc(fb.reply_note || "")}" placeholder="คำชี้แจง / ผลการดำเนินการตอบกลับ..." style="flex:1;min-width:200px;padding:6px 10px;border-radius:8px;border:1px solid var(--border);font-size:0.84rem" />
                  <button type="submit" class="btn btn-primary btn-sm">บันทึกคำตอบ</button>
                </form>
              </div>`
              )
              .join("") || '<p class="panel-desc">ไม่พบรายการที่ตรงกับเงื่อนไข</p>'}
          </div>
        </div>
      `;
      area.querySelector("#searchFeedback")?.addEventListener("input", (e) => {
        state.search.feedback = e.target.value;
        renderTab();
        const inp = area.querySelector("#searchFeedback");
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      });
      area.querySelector("#filterFbStatus")?.addEventListener("change", (e) => {
        state.search.feedbackStatus = e.target.value;
        renderTab();
      });
      area.querySelector("#exportFeedbackCsv")?.addEventListener("click", () => {
        downloadCsv(
          `director_feedback_${todayISO()}.csv`,
          ["เลขที่อ้างอิง", "ประเภท", "ผู้ส่ง", "ช่องทางติดต่อ", "หัวข้อ", "รายละเอียด", "สถานะ", "คำชี้แจงจากโรงเรียน", "วันที่ส่ง"],
          visibleFb.map((fb) => [fb.id, fb.topic_type, fb.sender_name, fb.contact, fb.subject, fb.message, fb.status, fb.reply_note, fb.created_at])
        );
      });
      area.querySelector("#refreshFeedbackBtn")?.addEventListener("click", loadFeedback);
      area.querySelectorAll("[data-del-fb]").forEach((btn) =>
        btn.addEventListener("click", async () => {
          if (!confirm("ยืนยันการลบเรื่องนี้?")) return;
          if (await callAdminApi("delete_feedback", { id: btn.dataset.delFb })) {
            await loadFeedback();
            showStatus("ลบรายการเรียบร้อยแล้ว");
          }
        })
      );
      area.querySelectorAll(".fb-reply-form").forEach((form) =>
        form.addEventListener("submit", async (e) => {
          e.preventDefault();
          const fd = new FormData(form);
          if (await callAdminApi("update_feedback", { id: form.dataset.fbId, status: fd.get("status"), replyNote: fd.get("replyNote") })) {
            await loadFeedback();
            showStatus("บันทึกสถานะและคำชี้แจงเรียบร้อยแล้ว");
          }
        })
      );
      return;
    }

    if (state.tab === "menus") {
      const editing = state.menus.find((m) => m.id === state.editingMenuId) || null;
      const topMenus = state.menus.filter((m) => !m.parentId);
      const childrenByParent = {};
      state.menus.filter((m) => m.parentId).forEach((m) => {
        if (!childrenByParent[m.parentId]) childrenByParent[m.parentId] = [];
        childrenByParent[m.parentId].push(m);
      });

      const renderMenuRow = (m, isSub = false, sibIdx = 0, sibLen = 1) => {
        const hidden = m.isActive === 0;
        return `
          <div class="admin-item ${hidden ? "admin-item-muted" : ""}" style="${isSub ? "margin-left:28px;border-left:3px solid var(--primary)" : ""}">
            <div class="admin-item-info">
              <div class="admin-item-title">${isSub ? "↳ " : ""}${esc(m.thLabel)}${hidden ? '<span class="admin-badge-hidden">ซ่อนอยู่</span>' : ""}</div>
              <div class="admin-item-sub">${esc(m.url)}${m.targetBlank ? " • เปิดแท็บใหม่" : ""} • ลำดับ ${sibIdx + 1}</div>
            </div>
            <div class="admin-item-actions" style="flex-wrap:wrap">
              <button type="button" class="btn btn-secondary btn-sm" data-move-menu="${esc(m.id)}" data-dir="-1" ${sibIdx <= 0 ? "disabled" : ""} title="เลื่อนขึ้น">▲</button>
              <button type="button" class="btn btn-secondary btn-sm" data-move-menu="${esc(m.id)}" data-dir="1" ${sibIdx >= sibLen - 1 ? "disabled" : ""} title="เลื่อนลง">▼</button>
              <button type="button" class="btn btn-secondary btn-sm" data-toggle-menu="${esc(m.id)}" data-next-active="${hidden ? 1 : 0}">${hidden ? "แสดง" : "ซ่อน"}</button>
              <button type="button" class="btn btn-secondary btn-sm" data-edit-menu="${esc(m.id)}">แก้ไข</button>
              <button type="button" class="btn btn-ghost btn-sm" data-del-menu="${esc(m.id)}">ลบ</button>
            </div>
          </div>`;
      };

      const treeHtml = topMenus
        .map((parent, pIdx) => {
          const kids = childrenByParent[parent.id] || [];
          return renderMenuRow(parent, false, pIdx, topMenus.length) + kids.map((ch, cIdx) => renderMenuRow(ch, true, cIdx, kids.length)).join("");
        })
        .join("");

      const parentOptions = topMenus
        .filter((m) => !editing || m.id !== editing.id)
        .map((m) => `<option value="${esc(m.id)}" ${editing?.parentId === m.id ? "selected" : ""}>${esc(m.thLabel)}</option>`)
        .join("");

      area.innerHTML = `
        <div class="admin-split-wide">
          <div class="panel">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap">
              <div class="sub-heading" style="margin:0">โครงสร้างเมนูทั้งหมด (${state.menus.length})</div>
              <button type="button" id="seedMenusBtn" class="btn btn-secondary btn-sm">+ นำเข้าเมนูมาตรฐาน</button>
            </div>
            <p class="panel-desc" style="margin-bottom:12px">หากยังไม่มีรายการ เมนูหน้าเว็บจะใช้ชุดมาตรฐานอัตโนมัติ กด “นำเข้าเมนูมาตรฐาน” เพื่อเริ่มเพิ่มเมนูย่อยได้เลย</p>
            <div class="admin-list" style="max-height:600px">
              ${treeHtml || '<p class="panel-desc">ยังไม่มีเมนูแบบกำหนดเอง — กดปุ่มนำเข้าเมนูมาตรฐานด้านบนเพื่อเริ่มต้น</p>'}
            </div>
          </div>
          <form id="menuForm" class="admin-form panel">
            <h4>${editing ? "แก้ไขเมนู / เมนูย่อย" : "เพิ่มเมนูหลักหรือเมนูย่อย"}</h4>
            <input type="hidden" name="id" value="${editing ? esc(editing.id) : ""}" />
            <div class="form-group"><label>อยู่ภายใต้เมนูหลัก (เมนูแม่)</label>
              <select name="parentId">
                <option value="" ${!editing?.parentId ? "selected" : ""}>— เป็นเมนูหลัก (แสดงบนแถบเมนูบน) —</option>
                ${parentOptions}
              </select>
            </div>
            <div class="admin-grid-2">
              <div class="form-group"><label>ชื่อเมนู (ไทย)</label><input type="text" name="thLabel" required value="${editing ? esc(editing.thLabel) : ""}" placeholder="เช่น แนะนำหลักสูตร" /></div>
              <div class="form-group"><label>Menu Label (EN)</label><input type="text" name="enLabel" value="${editing ? esc(editing.enLabel) : ""}" placeholder="Curriculum" /></div>
            </div>
            <div class="form-group"><label>เลือกหน้าภายในเว็บแบบด่วน (ไม่บังคับ)</label>
              <select id="menuQuickUrl">
                <option value="">-- เลือกหน้าในเว็บหรือพิมพ์ URL เองด้านล่าง --</option>
                <option value="/">หน้าแรก (/)</option>
                <option value="/about">เกี่ยวกับโรงเรียน (/about)</option>
                <option value="/news">ข่าวและแกลเลอรี (/news)</option>
                <option value="/staff">บุคลากร (/staff)</option>
                <option value="/teachers">เว็บครู &amp; สื่อการสอน (/teachers)</option>
                <option value="/awards">รางวัลและผลงาน (/awards)</option>
                <option value="/docs">เอกสาร &amp; ITA (/docs)</option>
                <option value="/portal">ระบบบริการ (/portal)</option>
                <option value="/contact">ติดต่อเรา (/contact)</option>
              </select>
            </div>
            <div class="form-group"><label>ลิงก์ปลายทาง (URL ในเว็บ เช่น /about หรือลิงก์นอก https://...)</label>
              <input type="text" id="menuUrlInput" name="url" required value="${editing ? esc(editing.url) : ""}" placeholder="/teachers หรือ https://..." />
            </div>
            <div class="admin-grid-2">
              <div class="form-group"><label>ลำดับการแสดง</label><input type="number" name="sortOrder" value="${editing?.sortOrder ?? state.menus.length + 1}" min="1" /></div>
              <div class="form-group" style="display:flex;flex-direction:column;justify-content:center;gap:6px">
                <label><input type="checkbox" name="targetBlank" value="1" ${editing?.targetBlank ? "checked" : ""} /> เปิดในแท็บใหม่ (สำหรับลิงก์นอก)</label>
                <label><input type="checkbox" name="isActive" value="1" ${editing?.isActive !== 0 ? "checked" : ""} /> เปิดแสดงเมนูนี้</label>
              </div>
            </div>
            <div style="display:flex;gap:8px">
              <button type="submit" class="btn btn-primary" style="flex:1">${editing ? "บันทึกเมนู" : "เพิ่มเมนู"}</button>
              ${editing ? '<button type="button" id="cancelMenuEdit" class="btn btn-secondary">ยกเลิก</button>' : ""}
            </div>
          </form>
        </div>
      `;
      area.querySelector("#seedMenusBtn")?.addEventListener("click", async () => {
        if (await callAdminApi("seed_default_menus", {})) showStatus("นำเข้าเมนูมาตรฐานเรียบร้อยแล้ว");
      });
      area.querySelector("#menuQuickUrl")?.addEventListener("change", (e) => {
        if (e.target.value) area.querySelector("#menuUrlInput").value = e.target.value;
      });
      area.querySelectorAll("[data-move-menu]").forEach((b) =>
        b.addEventListener("click", async () => {
          const dir = Number(b.dataset.dir);
          const item = state.menus.find((x) => x.id === b.dataset.moveMenu);
          if (!item) return;
          const siblings = state.menus.filter((x) => (x.parentId || "") === (item.parentId || ""));
          const idx = siblings.findIndex((x) => x.id === item.id);
          const targetIdx = idx + dir;
          if (idx < 0 || targetIdx < 0 || targetIdx >= siblings.length) return;
          const tmp = siblings[idx]; siblings[idx] = siblings[targetIdx]; siblings[targetIdx] = tmp;
          const order = siblings.map((x, i) => ({ id: x.id, sortOrder: i + 1 }));
          if (await callAdminApi("reorder_menus", { order })) showStatus("อัปเดตลำดับเมนูเรียบร้อยแล้ว");
        })
      );
      area.querySelectorAll("[data-toggle-menu]").forEach((b) =>
        b.addEventListener("click", async () => {
          const next = Number(b.dataset.nextActive);
          if (await callAdminApi("toggle_menu_active", { id: b.dataset.toggleMenu, isActive: next })) {
            showStatus(next === 1 ? "แสดงเมนูแล้ว" : "ซ่อนเมนูแล้ว");
          }
        })
      );
      area.querySelectorAll("[data-edit-menu]").forEach((b) =>
        b.addEventListener("click", () => {
          state.editingMenuId = b.dataset.editMenu;
          renderTab();
        })
      );
      area.querySelectorAll("[data-del-menu]").forEach((b) =>
        b.addEventListener("click", async () => {
          if (!confirm("ยืนยันการลบเมนูนี้? (หากมีเมนูย่อยจะถูกลบไปด้วย)")) return;
          if (await callAdminApi("delete_menu", { id: b.dataset.delMenu })) showStatus("ลบเมนูเรียบร้อยแล้ว");
        })
      );
      area.querySelector("#cancelMenuEdit")?.addEventListener("click", () => {
        state.editingMenuId = null;
        renderTab();
      });
      area.querySelector("#menuForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const payload = {
          id: fd.get("id"),
          parentId: fd.get("parentId"),
          thLabel: fd.get("thLabel"),
          enLabel: fd.get("enLabel") || fd.get("thLabel"),
          url: fd.get("url"),
          sortOrder: Number(fd.get("sortOrder") || 1),
          targetBlank: fd.get("targetBlank") === "1" ? 1 : 0,
          isActive: fd.get("isActive") === "1" ? 1 : 0,
        };
        if (await callAdminApi("upsert_menu", payload)) {
          state.editingMenuId = null;
          showStatus("บันทึกเมนูลง school-db เรียบร้อยแล้ว");
        }
      });
      return;
    }

    if (state.tab === "teacherSites") {
      const editing = state.teacherSites.find((t) => t.id === state.editingTeacherSiteId) || null;
      const q = (state.search.teacherSites || "").trim().toLowerCase();
      const visible = q
        ? state.teacherSites.filter((t) => `${t.teacherName} ${t.department} ${t.title} ${t.siteType}`.toLowerCase().includes(q))
        : state.teacherSites;
      const teacherPickerOptions = state.teachers
        .map((tc, i) => `<option value="${i}">${esc(tc.name)}${tc.assignedClass && tc.assignedClass !== "-" ? ` (${esc(tc.assignedClass)})` : ""}</option>`)
        .join("");
      const deptOptions = ["คณิตศาสตร์", "วิทยาศาสตร์และเทคโนโลยี", "ภาษาไทย", "ภาษาต่างประเทศ", "สังคมศึกษา", "สุขศึกษาและพลศึกษา", "ศิลปะ", "การงานอาชีพ", "ปฐมวัย", "กิจกรรมพัฒนาผู้เรียน", "กลุ่มสาระทั่วไป"];
      const typeOptions = ["เว็บไซต์/สื่อการสอน", "Portfolio", "Google Sites", "E-Learning / เกม", "YouTube / วิดีโอ"];

      area.innerHTML = `
        <div class="admin-split-wide">
          <div class="panel">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap">
              <div class="sub-heading" style="margin:0">เว็บไซต์และ Portfolio ครู (${state.teacherSites.length})</div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
                <button type="button" id="seedTeacherSitesBtn" class="btn btn-dark btn-sm">+ ดึงรายชื่อครูทั้งหมด (${state.teachers.length})</button>
                <input type="search" id="searchTeacherSites" class="inline-search" placeholder="ค้นหาชื่อครู / กลุ่มสาระ..." value="${esc(state.search.teacherSites)}" />
              </div>
            </div>
            <div class="admin-list" style="max-height:600px">
              ${visible
                .map((t) => {
                  const idx = state.teacherSites.findIndex((x) => x.id === t.id);
                  const hidden = t.isActive === 0;
                  return `
                <div class="admin-item ${hidden ? "admin-item-muted" : ""}">
                  ${t.pic ? `<img class="admin-item-thumb" src="${esc(t.pic)}" alt="" style="border-radius:50%;width:42px;height:42px;object-fit:cover" />` : ""}
                  <div class="admin-item-info">
                    <div class="admin-item-title">${esc(t.teacherName)} — ${esc(t.title)}${hidden ? '<span class="admin-badge-hidden">ซ่อนอยู่</span>' : ""}${!t.url || t.url === "#" ? '<span class="admin-badge-pin" style="margin-left:6px">ยังไม่ใส่ลิงก์</span>' : ""}</div>
                    <div class="admin-item-sub">${esc(t.department)} • ${esc(t.siteType)} • ลำดับ ${idx + 1}</div>
                  </div>
                  <div class="admin-item-actions" style="flex-wrap:wrap">
                    <button type="button" class="btn btn-secondary btn-sm" data-move-tsite="${esc(t.id)}" data-dir="-1" ${idx <= 0 ? "disabled" : ""} title="เลื่อนขึ้น">▲</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-move-tsite="${esc(t.id)}" data-dir="1" ${idx >= state.teacherSites.length - 1 ? "disabled" : ""} title="เลื่อนลง">▼</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-toggle-tsite="${esc(t.id)}" data-next-active="${hidden ? 1 : 0}">${hidden ? "แสดง" : "ซ่อน"}</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-edit-tsite="${esc(t.id)}">แก้ไข</button>
                    <button type="button" class="btn btn-ghost btn-sm" data-del-tsite="${esc(t.id)}">ลบ</button>
                  </div>
                </div>`;
                })
                .join("") || '<p class="panel-desc">ยังไม่มีลิงก์เว็บไซต์ครู — เพิ่มได้จากฟอร์มด้านขวา</p>'}
            </div>
          </div>
          <form id="teacherSiteForm" class="admin-form panel">
            <h4>${editing ? "แก้ไขเว็บไซต์ / สื่อการสอนครู" : "เพิ่มเว็บไซต์ / Portfolio ครู"}</h4>
            <input type="hidden" name="id" value="${editing ? esc(editing.id) : ""}" />
            <div class="form-group"><label>ดึงชื่อและรูปจากทำเนียบครู school-db (ไม่บังคับ)</label>
              <select id="pickTeacherFromDb">
                <option value="">-- เลือกครูเพื่อกรอกชื่อและรูปอัตโนมัติ --</option>
                ${teacherPickerOptions}
              </select>
            </div>
            <div class="admin-grid-2">
              <div class="form-group"><label>ชื่อ-นามสกุล ครู</label><input type="text" id="tsTeacherName" name="teacherName" required value="${editing ? esc(editing.teacherName) : ""}" placeholder="เช่น ครูสมศรี ใจดี" /></div>
              <div class="form-group"><label>ตำแหน่ง / วิชาที่สอน</label><input type="text" id="tsPosition" name="position" value="${editing ? esc(editing.position) : ""}" placeholder="ครูชำนาญการ / คณิตศาสตร์" /></div>
            </div>
            <div class="admin-grid-2">
              <div class="form-group"><label>กลุ่มสาระการเรียนรู้</label>
                <select name="department">
                  ${deptOptions.map((d) => `<option value="${d}" ${editing?.department === d ? "selected" : ""}>${d}</option>`).join("")}
                </select>
              </div>
              <div class="form-group"><label>ประเภทเว็บไซต์</label>
                <select name="siteType">
                  ${typeOptions.map((t) => `<option value="${t}" ${editing?.siteType === t ? "selected" : ""}>${t}</option>`).join("")}
                </select>
              </div>
            </div>
            <div class="form-group"><label>ชื่อเว็บไซต์ / สื่อการสอน / Portfolio</label><input type="text" name="title" required value="${editing ? esc(editing.title) : ""}" placeholder="เช่น ห้องเรียนคณิตศาสตร์ ป.6" /></div>
            <div class="form-group"><label>คำอธิบายสั้น</label><textarea name="description" rows="2" placeholder="สรุปเนื้อหา สื่อ หรือผลงานในเว็บไซต์...">${editing ? esc(editing.description) : ""}</textarea></div>
            <div class="form-group"><label>ลิงก์เว็บไซต์ครู (URL — เว้นว่างได้ก่อนค่อยมาเติม)</label><input type="text" name="url" value="${editing ? esc(editing.url || "") : ""}" placeholder="https://sites.google.com/..." /></div>
            <div class="form-group"><label>ลิงก์รูปโปรไฟล์ครู (Google Drive หรือ URL)</label>
              <input type="text" id="tsPhotoUrl" name="photoUrl" value="${editing ? esc(editing.pic || "") : ""}" placeholder="https://drive.google.com/file/d/.../view" />
              <div id="tsPhotoPreview"></div>
            </div>
            <div class="admin-grid-2">
              <div class="form-group"><label>ลำดับการแสดง</label><input type="number" name="sortOrder" value="${editing?.sortOrder ?? state.teacherSites.length + 1}" min="1" /></div>
              <div class="form-group" style="display:flex;align-items:center;padding-top:20px">
                <label><input type="checkbox" name="isActive" value="1" ${editing?.isActive !== 0 ? "checked" : ""} /> แสดงการ์ดบนหน้าเว็บ</label>
              </div>
            </div>
            <div style="display:flex;gap:8px">
              <button type="submit" class="btn btn-primary" style="flex:1">${editing ? "บันทึกการแก้ไข" : "เพิ่มเว็บไซต์ครู"}</button>
              ${editing ? '<button type="button" id="cancelTsiteEdit" class="btn btn-secondary">ยกเลิก</button>' : ""}
            </div>
          </form>
        </div>
      `;
      bindImagePreview(area, "#tsPhotoUrl", "#tsPhotoPreview", "w500");
      area.querySelector("#seedTeacherSitesBtn")?.addEventListener("click", async () => {
        if (!confirm(`ดึงรายชื่อครูทั้งหมด (${state.teachers.length} ท่าน) พร้อมรูปและชั้นประจำชั้นเข้ามาที่หน้า “เว็บครู” เลยไหม?\n(รายการที่คุณเคยแก้ลิงก์ไว้แล้วจะไม่ถูกเขียนทับ)`)) return;
        const btn = area.querySelector("#seedTeacherSitesBtn");
        if (btn) btn.disabled = true;
        const out = await callAdminApi("seed_teacher_sites_from_teachers", {});
        if (btn) btn.disabled = false;
        if (out && out.ok) {
          showStatus(`ดึงรายชื่อครูเรียบร้อยแล้ว (${out.count} ท่าน) กดปุ่ม “แก้ไข” เพื่อใส่ลิงก์เว็บไซต์แต่ละท่านได้เลยครับ`);
        }
      });
      area.querySelectorAll("[data-move-tsite]").forEach((b) =>
        b.addEventListener("click", async () => {
          const dir = Number(b.dataset.dir);
          const list = [...state.teacherSites];
          const idx = list.findIndex((x) => x.id === b.dataset.moveTsite);
          const targetIdx = idx + dir;
          if (idx < 0 || targetIdx < 0 || targetIdx >= list.length) return;
          const tmp = list[idx]; list[idx] = list[targetIdx]; list[targetIdx] = tmp;
          const order = list.map((x, i) => ({ id: x.id, sortOrder: i + 1 }));
          if (await callAdminApi("reorder_teacher_sites", { order })) showStatus("อัปเดตลำดับเว็บไซต์ครูเรียบร้อยแล้ว");
        })
      );
      area.querySelector("#searchTeacherSites")?.addEventListener("input", (e) => {
        state.search.teacherSites = e.target.value;
        renderTab();
        const inp = area.querySelector("#searchTeacherSites");
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      });
      area.querySelector("#pickTeacherFromDb")?.addEventListener("change", (e) => {
        const tc = state.teachers[Number(e.target.value)];
        if (!tc) return;
        area.querySelector("#tsTeacherName").value = tc.name || "";
        if (!area.querySelector("#tsPosition").value) area.querySelector("#tsPosition").value = tc.role || "";
        if (tc.pic) {
          const pInp = area.querySelector("#tsPhotoUrl");
          pInp.value = tc.pic;
          pInp.dispatchEvent(new Event("input"));
        }
      });
      area.querySelectorAll("[data-toggle-tsite]").forEach((b) =>
        b.addEventListener("click", async () => {
          const next = Number(b.dataset.nextActive);
          if (await callAdminApi("toggle_teacher_site_active", { id: b.dataset.toggleTsite, isActive: next })) {
            showStatus(next === 1 ? "แสดงการ์ดเว็บครูแล้ว" : "ซ่อนการ์ดเว็บครูแล้ว");
          }
        })
      );
      area.querySelectorAll("[data-edit-tsite]").forEach((b) =>
        b.addEventListener("click", () => {
          state.editingTeacherSiteId = b.dataset.editTsite;
          renderTab();
        })
      );
      area.querySelectorAll("[data-del-tsite]").forEach((b) =>
        b.addEventListener("click", async () => {
          if (!confirm("ยืนยันการลบเว็บไซต์ครูนี้?")) return;
          if (await callAdminApi("delete_teacher_site", { id: b.dataset.delTsite })) showStatus("ลบเว็บไซต์ครูเรียบร้อยแล้ว");
        })
      );
      area.querySelector("#cancelTsiteEdit")?.addEventListener("click", () => {
        state.editingTeacherSiteId = null;
        renderTab();
      });
      area.querySelector("#teacherSiteForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const payload = Object.fromEntries(fd.entries());
        payload.isActive = fd.get("isActive") === "1" ? 1 : 0;
        payload.photoUrl = convertDriveUrlClient(payload.photoUrl, "w500");
        if (await callAdminApi("upsert_teacher_site", payload)) {
          state.editingTeacherSiteId = null;
          showStatus("บันทึกเว็บไซต์ครูลง school-db เรียบร้อยแล้ว");
        }
      });
      return;
    }

    if (state.tab === "awards") {
      const editing = state.awards.find((a) => a.id === state.editingAwardId) || null;
      const q = (state.search.awards || "").trim().toLowerCase();
      const visible = q
        ? state.awards.filter((a) => `${a.academicYear} ${a.category} ${a.level} ${a.title} ${a.recipient}`.toLowerCase().includes(q))
        : state.awards;
      const cats = ["วิชาการ", "กีฬา", "ศิลปะและดนตรี", "เทคโนโลยีและนวัตกรรม", "คุณธรรมและสถานศึกษา"];
      const levels = ["ระดับโรงเรียน", "ระดับเขตพื้นที่", "ระดับจังหวัด", "ระดับภาค", "ระดับประเทศ", "ระดับนานาชาติ"];
      const curBeYear = String(new Date().getFullYear() + 543);

      area.innerHTML = `
        <div class="admin-split-wide">
          <div class="panel">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap">
              <div class="sub-heading" style="margin:0">รางวัลและผลงานทั้งหมด (${state.awards.length})</div>
              <input type="search" id="searchAwards" class="inline-search" placeholder="ค้นหารางวัล / ปี / ผู้รับ..." value="${esc(state.search.awards)}" />
            </div>
            <div class="admin-list" style="max-height:600px">
              ${visible
                .map((a) => {
                  const idx = state.awards.findIndex((x) => x.id === a.id);
                  const hidden = a.isActive === 0;
                  return `
                <div class="admin-item ${hidden ? "admin-item-muted" : ""}">
                  ${a.imageUrl ? `<img class="admin-item-thumb" src="${esc(a.imageUrl)}" alt="" />` : ""}
                  <div class="admin-item-info">
                    <div class="admin-item-title">🏆 ${esc(a.title)}${hidden ? '<span class="admin-badge-hidden">ซ่อนอยู่</span>' : ""}</div>
                    <div class="admin-item-sub">ปี ${esc(a.academicYear)} • ${esc(a.category)} • ${esc(a.level)}${a.recipient ? ` • ${esc(a.recipient)}` : ""}</div>
                  </div>
                  <div class="admin-item-actions" style="flex-wrap:wrap">
                    <button type="button" class="btn btn-secondary btn-sm" data-move-award="${esc(a.id)}" data-dir="-1" ${idx <= 0 ? "disabled" : ""} title="เลื่อนขึ้น">▲</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-move-award="${esc(a.id)}" data-dir="1" ${idx >= state.awards.length - 1 ? "disabled" : ""} title="เลื่อนลง">▼</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-toggle-award="${esc(a.id)}" data-next-active="${hidden ? 1 : 0}">${hidden ? "แสดง" : "ซ่อน"}</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-edit-award="${esc(a.id)}">แก้ไข</button>
                    <button type="button" class="btn btn-ghost btn-sm" data-del-award="${esc(a.id)}">ลบ</button>
                  </div>
                </div>`;
                })
                .join("") || '<p class="panel-desc">ยังไม่มีข้อมูลรางวัล — เพิ่มได้จากฟอร์มด้านขวา</p>'}
            </div>
          </div>
          <form id="awardForm" class="admin-form panel">
            <h4>${editing ? "แก้ไขรางวัล / ผลงาน" : "เพิ่มรางวัล / ความภาคภูมิใจใหม่"}</h4>
            <input type="hidden" name="id" value="${editing ? esc(editing.id) : ""}" />
            <div class="admin-grid-2">
              <div class="form-group"><label>ปีการศึกษา (พ.ศ.)</label><input type="text" name="academicYear" required value="${editing ? esc(editing.academicYear) : curBeYear}" /></div>
              <div class="form-group"><label>หมวดหมู่</label>
                <select name="category">
                  ${cats.map((c) => `<option value="${c}" ${editing?.category === c ? "selected" : ""}>${c}</option>`).join("")}
                </select>
              </div>
            </div>
            <div class="admin-grid-2">
              <div class="form-group"><label>ระดับรางวัล</label>
                <select name="level">
                  ${levels.map((l) => `<option value="${l}" ${editing?.level === l ? "selected" : ""}>${l}</option>`).join("")}
                </select>
              </div>
              <div class="form-group"><label>วันที่ได้รับรางวัล</label><input type="date" name="awardDate" value="${editing ? esc(editing.awardDate) : todayISO()}" /></div>
            </div>
            <div class="form-group"><label>ชื่อรางวัล / รายการแข่งขัน</label><input type="text" name="title" required value="${editing ? esc(editing.title) : ""}" placeholder="เช่น รางวัลเหรียญทอง ศิลปหัตถกรรมนักเรียน..." /></div>
            <div class="form-group"><label>ผู้ได้รับรางวัล (ชื่อนักเรียน / ครู / ทีม)</label><input type="text" name="recipient" value="${editing ? esc(editing.recipient) : ""}" placeholder="เช่น ด.ญ. มานี ใจดี และคณะครูผู้ฝึกสอน" /></div>
            <div class="form-group"><label>รายละเอียดเพิ่มเติม</label><textarea name="description" rows="2">${editing ? esc(editing.description) : ""}</textarea></div>
            <div class="form-group"><label>ลิงก์รูปภาพรับรางวัล / เกียรติบัตร (Google Drive หรือ URL)</label>
              <input type="text" id="awardImgInput" name="imageUrl" value="${editing ? esc(editing.imageUrl || "") : ""}" placeholder="https://drive.google.com/file/d/.../view" />
              <div id="awardImgPreview"></div>
            </div>
            <div class="admin-grid-2">
              <div class="form-group"><label>ลำดับการแสดง</label><input type="number" name="sortOrder" value="${editing?.sortOrder ?? state.awards.length + 1}" min="1" /></div>
              <div class="form-group" style="display:flex;align-items:center;padding-top:20px">
                <label><input type="checkbox" name="isActive" value="1" ${editing?.isActive !== 0 ? "checked" : ""} /> แสดงบนหน้าเว็บ</label>
              </div>
            </div>
            <div style="display:flex;gap:8px">
              <button type="submit" class="btn btn-primary" style="flex:1">${editing ? "บันทึกรางวัล" : "เพิ่มรางวัล"}</button>
              ${editing ? '<button type="button" id="cancelAwardEdit" class="btn btn-secondary">ยกเลิก</button>' : ""}
            </div>
          </form>
        </div>
      `;
      bindImagePreview(area, "#awardImgInput", "#awardImgPreview", "w1000");
      area.querySelector("#searchAwards")?.addEventListener("input", (e) => {
        state.search.awards = e.target.value;
        renderTab();
        const inp = area.querySelector("#searchAwards");
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      });
      area.querySelectorAll("[data-move-award]").forEach((b) =>
        b.addEventListener("click", async () => {
          const dir = Number(b.dataset.dir);
          const list = [...state.awards];
          const idx = list.findIndex((x) => x.id === b.dataset.moveAward);
          const targetIdx = idx + dir;
          if (idx < 0 || targetIdx < 0 || targetIdx >= list.length) return;
          const tmp = list[idx]; list[idx] = list[targetIdx]; list[targetIdx] = tmp;
          const order = list.map((x, i) => ({ id: x.id, sortOrder: i + 1 }));
          if (await callAdminApi("reorder_awards", { order })) showStatus("อัปเดตลำดับรางวัลเรียบร้อยแล้ว");
        })
      );
      area.querySelectorAll("[data-toggle-award]").forEach((b) =>
        b.addEventListener("click", async () => {
          const next = Number(b.dataset.nextActive);
          if (await callAdminApi("toggle_award_active", { id: b.dataset.toggleAward, isActive: next })) {
            showStatus(next === 1 ? "แสดงรางวัลแล้ว" : "ซ่อนรางวัลแล้ว");
          }
        })
      );
      area.querySelectorAll("[data-edit-award]").forEach((b) =>
        b.addEventListener("click", () => {
          state.editingAwardId = b.dataset.editAward;
          renderTab();
        })
      );
      area.querySelectorAll("[data-del-award]").forEach((b) =>
        b.addEventListener("click", async () => {
          if (!confirm("ยืนยันการลบรางวัลนี้?")) return;
          if (await callAdminApi("delete_award", { id: b.dataset.delAward })) showStatus("ลบรางวัลเรียบร้อยแล้ว");
        })
      );
      area.querySelector("#cancelAwardEdit")?.addEventListener("click", () => {
        state.editingAwardId = null;
        renderTab();
      });
      area.querySelector("#awardForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const payload = Object.fromEntries(fd.entries());
        payload.isActive = fd.get("isActive") === "1" ? 1 : 0;
        payload.imageUrl = convertDriveUrlClient(payload.imageUrl, "w1000");
        if (await callAdminApi("upsert_award", payload)) {
          state.editingAwardId = null;
          showStatus("บันทึกรางวัลลง school-db เรียบร้อยแล้ว");
        }
      });
      return;
    }

    if (state.tab === "videos") {
      const editing = state.videos.find((v) => v.id === state.editingVideoId) || null;
      const q = (state.search.videos || "").trim().toLowerCase();
      const visible = q ? state.videos.filter((v) => `${v.category} ${v.title} ${v.description}`.toLowerCase().includes(q)) : state.videos;
      const vCats = ["แนะนำโรงเรียน", "กิจกรรมโรงเรียน", "วิชาการและสื่อการสอน", "ผลงานนักเรียน"];
      const getYtId = (u) => {
        const m = String(u || "").match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
        return m ? m[1] : "";
      };

      area.innerHTML = `
        <div class="admin-split-wide">
          <div class="panel">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap">
              <div class="sub-heading" style="margin:0">คลังวิดีโอ YouTube (${state.videos.length})</div>
              <input type="search" id="searchVideos" class="inline-search" placeholder="ค้นหาชื่อวิดีโอ..." value="${esc(state.search.videos)}" />
            </div>
            <div class="admin-list" style="max-height:600px">
              ${visible
                .map((v) => {
                  const idx = state.videos.findIndex((x) => x.id === v.id);
                  const hidden = v.isActive === 0;
                  const yid = getYtId(v.youtubeUrl);
                  return `
                <div class="admin-item ${hidden ? "admin-item-muted" : ""}">
                  ${yid ? `<img class="admin-item-thumb" src="https://img.youtube.com/vi/${esc(yid)}/hqdefault.jpg" alt="" />` : ""}
                  <div class="admin-item-info">
                    <div class="admin-item-title">📺 ${esc(v.title)}${hidden ? '<span class="admin-badge-hidden">ซ่อนอยู่</span>' : ""}</div>
                    <div class="admin-item-sub">${esc(v.category)} • ลำดับ ${idx + 1}</div>
                  </div>
                  <div class="admin-item-actions" style="flex-wrap:wrap">
                    <button type="button" class="btn btn-secondary btn-sm" data-move-vid="${esc(v.id)}" data-dir="-1" ${idx <= 0 ? "disabled" : ""} title="เลื่อนขึ้น">▲</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-move-vid="${esc(v.id)}" data-dir="1" ${idx >= state.videos.length - 1 ? "disabled" : ""} title="เลื่อนลง">▼</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-toggle-vid="${esc(v.id)}" data-next-active="${hidden ? 1 : 0}">${hidden ? "แสดง" : "ซ่อน"}</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-edit-vid="${esc(v.id)}">แก้ไข</button>
                    <button type="button" class="btn btn-ghost btn-sm" data-del-vid="${esc(v.id)}">ลบ</button>
                  </div>
                </div>`;
                })
                .join("") || '<p class="panel-desc">ยังไม่มีวิดีโอ — เพิ่มลิงก์ YouTube ได้จากฟอร์มด้านขวา</p>'}
            </div>
          </div>
          <form id="videoForm" class="admin-form panel">
            <h4>${editing ? "แก้ไขวิดีโอ" : "เพิ่มวิดีโอ YouTube ใหม่"}</h4>
            <input type="hidden" name="id" value="${editing ? esc(editing.id) : ""}" />
            <div class="form-group"><label>หมวดหมู่</label>
              <select name="category">
                ${vCats.map((c) => `<option value="${c}" ${editing?.category === c ? "selected" : ""}>${c}</option>`).join("")}
              </select>
            </div>
            <div class="form-group"><label>ชื่อวิดีโอ</label><input type="text" name="title" required value="${editing ? esc(editing.title) : ""}" placeholder="เช่น แนะนำโรงเรียนวัฒนศึกษา 2569" /></div>
            <div class="form-group"><label>ลิงก์ YouTube (watch, youtu.be หรือ shorts)</label>
              <input type="url" id="ytUrlInput" name="youtubeUrl" required value="${editing ? esc(editing.youtubeUrl) : ""}" placeholder="https://www.youtube.com/watch?v=..." />
              <div id="ytThumbPreview"></div>
            </div>
            <div class="form-group"><label>คำอธิบายสั้น</label><textarea name="description" rows="2">${editing ? esc(editing.description) : ""}</textarea></div>
            <div class="admin-grid-2">
              <div class="form-group"><label>ลำดับการแสดง</label><input type="number" name="sortOrder" value="${editing?.sortOrder ?? state.videos.length + 1}" min="1" /></div>
              <div class="form-group" style="display:flex;align-items:center;padding-top:20px">
                <label><input type="checkbox" name="isActive" value="1" ${editing?.isActive !== 0 ? "checked" : ""} /> แสดงบนหน้าเว็บ</label>
              </div>
            </div>
            <div style="display:flex;gap:8px">
              <button type="submit" class="btn btn-primary" style="flex:1">${editing ? "บันทึกวิดีโอ" : "เพิ่มวิดีโอ"}</button>
              ${editing ? '<button type="button" id="cancelVidEdit" class="btn btn-secondary">ยกเลิก</button>' : ""}
            </div>
          </form>
        </div>
      `;
      const updateYtPreview = () => {
        const yid = getYtId(area.querySelector("#ytUrlInput")?.value);
        const box = area.querySelector("#ytThumbPreview");
        if (!box) return;
        box.innerHTML = yid
          ? `<div class="img-preview-card"><img class="img-preview-thumb" src="https://img.youtube.com/vi/${esc(yid)}/hqdefault.jpg" alt="" /><div class="img-preview-meta"><div class="img-preview-status ok">✓ พบรหัสวิดีโอ YouTube: ${esc(yid)}</div></div></div>`
          : "";
      };
      area.querySelector("#ytUrlInput")?.addEventListener("input", updateYtPreview);
      updateYtPreview();
      area.querySelector("#searchVideos")?.addEventListener("input", (e) => {
        state.search.videos = e.target.value;
        renderTab();
        const inp = area.querySelector("#searchVideos");
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      });
      area.querySelectorAll("[data-move-vid]").forEach((b) =>
        b.addEventListener("click", async () => {
          const dir = Number(b.dataset.dir);
          const list = [...state.videos];
          const idx = list.findIndex((x) => x.id === b.dataset.moveVid);
          const targetIdx = idx + dir;
          if (idx < 0 || targetIdx < 0 || targetIdx >= list.length) return;
          const tmp = list[idx]; list[idx] = list[targetIdx]; list[targetIdx] = tmp;
          const order = list.map((x, i) => ({ id: x.id, sortOrder: i + 1 }));
          if (await callAdminApi("reorder_videos", { order })) showStatus("อัปเดตลำดับวิดีโอเรียบร้อยแล้ว");
        })
      );
      area.querySelectorAll("[data-toggle-vid]").forEach((b) =>
        b.addEventListener("click", async () => {
          const next = Number(b.dataset.nextActive);
          if (await callAdminApi("toggle_video_active", { id: b.dataset.toggleVid, isActive: next })) {
            showStatus(next === 1 ? "แสดงวิดีโอแล้ว" : "ซ่อนวิดีโอแล้ว");
          }
        })
      );
      area.querySelectorAll("[data-edit-vid]").forEach((b) =>
        b.addEventListener("click", () => {
          state.editingVideoId = b.dataset.editVid;
          renderTab();
        })
      );
      area.querySelectorAll("[data-del-vid]").forEach((b) =>
        b.addEventListener("click", async () => {
          if (!confirm("ยืนยันการลบวิดีโอนี้?")) return;
          if (await callAdminApi("delete_video", { id: b.dataset.delVid })) showStatus("ลบวิดีโอเรียบร้อยแล้ว");
        })
      );
      area.querySelector("#cancelVidEdit")?.addEventListener("click", () => {
        state.editingVideoId = null;
        renderTab();
      });
      area.querySelector("#videoForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const payload = Object.fromEntries(fd.entries());
        payload.isActive = fd.get("isActive") === "1" ? 1 : 0;
        if (await callAdminApi("upsert_video", payload)) {
          state.editingVideoId = null;
          showStatus("บันทึกวิดีโอลง school-db เรียบร้อยแล้ว");
        }
      });
      return;
    }

    // settings
    const s = state.settings;
    area.innerHTML = `
      <form id="settingsForm" class="admin-form panel">
        <h4>ตั้งค่าเว็บไซต์ &amp; ข้อมูลโรงเรียน (Site Config)</h4>
        <div class="admin-split-wide">
          <div>
            <div class="form-group"><label>ชื่อโรงเรียน (ไทย / EN)</label>
              <div class="admin-grid-2">
                <input type="text" name="schoolNameTh" required value="${esc(s.schoolNameTh)}" />
                <input type="text" name="schoolNameEn" required value="${esc(s.schoolNameEn)}" />
              </div>
            </div>
            <div class="form-group"><label>คำขวัญโรงเรียน (แถบบนสุด)</label><input type="text" name="heroMottoTh" value="${esc(s.heroMottoTh)}" /></div>
            <div class="form-group"><label>คำโปรย &amp; ภาคเรียน</label>
              <div class="admin-grid-2">
                <input type="text" name="taglineTh" value="${esc(s.taglineTh)}" />
                <input type="text" name="semesterTh" value="${esc(s.semesterTh)}" />
              </div>
            </div>
            <div class="form-group"><label>URL โลโก้โรงเรียน &amp; สีหลักเว็บ</label>
              <div class="color-row">
                <input type="color" name="primaryColor" value="${esc(s.primaryColor || "#eab308")}" />
                <input type="url" id="cfgLogoInput" name="logoUrl" style="flex:1" value="${esc(s.logoUrl)}" placeholder="https://drive.google.com/..." />
              </div>
              <div id="cfgLogoPreview"></div>
            </div>
            <div class="form-group"><label>ตัวเลขเด่นหน้าแรก (นักเรียน / ครู / รางวัล / ปีก่อตั้ง)</label>
              <div class="admin-grid-4">
                <input type="text" name="statStudents" value="${esc(s.statStudents)}" />
                <input type="text" name="statTeachers" value="${esc(s.statTeachers)}" />
                <input type="text" name="statAwards" value="${esc(s.statAwards)}" />
                <input type="text" name="statFounded" value="${esc(s.statFounded)}" />
              </div>
            </div>
            <div class="form-group"><label>ผู้บริหาร (ชื่อ / ตำแหน่ง / URL รูป)</label>
              <input type="text" name="principalNameTh" value="${esc(s.principalNameTh)}" placeholder="ชื่อผู้อำนวยการ" style="margin-bottom:6px" />
              <input type="text" name="principalTitleTh" value="${esc(s.principalTitleTh)}" placeholder="ตำแหน่ง" style="margin-bottom:6px" />
              <input type="url" id="cfgPrincipalPhotoInput" name="principalPhoto" value="${esc(s.principalPhoto)}" placeholder="URL รูปผู้บริหาร" />
              <div id="cfgPrincipalPhotoPreview"></div>
            </div>
          </div>
          <div>
            <div class="form-group"><label>สารจากผู้บริหาร</label><textarea name="principalQuoteTh" rows="2">${esc(s.principalQuoteTh)}</textarea></div>
            <div class="form-group"><label>ประวัติโรงเรียน (หน้าเกี่ยวกับ)</label><textarea name="historyTh" rows="2">${esc(s.historyTh)}</textarea></div>
            <div class="form-group"><label>วิสัยทัศน์ (Vision)</label><textarea name="visionTh" rows="2">${esc(s.visionTh)}</textarea></div>
            <div class="form-group"><label>พันธกิจ (Mission)</label><textarea name="missionTh" rows="3">${esc(s.missionTh)}</textarea></div>
            <div class="form-group"><label>ติดต่อ (ที่อยู่ / โทร / อีเมล)</label>
              <input type="text" name="contactAddressTh" value="${esc(s.contactAddressTh)}" style="margin-bottom:6px" />
              <div class="admin-grid-2">
                <input type="text" name="contactPhone" value="${esc(s.contactPhone)}" />
                <input type="email" name="contactEmail" value="${esc(s.contactEmail)}" />
              </div>
            </div>
            <div class="form-group"><label>Google Maps Embed URL &amp; Social (Facebook / LINE / YouTube)</label>
              <input type="text" name="mapEmbedUrl" value="${esc(s.mapEmbedUrl)}" placeholder="วางโค้ด <iframe> หรือลิงก์ https://www.google.com/maps/embed?..." style="margin-bottom:6px" />
              <div class="admin-grid-2">
                <input type="url" name="facebookUrl" value="${esc(s.facebookUrl)}" placeholder="Facebook URL" />
                <input type="url" name="lineUrl" value="${esc(s.lineUrl)}" placeholder="LINE URL" />
              </div>
              <input type="url" name="youtubeUrl" value="${esc(s.youtubeUrl)}" placeholder="YouTube URL" style="margin-top:6px" />
            </div>
          </div>
        </div>
        <div style="margin-top:16px;padding-top:16px;border-top:1px dashed var(--border)">
          <h4 style="margin:0 0 12px">📢 แถบข่าวตัววิ่ง &amp; 🎉 ป๊อปอัปวันสำคัญหน้าแรก</h4>
          <div class="admin-split-wide">
            <div>
              <div class="form-group"><label>แสดงแถบข่าวตัววิ่ง (News Ticker)</label>
                <select name="tickerEnabled">
                  <option value="1" ${s.tickerEnabled !== "0" ? "selected" : ""}>เปิดใช้งาน</option>
                  <option value="0" ${s.tickerEnabled === "0" ? "selected" : ""}>ปิดใช้งาน</option>
                </select>
              </div>
              <div class="form-group"><label>ข้อความตัววิ่ง (เว้นว่างเพื่อให้ดึงหัวข้อข่าวล่าสุดอัตโนมัติ)</label>
                <textarea name="tickerText" rows="2" placeholder="เช่น ยินดีต้อนรับสู่ภาคเรียนที่ 1/2569 • เปิดรับสมัครนักเรียนใหม่...">${esc(s.tickerText || "")}</textarea>
              </div>
            </div>
            <div>
              <div class="admin-grid-2">
                <div class="form-group"><label>แสดงป๊อปอัปประกาศหน้าแรก</label>
                  <select name="popupEnabled">
                    <option value="0" ${s.popupEnabled !== "1" ? "selected" : ""}>ปิดใช้งาน</option>
                    <option value="1" ${s.popupEnabled === "1" ? "selected" : ""}>เปิดใช้งาน</option>
                  </select>
                </div>
                <div class="form-group"><label>ข้อความปุ่มในป๊อปอัป</label>
                  <input type="text" name="popupButtonText" value="${esc(s.popupButtonText || "ดูรายละเอียดเพิ่มเติม")}" />
                </div>
              </div>
              <div class="form-group"><label>หัวข้อป๊อปอัป</label>
                <input type="text" name="popupTitle" value="${esc(s.popupTitle || "")}" placeholder="เช่น ประกาศเปิดรับสมัครนักเรียนใหม่ 2570" />
              </div>
              <div class="admin-grid-2">
                <div class="form-group"><label>ลิงก์รูปภาพป๊อปอัป (Google Drive/URL)</label>
                  <input type="text" id="cfgPopupImgInput" name="popupImage" value="${esc(s.popupImage || "")}" placeholder="https://drive.google.com/..." />
                  <div id="cfgPopupImgPreview"></div>
                </div>
                <div class="form-group"><label>ลิงก์ปลายทางเมื่อกดปุ่ม (ถ้ามี)</label>
                  <input type="text" name="popupLink" value="${esc(s.popupLink || "")}" placeholder="#news หรือ https://..." />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style="margin-top:16px;padding-top:16px;border-top:1px dashed var(--border)">
          <h4 style="margin:0 0 12px">🎓 แบนเนอร์รับสมัครเรียน &amp; หลักสูตร/แผนการเรียนหน้าแรก</h4>
          <div class="admin-split-wide">
            <div>
              <div class="form-group"><label>แสดงแบนเนอร์เชิญชวนสมัครเรียนหน้าแรก</label>
                <select name="admissionsBannerEnabled">
                  <option value="1" ${s.admissionsBannerEnabled !== "0" ? "selected" : ""}>เปิดใช้งาน</option>
                  <option value="0" ${s.admissionsBannerEnabled === "0" ? "selected" : ""}>ปิดใช้งาน</option>
                </select>
              </div>
              <div class="form-group"><label>หัวข้อแบนเนอร์รับสมัครเรียน</label>
                <input type="text" name="admissionsBannerTitle" value="${esc(s.admissionsBannerTitle || "")}" placeholder="เปิดรับสมัครนักเรียนใหม่ ประจำปีการศึกษา 2570" />
              </div>
              <div class="form-group"><label>ข้อความเชิญชวน</label>
                <textarea name="admissionsBannerSub" rows="2">${esc(s.admissionsBannerSub || "")}</textarea>
              </div>
            </div>
            <div>
              <div class="form-group"><label>หลักสูตร / แผนการเรียน (บรรทัดละ 1 รายการ รูปแบบ: ไอคอน | ชื่อหลักสูตร | คำอธิบาย)</label>
                <textarea name="programsJson" rows="5" placeholder="🌱 | ระดับปฐมวัย (อนุบาล 1–3) | พัฒนาทักษะรอบด้านผ่านการเล่นและการลงมือทำ&#10;📘 | ระดับประถมศึกษา (ป.1–ป.6) | เน้นภาษา คณิตศาสตร์ และทักษะดิจิทัล">${esc(s.programsJson || "")}</textarea>
                <small class="field-hint">เว้นว่างได้เพื่อใช้รายการหลักสูตรมาตรฐานของโรงเรียน</small>
              </div>
            </div>
          </div>
        </div>
        <div style="margin-top:16px;padding-top:16px;border-top:1px dashed var(--border)">
          <h4 style="margin:0 0 12px">🌐 หน่วยงานที่เกี่ยวข้อง &amp; SEO / Open Graph (แชร์ LINE/Facebook)</h4>
          <div class="admin-split-wide">
            <div>
              <div class="form-group"><label>ลิงก์หน่วยงานที่เกี่ยวข้อง (บรรทัดละ 1 รายการ รูปแบบ: ชื่อหน่วยงาน | URL | ไอคอน)</label>
                <textarea name="agenciesJson" rows="5" placeholder="กระทรวงศึกษาธิการ (ศธ.) | https://www.moe.go.th | 🏛️&#10;สช. (โรงเรียนเอกชน) | https://opec.go.th | 🏫">${esc(s.agenciesJson || "")}</textarea>
                <small class="field-hint">เว้นว่างได้เพื่อใช้ลิงก์หน่วยงานการศึกษาหลัก 6 แห่ง</small>
              </div>
            </div>
            <div>
              <div class="form-group"><label>คำอธิบายเว็บสำหรับ Google &amp; แชร์ลิงก์ (Meta Description)</label>
                <textarea name="seoDescription" rows="3">${esc(s.seoDescription || "")}</textarea>
              </div>
              <div class="form-group"><label>ลิงก์รูปภาพเวลาแชร์ลง LINE / Facebook (OG Image URL)</label>
                <input type="text" id="cfgSeoImgInput" name="seoImage" value="${esc(s.seoImage || "")}" placeholder="https://drive.google.com/file/d/.../view" />
                <div id="cfgSeoImgPreview"></div>
              </div>
            </div>
          </div>
        </div>
        <div style="margin-top:16px;padding-top:16px;border-top:1px dashed var(--border)">
          <h4 style="margin:0 0 12px">📲 แจ้งเตือนเข้า LINE อัตโนมัติ (LINE Messaging API)</h4>
          <p class="panel-desc" style="margin-bottom:12px">แจ้งเตือนเข้า LINE ทันทีเมื่อมี <strong>ใบสมัครเรียนใหม่</strong>, <strong>เรื่องสายตรง ผอ.</strong> หรือ <strong>ครูส่งข่าวรออนุมัติ</strong></p>
          <div class="admin-split-wide">
            <div>
              <div class="admin-grid-2">
                <div class="form-group"><label>เปิดแจ้งเตือนเข้า LINE</label>
                  <select name="lineNotifyEnabled">
                    <option value="0" ${s.lineNotifyEnabled !== "1" ? "selected" : ""}>ปิดใช้งาน</option>
                    <option value="1" ${s.lineNotifyEnabled === "1" ? "selected" : ""}>เปิดใช้งาน</option>
                  </select>
                </div>
                <div class="form-group"><label>ดึง LINE_UID ของ Admin จากตาราง Teachers</label>
                  <select name="lineNotifyAdmins">
                    <option value="1" ${s.lineNotifyAdmins !== "0" ? "selected" : ""}>เปิด (ส่งหา Admin ที่มี LINE_UID)</option>
                    <option value="0" ${s.lineNotifyAdmins === "0" ? "selected" : ""}>ปิด (ใช้เฉพาะ ID ด้านขวา)</option>
                  </select>
                </div>
              </div>
              <div class="form-group"><label>LINE Channel Access Token (Long-lived) ${s.hasLineChannelToken === "1" ? '<span style="color:#15803d;font-weight:700">✓ บันทึกไว้แล้ว</span>' : ""}</label>
                <input type="password" name="lineChannelToken" value="" placeholder="${s.hasLineChannelToken === "1" ? "เว้นว่างไว้เพื่อใช้ Token เดิม หรือวาง Token ใหม่เพื่อเปลี่ยน" : "วาง Channel Access Token จาก LINE Developers (หรือตั้งใน CF Env)"}" autocomplete="new-password" />
              </div>
            </div>
            <div>
              <div class="form-group"><label>LINE User ID / Group ID ปลายทางเพิ่มเติม (บรรทัดละ 1 ID เช่น Uxxxx หรือ Cxxxx)</label>
                <textarea name="lineNotifyTargets" rows="3" placeholder="U1234567890abcdef...&#10;C1234567890abcdef...">${esc(s.lineNotifyTargets || "")}</textarea>
              </div>
              <button type="button" id="testLineNotifyBtn" class="btn btn-secondary btn-sm">📲 บันทึกก่อนแล้วกดทดสอบส่งเข้า LINE</button>
            </div>
          </div>
        </div>
        <button type="submit" class="btn btn-primary btn-full" style="margin-top:12px">บันทึกการตั้งค่าเว็บไซต์ลง school-db</button>
      </form>
    `;
    bindImagePreview(area, "#cfgLogoInput", "#cfgLogoPreview", "w500");
    bindImagePreview(area, "#cfgPrincipalPhotoInput", "#cfgPrincipalPhotoPreview", "w800");
    bindImagePreview(area, "#cfgPopupImgInput", "#cfgPopupImgPreview", "w1200");
    bindImagePreview(area, "#cfgSeoImgInput", "#cfgSeoImgPreview", "w1200");
    area.querySelector("#testLineNotifyBtn")?.addEventListener("click", async () => {
      const btn = area.querySelector("#testLineNotifyBtn");
      if (btn) btn.disabled = true;
      const out = await callAdminApi("test_line_notify", {});
      if (btn) btn.disabled = false;
      if (out && out.ok) {
        showStatus(`ส่งข้อความทดสอบเข้า LINE สำเร็จ (${out.sent}/${out.total} ปลายทาง)`);
      }
    });
    area.querySelector("#settingsForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const payload = Object.fromEntries(new FormData(e.target).entries());
      if (await callAdminApi("upsert_settings", payload)) {
        showStatus("บันทึกการตั้งค่าเว็บไซต์ลง school-db เรียบร้อยแล้ว");
      }
    });
  }

  // Gate Auth (Standard + Google OAuth)
  function completeAdminLogin(data) {
    if (data.role !== "admin" || !data.token) {
      return false;
    }
    const u = data.user || {};
    state.user = {
      id: u.id,
      role: "admin",
      dbRole: u.dbRole || "Admin",
      thName: u.thName || "Admin",
      enName: u.enName || "Admin",
      thSub: u.thSub || "",
      enSub: u.enSub || "",
      pic: u.pic || "",
      avatar: (u.thName || "AD").slice(0, 2).toUpperCase(),
      stats: [
        { thLabel: "บทบาท", enLabel: "Role", value: "ADMIN" },
        { thLabel: "ฐานข้อมูล", enLabel: "Database", value: "school-db" },
      ],
    };
    state.token = data.token;
    localStorage.setItem("portal_user", JSON.stringify(state.user));
    localStorage.setItem("portal_admin_token", data.token);
    updateShellVisibility();
    loadPortalData();
    switchTab(state.tab);
    return true;
  }

  let gisReady = false;
  function initGoogleGate() {
    const el = $("#gateGoogleBtn");
    if (!el || !window.google?.accounts?.id) return;
    if (!gisReady) {
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: async (resp) => {
          const errEl = $("#gateError");
          errEl.classList.add("hidden");
          try {
            const res = await fetch("/api/auth/google", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ credential: resp.credential }),
            });
            const data = await res.json();
            if (!res.ok || !data.ok) {
              errEl.textContent = data.error || "ไม่สามารถเข้าสู่ระบบด้วย Google ได้";
              errEl.classList.remove("hidden");
              return;
            }
            if (!completeAdminLogin(data)) {
              errEl.textContent = `บัญชีนี้มีสิทธิ์เป็น ${data.user?.dbRole || data.role} (เฉพาะ Admin ในตาราง Teachers จึงจะเข้าหลังบ้านได้)`;
              errEl.classList.remove("hidden");
            }
          } catch {
            errEl.textContent = "ไม่สามารถเชื่อมต่อ /api/auth/google";
            errEl.classList.remove("hidden");
          }
        },
      });
      gisReady = true;
    }
    el.innerHTML = "";
    window.google.accounts.id.renderButton(el, {
      theme: "outline",
      size: "large",
      width: 340,
      text: "signin_with",
      shape: "pill",
      locale: "th",
    });
  }

  function bindEvents() {
    $$("[data-tab]").forEach((btn) => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));

    $("#adminMobileToggle")?.addEventListener("click", () => {
      $("#adminSidebar")?.classList.toggle("open");
      $("#adminSidebarBackdrop")?.classList.toggle("hidden");
    });
    $("#adminSidebarBackdrop")?.addEventListener("click", () => {
      $("#adminSidebar")?.classList.remove("open");
      $("#adminSidebarBackdrop")?.classList.add("hidden");
    });

    $("#adminLogoutBtn")?.addEventListener("click", () => {
      localStorage.removeItem("portal_user");
      localStorage.removeItem("portal_admin_token");
      state.user = null;
      state.token = "";
      updateShellVisibility();
    });

    $("#adminGateForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const errEl = $("#gateError");
      errEl.classList.add("hidden");
      const identifier = $("#gateUsername").value.trim();
      const password = $("#gatePassword").value;

      try {
        const res = await fetch("/api/auth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ identifier, password }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          errEl.textContent = data.error || "เข้าสู่ระบบไม่สำเร็จ";
          errEl.classList.remove("hidden");
          return;
        }
        if (!completeAdminLogin(data)) {
          errEl.textContent = `บัญชีนี้มีสิทธิ์เป็น ${data.user?.dbRole || data.role} ไม่ใช่ผู้ดูแลระบบ (Admin)`;
          errEl.classList.remove("hidden");
        }
      } catch {
        errEl.textContent = "ไม่สามารถเชื่อมต่อ /api/auth";
        errEl.classList.remove("hidden");
      }
    });
  }

  // Init
  bindEvents();
  updateShellVisibility();
  loadPortalData();
  if (isAuthenticatedAdmin()) {
    switchTab(state.tab);
  }
  window.addEventListener("load", initGoogleGate);
})();
