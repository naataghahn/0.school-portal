// School Portal Application (Bilingual TH / EN)
(function () {
  "use strict";

  const I18N = {
    th: {
      schoolName: "โรงเรียนสาธิตนวัตกรรม",
      portalTagline: "ศูนย์รวมระบบบริการการศึกษา",
      signIn: "เข้าสู่ระบบ",
      signOut: "ออกจากระบบ",
      switchAccount: "สลับบัญชี",
      semesterBadge: "ภาคเรียนที่ 2 / 2569",
      heroGreeting: "ยินดีต้อนรับสู่ School Portal",
      heroGreetingUser: "สวัสดี, {name}",
      heroSubtitle:
        "เข้าถึงระบบการเรียนการสอน ข้อมูลผลการเรียน ตารางเรียน และประกาศสำคัญของโรงเรียนได้ในที่เดียว",
      searchPlaceholder: "ค้นหาระบบ บริการ หรือประกาศ...",
      quickLinksTitle: "ทางลัดด่วน",
      servicesTitle: "ระบบและบริการทั้งหมด",
      servicesDesc: "เลือกดูตามบทบาทผู้ใช้งาน หรือกรองตามหมวดหมู่",
      roleAll: "ทั้งหมด",
      roleStudent: "นักเรียน",
      roleTeacher: "ครู/บุคลากร",
      roleParent: "ผู้ปกครอง",
      catAll: "ทั้งหมด",
      catAcademic: "การเรียนการสอน",
      catAdmin: "งานทะเบียนและธุรการ",
      catCampus: "ชีวิตในโรงเรียน",
      catSupport: "ช่วยเหลือ & ไอที",
      pinnedTitle: "รายการโปรดของคุณ",
      noServicesFound: "ไม่พบระบบหรือบริการที่ตรงกับคำค้นหา",
      resetFilters: "ล้างตัวกรอง",
      openService: "เปิดใช้งาน",
      newsTitle: "ประกาศข่าวสารและกิจกรรม",
      newsDesc: "อัปเดตล่าสุดจากฝ่ายวิชาการและกิจการนักเรียน",
      newsUrgent: "สำคัญ",
      newsAcademic: "วิชาการ",
      newsActivity: "กิจกรรม",
      guestTitle: "ยังไม่ได้เข้าสู่ระบบ",
      guestDesc: "เข้าสู่ระบบเพื่อดูข้อมูลส่วนตัวและทางลัดเฉพาะบทบาท",
      signInPortal: "เข้าสู่ระบบพอร์ทัล",
      demoQuickLogin: "ทดลองเข้าสู่ระบบด่วน:",
      calendarTitle: "ปฏิทินการศึกษา",
      upcomingEvents: "กำหนดการที่กำลังจะมาถึง",
      selectedDayEvents: "กำหนดการวันที่เลือก",
      noEventsDay: "ไม่มีกำหนดการพิเศษในวันนี้",
      todayScheduleTitle: "ตารางเวลาประจำวัน",
      todayBadge: "วันนี้",
      footerCopy: "© 2569 โรงเรียนวัฒนศึกษา — งานเทคโนโลยีสารสนเทศเพื่อการศึกษา",
      footerHelp: "แจ้งปัญหาการใช้งาน",
      footerPrivacy: "นโยบายความเป็นส่วนตัว",
      footerContact: "ติดต่อโรงเรียน",
      loginModalTitle: "เข้าสู่ระบบ School Portal",
      loginRoleLabel: "ประเภทผู้ใช้งาน",
      loginUserLabel: "บัญชีผู้ใช้งาน",
      loginPassLabel: "รหัสผ่าน",
      studentPassHint: "💡 นักเรียน: เกิดวันที่ 7 มกราคม 2560 ให้ป้อนเลข 07012560",
      close: "ปิด",
      launchDemoNotice: "คลิกปุ่มด้านล่างเพื่อเปิดระบบในแท็บใหม่",
      pinTooltip: "ปักหมุดรายการโปรด",
      roleAdmin: "ผู้ดูแลระบบ (Admin)",
      adminShortBtn: "⚙️ จัดการระบบ",
      openAdminConsole: "จัดการระบบพอร์ทัล (Admin)",
      adminPassHint: "รหัสเริ่มต้นของ Admin คือ admin1234 (ตั้งค่าใหม่ได้ใน Cloudflare Environment Variable: ADMIN_PASSCODE)",
      adminConsoleTitle: "จัดการระบบพอร์ทัล (Admin Console)",
      adminConsoleSub: "แก้ไขลิงก์ระบบ ประกาศ และปฏิทินลงฐานข้อมูล school-db",
      adminDefaultWarn: "กำลังใช้รหัสผ่านเริ่มต้น (admin1234) — แนะนำให้ตั้งตัวแปร ADMIN_PASSCODE ใน Cloudflare Pages Settings",
      adminTabServices: "ระบบและลิงก์",
      adminTabNews: "ประกาศข่าวสาร",
      adminTabEvents: "ปฏิทินกิจกรรม",
      adminTabSettings: "ตั้งค่าเว็บไซต์",
      adminSaved: "บันทึกข้อมูลลง school-db เรียบร้อยแล้ว",
      adminDeleted: "ลบข้อมูลเรียบร้อยแล้ว",
      weekdays: ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"],
    },
    en: {
      schoolName: "Satit Innovation School",
      portalTagline: "Unified Education Services Portal",
      signIn: "Sign In",
      signOut: "Sign Out",
      switchAccount: "Switch Account",
      semesterBadge: "Semester 2 / 2026",
      heroGreeting: "Welcome to School Portal",
      heroGreetingUser: "Hello, {name}",
      heroSubtitle:
        "Access learning platforms, grades, class schedules, and official school announcements in one place.",
      searchPlaceholder: "Search systems, services, or announcements...",
      quickLinksTitle: "Quick Links",
      servicesTitle: "Systems & Services",
      servicesDesc: "Browse by user role or filter by service category",
      roleAll: "All",
      roleStudent: "Student",
      roleTeacher: "Teacher / Staff",
      roleParent: "Parent",
      catAll: "All",
      catAcademic: "Academics",
      catAdmin: "Administration",
      catCampus: "Campus Life",
      catSupport: "Support & IT",
      pinnedTitle: "Pinned Favorites",
      noServicesFound: "No systems or services match your search.",
      resetFilters: "Reset Filters",
      openService: "Open",
      newsTitle: "Announcements & Events",
      newsDesc: "Latest updates from Academic Affairs and Student Life",
      newsUrgent: "Urgent",
      newsAcademic: "Academic",
      newsActivity: "Activity",
      guestTitle: "Not Signed In",
      guestDesc: "Sign in to view your profile summary and role-specific shortcuts",
      signInPortal: "Sign In to Portal",
      demoQuickLogin: "Quick demo sign-in:",
      calendarTitle: "Academic Calendar",
      upcomingEvents: "Upcoming Schedule",
      selectedDayEvents: "Events on Selected Date",
      noEventsDay: "No scheduled events on this date.",
      todayScheduleTitle: "Daily Bell Schedule",
      todayBadge: "Today",
      footerCopy: "© 2026 Watthanashuksa School — Educational Technology Office",
      footerHelp: "Helpdesk",
      footerPrivacy: "Privacy Policy",
      footerContact: "Contact School",
      loginModalTitle: "Sign In to School Portal",
      loginRoleLabel: "Account Role",
      loginUserLabel: "Account / ID",
      loginPassLabel: "Password",
      studentPassHint: "💡 Students: Birth date DDMMYYYY (BE), e.g. 07012560",
      close: "Close",
      launchDemoNotice: "Click below to open this system in a new tab",
      pinTooltip: "Pin to favorites",
      roleAdmin: "Administrator (Admin)",
      adminShortBtn: "⚙️ Admin",
      openAdminConsole: "Portal Admin Console",
      adminPassHint: "Default Admin passcode is admin1234 (configure ADMIN_PASSCODE in Cloudflare Environment Variables)",
      adminConsoleTitle: "Portal Admin Console",
      adminConsoleSub: "Manage service URLs, announcements, and calendar events in school-db",
      adminDefaultWarn: "Using default passcode (admin1234) — set ADMIN_PASSCODE in Cloudflare Pages Settings",
      adminTabServices: "Services & Links",
      adminTabNews: "Announcements",
      adminTabEvents: "Calendar Events",
      adminTabSettings: "Site Config",
      adminSaved: "Saved to school-db successfully",
      adminDeleted: "Deleted successfully",
      weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    },
  };

  const ICONS = {
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    library: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/></svg>',
    lifeBuoy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="4.93" y1="4.93" x2="9.17" y2="9.17"/><line x1="14.83" y1="14.83" x2="19.07" y2="19.07"/><line x1="14.83" y1="9.17" x2="19.07" y2="4.93"/><line x1="4.93" y1="19.07" x2="9.17" y2="14.83"/></svg>',
    bus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M3 11h18"/><circle cx="7" cy="18" r="1.5"/><circle cx="17" cy="18" r="1.5"/></svg>',
    utensils: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>',
  };

  const SERVICE_COLORS = [
    "#2563eb",
    "#7c3aed",
    "#0284c7",
    "#059669",
    "#d97706",
    "#dc2626",
    "#db2777",
    "#0d9488",
    "#475569",
  ];

  let SITE_SETTINGS = {
    schoolNameTh: "โรงเรียนวัฒนศึกษา",
    schoolNameEn: "Watthanashuksa School",
    taglineTh: "ศูนย์รวมระบบบริการการศึกษา",
    taglineEn: "Unified Education Services Portal",
    semesterTh: "ภาคเรียนที่ 1 / 2569",
    semesterEn: "Semester 1 / 2026",
    primaryColor: "#1d4ed8",
    accentColor: "#d97706",
    logoUrl: "https://drive.google.com/thumbnail?id=1I9gfOYHPcNMftZabvUzLgbctmOvkTbVt&sz=w500",
    contactEmail: "info@watthanashuksa.ac.th",
    contactPhone: "02-123-4567",
    contactAddressTh: "โรงเรียนวัฒนศึกษา",
    contactAddressEn: "Watthanashuksa School",
  };

  function applySiteSettings() {
    I18N.th.schoolName = SITE_SETTINGS.schoolNameTh || I18N.th.schoolName;
    I18N.en.schoolName = SITE_SETTINGS.schoolNameEn || I18N.en.schoolName;
    I18N.th.portalTagline = SITE_SETTINGS.taglineTh || I18N.th.portalTagline;
    I18N.en.portalTagline = SITE_SETTINGS.taglineEn || I18N.en.portalTagline;
    I18N.th.semesterBadge = SITE_SETTINGS.semesterTh || I18N.th.semesterBadge;
    I18N.en.semesterBadge = SITE_SETTINGS.semesterEn || I18N.en.semesterBadge;

    const root = document.documentElement;
    if (SITE_SETTINGS.primaryColor) {
      root.style.setProperty("--primary", SITE_SETTINGS.primaryColor);
      root.style.setProperty(
        "--hero-gradient",
        `linear-gradient(135deg, ${SITE_SETTINGS.primaryColor} 0%, #0284c7 100%)`
      );
    }
    if (SITE_SETTINGS.accentColor) {
      root.style.setProperty("--accent", SITE_SETTINGS.accentColor);
    }

    const logoImg = $("#brandLogoImg");
    const logoSvg = $("#brandLogoSvg");
    const logoWrap = $(".brand-logo");
    const loginLogoImg = $("#loginLogoImg");
    if (loginLogoImg && SITE_SETTINGS.logoUrl) {
      loginLogoImg.src = SITE_SETTINGS.logoUrl;
    }
    if (logoImg && logoSvg) {
      if (SITE_SETTINGS.logoUrl) {
        logoImg.src = SITE_SETTINGS.logoUrl;
        logoImg.classList.remove("hidden");
        logoSvg.classList.add("hidden");
        logoWrap?.classList.add("has-img");
      } else {
        logoImg.classList.add("hidden");
        logoSvg.classList.remove("hidden");
        logoWrap?.classList.remove("has-img");
      }
    }

    document.title = `${state.lang === "th" ? SITE_SETTINGS.schoolNameTh : SITE_SETTINGS.schoolNameEn} — School Portal`;
  }

  const QUICK_LINKS = [
    { id: "lms", icon: "book", th: "ห้องเรียนออนไลน์ (LMS)", en: "Online Classroom (LMS)" },
    { id: "grades", icon: "award", th: "ตรวจสอบผลการเรียน", en: "Grades & Transcript" },
    { id: "timetable", icon: "calendar", th: "ตารางเรียน / ตารางสอน", en: "Class Timetable" },
    { id: "library", icon: "library", th: "ห้องสมุดดิจิทัล", en: "Digital Library" },
    { id: "mail", icon: "mail", th: "อีเมลโรงเรียน", en: "School Email" },
    { id: "helpdesk", icon: "lifeBuoy", th: "แจ้งซ่อม / IT Help", en: "IT Helpdesk" },
  ];

  let SERVICES = [
    {
      id: "lms",
      icon: "book",
      category: "academic",
      roles: ["student", "teacher"],
      thTitle: "ระบบจัดการการเรียนรู้ (LMS)",
      enTitle: "Learning Management (LMS)",
      thDesc: "ส่งการบ้าน ดาวน์โหลดเอกสารประกอบการเรียน และทำแบบทดสอบออนไลน์",
      enDesc: "Submit assignments, access course materials, and take online quizzes.",
      url: "https://lms.school.ac.th",
    },
    {
      id: "grades",
      icon: "award",
      category: "academic",
      roles: ["student", "teacher", "parent"],
      thTitle: "ระบบวัดผลและผลการเรียน",
      enTitle: "Grades & Academic Report",
      thDesc: "ตรวจสอบเกรดเฉลี่ย คะแนนเก็บรายวิชา และรายงานผลพัฒนาการผู้เรียน",
      enDesc: "Check GPA, subject scores, and student progress reports.",
      url: "https://grade.school.ac.th",
    },
    {
      id: "timetable",
      icon: "calendar",
      category: "academic",
      roles: ["student", "teacher", "parent"],
      thTitle: "ตารางเรียนและตารางสอน",
      enTitle: "Timetable & Room Schedule",
      thDesc: "ดูตารางเรียนรายสัปดาห์ ห้องเรียน และตารางสอบกลางภาค/ปลายภาค",
      enDesc: "View weekly class schedules, room assignments, and exam timetables.",
      url: "https://schedule.school.ac.th",
    },
    {
      id: "attendance",
      icon: "clipboard",
      category: "admin",
      roles: ["teacher", "parent", "student"],
      thTitle: "เช็กชื่อและบันทึกการมาเรียน",
      enTitle: "Attendance & Leave System",
      thDesc: "บันทึกเวลาเข้า-ออกโรงเรียน แจ้งลาป่วย/ลากิจออนไลน์สำหรับผู้ปกครอง",
      enDesc: "Track daily attendance and submit student leave requests online.",
      url: "https://attendance.school.ac.th",
    },
    {
      id: "tuition",
      icon: "wallet",
      category: "admin",
      roles: ["parent", "student"],
      thTitle: "การเงินและค่าบำรุงการศึกษา",
      enTitle: "Tuition & Billing Portal",
      thDesc: "พิมพ์ใบแจ้งชำระเงิน ชำระผ่าน QR Code และดาวน์โหลดใบเสร็จรับเงิน",
      enDesc: "Download invoices, pay via QR, and access official receipts.",
      url: "https://finance.school.ac.th",
    },
    {
      id: "hr-staff",
      icon: "users",
      category: "admin",
      roles: ["teacher"],
      thTitle: "ระบบงานบุคคลและเอกสารครู",
      enTitle: "Staff HR & Leave Portal",
      thDesc: "ยื่นใบลาครู ดาวน์โหลดสลิปเงินเดือน และจัดการภาระงานสอน",
      enDesc: "Submit staff leave, view payslips, and manage teaching workloads.",
      url: "https://hr.school.ac.th",
    },
    {
      id: "library",
      icon: "library",
      category: "academic",
      roles: ["student", "teacher", "parent"],
      thTitle: "ห้องสมุดดิจิทัล & E-Book",
      enTitle: "Digital Library & E-Books",
      thDesc: "สืบค้นหนังสือ ยืม-คืนสื่อการเรียนรู้ และฐานข้อมูลวิจัยออนไลน์",
      enDesc: "Search catalog, borrow e-books, and browse academic databases.",
      url: "https://library.school.ac.th",
    },
    {
      id: "canteen",
      icon: "utensils",
      category: "campus",
      roles: ["student", "parent", "teacher"],
      thTitle: "บัตรอาหารอัจฉริยะ (Smart Canteen)",
      enTitle: "Smart Canteen & Top-up",
      thDesc: "เติมเงินบัตรอาหาร ดูเมนูประจำวัน และตรวจสอบประวัติการใช้จ่าย",
      enDesc: "Top up meal cards, check daily menus, and view spending history.",
      url: "https://canteen.school.ac.th",
    },
    {
      id: "bus",
      icon: "bus",
      category: "campus",
      roles: ["parent", "student"],
      thTitle: "ติดตามรถรับ-ส่งนักเรียน",
      enTitle: "School Bus GPS Tracker",
      thDesc: "ดูตำแหน่งรถรับ-ส่งแบบเรียลไทม์ พร้อมแจ้งเตือนเมื่อใกล้ถึงจุดรับ",
      enDesc: "Track school bus routes in real time with arrival notifications.",
      url: "https://bus.school.ac.th",
    },
    {
      id: "mail",
      icon: "mail",
      category: "support",
      roles: ["student", "teacher"],
      thTitle: "อีเมลองค์กร (@school.ac.th)",
      enTitle: "School Workspace Mail",
      thDesc: "รับส่งอีเมลทางการของโรงเรียนและใช้งานพื้นที่เก็บไฟล์คลาวด์",
      enDesc: "Access official school email and cloud drive storage.",
      url: "https://mail.school.ac.th",
    },
    {
      id: "helpdesk",
      icon: "lifeBuoy",
      category: "support",
      roles: ["student", "teacher", "parent"],
      thTitle: "ศูนย์ช่วยเหลือและแจ้งซ่อมไอที",
      enTitle: "IT Helpdesk & Support",
      thDesc: "รีเซ็ตรหัสผ่าน แจ้งปัญหาอินเทอร์เน็ต หรือขอรับคำปรึกษาการใช้งาน",
      enDesc: "Reset passwords, report Wi-Fi issues, or request technical support.",
      url: "https://help.school.ac.th",
    },
    {
      id: "counseling",
      icon: "shield",
      category: "campus",
      roles: ["student", "parent"],
      thTitle: "แนะแนวและปรึกษานักเรียน",
      enTitle: "Counseling & Guidance",
      thDesc: "นัดหมายครูแนะแนว วางแผนศึกษาต่อ และข้อมูลทุนการศึกษา",
      enDesc: "Book counselor appointments, university planning, and scholarships.",
      url: "https://guidance.school.ac.th",
    },
  ];

  let ANNOUNCEMENTS = [
    {
      id: "ann-1",
      cat: "urgent",
      thDate: "13 ธ.ค. 2569",
      enDate: "13 Dec 2026",
      thTitle: "ประกาศกำหนดการลงทะเบียนเรียนและชำระค่าบำรุงการศึกษา ภาคเรียนที่ 2/2569",
      enTitle: "Course Registration & Tuition Payment Schedule — Semester 2/2026",
      thSummary: "ผู้ปกครองและนักเรียนสามารถดำเนินการผ่านระบบการเงินได้ตั้งแต่วันนี้ถึง 25 ธ.ค. 2569",
      enSummary: "Parents and students can complete registration and billing online until 25 Dec 2026.",
      thBody:
        "ฝ่ายทะเบียนและงานการเงินขอแจ้งกำหนดการลงทะเบียนเรียนและชำระค่าบำรุงการศึกษาประจำภาคเรียนที่ 2 ปีการศึกษา 2569 โดยสามารถพิมพ์ใบแจ้งยอดและชำระผ่าน QR PromptPay ในระบบการเงินออนไลน์ได้ทันที หากมีข้อสงสัยติดต่อห้องการเงินในวันและเวลาราชการ",
      enBody:
        "The Registrar and Finance Office announces the Semester 2/2026 registration and tuition payment window. Invoices and QR PromptPay options are available in the Tuition & Billing Portal until 25 Dec 2026.",
    },
    {
      id: "ann-2",
      cat: "academic",
      thDate: "11 ธ.ค. 2569",
      enDate: "11 Dec 2026",
      thTitle: "เปิดรับสมัครโครงงานวิทยาศาสตร์และนวัตกรรมระดับมัธยมศึกษา",
      enTitle: "Call for Submissions: Secondary Science & Innovation Fair",
      thSummary: "ส่งบทคัดย่อโครงงานผ่านระบบ LMS ภายในวันที่ 20 ธ.ค. 2569",
      enSummary: "Submit project abstracts via the LMS portal by 20 Dec 2026.",
      thBody:
        "กลุ่มสาระการเรียนรู้วิทยาศาสตร์และเทคโนโลยีเชิญชวนนักเรียนระดับ ม.1 - ม.6 ส่งผลงานเข้าประกวดในงาน Satit Innovation Fair 2026 ชิงทุนสนับสนุนโครงงานและเกียรติบัตรระดับโรงเรียน",
      enBody:
        "The Science & Technology Department invites Grade 7–12 students to submit project abstracts for the Satit Innovation Fair 2026 via the LMS portal.",
    },
    {
      id: "ann-3",
      cat: "activity",
      thDate: "9 ธ.ค. 2569",
      enDate: "9 Dec 2026",
      thTitle: "งานกีฬาสีสัมพันธ์และกิจกรรมวันผู้ปกครองพบครู (Open House)",
      enTitle: "Annual Sports Day & Parent-Teacher Open House",
      thSummary: "ขอเชิญผู้ปกครองร่วมชมขบวนพาเหรดและพบครูที่ปรึกษา ณ อาคารอเนกประสงค์",
      enSummary: "Parents are invited to join the Sports Day parade and meet homeroom teachers.",
      thBody:
        "โรงเรียนจัดกิจกรรมกีฬาสีสัมพันธ์ควบคู่กับช่วงพบปะครูที่ปรึกษาเพื่อรับฟังพัฒนาการของผู้เรียนรายบุคคล กรุณาลงทะเบียนเข้าร่วมล่วงหน้าผ่านพอร์ทัลผู้ปกครอง",
      enBody:
        "Join us for our Annual Sports Day alongside individual Parent-Teacher consultations at the Multi-Purpose Hall. Please RSVP through the Parent Portal.",
    },
  ];

  const DEMO_USERS = {
    student: {
      role: "student",
      avatar: "ธว",
      thName: "ธนากร วัฒนากูล",
      enName: "Thanakorn Wattanakul",
      thSub: "ม.5/2 • รหัสนักเรียน 660412",
      enSub: "Grade 11/2 • ID 660412",
      stats: [
        { thLabel: "เกรดเฉลี่ยสะสม", enLabel: "Cumulative GPA", value: "3.84" },
        { thLabel: "การเข้าเรียน", enLabel: "Attendance", value: "98%" },
      ],
    },
    teacher: {
      role: "teacher",
      avatar: "สพ",
      thName: "อ.สุพัตรา ศรีสมบัติ",
      enName: "Supattra Srisombat",
      thSub: "กลุ่มสาระฯ คณิตศาสตร์ • T-104",
      enSub: "Mathematics Dept. • T-104",
      stats: [
        { thLabel: "คาบสอนสัปดาห์นี้", enLabel: "Weekly Periods", value: "18" },
        { thLabel: "ห้องที่ปรึกษา", enLabel: "Homeroom", value: "ม.5/2" },
      ],
    },
    parent: {
      role: "parent",
      avatar: "วว",
      thName: "คุณวิภาดา วัฒนากูล",
      enName: "Wipada Wattanakul",
      thSub: "ผู้ปกครอง ด.ช./น.ส. ธนากร (ม.5/2)",
      enSub: "Parent of Thanakorn (G11/2)",
      stats: [
        { thLabel: "สถานะค่าเทอม", enLabel: "Tuition Status", thVal: "รอชำระ", enVal: "Pending" },
        { thLabel: "การเข้าเรียนบุตร", enLabel: "Attendance", value: "98%" },
      ],
    },
    admin: {
      role: "admin",
      avatar: "AD",
      thName: "ผู้ดูแลระบบพอร์ทัล",
      enName: "Portal Administrator",
      thSub: "สิทธิ์จัดการข้อมูล school-db",
      enSub: "Full school-db Management",
      stats: [
        { thLabel: "สิทธิ์การใช้งาน", enLabel: "Access", value: "Admin" },
        { thLabel: "ฐานข้อมูล", enLabel: "Database", value: "school-db" },
      ],
    },
  };

  let BELL_SCHEDULE = [
    { time: "07:50 - 08:20", th: "เข้าแถว / กิจกรรมโฮมรูม", en: "Morning Assembly & Homeroom" },
    { time: "08:20 - 10:00", th: "คาบเรียนที่ 1–2", en: "Periods 1–2" },
    { time: "10:00 - 10:20", th: "พักเบรกเช้า", en: "Morning Break" },
    { time: "10:20 - 12:00", th: "คาบเรียนที่ 3–4", en: "Periods 3–4" },
    { time: "12:00 - 12:50", th: "พักกลางวัน", en: "Lunch Break" },
    { time: "12:50 - 15:20", th: "คาบเรียนที่ 5–7", en: "Periods 5–7" },
  ];

  // Build dynamic events around today's date so the calendar always feels alive
  const today = new Date();
  function offsetDateStr(days) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + days);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  let CALENDAR_EVENTS = [
    {
      date: offsetDateStr(0),
      time: "09:00 - 11:30",
      th: "ประชุมหัวหน้าชั้นเรียนและสภานักเรียน",
      en: "Student Council & Class Leaders Meeting",
    },
    {
      date: offsetDateStr(2),
      time: "13:00 - 16:00",
      th: "อบรมความปลอดภัยไซเบอร์สำหรับนักเรียน",
      en: "Cybersecurity Workshop for Students",
    },
    {
      date: offsetDateStr(5),
      time: "08:30 - 15:00",
      th: "วันเปิดบ้านวิชาการ (Academic Open House)",
      en: "Academic Open House Day",
    },
    {
      date: offsetDateStr(9),
      time: "ตลอดวัน / All Day",
      th: "กำหนดส่งบทคัดย่อโครงงานวิทยาศาสตร์",
      en: "Science Project Abstract Deadline",
    },
  ];

  // State
  const state = {
    lang: localStorage.getItem("portal_lang") || "th",
    theme: localStorage.getItem("portal_theme") || "light",
    roleFilter: "all",
    categoryFilter: "all",
    newsFilter: "all",
    searchQuery: "",
    pinned: JSON.parse(localStorage.getItem("portal_pinned") || '["lms","grades"]'),
    user: JSON.parse(localStorage.getItem("portal_user") || "null"),
    adminToken: localStorage.getItem("portal_admin_token") || "",
    usingDefaultPasscode: false,
    adminTab: "services",
    editingServiceId: null,
    editingNewsId: null,
    calYear: today.getFullYear(),
    calMonth: today.getMonth(),
    selectedDate: null,
  };

  // Helpers
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function t(key) {
    return I18N[state.lang][key] || key;
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("portal_theme", state.theme);
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    localStorage.setItem("portal_lang", state.lang);

    $$(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });

    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (I18N[state.lang][key]) {
        el.textContent = I18N[state.lang][key];
      }
    });

    $$("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (I18N[state.lang][key]) {
        el.placeholder = I18N[state.lang][key];
      }
    });

    renderAll();
  }

  function formatDateHeader() {
    const locale = state.lang === "th" ? "th-TH" : "en-US";
    const opts = { weekday: "short", day: "numeric", month: "short", year: "numeric" };
    $("#liveDate").textContent = today.toLocaleDateString(locale, opts);
  }

  function renderGreeting() {
    const greetingEl = $("#heroGreeting");
    if (state.user) {
      const name = state.lang === "th" ? state.user.thName : state.user.enName;
      greetingEl.textContent = t("heroGreetingUser").replace("{name}", name);
    } else {
      greetingEl.textContent = t("heroGreeting");
    }
  }

  function renderQuickLinks() {
    const grid = $("#quickLinksGrid");
    grid.innerHTML = QUICK_LINKS.map(
      (item) => `
      <button type="button" class="quick-link-btn" data-service-id="${item.id}">
        <span class="quick-link-icon">${ICONS[item.icon] || ""}</span>
        <span class="quick-link-title">${state.lang === "th" ? item.th : item.en}</span>
      </button>
    `
    ).join("");
  }

  function renderCategoryChips() {
    const cats = [
      { id: "all", key: "catAll" },
      { id: "academic", key: "catAcademic" },
      { id: "admin", key: "catAdmin" },
      { id: "campus", key: "catCampus" },
      { id: "support", key: "catSupport" },
    ];
    $("#categoryChips").innerHTML = cats
      .map(
        (c) =>
          `<button type="button" class="chip ${state.categoryFilter === c.id ? "active" : ""}" data-cat="${c.id}">${t(c.key)}</button>`
      )
      .join("");
  }

  function serviceCardHTML(svc, idx = 0) {
    const isPinned = state.pinned.includes(svc.id);
    const title = state.lang === "th" ? svc.thTitle : svc.enTitle;
    const desc = state.lang === "th" ? svc.thDesc : svc.enDesc;
    const catKey =
      svc.category === "academic"
        ? "catAcademic"
        : svc.category === "admin"
        ? "catAdmin"
        : svc.category === "campus"
        ? "catCampus"
        : "catSupport";

    return `
      <article class="service-card" data-service-id="${svc.id}" style="--svc-color:${svc.color || SERVICE_COLORS[idx % SERVICE_COLORS.length]}" tabindex="0">
        <div class="service-card-top">
          <div class="service-icon">${ICONS[svc.icon] || ""}</div>
          <button type="button" class="pin-btn ${isPinned ? "pinned" : ""}" data-pin-id="${svc.id}" title="${t("pinTooltip")}" aria-label="${t("pinTooltip")}">
            <svg viewBox="0 0 24 24" fill="${isPinned ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" width="17" height="17">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
          </button>
        </div>
        <h3 class="service-title">${title}</h3>
        <p class="service-desc">${desc}</p>
        <div class="service-footer">
          <span class="service-tag">${t(catKey)}</span>
          <span class="service-arrow">${t("openService")} →</span>
        </div>
      </article>
    `;
  }

  function renderServices() {
    const q = state.searchQuery.trim().toLowerCase();
    const activeServices = SERVICES.filter((s) => s.isActive !== 0);
    const filtered = activeServices.filter((s) => {
      const matchRole = state.roleFilter === "all" || s.roles.includes(state.roleFilter);
      const matchCat = state.categoryFilter === "all" || s.category === state.categoryFilter;
      const matchSearch =
        !q ||
        s.thTitle.toLowerCase().includes(q) ||
        s.enTitle.toLowerCase().includes(q) ||
        s.thDesc.toLowerCase().includes(q) ||
        s.enDesc.toLowerCase().includes(q);
      return matchRole && matchCat && matchSearch;
    });

    // Pinned section (shown when no search query active and user has pinned items)
    const pinnedItems = activeServices.filter((s) => state.pinned.includes(s.id));
    const pinnedSec = $("#pinnedSection");
    if (!q && state.roleFilter === "all" && state.categoryFilter === "all" && pinnedItems.length > 0) {
      pinnedSec.classList.remove("hidden");
      $("#pinnedGrid").innerHTML = pinnedItems.map(serviceCardHTML).join("");
    } else {
      pinnedSec.classList.add("hidden");
    }

    $("#servicesGrid").innerHTML = filtered.map(serviceCardHTML).join("");
    $("#emptyServices").classList.toggle("hidden", filtered.length > 0);
  }

  function renderAnnouncements() {
    const q = state.searchQuery.trim().toLowerCase();
    const items = ANNOUNCEMENTS.filter((a) => {
      const matchCat = state.newsFilter === "all" || a.cat === state.newsFilter;
      const matchSearch =
        !q ||
        a.thTitle.toLowerCase().includes(q) ||
        a.enTitle.toLowerCase().includes(q) ||
        a.thSummary.toLowerCase().includes(q) ||
        a.enSummary.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    $("#newsList").innerHTML = items
      .map((a) => {
        const tagKey =
          a.cat === "urgent" ? "newsUrgent" : a.cat === "academic" ? "newsAcademic" : "newsActivity";
        return `
        <article class="news-item" data-news-id="${a.id}" tabindex="0">
          <div>
            <div class="news-meta">
              <span class="news-tag ${a.cat}">${t(tagKey)}</span>
              <span class="news-date">${state.lang === "th" ? a.thDate : a.enDate}</span>
            </div>
            <h3 class="news-title">${state.lang === "th" ? a.thTitle : a.enTitle}</h3>
            <p class="news-summary">${state.lang === "th" ? a.thSummary : a.enSummary}</p>
          </div>
        </article>
      `;
      })
      .join("");
  }

  function renderUserCard() {
    const loggedOut = $("#loggedOutView");
    const loggedIn = $("#loggedInView");
    const headerBtn = $("#headerAuthBtn");

    if (!state.user) {
      loggedOut.classList.remove("hidden");
      loggedIn.classList.add("hidden");
      $("#headerAdminBtn")?.classList.add("hidden");
      headerBtn.querySelector("span").textContent = t("signIn");
      return;
    }

    loggedOut.classList.add("hidden");
    loggedIn.classList.remove("hidden");
    headerBtn.querySelector("span").textContent = state.lang === "th" ? state.user.thName : state.user.enName;

    const avatarEl = $("#userAvatar");
    if (state.user.pic) {
      avatarEl.classList.add("has-img");
      avatarEl.innerHTML = `<img src="${escapeHtml(state.user.pic)}" alt="Avatar" />`;
      const img = avatarEl.querySelector("img");
      if (img) {
        img.addEventListener("error", () => {
          avatarEl.classList.remove("has-img");
          avatarEl.textContent = state.user.avatar;
        });
      }
    } else {
      avatarEl.classList.remove("has-img");
      avatarEl.textContent = state.user.avatar;
    }
    const roleKey =
      state.user.role === "admin"
        ? "roleAdmin"
        : state.user.role === "student"
        ? "roleStudent"
        : state.user.role === "teacher"
        ? "roleTeacher"
        : "roleParent";
    $("#userRoleBadge").textContent = t(roleKey);
    const isAdmin = state.user.role === "admin";
    $("#openAdminBtn")?.classList.toggle("hidden", !isAdmin);
    $("#headerAdminBtn")?.classList.toggle("hidden", !isAdmin);
    $("#userName").textContent = state.lang === "th" ? state.user.thName : state.user.enName;
    $("#userSub").textContent = state.lang === "th" ? state.user.thSub : state.user.enSub;

    $("#userStats").innerHTML = state.user.stats
      .map(
        (st) => `
        <div class="stat-box">
          <div class="stat-label">${state.lang === "th" ? st.thLabel : st.enLabel}</div>
          <div class="stat-value">${st.value || (state.lang === "th" ? st.thVal : st.enVal)}</div>
        </div>
      `
      )
      .join("");
  }

  function renderCalendar() {
    const locale = state.lang === "th" ? "th-TH" : "en-US";
    const monthDate = new Date(state.calYear, state.calMonth, 1);
    $("#calendarMonthLabel").textContent = monthDate.toLocaleDateString(locale, {
      month: "long",
      year: "numeric",
    });

    $("#calendarWeekdays").innerHTML = I18N[state.lang].weekdays
      .map((d) => `<span>${d}</span>`)
      .join("");

    const firstDay = monthDate.getDay();
    const daysInMonth = new Date(state.calYear, state.calMonth + 1, 0).getDate();
    const eventDates = new Set(CALENDAR_EVENTS.map((e) => e.date));
    const todayStr = offsetDateStr(0);

    let html = "";
    for (let i = 0; i < firstDay; i++) {
      html += '<span class="cal-day empty"></span>';
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const m = String(state.calMonth + 1).padStart(2, "0");
      const dStr = String(day).padStart(2, "0");
      const iso = `${state.calYear}-${m}-${dStr}`;
      const classes = ["cal-day"];
      if (iso === todayStr) classes.push("today");
      if (iso === state.selectedDate) classes.push("selected");
      if (eventDates.has(iso)) classes.push("has-event");

      html += `<button type="button" class="${classes.join(" ")}" data-date="${iso}">${day}</button>`;
    }
    $("#calendarGrid").innerHTML = html;

    // Schedule list
    const listHeading = $("#scheduleHeading");
    let eventsToShow = CALENDAR_EVENTS;
    if (state.selectedDate) {
      listHeading.textContent = `${t("selectedDayEvents")} (${state.selectedDate})`;
      eventsToShow = CALENDAR_EVENTS.filter((e) => e.date === state.selectedDate);
    } else {
      listHeading.textContent = t("upcomingEvents");
    }

    const scheduleList = $("#scheduleList");
    if (eventsToShow.length === 0) {
      scheduleList.innerHTML = `<p class="panel-desc">${t("noEventsDay")}</p>`;
    } else {
      scheduleList.innerHTML = eventsToShow
        .map((ev) => {
          const d = new Date(ev.date + "T00:00:00");
          const dayNum = d.getDate();
          const monShort = d.toLocaleDateString(locale, { month: "short" });
          return `
            <div class="schedule-item">
              <div class="schedule-date-box">
                <div>${dayNum}</div>
                <div>${monShort}</div>
              </div>
              <div>
                <div class="schedule-info-title">${state.lang === "th" ? ev.th : ev.en}</div>
                <div class="schedule-info-time">${ev.time}</div>
              </div>
            </div>
          `;
        })
        .join("");
    }
  }

  function renderBellSchedule() {
    $("#bellList").innerHTML = BELL_SCHEDULE.map(
      (b) => `
      <div class="bell-row">
        <span>${state.lang === "th" ? b.th : b.en}</span>
        <span class="bell-time">${b.time}</span>
      </div>
    `
    ).join("");
  }

  function renderAll() {
    formatDateHeader();
    renderGreeting();
    renderQuickLinks();
    renderCategoryChips();
    renderServices();
    renderAnnouncements();
    renderUserCard();
    renderCalendar();
    renderBellSchedule();
  }

  // Modals
  function openModal(id) {
    $(`#${id}`).classList.remove("hidden");
  }

  function closeModal(id) {
    $(`#${id}`).classList.add("hidden");
  }

  function openServiceDetail(serviceId) {
    const svc = SERVICES.find((s) => s.id === serviceId);
    if (!svc) return;
    $("#detailModalBadge").textContent = t(
      svc.category === "academic"
        ? "catAcademic"
        : svc.category === "admin"
        ? "catAdmin"
        : svc.category === "campus"
        ? "catCampus"
        : "catSupport"
    );
    $("#detailModalTitle").textContent = state.lang === "th" ? svc.thTitle : svc.enTitle;
    $("#detailModalMeta").textContent = svc.url;
    $("#detailModalBody").innerHTML = `
      <p>${state.lang === "th" ? svc.thDesc : svc.enDesc}</p>
      <p style="font-size:0.82rem;color:var(--text-soft)">${t("launchDemoNotice")}</p>
    `;
    $("#detailModalActions").innerHTML = `
      <button type="button" class="btn btn-secondary btn-sm" data-close-modal="detailModal">${t("close")}</button>
      <a href="${svc.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${t("openService")} ↗</a>
    `;
    openModal("detailModal");
  }

  function openNewsDetail(newsId) {
    const ann = ANNOUNCEMENTS.find((a) => a.id === newsId);
    if (!ann) return;
    const tagKey =
      ann.cat === "urgent" ? "newsUrgent" : ann.cat === "academic" ? "newsAcademic" : "newsActivity";
    $("#detailModalBadge").textContent = t(tagKey);
    $("#detailModalTitle").textContent = state.lang === "th" ? ann.thTitle : ann.enTitle;
    $("#detailModalMeta").textContent = state.lang === "th" ? ann.thDate : ann.enDate;
    $("#detailModalBody").innerHTML = `<p>${state.lang === "th" ? ann.thBody : ann.enBody}</p>`;
    $("#detailModalActions").innerHTML = `
      <button type="button" class="btn btn-primary btn-sm" data-close-modal="detailModal">${t("close")}</button>
    `;
    openModal("detailModal");
  }

  function openFooterInfo(type) {
    const content = {
      helpdesk: {
        thT: "แจ้งปัญหาการใช้งาน & IT Helpdesk",
        enT: "IT Helpdesk & Support",
        thB: "ติดต่อศูนย์เทคโนโลยีสารสนเทศ อาคาร 2 ชั้น 1 โทร. 02-123-4567 ต่อ 105 หรืออีเมล helpdesk@school.ac.th (จันทร์–ศุกร์ 07:30–16:30 น.)",
        enB: "Contact Educational Technology Office, Bldg 2 Fl 1, Tel. 02-123-4567 ext. 105 or helpdesk@school.ac.th (Mon–Fri 07:30–16:30).",
      },
      privacy: {
        thT: "นโยบายความเป็นส่วนตัว (PDPA)",
        enT: "Privacy Policy (PDPA)",
        thB: "ข้อมูลส่วนบุคคลของนักเรียน ผู้ปกครอง และบุคลากรได้รับการคุ้มครองตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล ใช้เพื่อการจัดการศึกษาและการสื่อสารภายในโรงเรียนเท่านั้น",
        enB: "Student, parent, and staff data is protected under PDPA regulations and used strictly for educational administration and school communication.",
      },
      contact: {
        thT: `ติดต่อ ${SITE_SETTINGS.schoolNameTh}`,
        enT: `Contact ${SITE_SETTINGS.schoolNameEn}`,
        thB: `${SITE_SETTINGS.contactAddressTh} • โทร. ${SITE_SETTINGS.contactPhone} • อีเมล ${SITE_SETTINGS.contactEmail}`,
        enB: `${SITE_SETTINGS.contactAddressEn} • Tel. ${SITE_SETTINGS.contactPhone} • Email ${SITE_SETTINGS.contactEmail}`,
      },
    }[type];
    if (!content) return;

    $("#detailModalBadge").textContent = "Info";
    $("#detailModalTitle").textContent = state.lang === "th" ? content.thT : content.enT;
    $("#detailModalMeta").textContent = t("schoolName");
    $("#detailModalBody").innerHTML = `<p>${state.lang === "th" ? content.thB : content.enB}</p>`;
    $("#detailModalActions").innerHTML = `
      <button type="button" class="btn btn-primary btn-sm" data-close-modal="detailModal">${t("close")}</button>
    `;
    openModal("detailModal");
  }

  function signInDemo(role, customName, userPayload = null) {
    const template = JSON.parse(JSON.stringify(DEMO_USERS[role] || DEMO_USERS.student));
    const displayName = (customName && customName.trim()) || template.thName;
    template.thName = (userPayload && userPayload.thName) || displayName;
    template.enName = (userPayload && userPayload.enName) || displayName;
    template.avatar = template.thName.slice(0, 2).toUpperCase();
    if (userPayload && userPayload.pic) {
      template.pic = userPayload.pic;
    }
    if (userPayload && userPayload.thSub) {
      template.thSub = userPayload.thSub;
      template.enSub = userPayload.enSub || userPayload.thSub;
      template.stats = [
        { thLabel: "บทบาท", enLabel: "Role", value: role.toUpperCase() },
        { thLabel: "ฐานข้อมูล", enLabel: "Database", value: "school-db" },
      ];
    }
    state.user = template;
    state.roleFilter = role === "admin" ? "all" : role;
    localStorage.setItem("portal_user", JSON.stringify(state.user));

    $$(".role-tab").forEach((b) => b.classList.toggle("active", b.dataset.role === state.roleFilter));
    renderAll();
  }

  function signOut() {
    state.user = null;
    state.adminToken = "";
    state.roleFilter = "all";
    localStorage.removeItem("portal_user");
    localStorage.removeItem("portal_admin_token");
    $("#openAdminBtn")?.classList.add("hidden");
    $("#headerAdminBtn")?.classList.add("hidden");
    $$(".role-tab").forEach((b) => b.classList.toggle("active", b.dataset.role === "all"));
    renderAll();
  }

  // Event Listeners
  function bindEvents() {
    // Language toggle
    $$(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        applyLanguage();
      });
    });

    // Theme toggle
    $("#themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      applyTheme();
    });

    // Search
    $("#serviceSearch").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderServices();
      renderAnnouncements();
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement.tagName !== "INPUT") {
        e.preventDefault();
        $("#serviceSearch").focus();
      } else if (e.key === "Escape") {
        closeModal("loginModal");
        closeModal("detailModal");
        closeModal("adminModal");
      }
    });

    // Role filter tabs
    $$(".role-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.roleFilter = tab.dataset.role;
        $$(".role-tab").forEach((b) => b.classList.toggle("active", b === tab));
        renderServices();
      });
    });

    // Category chips (delegated)
    $("#categoryChips").addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      state.categoryFilter = btn.dataset.cat;
      renderCategoryChips();
      renderServices();
    });

    // Reset filters
    $("#resetFiltersBtn").addEventListener("click", () => {
      state.roleFilter = "all";
      state.categoryFilter = "all";
      state.searchQuery = "";
      $("#serviceSearch").value = "";
      $$(".role-tab").forEach((b) => b.classList.toggle("active", b.dataset.role === "all"));
      renderCategoryChips();
      renderServices();
      renderAnnouncements();
    });

    // Pin & Service card clicks (delegated)
    document.addEventListener("click", (e) => {
      const pinBtn = e.target.closest("[data-pin-id]");
      if (pinBtn) {
        e.stopPropagation();
        const id = pinBtn.dataset.pinId;
        if (state.pinned.includes(id)) {
          state.pinned = state.pinned.filter((p) => p !== id);
        } else {
          state.pinned.push(id);
        }
        localStorage.setItem("portal_pinned", JSON.stringify(state.pinned));
        renderServices();
        return;
      }

      const svcCard = e.target.closest("[data-service-id]");
      if (svcCard) {
        openServiceDetail(svcCard.dataset.serviceId);
        return;
      }

      const newsCard = e.target.closest("[data-news-id]");
      if (newsCard) {
        openNewsDetail(newsCard.dataset.newsId);
        return;
      }

      const closeBtn = e.target.closest("[data-close-modal]");
      if (closeBtn) {
        closeModal(closeBtn.dataset.closeModal);
        return;
      }

      const infoLink = e.target.closest("[data-modal-info]");
      if (infoLink) {
        e.preventDefault();
        openFooterInfo(infoLink.dataset.modalInfo);
      }
    });

    // News filter
    $("#newsFilters").addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      state.newsFilter = btn.dataset.newsCat;
      $$("#newsFilters .chip").forEach((c) => c.classList.toggle("active", c === btn));
      renderAnnouncements();
    });

    // Auth buttons
    $("#headerAuthBtn").addEventListener("click", () => {
      if (state.user) {
        openModal("loginModal");
      } else {
        openModal("loginModal");
      }
    });
    $("#openLoginCardBtn").addEventListener("click", () => openModal("loginModal"));
    $("#switchRoleBtn").addEventListener("click", () => openModal("loginModal"));
    $("#logoutBtn").addEventListener("click", signOut);

    $("#openAdminBtn")?.addEventListener("click", () => {
      renderAdminConsole();
      openModal("adminModal");
    });
    $("#headerAdminBtn")?.addEventListener("click", () => {
      renderAdminConsole();
      openModal("adminModal");
    });

    $$(".admin-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.adminTab = tab.dataset.adminTab;
        $$(".admin-tab").forEach((b) => b.classList.toggle("active", b === tab));
        renderAdminConsole();
      });
    });

    $("#loginForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const username = $("#loginUsername").value.trim();
      const password = $("#loginPassword").value;
      const errEl = $("#loginError");
      errEl.classList.add("hidden");

      if (window.location.protocol === "file:") {
        const lower = username.toLowerCase();
        const fallbackRole = lower === "admin" ? "admin" : lower.startsWith("t-") ? "teacher" : "student";
        signInDemo(fallbackRole, username);
        closeModal("loginModal");
        return;
      }

      try {
        const res = await fetch("/api/auth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ identifier: username, password }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          errEl.textContent = data.error || "Invalid credentials";
          errEl.classList.remove("hidden");
          return;
        }

        const detectedRole = data.role || "student";
        if (detectedRole === "admin" && data.token) {
          state.adminToken = data.token;
          state.usingDefaultPasscode = Boolean(data.usingDefaultPasscode);
          localStorage.setItem("portal_admin_token", data.token);
        }

        const displayName =
          (state.lang === "th" ? data.user?.thName : data.user?.enName) || username;
        signInDemo(detectedRole, displayName, data.user || null);
        closeModal("loginModal");

        if (detectedRole === "admin") {
          renderAdminConsole();
          openModal("adminModal");
        }
      } catch {
        errEl.textContent = "Cannot reach /api/auth";
        errEl.classList.remove("hidden");
      }
    });

    // Calendar navigation & day selection
    $("#prevMonthBtn").addEventListener("click", () => {
      state.calMonth--;
      if (state.calMonth < 0) {
        state.calMonth = 11;
        state.calYear--;
      }
      renderCalendar();
    });

    $("#nextMonthBtn").addEventListener("click", () => {
      state.calMonth++;
      if (state.calMonth > 11) {
        state.calMonth = 0;
        state.calYear++;
      }
      renderCalendar();
    });

    $("#calendarGrid").addEventListener("click", (e) => {
      const btn = e.target.closest(".cal-day[data-date]");
      if (!btn) return;
      const clicked = btn.dataset.date;
      state.selectedDate = state.selectedDate === clicked ? null : clicked;
      renderCalendar();
    });

    // Close modal on backdrop click
    $$(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
          backdrop.classList.add("hidden");
        }
      });
    });
  }

  function showAdminStatus(msg, isError = false) {
    const el = $("#adminStatusMsg");
    if (!el) return;
    el.textContent = msg;
    el.className = isError ? "form-error" : "form-status";
    el.classList.remove("hidden");
    setTimeout(() => el.classList.add("hidden"), 3500);
  }

  async function callAdminApi(action, data) {
    if (!state.adminToken) {
      showAdminStatus("Admin session expired. Please sign in again.", true);
      return null;
    }
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${state.adminToken}`,
        },
        body: JSON.stringify({ action, data }),
      });
      const out = await res.json();
      if (!res.ok || !out.ok) {
        if (res.status === 401) {
          showAdminStatus("Session expired — please sign in as Admin again.", true);
        } else {
          showAdminStatus(out.error || "Operation failed", true);
        }
        return null;
      }
      await hydrateFromD1();
      renderAdminConsole();
      return out;
    } catch (err) {
      showAdminStatus(err.message || "Network error", true);
      return null;
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderAdminConsole() {
    const container = $("#adminTabContent");
    if (!container) return;
    $("#adminDefaultPassWarning").classList.toggle("hidden", !state.usingDefaultPasscode);

    if (state.adminTab === "services") {
      const editing = SERVICES.find((s) => s.id === state.editingServiceId) || null;
      const roles = editing ? editing.roles : ["student", "teacher", "parent"];
      const iconOptions = Object.keys(ICONS)
        .map((k) => `<option value="${k}" ${editing && editing.icon === k ? "selected" : ""}>${k}</option>`)
        .join("");

      container.innerHTML = `
        <div class="admin-split">
          <div>
            <div class="sub-heading">${t("adminTabServices")} (${SERVICES.length})</div>
            <div class="admin-list">
              ${SERVICES.map(
                (s) => `
                <div class="admin-item" style="border-left:4px solid ${escapeHtml(s.color || "#2563eb")}">
                  <div class="admin-item-info">
                    <div class="admin-item-title">
                      ${escapeHtml(state.lang === "th" ? s.thTitle : s.enTitle)}
                      ${s.isActive === 0 ? '<span class="admin-badge-hidden">ซ่อนอยู่</span>' : ""}
                    </div>
                    <div class="admin-item-sub">${escapeHtml(s.url)}</div>
                  </div>
                  <div class="admin-item-actions">
                    <button type="button" class="btn btn-secondary btn-sm" data-edit-svc="${s.id}">แก้ไข</button>
                    <button type="button" class="btn btn-ghost btn-sm" data-del-svc="${s.id}">ลบ</button>
                  </div>
                </div>`
              ).join("")}
            </div>
          </div>
          <form id="adminServiceForm" class="admin-form">
            <h4>${editing ? "แก้ไขระบบ / ลิงก์" : "เพิ่มระบบใหม่"}</h4>
            <input type="hidden" name="id" value="${editing ? escapeHtml(editing.id) : ""}" />
            <div class="form-group">
              <label>ชื่อระบบ (ไทย)</label>
              <input type="text" name="thTitle" required value="${editing ? escapeHtml(editing.thTitle) : ""}" placeholder="เช่น ระบบเช็กชื่อนักเรียน" />
            </div>
            <div class="form-group">
              <label>Title (English)</label>
              <input type="text" name="enTitle" value="${editing ? escapeHtml(editing.enTitle) : ""}" placeholder="e.g. Student Attendance" />
            </div>
            <div class="form-group">
              <label>ลิงก์ URL จริง</label>
              <input type="url" name="url" required value="${editing ? escapeHtml(editing.url) : "https://"}" placeholder="https://..." />
            </div>
            <div class="form-group">
              <label>คำอธิบาย (ไทย)</label>
              <textarea name="thDesc" rows="2">${editing ? escapeHtml(editing.thDesc) : ""}</textarea>
            </div>
            <div class="form-group">
              <label>สีการ์ดระบบ</label>
              <div class="color-row">
                <input type="color" name="color" id="svcColorInput" value="${escapeHtml(editing?.color || "#2563eb")}" />
                <div class="color-presets">
                  ${SERVICE_COLORS.map((c) => `<button type="button" class="color-swatch" style="background:${c}" data-pick-color="${c}" title="${c}"></button>`).join("")}
                </div>
              </div>
            </div>
            <div class="form-group">
              <label>หมวดหมู่, ไอคอน & ลำดับ</label>
              <div style="display:grid;grid-template-columns:1fr 1fr 70px;gap:8px">
                <select name="category">
                  <option value="academic" ${editing?.category === "academic" ? "selected" : ""}>${t("catAcademic")}</option>
                  <option value="admin" ${editing?.category === "admin" ? "selected" : ""}>${t("catAdmin")}</option>
                  <option value="campus" ${editing?.category === "campus" ? "selected" : ""}>${t("catCampus")}</option>
                  <option value="support" ${editing?.category === "support" ? "selected" : ""}>${t("catSupport")}</option>
                </select>
                <select name="icon">${iconOptions}</select>
                <input type="number" name="sortOrder" value="${editing?.sortOrder ?? SERVICES.length + 1}" min="0" title="ลำดับ" />
              </div>
            </div>
            <div class="form-group">
              <label>สิทธิ์การมองเห็น & สถานะ</label>
              <div class="role-checks">
                <label><input type="checkbox" name="roles" value="student" ${roles.includes("student") ? "checked" : ""}/> ${t("roleStudent")}</label>
                <label><input type="checkbox" name="roles" value="teacher" ${roles.includes("teacher") ? "checked" : ""}/> ${t("roleTeacher")}</label>
                <label><input type="checkbox" name="roles" value="parent" ${roles.includes("parent") ? "checked" : ""}/> ${t("roleParent")}</label>
                <label><input type="checkbox" name="isActive" value="1" ${editing?.isActive !== 0 ? "checked" : ""}/> เปิดใช้งาน</label>
              </div>
            </div>
            <div style="display:flex;gap:8px">
              <button type="submit" class="btn btn-primary btn-sm" style="flex:1">${editing ? "บันทึกการแก้ไข" : "เพิ่มระบบ"}</button>
              ${editing ? '<button type="button" id="cancelSvcEdit" class="btn btn-secondary btn-sm">ยกเลิก</button>' : ""}
            </div>
          </form>
        </div>
      `;

      container.querySelectorAll("[data-pick-color]").forEach((sw) => {
        sw.addEventListener("click", () => {
          $("#svcColorInput").value = sw.dataset.pickColor;
        });
      });

      container.querySelectorAll("[data-edit-svc]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.editingServiceId = btn.dataset.editSvc;
          renderAdminConsole();
        });
      });
      container.querySelectorAll("[data-del-svc]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          if (!confirm("ยืนยันการลบระบบนี้?")) return;
          const res = await callAdminApi("delete_service", { id: btn.dataset.delSvc });
          if (res) showAdminStatus(t("adminDeleted"));
        });
      });
      const cancelBtn = container.querySelector("#cancelSvcEdit");
      if (cancelBtn) {
        cancelBtn.addEventListener("click", () => {
          state.editingServiceId = null;
          renderAdminConsole();
        });
      }
      container.querySelector("#adminServiceForm").addEventListener("submit", async (e) => {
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
          color: fd.get("color") || "#2563eb",
          category: fd.get("category"),
          icon: fd.get("icon"),
          sortOrder: Number(fd.get("sortOrder") || 1),
          isActive: fd.get("isActive") === "1" ? 1 : 0,
          roles: checkedRoles.length ? checkedRoles : ["student", "teacher", "parent"],
        };
        const res = await callAdminApi("upsert_service", payload);
        if (res) {
          state.editingServiceId = null;
          showAdminStatus(t("adminSaved"));
        }
      });
      return;
    }

    if (state.adminTab === "announcements") {
      const editing = ANNOUNCEMENTS.find((a) => a.id === state.editingNewsId) || null;
      container.innerHTML = `
        <div class="admin-split">
          <div>
            <div class="sub-heading">${t("adminTabNews")} (${ANNOUNCEMENTS.length})</div>
            <div class="admin-list">
              ${ANNOUNCEMENTS.map(
                (a) => `
                <div class="admin-item">
                  <div class="admin-item-info">
                    <div class="admin-item-title">${escapeHtml(state.lang === "th" ? a.thTitle : a.enTitle)}</div>
                    <div class="admin-item-sub">${escapeHtml(a.cat)} • ${escapeHtml(a.thDate)}</div>
                  </div>
                  <div class="admin-item-actions">
                    <button type="button" class="btn btn-secondary btn-sm" data-edit-news="${a.id}">แก้ไข</button>
                    <button type="button" class="btn btn-ghost btn-sm" data-del-news="${a.id}">ลบ</button>
                  </div>
                </div>`
              ).join("")}
            </div>
          </div>
          <form id="adminNewsForm" class="admin-form">
            <h4>${editing ? "แก้ไขประกาศ" : "เพิ่มประกาศใหม่"}</h4>
            <input type="hidden" name="id" value="${editing ? escapeHtml(editing.id) : ""}" />
            <div class="form-group">
              <label>ประเภทประกาศ</label>
              <select name="cat">
                <option value="urgent" ${editing?.cat === "urgent" ? "selected" : ""}>${t("newsUrgent")}</option>
                <option value="academic" ${editing?.cat === "academic" ? "selected" : ""}>${t("newsAcademic")}</option>
                <option value="activity" ${editing?.cat === "activity" ? "selected" : ""}>${t("newsActivity")}</option>
              </select>
            </div>
            <div class="form-group">
              <label>หัวข้อประกาศ (ไทย)</label>
              <input type="text" name="thTitle" required value="${editing ? escapeHtml(editing.thTitle) : ""}" />
            </div>
            <div class="form-group">
              <label>Title (English)</label>
              <input type="text" name="enTitle" value="${editing ? escapeHtml(editing.enTitle) : ""}" />
            </div>
            <div class="form-group">
              <label>สรุปสั้น</label>
              <input type="text" name="thSummary" value="${editing ? escapeHtml(editing.thSummary) : ""}" />
            </div>
            <div class="form-group">
              <label>รายละเอียดประกาศ</label>
              <textarea name="thBody" rows="3">${editing ? escapeHtml(editing.thBody) : ""}</textarea>
            </div>
            <div style="display:flex;gap:8px">
              <button type="submit" class="btn btn-primary btn-sm" style="flex:1">${editing ? "บันทึกประกาศ" : "โพสต์ประกาศ"}</button>
              ${editing ? '<button type="button" id="cancelNewsEdit" class="btn btn-secondary btn-sm">ยกเลิก</button>' : ""}
            </div>
          </form>
        </div>
      `;

      container.querySelectorAll("[data-edit-news]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.editingNewsId = btn.dataset.editNews;
          renderAdminConsole();
        });
      });
      container.querySelectorAll("[data-del-news]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          if (!confirm("ยืนยันการลบประกาศนี้?")) return;
          const res = await callAdminApi("delete_announcement", { id: btn.dataset.delNews });
          if (res) showAdminStatus(t("adminDeleted"));
        });
      });
      const cancelBtn = container.querySelector("#cancelNewsEdit");
      if (cancelBtn) {
        cancelBtn.addEventListener("click", () => {
          state.editingNewsId = null;
          renderAdminConsole();
        });
      }
      container.querySelector("#adminNewsForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const payload = {
          id: fd.get("id"),
          cat: fd.get("cat"),
          thTitle: fd.get("thTitle"),
          enTitle: fd.get("enTitle") || fd.get("thTitle"),
          thSummary: fd.get("thSummary"),
          enSummary: fd.get("thSummary"),
          thBody: fd.get("thBody") || fd.get("thSummary"),
          enBody: fd.get("thBody") || fd.get("thSummary"),
        };
        const res = await callAdminApi("upsert_announcement", payload);
        if (res) {
          state.editingNewsId = null;
          showAdminStatus(t("adminSaved"));
        }
      });
      return;
    }

    if (state.adminTab === "settings") {
      container.innerHTML = `
        <form id="adminSettingsForm" class="admin-form">
          <h4>ตั้งค่าเว็บไซต์และแบรนด์โรงเรียน (Site Config)</h4>
          <div class="admin-split">
            <div>
              <div class="form-group">
                <label>ชื่อโรงเรียน (ไทย)</label>
                <input type="text" name="schoolNameTh" required value="${escapeHtml(SITE_SETTINGS.schoolNameTh)}" />
              </div>
              <div class="form-group">
                <label>School Name (English)</label>
                <input type="text" name="schoolNameEn" required value="${escapeHtml(SITE_SETTINGS.schoolNameEn)}" />
              </div>
              <div class="form-group">
                <label>คำโปรยเว็บ (ไทย)</label>
                <input type="text" name="taglineTh" value="${escapeHtml(SITE_SETTINGS.taglineTh)}" />
              </div>
              <div class="form-group">
                <label>Tagline (English)</label>
                <input type="text" name="taglineEn" value="${escapeHtml(SITE_SETTINGS.taglineEn)}" />
              </div>
              <div class="form-group">
                <label>ภาคเรียน (ไทย / EN)</label>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
                  <input type="text" name="semesterTh" value="${escapeHtml(SITE_SETTINGS.semesterTh)}" />
                  <input type="text" name="semesterEn" value="${escapeHtml(SITE_SETTINGS.semesterEn)}" />
                </div>
              </div>
            </div>
            <div>
              <div class="form-group">
                <label>URL รูปโลโก้โรงเรียน (เว้นว่างเพื่อใช้ไอคอนเริ่มต้น)</label>
                <input type="url" name="logoUrl" value="${escapeHtml(SITE_SETTINGS.logoUrl)}" placeholder="https://.../logo.png" />
              </div>
              <div class="form-group">
                <label>สีหลักของเว็บไซต์ & สีรอง</label>
                <div class="color-row">
                  <input type="color" name="primaryColor" value="${escapeHtml(SITE_SETTINGS.primaryColor)}" title="Primary Color" />
                  <input type="color" name="accentColor" value="${escapeHtml(SITE_SETTINGS.accentColor)}" title="Accent Color" />
                </div>
              </div>
              <div class="form-group">
                <label>อีเมล & เบอร์โทรติดต่อ</label>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
                  <input type="email" name="contactEmail" value="${escapeHtml(SITE_SETTINGS.contactEmail)}" />
                  <input type="text" name="contactPhone" value="${escapeHtml(SITE_SETTINGS.contactPhone)}" />
                </div>
              </div>
              <div class="form-group">
                <label>ที่อยู่โรงเรียน (ไทย)</label>
                <input type="text" name="contactAddressTh" value="${escapeHtml(SITE_SETTINGS.contactAddressTh)}" />
              </div>
              <div class="form-group">
                <label>Address (English)</label>
                <input type="text" name="contactAddressEn" value="${escapeHtml(SITE_SETTINGS.contactAddressEn)}" />
              </div>
            </div>
          </div>
          <button type="submit" class="btn btn-primary btn-full btn-sm">บันทึกการตั้งค่าเว็บไซต์</button>
        </form>
      `;

      container.querySelector("#adminSettingsForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const payload = Object.fromEntries(fd.entries());
        const res = await callAdminApi("upsert_settings", payload);
        if (res) {
          Object.assign(SITE_SETTINGS, payload);
          applySiteSettings();
          applyLanguage();
          showAdminStatus(t("adminSaved"));
        }
      });
      return;
    }

    // Events tab
    container.innerHTML = `
      <div class="admin-split">
        <div>
          <div class="sub-heading">${t("adminTabEvents")} (${CALENDAR_EVENTS.length})</div>
          <div class="admin-list">
            ${CALENDAR_EVENTS.map(
              (ev) => `
              <div class="admin-item">
                <div class="admin-item-info">
                  <div class="admin-item-title">${escapeHtml(state.lang === "th" ? ev.th : ev.en)}</div>
                  <div class="admin-item-sub">${escapeHtml(ev.date)} • ${escapeHtml(ev.time)}</div>
                </div>
                <div class="admin-item-actions">
                  ${
                    ev.id
                      ? `<button type="button" class="btn btn-ghost btn-sm" data-del-ev="${ev.id}">ลบ</button>`
                      : ""
                  }
                </div>
              </div>`
            ).join("")}
          </div>
        </div>
        <form id="adminEventForm" class="admin-form">
          <h4>เพิ่มกำหนดการในปฏิทิน</h4>
          <div class="form-group">
            <label>วันที่ (YYYY-MM-DD)</label>
            <input type="date" name="date" required value="${offsetDateStr(0)}" />
          </div>
          <div class="form-group">
            <label>เวลา</label>
            <input type="text" name="time" required value="08:30 - 15:30" />
          </div>
          <div class="form-group">
            <label>ชื่อกิจกรรม (ไทย)</label>
            <input type="text" name="th" required placeholder="เช่น วันสอบกลางภาค" />
          </div>
          <div class="form-group">
            <label>Event Title (English)</label>
            <input type="text" name="en" placeholder="e.g. Midterm Exam" />
          </div>
          <button type="submit" class="btn btn-primary btn-full btn-sm">เพิ่มกำหนดการ</button>
        </form>
      </div>
    `;

    container.querySelectorAll("[data-del-ev]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!confirm("ยืนยันการลบกำหนดการนี้?")) return;
        const res = await callAdminApi("delete_event", { id: Number(btn.dataset.delEv) });
        if (res) showAdminStatus(t("adminDeleted"));
      });
    });
    container.querySelector("#adminEventForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = await callAdminApi("create_event", {
        date: fd.get("date"),
        time: fd.get("time"),
        th: fd.get("th"),
        en: fd.get("en") || fd.get("th"),
      });
      if (res) showAdminStatus(t("adminSaved"));
    });
  }

  async function hydrateFromD1() {
    if (window.location.protocol === "file:") return;
    try {
      const res = await fetch("/api/portal", { headers: { Accept: "application/json" } });
      if (!res.ok) return;
      const data = await res.json();
      if (data.source !== "d1") return;

      if (Array.isArray(data.services) && data.services.length > 0) {
        SERVICES = data.services;
      }
      if (Array.isArray(data.announcements) && data.announcements.length > 0) {
        ANNOUNCEMENTS = data.announcements;
      }
      if (Array.isArray(data.events) && data.events.length > 0) {
        CALENDAR_EVENTS = data.events;
      }
      if (Array.isArray(data.bellSchedule) && data.bellSchedule.length > 0) {
        BELL_SCHEDULE = data.bellSchedule;
      }
      if (data.settings && Object.keys(data.settings).length > 0) {
        Object.assign(SITE_SETTINGS, data.settings);
        applySiteSettings();
        applyLanguage();
        return;
      }
      renderAll();
    } catch {
      // Keep built-in fallback data when running offline or before D1 is bound
    }
  }

  // Init
  applySiteSettings();
  applyTheme();
  bindEvents();
  applyLanguage();
  hydrateFromD1();
})();
