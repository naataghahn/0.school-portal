// Watthanashuksa School Website & Unified Portal (TH / EN)
(function () {
  "use strict";

  const I18N = {
    th: {
      schoolName: "โรงเรียนวัฒนศึกษา",
      portalTagline: "ศูนย์รวมระบบบริการการศึกษา",
      heroMotto: "วิชาการเด่น เน้นคุณธรรม ก้าวล้ำเทคโนโลยี",
      semesterBadge: "ภาคเรียนที่ 1 / 2569",
      navHome: "หน้าแรก",
      navAbout: "เกี่ยวกับโรงเรียน",
      navNews: "ข่าวและแกลเลอรี",
      navStaff: "บุคลากร",
      navTeachers: "เว็บครู",
      navDocs: "เอกสาร & ITA",
      navPortal: "ระบบบริการ",
      navContact: "ติดต่อเรา",
      navConfig: "⚙️ จัดการหลังบ้าน",
      signIn: "เข้าสู่ระบบ",
      signOut: "ออกจากระบบ",
      switchAccount: "สลับบัญชี",
      adminShortBtn: "⚙️ จัดการเว็บ",
      eyebrowNews: "NEWS & UPDATES",
      latestNewsTitle: "ข่าวประชาสัมพันธ์และกิจกรรมล่าสุด",
      viewAllNews: "ดูข่าวและแกลเลอรีทั้งหมด →",
      eyebrowPortal: "DIGITAL CAMPUS",
      portalTeaserTitle: "ระบบบริการออนไลน์ของโรงเรียน",
      portalTeaserSub: "เข้าสู่ระบบฐานข้อมูลกลาง ระบบบุคลากร HR ระบบตารางสอน และปฏิทินการศึกษา",
      openFullPortal: "เข้าสู่พอร์ทัลเต็มรูปแบบ →",
      eyebrowGallery: "CAMPUS GALLERY",
      galleryPreviewTitle: "ภาพบรรยากาศและกิจกรรมโรงเรียน",
      viewAllGallery: "เปิดคลังภาพทั้งหมด →",
      aboutTitle: "เกี่ยวกับโรงเรียนวัฒนศึกษา",
      newsPageTitle: "ข่าวสาร ประกาศ และคลังภาพกิจกรรม",
      newsPageSub: "ติดตามข่าวประชาสัมพันธ์ ประกาศสำคัญ และประมวลภาพกิจกรรมของโรงเรียน",
      searchNewsPlaceholder: "ค้นหาข่าว...",
      gallerySectionTitle: "คลังภาพกิจกรรมโรงเรียน (Photo Gallery)",
      gallerySectionDesc: "คลิกที่ภาพเพื่อขยายดูขนาดเต็ม",
      staffPageTitle: "ผู้บริหารและบุคลากรทางการศึกษา",
      staffPageSub: "ข้อมูลคณะผู้บริหารและคุณครูจากฐานข้อมูลกลาง school-db",
      staffDirectoryTitle: "ทำเนียบบุคลากร",
      searchStaffPlaceholder: "ค้นหาชื่อครู / ชั้นที่ปรึกษา...",
      teachersPageTitle: "รวมเว็บไซต์ สื่อการสอน & Portfolio ของครู",
      teachersPageSub: "เลือกดูเว็บไซต์รายวิชา แหล่งเรียนรู้ สื่อการสอนออนไลน์ และผลงานของคณะครู",
      contactPageTitle: "ติดต่อโรงเรียน",
      contactPageSub: "ช่องทางการติดต่อ แผนที่ และโซเชียลมีเดียอย่างเป็นทางการ",
      heroGreeting: "ยินดีต้อนรับสู่ School Portal",
      heroGreetingUser: "สวัสดี, {name}",
      heroSubtitle: "เข้าถึงระบบการเรียนการสอน ข้อมูลผลการเรียน ตารางเรียน และประกาศสำคัญของโรงเรียนได้ในที่เดียว",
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
      newsTitle: "ข่าวสารและประกาศทั้งหมด",
      newsDesc: "อัปเดตล่าสุดจากฝ่ายวิชาการและกิจการนักเรียน",
      newsUrgent: "สำคัญ",
      newsAcademic: "วิชาการ",
      newsActivity: "กิจกรรม",
      guestTitle: "ยังไม่ได้เข้าสู่ระบบ",
      guestDesc: "เข้าสู่ระบบเพื่อดูข้อมูลส่วนตัวและทางลัดเฉพาะบทบาท",
      signInPortal: "เข้าสู่ระบบพอร์ทัล",
      calendarTitle: "ปฏิทินการศึกษา",
      upcomingEvents: "กำหนดการที่กำลังจะมาถึง",
      selectedDayEvents: "กำหนดการวันที่เลือก",
      noEventsDay: "ไม่มีกำหนดการพิเศษในวันนี้",
      todayScheduleTitle: "ตารางเวลาประจำวัน",
      todayBadge: "วันนี้",
      footerMenu: "เมนูหลัก",
      footerSupport: "ช่วยเหลือ & นโยบาย",
      footerCopy: "© 2569 โรงเรียนวัฒนศึกษา — งานเทคโนโลยีสารสนเทศเพื่อการศึกษา",
      footerHelp: "แจ้งปัญหาการใช้งาน",
      footerPrivacy: "นโยบายความเป็นส่วนตัว",
      footerContact: "ติดต่อโรงเรียน",
      loginModalTitle: "เข้าสู่ระบบ School Portal",
      loginUserLabel: "บัญชีผู้ใช้งาน",
      loginPassLabel: "รหัสผ่าน",
      studentPassHint: "💡 นักเรียน: เกิดวันที่ 7 มกราคม 2560 ให้ป้อนเลข 07012560",
      orDivider: "หรือเข้าสู่ระบบสำหรับครู/ผู้ดูแลด้วย Google",
      adminPassHint: "รหัสเริ่มต้นของ Admin คือ admin1234 (ตั้งค่าใหม่ได้ใน Cloudflare Environment Variable: ADMIN_PASSCODE)",
      close: "ปิด",
      launchDemoNotice: "คลิกปุ่มด้านล่างเพื่อเปิดระบบในแท็บใหม่",
      pinTooltip: "ปักหมุดรายการโปรด",
      roleAdmin: "ผู้ดูแลระบบ (Admin)",
      openAdminConsole: "จัดการเว็บไซต์ & พอร์ทัล (Admin)",
      adminConsoleTitle: "จัดการเว็บไซต์และพอร์ทัล (Admin Console)",
      adminConsoleSub: "เพิ่มรูปภาพ ข่าวสาร สไลด์หน้าแรก ลิงก์ระบบ และข้อมูลโรงเรียนลง school-db",
      adminDefaultWarn: "กำลังใช้รหัสผ่านเริ่มต้น (admin1234) — แนะนำให้ตั้งตัวแปร ADMIN_PASSCODE ใน Cloudflare Pages Settings",
      adminTabSlides: "สไลด์หน้าแรก",
      adminTabNews: "ข่าวและรูปปก",
      adminTabGallery: "คลังภาพกิจกรรม",
      adminTabServices: "ระบบและลิงก์",
      adminTabEvents: "ปฏิทินกิจกรรม",
      adminTabSettings: "ข้อมูลโรงเรียน & ธีม",
      adminSaved: "บันทึกข้อมูลลง school-db เรียบร้อยแล้ว",
      adminDeleted: "ลบข้อมูลเรียบร้อยแล้ว",
      weekdays: ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"],
    },
    en: {
      schoolName: "Watthanashuksa School",
      portalTagline: "Unified Education Services Portal",
      heroMotto: "Excellence in Knowledge, Virtue, and Innovation",
      semesterBadge: "Semester 1 / 2026",
      navHome: "Home",
      navAbout: "About",
      navNews: "News & Gallery",
      navStaff: "Staff",
      navTeachers: "Teacher Sites",
      navDocs: "Docs & ITA",
      navPortal: "Services Portal",
      navContact: "Contact",
      navConfig: "⚙️ Admin CMS",
      signIn: "Sign In",
      signOut: "Sign Out",
      switchAccount: "Switch Account",
      adminShortBtn: "⚙️ Admin CMS",
      eyebrowNews: "NEWS & UPDATES",
      latestNewsTitle: "Latest School News & Activities",
      viewAllNews: "All News & Gallery →",
      eyebrowPortal: "DIGITAL CAMPUS",
      portalTeaserTitle: "Online School Services",
      portalTeaserSub: "Access Academic Systems, Staff HR, Class Timetables, and Academic Calendar",
      openFullPortal: "Open Full Portal →",
      eyebrowGallery: "CAMPUS GALLERY",
      galleryPreviewTitle: "Campus Life & Photo Gallery",
      viewAllGallery: "View Full Gallery →",
      aboutTitle: "About Watthanashuksa School",
      newsPageTitle: "News, Announcements & Photo Gallery",
      newsPageSub: "Follow official updates and browse school activity albums",
      searchNewsPlaceholder: "Search news...",
      gallerySectionTitle: "School Photo Gallery",
      gallerySectionDesc: "Click any photo to enlarge",
      staffPageTitle: "Leadership & Faculty Directory",
      staffPageSub: "Teachers and administrators synced from school-db",
      staffDirectoryTitle: "Faculty & Staff",
      searchStaffPlaceholder: "Search teacher name / class...",
      teachersPageTitle: "Teacher Websites, Materials & Portfolios",
      teachersPageSub: "Browse subject websites, learning resources, and teacher portfolios",
      contactPageTitle: "Contact Us",
      contactPageSub: "Official contact details, campus map, and social channels",
      heroGreeting: "Welcome to School Portal",
      heroGreetingUser: "Hello, {name}",
      heroSubtitle: "Access learning platforms, grades, class schedules, and official school announcements in one place.",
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
      newsTitle: "All News & Announcements",
      newsDesc: "Latest updates from Academic Affairs and Student Life",
      newsUrgent: "Urgent",
      newsAcademic: "Academic",
      newsActivity: "Activity",
      guestTitle: "Not Signed In",
      guestDesc: "Sign in to view your profile summary and role-specific shortcuts",
      signInPortal: "Sign In to Portal",
      calendarTitle: "Academic Calendar",
      upcomingEvents: "Upcoming Schedule",
      selectedDayEvents: "Events on Selected Date",
      noEventsDay: "No scheduled events on this date.",
      todayScheduleTitle: "Daily Bell Schedule",
      todayBadge: "Today",
      footerMenu: "Navigation",
      footerSupport: "Support & Policy",
      footerCopy: "© 2026 Watthanashuksa School — Educational Technology Office",
      footerHelp: "Helpdesk",
      footerPrivacy: "Privacy Policy",
      footerContact: "Contact School",
      loginModalTitle: "Sign In to School Portal",
      loginUserLabel: "Account / ID",
      loginPassLabel: "Password",
      studentPassHint: "💡 Students: Birth date DDMMYYYY (BE), e.g. 07012560",
      orDivider: "Or sign in for Staff/Admin with Google",
      adminPassHint: "Default Admin passcode is admin1234 (configure ADMIN_PASSCODE in Cloudflare Environment Variables)",
      close: "Close",
      launchDemoNotice: "Click below to open this system in a new tab",
      pinTooltip: "Pin to favorites",
      roleAdmin: "Administrator (Admin)",
      openAdminConsole: "Website & Portal CMS (Admin)",
      adminConsoleTitle: "Website & Portal CMS (Admin Console)",
      adminConsoleSub: "Manage slides, news photos, gallery, service links, and school info in school-db",
      adminDefaultWarn: "Using default passcode (admin1234) — set ADMIN_PASSCODE in Cloudflare Pages Settings",
      adminTabSlides: "Hero Slides",
      adminTabNews: "News & Covers",
      adminTabGallery: "Photo Gallery",
      adminTabServices: "Services & Links",
      adminTabEvents: "Calendar Events",
      adminTabSettings: "School Info & Theme",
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

  const SERVICE_COLORS = ["#ca8a04", "#18181b", "#d97706", "#0f766e", "#059669", "#2563eb", "#dc2626", "#7c3aed", "#52525b"];

  let SITE_SETTINGS = {
    schoolNameTh: "โรงเรียนวัฒนศึกษา",
    schoolNameEn: "Watthanashuksa School",
    taglineTh: "ศูนย์รวมระบบบริการการศึกษา",
    taglineEn: "Unified Education Services Portal",
    semesterTh: "ภาคเรียนที่ 1 / 2569",
    semesterEn: "Semester 1 / 2026",
    primaryColor: "#eab308",
    accentColor: "#18181b",
    logoUrl: "https://drive.google.com/thumbnail?id=1I9gfOYHPcNMftZabvUzLgbctmOvkTbVt&sz=w500",
    heroMottoTh: "วิชาการเด่น เน้นคุณธรรม ก้าวล้ำเทคโนโลยี",
    heroMottoEn: "Excellence in Knowledge, Virtue, and Innovation",
    visionTh: "มุ่งพัฒนาผู้เรียนให้มีความเป็นเลิศทางวิชาการ มีคุณธรรมจริยธรรม และทักษะดิจิทัลที่ก้าวทันโลกยุคใหม่",
    visionEn: "To nurture students with academic excellence, strong ethics, and modern digital competencies.",
    missionTh: "1. จัดการเรียนรู้เชิงรุก (Active Learning) ที่ผู้เรียนเป็นศูนย์กลาง\n2. ส่งเสริมคุณธรรม จริยธรรม และจิตสาธารณะ\n3. พัฒนาระบบสารสนเทศและสิ่งแวดล้อมที่เอื้อต่อการเรียนรู้",
    missionEn: "1. Deliver student-centered Active Learning.\n2. Cultivate integrity and community spirit.\n3. Advance digital infrastructure for modern education.",
    historyTh: "โรงเรียนวัฒนศึกษามุ่งมั่นจัดการศึกษาที่มีคุณภาพ ผสานองค์ความรู้สมัยใหม่เข้ากับภูมิปัญญาไทย พร้อมนำระบบดิจิทัลมาเชื่อมโยงการดูแลนักเรียน ครู และผู้ปกครองอย่างใกล้ชิด",
    historyEn: "Watthanashuksa School is dedicated to quality education that blends modern innovation with strong values, connecting students, teachers, and parents seamlessly.",
    principalNameTh: "ผู้อำนวยการโรงเรียนวัฒนศึกษา",
    principalNameEn: "School Director",
    principalTitleTh: "ผู้อำนวยการสถานศึกษา",
    principalTitleEn: "Director of Watthanashuksa School",
    principalPhoto: "https://drive.google.com/thumbnail?id=1I9gfOYHPcNMftZabvUzLgbctmOvkTbVt&sz=w500",
    principalQuoteTh: "เราเชื่อว่าการศึกษาที่ดีคือการสร้างพื้นที่แห่งโอกาส ความสุข และการเติบโตอย่างรอบด้านให้กับนักเรียนทุกคน",
    principalQuoteEn: "We believe great education creates space for opportunity, joy, and holistic growth for every student.",
    statStudents: "850+",
    statTeachers: "65+",
    statAwards: "120+",
    statFounded: "2535",
    contactEmail: "info@watthanashuksa.ac.th",
    contactPhone: "02-123-4567",
    contactAddressTh: "โรงเรียนวัฒนศึกษา",
    contactAddressEn: "Watthanashuksa School",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3759.843820742765!2d99.73816306584577!3d19.54831759903775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30d771cba49caf01%3A0x459d8847386e58b4!2z4LmC4Lij4LiH4LmA4Lij4Li14Lii4LiZ4Lin4Lix4LiS4LiZ4Lio4Li24LiB4Lip4Liy!5e0!3m2!1sth!2sth!4v1797869162196!5m2!1sth!2sth",
    orgChartImage: "",
    facebookUrl: "https://facebook.com",
    lineUrl: "https://line.me",
    youtubeUrl: "https://youtube.com",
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
  };

  const DEFAULT_PROGRAMS = [
    { icon: "🌱", title: "ระดับปฐมวัย (อนุบาล 1–3)", desc: "ส่งเสริมพัฒนาการรอบด้าน 4 มิติ ผ่านการเล่นและการลงมือปฏิบัติจริงอย่างมีความสุข" },
    { icon: "📘", title: "ระดับประถมศึกษา (ป.1–ป.6)", desc: "ปูพื้นฐานภาษาไทย ภาษาอังกฤษ คณิตศาสตร์ วิทยาศาสตร์ และทักษะการใช้เทคโนโลยีดิจิทัล" },
    { icon: "🧪", title: "มัธยมศึกษาตอนต้น (ม.1–ม.3)", desc: "เรียนรู้เชิงรุก (Active Learning) ค้นหาความถนัด พัฒนาโครงงาน และทักษะการทำงานเป็นทีม" },
    { icon: "💻", title: "แผนการเรียนพิเศษ / เทคโนโลยี", desc: "มุ่งสู่ทักษะศตวรรษที่ 21 นวัตกรรม โค้ดดิ้ง และภาษาต่างประเทศ เพื่อต่อยอดสู่ระดับสูง" },
  ];

  const DEFAULT_AGENCIES = [
    { name: "กระทรวงศึกษาธิการ (ศธ.)", url: "https://www.moe.go.th", icon: "🏛️" },
    { name: "สช. (โรงเรียนเอกชน)", url: "https://opec.go.th", icon: "🏫" },
    { name: "สพฐ. (OBEC)", url: "https://www.obec.go.th", icon: "📚" },
    { name: "คุรุสภา", url: "https://www.ksp.or.th", icon: "🎓" },
    { name: "DLTV การศึกษาทางไกล", url: "https://www.dltv.ac.th", icon: "📺" },
    { name: "สทศ. (O-NET)", url: "https://www.niets.or.th", icon: "📝" },
  ];

  let SLIDES = [
    {
      id: "slide-1",
      imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=80",
      thTitle: "มุ่งสู่ความเป็นเลิศทางวิชาการและคุณธรรม",
      enTitle: "Empowering Learners for a Brighter Future",
      thSubtitle: "โรงเรียนวัฒนศึกษา — สถานศึกษาแห่งการเรียนรู้ยุคดิจิทัล เชื่อมโยงนักเรียน ครู และผู้ปกครองไว้ในที่เดียว",
      enSubtitle: "Watthanashuksa School — A modern learning community connecting students, teachers, and parents.",
      ctaLabelTh: "เข้าสู่ระบบบริการ",
      ctaLabelEn: "Open Portal",
      ctaTarget: "portal",
      isActive: 1,
    },
    {
      id: "slide-2",
      imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=80",
      thTitle: "นวัตกรรมการเรียนรู้สู่ศตวรรษที่ 21",
      enTitle: "21st Century Innovation & Learning",
      thSubtitle: "บูรณาการเทคโนโลยีสารสนเทศ ตารางเรียนออนไลน์ และระบบดูแลช่วยเหลือนักเรียนอย่างครบวงจร",
      enSubtitle: "Integrating smart campus systems, digital classrooms, and student care.",
      ctaLabelTh: "ดูข่าวและกิจกรรม",
      ctaLabelEn: "News & Gallery",
      ctaTarget: "news",
      isActive: 1,
    },
  ];

  let GALLERY = [
    {
      id: "gal-1",
      album: "วิชาการ",
      imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
      thCaption: "กิจกรรมโครงงานและทักษะการทำงานเป็นทีม",
      enCaption: "Student Collaborative Project Workshop",
      eventDate: "2026-12-10",
    },
    {
      id: "gal-2",
      album: "กิจกรรม",
      imageUrl: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80",
      thCaption: "บรรยากาศการจัดการเรียนรู้เชิงรุกในห้องเรียน",
      enCaption: "Active Learning Classroom Session",
      eventDate: "2026-12-05",
    },
    {
      id: "gal-3",
      album: "กีฬาและดนตรี",
      imageUrl: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80",
      thCaption: "กิจกรรมส่งเสริมสุขภาพและกีฬาภายในโรงเรียน",
      enCaption: "Annual School Sports & Athletics",
      eventDate: "2026-11-28",
    },
    {
      id: "gal-4",
      album: "เทคโนโลยี",
      imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
      thCaption: "ห้องปฏิบัติการคอมพิวเตอร์และนวัตกรรมดิจิทัล",
      enCaption: "Digital Technology & Coding Lab",
      eventDate: "2026-11-20",
    },
  ];

  let TEACHERS = [];
  let EXTRA_STAFF = [];
  let MENUS = [];
  let TEACHER_SITES = [];
  let DOCUMENTS = [
    { id: "doc-ita-o1", category: "ITA / ข้อมูลสาธารณะ", itaCode: "O1", title: "โครงสร้างและอำนาจหน้าที่ของสถานศึกษา", description: "เอกสารแสดงโครงสร้างการบริหารงานและอำนาจหน้าที่โรงเรียนวัฒนศึกษา", fileUrl: "https://drive.google.com", docDate: "2026-12-01" },
    { id: "doc-ita-o2", category: "ITA / ข้อมูลสาธารณะ", itaCode: "O2", title: "ข้อมูลผู้บริหารและช่องทางการติดต่อสถานศึกษา", description: "รายละเอียดผู้บริหาร เบอร์โทรศัพท์ อีเมล และแผนที่สถานศึกษา", fileUrl: "https://drive.google.com", docDate: "2026-12-01" },
    { id: "doc-cal-2569", category: "วิชาการ", itaCode: "", title: "ปฏิทินการศึกษา ประจำปีการศึกษา 2569 (PDF)", description: "กำหนดการเปิด-ปิดภาคเรียน วันสอบ และกิจกรรมสำคัญตลอดปีการศึกษา", fileUrl: "https://drive.google.com", docDate: "2026-11-15" },
    { id: "doc-handbook", category: "การรับสมัคร", itaCode: "", title: "ระเบียบการรับสมัครนักเรียนและคู่มือนักเรียน", description: "คุณสมบัติ เอกสารประกอบการสมัคร และแนวปฏิบัติสำหรับนักเรียนและผู้ปกครอง", fileUrl: "https://drive.google.com", docDate: "2026-12-10" },
  ];

  const QUICK_LINKS = [
    { id: "lms", icon: "book", th: "ระบบฐานข้อมูลกลาง", en: "Academic System" },
    { id: "hr-staff", icon: "users", th: "ระบบบุคลากร (HR)", en: "HR System" },
    { id: "timetable", icon: "calendar", th: "ตารางสอนออนไลน์", en: "Timetable" },
    { id: "grades", icon: "award", th: "ตรวจสอบผลการเรียน", en: "Grades" },
    { id: "library", icon: "library", th: "ห้องสมุดดิจิทัล", en: "Library" },
    { id: "helpdesk", icon: "lifeBuoy", th: "แจ้งซ่อม / IT Help", en: "IT Helpdesk" },
  ];

  let SERVICES = [
    {
      id: "lms",
      icon: "book",
      category: "academic",
      roles: ["student", "teacher"],
      thTitle: "ระบบฐานข้อมูลกลาง & วิชาการ",
      enTitle: "Central Academic System",
      thDesc: "เช็กชื่อเข้าเรียน ผลการเรียน ปพ.3 ชุมนุม และเยี่ยมบ้านนักเรียน",
      enDesc: "Attendance, grades, transcripts, clubs, and student home visits.",
      url: "https://lms.school.ac.th",
      color: "#ca8a04",
      sortOrder: 1,
      isActive: 1,
    },
    {
      id: "hr-staff",
      icon: "users",
      category: "admin",
      roles: ["teacher"],
      thTitle: "ระบบบุคลากร (HR System)",
      enTitle: "HR & Staff Portal",
      thDesc: "ลงเวลาปฏิบัติงาน ยื่นใบลาออนไลน์ จัดการพัสดุและครุภัณฑ์",
      enDesc: "Staff check-in, leave requests, and asset inventory management.",
      url: "https://hr.school.ac.th",
      color: "#18181b",
      sortOrder: 2,
      isActive: 1,
    },
    {
      id: "timetable",
      icon: "calendar",
      category: "academic",
      roles: ["student", "teacher", "parent"],
      thTitle: "ระบบจัดตารางสอนออนไลน์",
      enTitle: "Online Timetable System",
      thDesc: "ตรวจสอบตารางเรียน ตารางสอน และตารางสอนแทนแบบเรียลไทม์",
      enDesc: "View class timetables, teacher schedules, and substitution logs.",
      url: "https://schedule.school.ac.th",
      color: "#d97706",
      sortOrder: 3,
      isActive: 1,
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
      color: "#0f766e",
      sortOrder: 4,
      isActive: 1,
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
      color: "#059669",
      sortOrder: 5,
      isActive: 1,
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
      color: "#2563eb",
      sortOrder: 6,
      isActive: 1,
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
      color: "#52525b",
      sortOrder: 7,
      isActive: 1,
    },
  ];

  let ANNOUNCEMENTS = [
    {
      id: "ann-1",
      cat: "urgent",
      thDate: "21 ธ.ค. 2569",
      enDate: "21 Dec 2026",
      thTitle: "เปิดรับสมัครนักเรียนใหม่ ประจำปีการศึกษา 2570",
      enTitle: "New Student Admissions Open — Academic Year 2027",
      thSummary: "เปิดรับสมัครระดับชั้นอนุบาล ประถมศึกษา และมัธยมศึกษา พร้อมทุนส่งเสริมความสามารถพิเศษ",
      enSummary: "Admissions open for Kindergarten, Primary, and Secondary levels with talent scholarships.",
      thBody: "โรงเรียนวัฒนศึกษาเปิดรับสมัครนักเรียนใหม่ประจำปีการศึกษา 2570 สามารถติดต่อสอบถามได้ที่ห้องธุรการ หรือติดตามรายละเอียดกำหนดการสอบคัดเลือกผ่านเว็บไซต์โรงเรียน",
      enBody: "Watthanashuksa School welcomes applications for Academic Year 2027. Visit the Admissions Office or check the portal calendar for exam dates.",
      coverImage: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=80",
      gallery: ["https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80"],
    },
    {
      id: "ann-2",
      cat: "academic",
      thDate: "18 ธ.ค. 2569",
      enDate: "18 Dec 2026",
      thTitle: "สัปดาห์วิชาการและนิทรรศการโครงงานนวัตกรรมนักเรียน",
      enTitle: "Academic Week & Student Innovation Exhibition",
      thSummary: "ชมผลงานโครงงานวิทยาศาสตร์ คอมพิวเตอร์ และศิลปะสร้างสรรค์ของนักเรียนทุกระดับชั้น",
      enSummary: "Explore science, coding, and creative arts projects by students across all grades.",
      thBody: "กลุ่มสาระการเรียนรู้ร่วมจัดงานสัปดาห์วิชาการ เปิดเวทีให้นักเรียนนำเสนอโครงงานนวัตกรรมและทักษะการสื่อสาร พร้อมเชิญผู้ปกครองร่วมชมผลงาน",
      enBody: "Join our annual Academic Week featuring student-led science and innovation booths, creative showcases, and open classrooms.",
      coverImage: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80",
      gallery: ["https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80"],
    },
    {
      id: "ann-3",
      cat: "activity",
      thDate: "14 ธ.ค. 2569",
      enDate: "14 Dec 2026",
      thTitle: "กิจกรรมกีฬาสีสัมพันธ์และวันผู้ปกครองพบครู",
      enTitle: "Annual Sports Day & Parent-Teacher Open House",
      thSummary: "รวมภาพบรรยากาศขบวนพาเหรด การแข่งขันกีฬา และกิจกรรมพบปะครูที่ปรึกษา",
      enSummary: "Highlights from the Sports Day parade, athletics competitions, and parent consultations.",
      thBody: "โรงเรียนวัฒนศึกษาจัดกิจกรรมกีฬาสีสัมพันธ์เพื่อส่งเสริมความสามัคคี น้ำใจนักกีฬา และเปิดโอกาสให้ผู้ปกครองพบครูที่ปรึกษาเพื่อร่วมพัฒนาผู้เรียน",
      enBody: "Our school hosted the Annual Sports Day to promote teamwork and healthy living alongside Parent-Teacher homeroom meetings.",
      coverImage: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1000&q=80",
      gallery: [],
    },
  ];

  const DEMO_USERS = {
    student: { role: "student", avatar: "ST", thName: "นักเรียน", enName: "Student", thSub: "school-db", enSub: "school-db", stats: [] },
    teacher: { role: "teacher", avatar: "TC", thName: "ครู/บุคลากร", enName: "Teacher", thSub: "school-db", enSub: "school-db", stats: [] },
    parent: { role: "parent", avatar: "PR", thName: "ผู้ปกครอง", enName: "Parent", thSub: "school-db", enSub: "school-db", stats: [] },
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

  const today = new Date();
  function offsetDateStr(days) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + days);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  let CALENDAR_EVENTS = [
    { date: offsetDateStr(1), time: "09:00 - 11:30", th: "ประชุมหัวหน้าชั้นเรียนและสภานักเรียน", en: "Student Council Meeting" },
    { date: offsetDateStr(4), time: "08:30 - 15:00", th: "วันเปิดบ้านวิชาการ (Academic Open House)", en: "Academic Open House Day" },
    { date: offsetDateStr(7), time: "ตลอดวัน / All Day", th: "กำหนดส่งบทคัดย่อโครงงานวิทยาศาสตร์", en: "Science Project Deadline" },
  ];

  const VALID_PAGES = ["home", "about", "news", "staff", "teachers", "docs", "portal", "contact"];
  function getPageFromLocation() {
    const hash = (window.location.hash || "").replace(/^#/, "").trim().toLowerCase();
    if (hash && VALID_PAGES.includes(hash)) return hash;
    const path = (window.location.pathname || "/").replace(/^\/+|\/+$/g, "").toLowerCase();
    if (!path || path === "index.html") return "home";
    return VALID_PAGES.includes(path) ? path : "home";
  }

  const state = {
    page: getPageFromLocation(),
    lang: localStorage.getItem("portal_lang") || "th",
    theme: localStorage.getItem("portal_theme") || "light",
    slideIdx: 0,
    slideTimer: null,
    roleFilter: "all",
    categoryFilter: "all",
    newsFilter: "all",
    newsSearch: "",
    galleryAlbum: "all",
    docCategory: "all",
    docSearch: "",
    staffSearch: "",
    teacherSiteDept: "all",
    teacherSiteSearch: "",
    searchQuery: "",
    pinned: JSON.parse(localStorage.getItem("portal_pinned") || '["lms","hr-staff","timetable"]'),
    user: JSON.parse(localStorage.getItem("portal_user") || "null"),
    adminToken: localStorage.getItem("portal_admin_token") || "",
    usingDefaultPasscode: false,
    adminTab: "slides",
    editingSlideId: null,
    editingServiceId: null,
    editingNewsId: null,
    editingGalleryId: null,
    lightboxItems: [],
    lightboxIdx: 0,
    calYear: today.getFullYear(),
    calMonth: today.getMonth(),
    selectedDate: null,
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function t(key) {
    return I18N[state.lang][key] || key;
  }

  function escapeHtml(str) {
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

  // Navigation (Clean URLs without #)
  function navigateTo(page, options = {}) {
    if (!VALID_PAGES.includes(page)) page = "home";
    state.page = page;
    const targetPath = page === "home" ? "/" : `/${page}`;
    const currentPath = (window.location.pathname || "/").replace(/\/+$/, "") || "/";
    if (currentPath !== targetPath || window.location.hash) {
      if (options.replace) {
        history.replaceState({ page }, "", targetPath);
      } else {
        history.pushState({ page }, "", targetPath);
      }
    }
    $$(".page-view").forEach((sec) => sec.classList.toggle("hidden", sec.id !== `view-${page}`));
    $$("[data-nav]").forEach((el) => {
      if (el.classList.contains("nav-link") || el.classList.contains("mobile-nav-link")) {
        el.classList.toggle("active", el.dataset.nav === page);
      }
    });
    $("#mobileNavDrawer")?.classList.add("hidden");
    $("#accountDropdown")?.classList.add("hidden");
    if (!options.skipScroll) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function applySiteSettings() {
    I18N.th.schoolName = SITE_SETTINGS.schoolNameTh || I18N.th.schoolName;
    I18N.en.schoolName = SITE_SETTINGS.schoolNameEn || I18N.en.schoolName;
    I18N.th.portalTagline = SITE_SETTINGS.taglineTh || I18N.th.portalTagline;
    I18N.en.portalTagline = SITE_SETTINGS.taglineEn || I18N.en.portalTagline;
    I18N.th.semesterBadge = SITE_SETTINGS.semesterTh || I18N.th.semesterBadge;
    I18N.en.semesterBadge = SITE_SETTINGS.semesterEn || I18N.en.semesterBadge;
    I18N.th.heroMotto = SITE_SETTINGS.heroMottoTh || I18N.th.heroMotto;
    I18N.en.heroMotto = SITE_SETTINGS.heroMottoEn || I18N.en.heroMotto;
    I18N.th.aboutTitle = `เกี่ยวกับ ${I18N.th.schoolName}`;
    I18N.en.aboutTitle = `About ${I18N.en.schoolName}`;
    I18N.th.footerCopy = `© 2569 ${I18N.th.schoolName} — งานเทคโนโลยีสารสนเทศเพื่อการศึกษา`;
    I18N.en.footerCopy = `© 2026 ${I18N.en.schoolName} — Educational Technology Office`;

    const root = document.documentElement;
    if (SITE_SETTINGS.primaryColor) {
      root.style.setProperty("--primary", SITE_SETTINGS.primaryColor);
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

    document.title = `${state.lang === "th" ? SITE_SETTINGS.schoolNameTh : SITE_SETTINGS.schoolNameEn} — เว็บไซต์และพอร์ทัล`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && SITE_SETTINGS.seoDescription) metaDesc.setAttribute("content", SITE_SETTINGS.seoDescription);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", document.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && SITE_SETTINGS.seoDescription) ogDesc.setAttribute("content", SITE_SETTINGS.seoDescription);
    const ogImg = document.querySelector('meta[property="og:image"]');
    if (ogImg && (SITE_SETTINGS.seoImage || SITE_SETTINGS.logoUrl)) {
      ogImg.setAttribute("content", SITE_SETTINGS.seoImage || SITE_SETTINGS.logoUrl);
    }
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("portal_theme", state.theme);
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    localStorage.setItem("portal_lang", state.lang);

    $$(".lang-btn").forEach((btn) => btn.classList.toggle("active", btn.dataset.lang === state.lang));
    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (I18N[state.lang][key]) el.textContent = I18N[state.lang][key];
    });
    $$("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (I18N[state.lang][key]) el.placeholder = I18N[state.lang][key];
    });
    renderAll();
  }

  function formatDateHeader() {
    const locale = state.lang === "th" ? "th-TH" : "en-US";
    const text = today.toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "short", year: "numeric" });
    if ($("#liveDate")) $("#liveDate").textContent = text;
    if ($("#portalLiveDate")) $("#portalLiveDate").textContent = text;
  }

  // ==================== HOME PAGE ====================
  function renderHomeSlider() {
    const activeSlides = SLIDES.filter((s) => s.isActive !== 0);
    const list = activeSlides.length > 0 ? activeSlides : SLIDES;
    if (state.slideIdx >= list.length) state.slideIdx = 0;

    $("#homeSlider").innerHTML = list
      .map(
        (s, i) => `
      <div class="hero-slide ${i === state.slideIdx ? "active" : ""}" style="background-image:url('${escapeHtml(s.imageUrl)}')">
        <div class="container">
          <div class="hero-slide-content">
            <span class="hero-slide-pill">${escapeHtml(state.lang === "th" ? SITE_SETTINGS.schoolNameTh : SITE_SETTINGS.schoolNameEn)}</span>
            <h1 class="hero-slide-title">${escapeHtml(state.lang === "th" ? s.thTitle : s.enTitle)}</h1>
            <p class="hero-slide-sub">${escapeHtml(state.lang === "th" ? s.thSubtitle : s.enSubtitle)}</p>
            <div class="hero-slide-actions">
              <button type="button" class="btn btn-primary" data-nav="${escapeHtml(s.ctaTarget || "portal")}">
                ${escapeHtml(state.lang === "th" ? s.ctaLabelTh : s.ctaLabelEn)} →
              </button>
              <button type="button" class="btn btn-secondary" data-open-admission="1">
                📝 ${state.lang === "th" ? "สมัครเรียนออนไลน์" : "Online Admissions"}
              </button>
            </div>
          </div>
        </div>
      </div>`
      )
      .join("");

    $("#slideDots").innerHTML = list
      .map((_, i) => `<button type="button" class="slider-dot ${i === state.slideIdx ? "active" : ""}" data-slide-dot="${i}" aria-label="Slide ${i + 1}"></button>`)
      .join("");
  }

  function startSlideAutoPlay() {
    if (state.slideTimer) clearInterval(state.slideTimer);
    state.slideTimer = setInterval(() => {
      const count = SLIDES.filter((s) => s.isActive !== 0).length || SLIDES.length;
      if (count > 1 && state.page === "home") {
        state.slideIdx = (state.slideIdx + 1) % count;
        renderHomeSlider();
      }
    }, 6000);
  }

  function newsCardHTML(a) {
    const tagKey = a.cat === "urgent" ? "newsUrgent" : a.cat === "academic" ? "newsAcademic" : "newsActivity";
    const coverHtml = a.coverImage
      ? `<img src="${escapeHtml(a.coverImage)}" alt="${escapeHtml(state.lang === "th" ? a.thTitle : a.enTitle)}" loading="lazy" />`
      : `<div class="news-card-cover-placeholder">${escapeHtml(state.lang === "th" ? SITE_SETTINGS.schoolNameTh : SITE_SETTINGS.schoolNameEn)}</div>`;

    return `
      <article class="news-card" data-news-id="${escapeHtml(a.id)}" tabindex="0">
        <div class="news-card-cover">${coverHtml}</div>
        <div class="news-card-body">
          <div class="news-meta">
            <span class="news-tag ${a.cat}">${t(tagKey)}</span>
            <span class="news-date">${escapeHtml(state.lang === "th" ? a.thDate : a.enDate)}</span>
          </div>
          <h3 class="news-card-title">${escapeHtml(state.lang === "th" ? a.thTitle : a.enTitle)}</h3>
          <p class="news-card-summary">${escapeHtml(state.lang === "th" ? a.thSummary : a.enSummary)}</p>
        </div>
      </article>
    `;
  }

  function galleryCardHTML(g, listName, idx) {
    return `
      <div class="gallery-item" data-lightbox-list="${listName}" data-lightbox-idx="${idx}" tabindex="0">
        <img src="${escapeHtml(g.imageUrl)}" alt="${escapeHtml(state.lang === "th" ? g.thCaption : g.enCaption)}" loading="lazy" />
        <div class="gallery-overlay">
          <span class="gallery-album-tag">${escapeHtml(g.album || "กิจกรรม")}</span>
          <div class="gallery-caption">${escapeHtml(state.lang === "th" ? g.thCaption : g.enCaption)}</div>
        </div>
      </div>
    `;
  }

  function renderNewsTicker() {
    const bar = $("#newsTickerBar");
    const track = $("#newsTickerTrack");
    if (!bar || !track) return;

    if (String(SITE_SETTINGS.tickerEnabled) === "0") {
      bar.classList.add("hidden");
      return;
    }

    const customText = String(SITE_SETTINGS.tickerText || "").trim();
    let itemsHtml = "";
    if (customText) {
      const parts = customText.split(/\s*\|\s*|\n+/).filter(Boolean);
      itemsHtml = parts
        .map((txt) => `<span class="ticker-item"><span class="ticker-dot"></span>${escapeHtml(txt)}</span>`)
        .join("");
    } else {
      const topNews = ANNOUNCEMENTS.slice(0, 4);
      if (topNews.length === 0) {
        bar.classList.add("hidden");
        return;
      }
      itemsHtml = topNews
        .map(
          (a) =>
            `<span class="ticker-item" data-news-id="${escapeHtml(a.id)}"><span class="ticker-dot"></span>${escapeHtml(
              state.lang === "th" ? a.thTitle : a.enTitle
            )}</span>`
        )
        .join("");
    }

    // Duplicate once for seamless infinite scroll
    track.innerHTML = itemsHtml + itemsHtml;
    bar.classList.remove("hidden");
  }

  function renderHomePage() {
    renderHomeSlider();
    renderNewsTicker();

    const stats = [
      { val: SITE_SETTINGS.statStudents, th: "นักเรียน", en: "Students" },
      { val: SITE_SETTINGS.statTeachers, th: "บุคลากรและครู", en: "Faculty & Staff" },
      { val: SITE_SETTINGS.statAwards, th: "รางวัลและความสำเร็จ", en: "Awards & Honors" },
      { val: SITE_SETTINGS.statFounded, th: "ปีที่ก่อตั้ง (พ.ศ.)", en: "Established (BE)" },
    ];
    $("#homeStatsBar").innerHTML = stats
      .map(
        (s) => `
      <div class="stat-ribbon-card">
        <div class="stat-ribbon-val">${escapeHtml(s.val)}</div>
        <div class="stat-ribbon-label">${state.lang === "th" ? s.th : s.en}</div>
      </div>`
      )
      .join("");

    $("#homePrincipalCard").innerHTML = `
      <div class="director-photo">
        <img src="${escapeHtml(SITE_SETTINGS.principalPhoto || SITE_SETTINGS.logoUrl)}" alt="Director" />
      </div>
      <div>
        <span class="section-eyebrow">${state.lang === "th" ? "สารจากผู้บริหาร" : "DIRECTOR'S MESSAGE"}</span>
        <p class="director-quote">“${escapeHtml(state.lang === "th" ? SITE_SETTINGS.principalQuoteTh : SITE_SETTINGS.principalQuoteEn)}”</p>
        <div class="director-name">${escapeHtml(state.lang === "th" ? SITE_SETTINGS.principalNameTh : SITE_SETTINGS.principalNameEn)}</div>
        <div class="director-role">${escapeHtml(state.lang === "th" ? SITE_SETTINGS.principalTitleTh : SITE_SETTINGS.principalTitleEn)}</div>
      </div>
    `;

    // Latest News — Magazine layout (1 featured lead + up to 3 compact side cards)
    const latest = ANNOUNCEMENTS.slice(0, 4);
    if (latest.length === 0) {
      $("#homeLatestNews").innerHTML = `<p class="panel-desc">${state.lang === "th" ? "ยังไม่มีข่าวประชาสัมพันธ์" : "No announcements yet."}</p>`;
    } else {
      const lead = latest[0];
      const sideItems = latest.slice(1);
      const leadTagKey = lead.cat === "urgent" ? "newsUrgent" : lead.cat === "academic" ? "newsAcademic" : "newsActivity";
      const leadCover = lead.coverImage
        ? `<img src="${escapeHtml(lead.coverImage)}" alt="${escapeHtml(state.lang === "th" ? lead.thTitle : lead.enTitle)}" loading="lazy" />`
        : `<div class="news-card-cover-placeholder">${escapeHtml(state.lang === "th" ? SITE_SETTINGS.schoolNameTh : SITE_SETTINGS.schoolNameEn)}</div>`;

      const leadHtml = `
        <article class="news-mag-lead" data-news-id="${escapeHtml(lead.id)}" tabindex="0">
          <div class="news-card-cover">${leadCover}</div>
          <div class="news-card-body">
            <div class="news-meta">
              <span class="news-tag ${lead.cat}">${t(leadTagKey)}</span>
              <span class="news-date">${escapeHtml(state.lang === "th" ? lead.thDate : lead.enDate)}</span>
            </div>
            <h3 class="news-card-title">${escapeHtml(state.lang === "th" ? lead.thTitle : lead.enTitle)}</h3>
            <p class="news-card-summary">${escapeHtml(state.lang === "th" ? lead.thSummary : lead.enSummary)}</p>
          </div>
        </article>
      `;

      const sideHtml = sideItems
        .map((a) => {
          const tagKey = a.cat === "urgent" ? "newsUrgent" : a.cat === "academic" ? "newsAcademic" : "newsActivity";
          const thumb = a.coverImage
            ? `<img src="${escapeHtml(a.coverImage)}" alt="${escapeHtml(state.lang === "th" ? a.thTitle : a.enTitle)}" loading="lazy" />`
            : `<div class="news-card-cover-placeholder" style="font-size:0.7rem">${escapeHtml(state.lang === "th" ? "ข่าว" : "NEWS")}</div>`;
          return `
            <article class="news-mag-side" data-news-id="${escapeHtml(a.id)}" tabindex="0">
              <div class="news-mag-side-cover">${thumb}</div>
              <div class="news-mag-side-body">
                <div class="news-meta">
                  <span class="news-tag ${a.cat}">${t(tagKey)}</span>
                  <span class="news-date">${escapeHtml(state.lang === "th" ? a.thDate : a.enDate)}</span>
                </div>
                <h3 class="news-mag-side-title">${escapeHtml(state.lang === "th" ? a.thTitle : a.enTitle)}</h3>
                <p class="news-mag-side-sum">${escapeHtml(state.lang === "th" ? a.thSummary : a.enSummary)}</p>
              </div>
            </article>
          `;
        })
        .join("");

      $("#homeLatestNews").innerHTML = sideItems.length > 0 ? `${leadHtml}<div class="news-mag-side-col">${sideHtml}</div>` : leadHtml;
    }

    $("#homeQuickServices").innerHTML = SERVICES.filter((s) => s.isActive !== 0)
      .slice(0, 4)
      .map(serviceCardHTML)
      .join("");

    // Bento Gallery Preview (up to 5 photos; first item spans 2x2)
    const homeGal = GALLERY.slice(0, 5);
    $("#homeGalleryPreview").innerHTML = homeGal.map((g, idx) => galleryCardHTML(g, "home", idx)).join("");

    // Curriculum / Programs Grid
    const progGrid = $("#homeProgramsGrid");
    if (progGrid) {
      const rawProg = String(SITE_SETTINGS.programsJson || "").trim();
      const programs = rawProg
        ? rawProg
            .split(/\r?\n/)
            .map((line) => line.split("|").map((p) => p.trim()))
            .filter((parts) => parts.length >= 2 && parts[1])
            .map((parts) => ({ icon: parts[0] || "📘", title: parts[1], desc: parts[2] || "" }))
        : DEFAULT_PROGRAMS;
      progGrid.innerHTML = programs
        .map(
          (p) => `
          <article class="program-card">
            <div class="program-icon">${escapeHtml(p.icon)}</div>
            <h3 class="program-title">${escapeHtml(p.title)}</h3>
            <p class="program-desc">${escapeHtml(p.desc)}</p>
          </article>`
        )
        .join("");
    }

    // Admissions CTA Banner
    const admBanner = $("#homeAdmissionBanner");
    if (admBanner) {
      const enabled = String(SITE_SETTINGS.admissionsBannerEnabled) !== "0";
      admBanner.classList.toggle("hidden", !enabled);
      if (enabled) {
        if ($("#admBannerTitle") && SITE_SETTINGS.admissionsBannerTitle) {
          $("#admBannerTitle").textContent = SITE_SETTINGS.admissionsBannerTitle;
        }
        if ($("#admBannerSub") && SITE_SETTINGS.admissionsBannerSub) {
          $("#admBannerSub").textContent = SITE_SETTINGS.admissionsBannerSub;
        }
      }
    }

    // Dynamic Related Agencies Strip
    const agenciesList = $("#agenciesList");
    if (agenciesList) {
      const rawAg = String(SITE_SETTINGS.agenciesJson || "").trim();
      const agencies = rawAg
        ? rawAg
            .split(/\r?\n/)
            .map((line) => line.split("|").map((p) => p.trim()))
            .filter((parts) => parts.length >= 2 && parts[0] && parts[1])
            .map((parts) => ({ name: parts[0], url: parts[1], icon: parts[2] || "🔗" }))
        : DEFAULT_AGENCIES;
      agenciesList.innerHTML = agencies
        .map(
          (ag) => `
          <a href="${escapeHtml(ag.url)}" target="_blank" rel="noopener noreferrer" class="agency-pill">
            <span class="agency-icon">${escapeHtml(ag.icon)}</span>
            <span>${escapeHtml(ag.name)}</span>
          </a>`
        )
        .join("");
    }

    // Sync Quick Contact FAB links
    const fabLine = $("#fabLineLink");
    if (fabLine && SITE_SETTINGS.lineUrl) fabLine.href = SITE_SETTINGS.lineUrl;
    const fabPhone = $("#fabPhoneLink");
    if (fabPhone && SITE_SETTINGS.contactPhone) {
      fabPhone.href = `tel:${String(SITE_SETTINGS.contactPhone).replace(/[^0-9+]/g, "")}`;
    }
  }

  function renderOrgChartBlock() {
    const imgUrl = SITE_SETTINGS.orgChartImage;
    const leaders = TEACHERS.filter((tc) => {
      const r = String(tc.role || "").toLowerCase();
      return r.includes("director") || r.includes("ผู้อำนวยการ") || r.includes("รอง") || r.includes("admin");
    });
    const board = EXTRA_STAFF.filter((x) => x.groupName.includes("คณะกรรมการ") || x.groupName.includes("ที่ปรึกษา"));

    return `
      <div class="panel org-chart-panel" style="margin-top:24px">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">${state.lang === "th" ? "แผนผังโครงสร้างองค์กร (Organization Chart)" : "Organization Chart"}</h2>
            <p class="panel-desc">${state.lang === "th" ? "โครงสร้างการบริหารงานสถานศึกษาและคณะกรรมการ" : "School governance and leadership structure"}</p>
          </div>
        </div>
        ${
          imgUrl
            ? `<div class="org-chart-img-wrap">
                 <img src="${escapeHtml(imgUrl)}" alt="Organization Chart" class="org-chart-img" data-org-zoom="1" />
               </div>`
            : ""
        }
        <div class="org-tree">
          <div class="org-tier">
            <div class="org-node org-node-top">
              <div class="org-node-role">${escapeHtml(state.lang === "th" ? SITE_SETTINGS.principalTitleTh : SITE_SETTINGS.principalTitleEn)}</div>
              <div class="org-node-name">${escapeHtml(state.lang === "th" ? SITE_SETTINGS.principalNameTh : SITE_SETTINGS.principalNameEn)}</div>
            </div>
          </div>
          ${
            leaders.length > 0 || board.length > 0
              ? `<div class="org-connector"></div>
                 <div class="org-tier">
                   ${leaders
                     .slice(0, 4)
                     .map(
                       (l) => `
                     <div class="org-node">
                       <div class="org-node-role">${escapeHtml(l.role)}</div>
                       <div class="org-node-name">${escapeHtml(l.name)}</div>
                     </div>`
                     )
                     .join("")}
                   ${board
                     .slice(0, 4)
                     .map(
                       (b) => `
                     <div class="org-node org-node-board">
                       <div class="org-node-role">${escapeHtml(b.position)}</div>
                       <div class="org-node-name">${escapeHtml(b.name)}</div>
                     </div>`
                     )
                     .join("")}
                 </div>`
              : ""
          }
          <div class="org-connector"></div>
          <div class="org-tier">
            <div class="org-node org-node-dept">
              <div class="org-node-role">${state.lang === "th" ? "คณะครูและบุคลากร" : "Faculty & Staff"}</div>
              <div class="org-node-name">${TEACHERS.length} ${state.lang === "th" ? "ท่าน" : "Members"}</div>
            </div>
            ${
              EXTRA_STAFF.length > 0
                ? `<div class="org-node org-node-dept">
                     <div class="org-node-role">${state.lang === "th" ? "คณะกรรมการ & บุคลากรภายนอก" : "Board & External"}</div>
                     <div class="org-node-name">${EXTRA_STAFF.length} ${state.lang === "th" ? "ท่าน" : "Members"}</div>
                   </div>`
                : ""
            }
          </div>
        </div>
      </div>
    `;
  }

  // ==================== ABOUT PAGE ====================
  function renderAboutPage() {
    $("#aboutContent").innerHTML = `
      <div class="about-grid">
        <article class="about-card">
          <h3>${state.lang === "th" ? "ประวัติความเป็นมา" : "School History"}</h3>
          <p>${escapeHtml(state.lang === "th" ? SITE_SETTINGS.historyTh : SITE_SETTINGS.historyEn)}</p>
        </article>
        <article class="about-card">
          <h3>${state.lang === "th" ? "วิสัยทัศน์ (Vision)" : "Vision"}</h3>
          <p>${escapeHtml(state.lang === "th" ? SITE_SETTINGS.visionTh : SITE_SETTINGS.visionEn)}</p>
        </article>
        <article class="about-card">
          <h3>${state.lang === "th" ? "พันธกิจ (Mission)" : "Mission"}</h3>
          <p>${escapeHtml(state.lang === "th" ? SITE_SETTINGS.missionTh : SITE_SETTINGS.missionEn)}</p>
        </article>
      </div>
      <div class="director-card">
        <div class="director-photo">
          <img src="${escapeHtml(SITE_SETTINGS.principalPhoto || SITE_SETTINGS.logoUrl)}" alt="Director" />
        </div>
        <div>
          <span class="section-eyebrow">${state.lang === "th" ? "ผู้บริหารสถานศึกษา" : "LEADERSHIP"}</span>
          <p class="director-quote">“${escapeHtml(state.lang === "th" ? SITE_SETTINGS.principalQuoteTh : SITE_SETTINGS.principalQuoteEn)}”</p>
          <div class="director-name">${escapeHtml(state.lang === "th" ? SITE_SETTINGS.principalNameTh : SITE_SETTINGS.principalNameEn)}</div>
          <div class="director-role">${escapeHtml(state.lang === "th" ? SITE_SETTINGS.principalTitleTh : SITE_SETTINGS.principalTitleEn)}</div>
        </div>
      </div>
      ${renderOrgChartBlock()}
    `;
  }

  // ==================== NEWS & GALLERY PAGE ====================
  function getFilteredGallery() {
    return state.galleryAlbum === "all" ? GALLERY : GALLERY.filter((g) => g.album === state.galleryAlbum);
  }

  function renderNewsPage() {
    const q = state.newsSearch.trim().toLowerCase();
    const filteredNews = ANNOUNCEMENTS.filter((a) => {
      const matchCat = state.newsFilter === "all" || a.cat === state.newsFilter;
      const matchQ =
        !q ||
        a.thTitle.toLowerCase().includes(q) ||
        a.enTitle.toLowerCase().includes(q) ||
        a.thSummary.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
    $("#newsCardsGrid").innerHTML = filteredNews.map(newsCardHTML).join("") || `<p class="panel-desc">${t("noServicesFound")}</p>`;

    const albums = ["all", ...new Set(GALLERY.map((g) => g.album).filter(Boolean))];
    $("#galleryAlbums").innerHTML = albums
      .map(
        (alb) =>
          `<button type="button" class="chip ${state.galleryAlbum === alb ? "active" : ""}" data-album="${escapeHtml(alb)}">${
            alb === "all" ? t("catAll") : escapeHtml(alb)
          }</button>`
      )
      .join("");

    const gal = getFilteredGallery();
    $("#galleryGrid").innerHTML = gal.map((g, idx) => galleryCardHTML(g, "page", idx)).join("");
  }

  // ==================== STAFF PAGE ====================
  function renderStaffPage() {
    const q = state.staffSearch.trim().toLowerCase();
    const list = TEACHERS.filter(
      (tc) =>
        !q ||
        tc.name.toLowerCase().includes(q) ||
        tc.role.toLowerCase().includes(q) ||
        (tc.assignedClass || "").toLowerCase().includes(q)
    );
    const extList = EXTRA_STAFF.filter(
      (ex) =>
        !q ||
        ex.name.toLowerCase().includes(q) ||
        ex.position.toLowerCase().includes(q) ||
        ex.groupName.toLowerCase().includes(q) ||
        (ex.department || "").toLowerCase().includes(q)
    );

    $("#staffCountDesc").textContent =
      state.lang === "th"
        ? `บุคลากรในระบบ ${list.length} ท่าน • บุคลากรเพิ่มเติม/คณะกรรมการ ${extList.length} ท่าน`
        : `${list.length} Faculty/Staff • ${extList.length} Board/External`;

    const teacherCards =
      list.length === 0
        ? `<p class="panel-desc">${
            TEACHERS.length === 0
              ? state.lang === "th"
                ? "ข้อมูลบุคลากรจะโหลดจากตาราง Teachers ใน school-db โดยอัตโนมัติเมื่อเปิดผ่าน Cloudflare"
                : "Staff directory syncs automatically from the Teachers table in school-db."
              : t("noServicesFound")
          }</p>`
        : list
            .map((tc) => {
              const initials = (tc.name || "TC").slice(0, 2);
              return `
              <article class="staff-card">
                <div class="staff-avatar">
                  ${
                    tc.pic
                      ? `<img src="${escapeHtml(tc.pic)}" alt="${escapeHtml(tc.name)}" loading="lazy" onerror="this.parentElement.textContent='${escapeHtml(initials)}'" />`
                      : escapeHtml(initials)
                  }
                </div>
                <h3 class="staff-name">${escapeHtml(tc.name)}</h3>
                <span class="staff-role">${escapeHtml(tc.role || "Teacher")}</span>
                <div class="staff-class">${
                  tc.assignedClass && tc.assignedClass !== "-"
                    ? `${state.lang === "th" ? "ที่ปรึกษา" : "Advisor"}: ${escapeHtml(tc.assignedClass)}`
                    : escapeHtml(tc.id)
                }</div>
              </article>`;
            })
            .join("");

    const extraSection =
      extList.length > 0
        ? `<div style="margin-top:28px;padding-top:22px;border-top:1px dashed var(--border)">
             <h3 class="panel-title" style="margin-bottom:14px">${state.lang === "th" ? "คณะกรรมการสถานศึกษาและบุคลากรเพิ่มเติม" : "School Board & External Staff"}</h3>
             <div class="staff-grid">
               ${extList
                 .map((ex) => {
                   const initials = (ex.name || "EX").slice(0, 2);
                   return `
                   <article class="staff-card">
                     <div class="staff-avatar">
                       ${
                         ex.pic
                           ? `<img src="${escapeHtml(ex.pic)}" alt="${escapeHtml(ex.name)}" loading="lazy" onerror="this.parentElement.textContent='${escapeHtml(initials)}'" />`
                           : escapeHtml(initials)
                       }
                     </div>
                     <h3 class="staff-name">${escapeHtml(ex.name)}</h3>
                     <span class="staff-role">${escapeHtml(ex.position)}</span>
                     <div class="staff-class">${escapeHtml(ex.groupName)}${ex.department ? ` • ${escapeHtml(ex.department)}` : ""}</div>
                   </article>`;
                 })
                 .join("")}
             </div>
           </div>`
        : "";

    const gridEl = $("#staffGrid");
    gridEl.innerHTML = teacherCards;

    let extraContainer = $("#staffExtraWrap");
    if (!extraContainer) {
      extraContainer = document.createElement("div");
      extraContainer.id = "staffExtraWrap";
      gridEl.parentElement.appendChild(extraContainer);
    }
    extraContainer.innerHTML = extraSection + renderOrgChartBlock();
  }

  function normalizeMapEmbedUrl(raw) {
    if (!raw) return "";
    let str = String(raw).trim();
    const iframeMatch = str.match(/src=["']([^"']+)["']/i);
    if (iframeMatch && iframeMatch[1]) str = iframeMatch[1];
    if (str.includes("/maps/embed") || str.includes("output=embed")) return str;
    const pinMatch = str.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
    if (pinMatch) return `https://maps.google.com/maps?q=${pinMatch[1]},${pinMatch[2]}&z=17&output=embed`;
    const atMatch = str.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (atMatch) return `https://maps.google.com/maps?q=${atMatch[1]},${atMatch[2]}&z=17&output=embed`;
    return str;
  }

  // ==================== DOCUMENTS & ITA PAGE ====================
  function renderDocsPage() {
    const cats = ["all", ...new Set(DOCUMENTS.map((d) => d.category).filter(Boolean))];
    const catEl = $("#docCategories");
    if (catEl) {
      catEl.innerHTML = cats
        .map(
          (c) =>
            `<button type="button" class="chip ${state.docCategory === c ? "active" : ""}" data-doc-cat="${escapeHtml(c)}">${
              c === "all" ? t("catAll") : escapeHtml(c)
            }</button>`
        )
        .join("");
    }

    const q = state.docSearch.trim().toLowerCase();
    const list = DOCUMENTS.filter((d) => {
      const matchCat = state.docCategory === "all" || d.category === state.docCategory;
      const matchQ =
        !q ||
        d.title.toLowerCase().includes(q) ||
        (d.description || "").toLowerCase().includes(q) ||
        (d.itaCode || "").toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    const listEl = $("#docsList");
    if (!listEl) return;
    if (list.length === 0) {
      listEl.innerHTML = `<p class="panel-desc">${t("noServicesFound")}</p>`;
      return;
    }

    listEl.innerHTML = list
      .map(
        (d) => `
      <div class="doc-row">
        <div style="flex:1;min-width:220px">
          <div class="doc-title">
            ${d.itaCode ? `<span class="doc-ita-badge">${escapeHtml(d.itaCode)}</span>` : ""}
            ${escapeHtml(d.title)}
          </div>
          <div class="doc-desc">${escapeHtml(d.category)}${d.docDate ? ` • ${escapeHtml(d.docDate)}` : ""}${d.description ? ` — ${escapeHtml(d.description)}` : ""}</div>
        </div>
        <a href="${escapeHtml(d.fileUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          ดาวน์โหลด / เปิดดู ↗
        </a>
      </div>`
      )
      .join("");
  }

  // ==================== CONTACT PAGE ====================
  function renderContactPage() {
    const mapSrc = normalizeMapEmbedUrl(SITE_SETTINGS.mapEmbedUrl);
    const mapHtml = mapSrc
      ? `<iframe class="map-frame" src="${escapeHtml(mapSrc)}" allowfullscreen loading="lazy"></iframe>`
      : `<div class="map-frame" style="display:grid;place-items:center;padding:24px;text-align:center;color:var(--text-soft)">
           <div>
             <strong>${escapeHtml(state.lang === "th" ? SITE_SETTINGS.schoolNameTh : SITE_SETTINGS.schoolNameEn)}</strong>
             <p style="margin:6px 0 0;font-size:0.86rem">${state.lang === "th" ? "สามารถใส่ลิงก์ Google Maps Embed ได้ในหน้า Admin → ข้อมูลโรงเรียน & ธีม" : "Add a Google Maps Embed URL in Admin → School Info & Theme"}</p>
           </div>
         </div>`;

    $("#contactContent").innerHTML = `
      <div class="contact-grid">
        <div class="panel">
          <h2 class="panel-title" style="margin-bottom:14px">${t("contactPageTitle")}</h2>
          <div class="contact-info-list">
            <div class="contact-row">
              <div class="contact-row-label">${state.lang === "th" ? "ที่อยู่" : "Address"}</div>
              <div class="contact-row-val">${escapeHtml(state.lang === "th" ? SITE_SETTINGS.contactAddressTh : SITE_SETTINGS.contactAddressEn)}</div>
            </div>
            <div class="contact-row">
              <div class="contact-row-label">${state.lang === "th" ? "โทรศัพท์" : "Phone"}</div>
              <div class="contact-row-val">${escapeHtml(SITE_SETTINGS.contactPhone)}</div>
            </div>
            <div class="contact-row">
              <div class="contact-row-label">${state.lang === "th" ? "อีเมล" : "Email"}</div>
              <div class="contact-row-val">${escapeHtml(SITE_SETTINGS.contactEmail)}</div>
            </div>
          </div>
          <div class="social-links">
            ${SITE_SETTINGS.facebookUrl ? `<a class="btn btn-secondary btn-sm" target="_blank" rel="noopener noreferrer" href="${escapeHtml(SITE_SETTINGS.facebookUrl)}">Facebook ↗</a>` : ""}
            ${SITE_SETTINGS.lineUrl ? `<a class="btn btn-secondary btn-sm" target="_blank" rel="noopener noreferrer" href="${escapeHtml(SITE_SETTINGS.lineUrl)}">LINE OA ↗</a>` : ""}
            ${SITE_SETTINGS.youtubeUrl ? `<a class="btn btn-secondary btn-sm" target="_blank" rel="noopener noreferrer" href="${escapeHtml(SITE_SETTINGS.youtubeUrl)}">YouTube ↗</a>` : ""}
          </div>
        </div>
        <div>${mapHtml}</div>
      </div>
      <div class="feedback-banner-card">
        <div>
          <h3 style="margin:0 0 4px;font-size:1.08rem">📢 ${state.lang === "th" ? "สายตรงผู้อำนวยการ / ข้อเสนอแนะและร้องเรียน" : "Direct Line to School Director"}</h3>
          <p style="margin:0;font-size:0.88rem;color:#52525b">${state.lang === "th" ? "ส่งข้อเสนอแนะ คำติชม หรือแจ้งเบาะแสถึงผู้บริหารโดยตรง (รองรับการไม่ประสงค์ออกนามและติดตามสถานะ)" : "Submit suggestions or feedback directly to school leadership (anonymous supported)."}</p>
        </div>
        <button type="button" class="btn btn-primary" data-open-feedback="1">${state.lang === "th" ? "ส่งเรื่อง / ติดตามสถานะ →" : "Open Feedback →"}</button>
      </div>
    `;
  }

  // ==================== PORTAL VIEW ====================
  function renderGreeting() {
    const greetingEl = $("#heroGreeting");
    if (!greetingEl) return;
    if (state.user) {
      const name = state.lang === "th" ? state.user.thName : state.user.enName;
      greetingEl.textContent = t("heroGreetingUser").replace("{name}", name);
    } else {
      greetingEl.textContent = t("heroGreeting");
    }
  }

  function renderQuickLinks() {
    $("#quickLinksGrid").innerHTML = QUICK_LINKS.map(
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
      .map((c) => `<button type="button" class="chip ${state.categoryFilter === c.id ? "active" : ""}" data-cat="${c.id}">${t(c.key)}</button>`)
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
        <h3 class="service-title">${escapeHtml(title)}</h3>
        <p class="service-desc">${escapeHtml(desc)}</p>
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
        const tagKey = a.cat === "urgent" ? "newsUrgent" : a.cat === "academic" ? "newsAcademic" : "newsActivity";
        return `
        <article class="news-item" data-news-id="${a.id}" tabindex="0">
          <div>
            <div class="news-meta">
              <span class="news-tag ${a.cat}">${t(tagKey)}</span>
              <span class="news-date">${escapeHtml(state.lang === "th" ? a.thDate : a.enDate)}</span>
            </div>
            <h3 class="news-title">${escapeHtml(state.lang === "th" ? a.thTitle : a.enTitle)}</h3>
            <p class="news-summary">${escapeHtml(state.lang === "th" ? a.thSummary : a.enSummary)}</p>
          </div>
        </article>`;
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
      $("#navAdminConfig")?.classList.add("hidden");
      $("#mobileNavAdminConfig")?.classList.add("hidden");
    $("#accountDropdown")?.classList.add("hidden");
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
    $("#navAdminConfig")?.classList.toggle("hidden", !isAdmin);
    $("#mobileNavAdminConfig")?.classList.toggle("hidden", !isAdmin);
    $("#dropdownAdminLink")?.classList.toggle("hidden", !isAdmin);
    if ($("#dropdownUserName")) $("#dropdownUserName").textContent = state.lang === "th" ? state.user.thName : state.user.enName;
    if ($("#dropdownUserSub")) $("#dropdownUserSub").textContent = state.lang === "th" ? state.user.thSub : state.user.enSub;
    $("#userName").textContent = state.lang === "th" ? state.user.thName : state.user.enName;
    $("#userSub").textContent = state.lang === "th" ? state.user.thSub : state.user.enSub;

    $("#userStats").innerHTML = (state.user.stats || [])
      .map(
        (st) => `
        <div class="stat-box">
          <div class="stat-label">${state.lang === "th" ? st.thLabel : st.enLabel}</div>
          <div class="stat-value">${st.value || (state.lang === "th" ? st.thVal : st.enVal)}</div>
        </div>`
      )
      .join("");
  }

  function renderCalendar() {
    const locale = state.lang === "th" ? "th-TH" : "en-US";
    const monthDate = new Date(state.calYear, state.calMonth, 1);
    $("#calendarMonthLabel").textContent = monthDate.toLocaleDateString(locale, { month: "long", year: "numeric" });
    $("#calendarWeekdays").innerHTML = I18N[state.lang].weekdays.map((d) => `<span>${d}</span>`).join("");

    const firstDay = monthDate.getDay();
    const daysInMonth = new Date(state.calYear, state.calMonth + 1, 0).getDate();
    const eventDates = new Set(CALENDAR_EVENTS.map((e) => e.date));
    const todayStr = offsetDateStr(0);

    let html = "";
    for (let i = 0; i < firstDay; i++) html += '<span class="cal-day empty"></span>';
    for (let day = 1; day <= daysInMonth; day++) {
      const iso = `${state.calYear}-${String(state.calMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const cls = ["cal-day"];
      if (iso === todayStr) cls.push("today");
      if (iso === state.selectedDate) cls.push("selected");
      if (eventDates.has(iso)) cls.push("has-event");
      html += `<button type="button" class="${cls.join(" ")}" data-date="${iso}">${day}</button>`;
    }
    $("#calendarGrid").innerHTML = html;

    const listHeading = $("#scheduleHeading");
    const eventsToShow = state.selectedDate ? CALENDAR_EVENTS.filter((e) => e.date === state.selectedDate) : CALENDAR_EVENTS;
    listHeading.textContent = state.selectedDate ? `${t("selectedDayEvents")} (${state.selectedDate})` : t("upcomingEvents");

    $("#scheduleList").innerHTML =
      eventsToShow.length === 0
        ? `<p class="panel-desc">${t("noEventsDay")}</p>`
        : eventsToShow
            .map((ev) => {
              const d = new Date(ev.date + "T00:00:00");
              return `
              <div class="schedule-item">
                <div class="schedule-date-box">
                  <div>${d.getDate()}</div>
                  <div>${d.toLocaleDateString(locale, { month: "short" })}</div>
                </div>
                <div>
                  <div class="schedule-info-title">${escapeHtml(state.lang === "th" ? ev.th : ev.en)}</div>
                  <div class="schedule-info-time">${escapeHtml(ev.time)}</div>
                </div>
              </div>`;
            })
            .join("");
  }

  function renderBellSchedule() {
    $("#bellList").innerHTML = BELL_SCHEDULE.map(
      (b) => `
      <div class="bell-row">
        <span>${escapeHtml(state.lang === "th" ? b.th : b.en)}</span>
        <span class="bell-time">${escapeHtml(b.time)}</span>
      </div>`
    ).join("");
  }

  function renderDynamicMenus() {
    const mainNav = $("#mainNav");
    const mobileDrawer = $("#mobileNavDrawer");
    if (!mainNav || !mobileDrawer) return;
    if (!Array.isArray(MENUS) || MENUS.length === 0) return;

    const activeMenus = MENUS.filter((m) => m.isActive !== 0);
    const parents = activeMenus.filter((m) => !m.parentId);
    if (parents.length === 0) return;

    const childrenByParent = {};
    activeMenus
      .filter((m) => m.parentId)
      .forEach((m) => {
        if (!childrenByParent[m.parentId]) childrenByParent[m.parentId] = [];
        childrenByParent[m.parentId].push(m);
      });

    const isAdmin = Boolean(state.user && state.user.role === "admin");
    const linkAttrs = (m) => {
      const rawUrl = String(m.url || "/").trim();
      let pageName = "";
      const lower = rawUrl.toLowerCase();
      if (lower.startsWith("#") && VALID_PAGES.includes(lower.slice(1))) {
        pageName = lower.slice(1);
      } else if (lower.startsWith("/") && !lower.startsWith("//")) {
        const clean = lower.replace(/^\/+|\/+$/g, "");
        if (!clean || clean === "index.html") pageName = "home";
        else if (VALID_PAGES.includes(clean)) pageName = clean;
      } else if (!lower.includes("://") && !lower.startsWith("mailto:") && !lower.startsWith("tel:")) {
        const clean = lower.replace(/^\/+|\/+$/g, "");
        if (clean === "index.html") pageName = "home";
        else if (VALID_PAGES.includes(clean)) pageName = clean;
      }
      const isInternal = Boolean(pageName);
      const url = isInternal ? (pageName === "home" ? "/" : `/${pageName}`) : rawUrl;
      const targetAttr = !isInternal && m.targetBlank ? ' target="_blank" rel="noopener noreferrer"' : "";
      const navAttr = isInternal ? ` data-nav="${escapeHtml(pageName)}"` : "";
      const activeCls = isInternal && state.page === pageName ? " active" : "";
      return { url, isInternal, targetAttr, navAttr, activeCls };
    };

    const desktopHtml = parents
      .map((p) => {
        const label = state.lang === "th" ? p.thLabel : p.enLabel || p.thLabel;
        const a = linkAttrs(p);
        const kids = childrenByParent[p.id] || [];
        if (kids.length === 0) {
          return `<a href="${escapeHtml(a.url)}" class="nav-link${a.activeCls}"${a.navAttr}${a.targetAttr}>${escapeHtml(label)}</a>`;
        }
        const subHtml = kids
          .map((c) => {
            const cLabel = state.lang === "th" ? c.thLabel : c.enLabel || c.thLabel;
            const ca = linkAttrs(c);
            return `<a href="${escapeHtml(ca.url)}" class="nav-submenu-item"${ca.navAttr}${ca.targetAttr}><span>${escapeHtml(cLabel)}</span>${!ca.isInternal ? "<span>↗</span>" : ""}</a>`;
          })
          .join("");
        return `
          <div class="nav-dropdown">
            <a href="${escapeHtml(a.url)}" class="nav-link nav-dropdown-trigger${a.activeCls}"${a.navAttr}${a.targetAttr}>
              <span>${escapeHtml(label)}</span><span class="nav-caret">▾</span>
            </a>
            <div class="nav-submenu">${subHtml}</div>
          </div>`;
      })
      .join("");

    mainNav.innerHTML =
      desktopHtml +
      `<a href="admin.html" id="navAdminConfig" class="nav-link nav-link-admin${isAdmin ? "" : " hidden"}" data-i18n="navConfig">${t("navConfig")}</a>`;

    const mobileHtml = parents
      .map((p) => {
        const label = state.lang === "th" ? p.thLabel : p.enLabel || p.thLabel;
        const a = linkAttrs(p);
        const kids = childrenByParent[p.id] || [];
        const pLink = `<a href="${escapeHtml(a.url)}" class="mobile-nav-link${a.activeCls}"${a.navAttr}${a.targetAttr}>${escapeHtml(label)}</a>`;
        const kLinks = kids
          .map((c) => {
            const cLabel = state.lang === "th" ? c.thLabel : c.enLabel || c.thLabel;
            const ca = linkAttrs(c);
            return `<a href="${escapeHtml(ca.url)}" class="mobile-nav-link mobile-nav-sub"${ca.navAttr}${ca.targetAttr}>↳ ${escapeHtml(cLabel)}</a>`;
          })
          .join("");
        return pLink + kLinks;
      })
      .join("");

    mobileDrawer.innerHTML =
      mobileHtml +
      `<a href="admin.html" id="mobileNavAdminConfig" class="mobile-nav-link${isAdmin ? "" : " hidden"}" data-i18n="navConfig">${t("navConfig")}</a>`;
  }

  function renderTeacherSitesPage() {
    const grid = $("#teacherSitesGrid");
    const chipsWrap = $("#teacherSiteDeptChips");
    if (!grid || !chipsWrap) return;

    const active = TEACHER_SITES.filter((t) => t.isActive !== 0);
    const depts = ["all", ...Array.from(new Set(active.map((t) => t.department).filter(Boolean)))];
    chipsWrap.innerHTML = depts
      .map(
        (d) =>
          `<button type="button" class="chip ${state.teacherSiteDept === d ? "active" : ""}" data-ts-dept="${escapeHtml(d)}">${
            d === "all" ? t("catAll") : escapeHtml(d)
          }</button>`
      )
      .join("");

    const q = state.teacherSiteSearch.trim().toLowerCase();
    const filtered = active.filter((item) => {
      const matchDept = state.teacherSiteDept === "all" || item.department === state.teacherSiteDept;
      const matchQ =
        !q ||
        `${item.teacherName} ${item.position} ${item.department} ${item.siteType} ${item.title} ${item.description}`
          .toLowerCase()
          .includes(q);
      return matchDept && matchQ;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<p class="panel-desc" style="grid-column:1/-1;text-align:center;padding:24px 0">${
        active.length === 0
          ? "ยังไม่มีเว็บไซต์ครูในระบบ — ผู้ดูแลสามารถเพิ่มได้ที่หลังบ้าน เมนู “เว็บครู & สื่อการสอน”"
          : "ไม่พบเว็บไซต์ครูที่ตรงกับคำค้นหา"
      }</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map((item) => {
        const initials = (item.teacherName || "TC").replace(/^(ครู|นาย|นาง|นางสาว|ดร\.|ผอ\.)\s*/g, "").slice(0, 2) || "TC";
        const avatarHtml = item.pic
          ? `<img src="${escapeHtml(item.pic)}" alt="${escapeHtml(item.teacherName)}" loading="lazy" decoding="async" />`
          : escapeHtml(initials);
        return `
          <article class="teacher-site-card">
            <div class="teacher-site-head">
              <div class="teacher-site-avatar">${avatarHtml}</div>
              <div class="teacher-site-meta">
                <div class="teacher-site-name">${escapeHtml(item.teacherName)}</div>
                ${item.position ? `<div class="teacher-site-pos">${escapeHtml(item.position)}</div>` : ""}
              </div>
            </div>
            <div class="teacher-site-badges">
              <span class="tsite-badge tsite-badge-dept">${escapeHtml(item.department)}</span>
              <span class="tsite-badge tsite-badge-type">${escapeHtml(item.siteType)}</span>
            </div>
            <h3 class="teacher-site-title">${escapeHtml(item.title)}</h3>
            <p class="teacher-site-desc">${escapeHtml(item.description || "")}</p>
            <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm teacher-site-btn">
              เปิดเว็บไซต์ครู ↗
            </a>
          </article>
        `;
      })
      .join("");
  }

  function renderAll() {
    formatDateHeader();
    renderDynamicMenus();
    renderNewsTicker();
    renderHomePage();
    renderAboutPage();
    renderNewsPage();
    renderStaffPage();
    renderTeacherSitesPage();
    renderDocsPage();
    renderContactPage();
    renderGreeting();
    renderQuickLinks();
    renderCategoryChips();
    renderServices();
    renderAnnouncements();
    renderUserCard();
    renderCalendar();
    renderBellSchedule();
  }

  // ==================== MODALS & LIGHTBOX ====================
  function openModal(id) {
    $(`#${id}`)?.classList.remove("hidden");
  }

  function closeModal(id) {
    $(`#${id}`)?.classList.add("hidden");
  }

  function openLightbox(items, idx = 0) {
    if (!items || items.length === 0) return;
    state.lightboxItems = items;
    state.lightboxIdx = (idx + items.length) % items.length;
    updateLightboxView();
    openModal("lightboxModal");
  }

  function updateLightboxView() {
    const item = state.lightboxItems[state.lightboxIdx];
    if (!item) return;
    $("#lightboxImg").src = item.imageUrl;
    $("#lightboxCaption").textContent = item.caption || "";
  }

  function openServiceDetail(serviceId) {
    const svc = SERVICES.find((s) => s.id === serviceId);
    if (!svc) return;
    $("#detailModalBadge").textContent = t(
      svc.category === "academic" ? "catAcademic" : svc.category === "admin" ? "catAdmin" : svc.category === "campus" ? "catCampus" : "catSupport"
    );
    $("#detailModalTitle").textContent = state.lang === "th" ? svc.thTitle : svc.enTitle;
    $("#detailModalMeta").textContent = svc.url;
    $("#detailModalBody").innerHTML = `
      <p>${escapeHtml(state.lang === "th" ? svc.thDesc : svc.enDesc)}</p>
      <p style="font-size:0.82rem;color:var(--text-soft)">${t("launchDemoNotice")}</p>
    `;
    $("#detailModalActions").innerHTML = `
      <button type="button" class="btn btn-secondary btn-sm" data-close-modal="detailModal">${t("close")}</button>
      <a href="${escapeHtml(svc.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${t("openService")} ↗</a>
    `;
    openModal("detailModal");
  }

  function openNewsDetail(newsId) {
    const ann = ANNOUNCEMENTS.find((a) => a.id === newsId);
    if (!ann) return;
    const tagKey = ann.cat === "urgent" ? "newsUrgent" : ann.cat === "academic" ? "newsAcademic" : "newsActivity";
    $("#detailModalBadge").textContent = t(tagKey);
    $("#detailModalTitle").textContent = state.lang === "th" ? ann.thTitle : ann.enTitle;
    $("#detailModalMeta").textContent = state.lang === "th" ? ann.thDate : ann.enDate;

    const allPhotos = [ann.coverImage, ...(ann.gallery || [])].filter(Boolean);
    const coverHtml = ann.coverImage
      ? `<img class="detail-cover-img" src="${escapeHtml(ann.coverImage)}" alt="Cover" data-news-photo="0" style="cursor:pointer" />`
      : "";
    const extraPhotosHtml =
      ann.gallery && ann.gallery.length > 0
        ? `<div class="detail-gallery-strip">${ann.gallery
            .map((url, idx) => `<img src="${escapeHtml(url)}" alt="Photo ${idx + 1}" data-news-photo="${ann.coverImage ? idx + 1 : idx}" />`)
            .join("")}</div>`
        : "";

    $("#detailModalBody").innerHTML = `
      ${coverHtml}
      <p style="white-space:pre-line">${escapeHtml(state.lang === "th" ? ann.thBody : ann.enBody)}</p>
      ${extraPhotosHtml}
    `;

    $("#detailModalBody")
      .querySelectorAll("[data-news-photo]")
      .forEach((img) => {
        img.addEventListener("click", () => {
          openLightbox(
            allPhotos.map((u) => ({ imageUrl: u, caption: state.lang === "th" ? ann.thTitle : ann.enTitle })),
            Number(img.dataset.newsPhoto)
          );
        });
      });

    $("#detailModalActions").innerHTML = `<button type="button" class="btn btn-primary btn-sm" data-close-modal="detailModal">${t("close")}</button>`;
    openModal("detailModal");
  }

  function openFooterInfo(type) {
    const content = {
      helpdesk: {
        thT: "แจ้งปัญหาการใช้งาน & IT Helpdesk",
        enT: "IT Helpdesk & Support",
        thB: `ติดต่อศูนย์เทคโนโลยีสารสนเทศ ${SITE_SETTINGS.schoolNameTh} • โทร. ${SITE_SETTINGS.contactPhone} • อีเมล ${SITE_SETTINGS.contactEmail}`,
        enB: `Contact IT Office, ${SITE_SETTINGS.schoolNameEn} • Tel. ${SITE_SETTINGS.contactPhone} • Email ${SITE_SETTINGS.contactEmail}`,
      },
      privacy: {
        thT: "นโยบายความเป็นส่วนตัว (PDPA)",
        enT: "Privacy Policy (PDPA)",
        thB: "ข้อมูลส่วนบุคคลของนักเรียน ผู้ปกครอง และบุคลากรได้รับการคุ้มครองตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล ใช้เพื่อการจัดการศึกษาและการสื่อสารภายในโรงเรียนเท่านั้น",
        enB: "Student, parent, and staff data is protected under PDPA regulations and used strictly for educational administration and school communication.",
      },
    }[type];
    if (!content) return;

    $("#detailModalBadge").textContent = "Info";
    $("#detailModalTitle").textContent = state.lang === "th" ? content.thT : content.enT;
    $("#detailModalMeta").textContent = t("schoolName");
    $("#detailModalBody").innerHTML = `<p>${escapeHtml(state.lang === "th" ? content.thB : content.enB)}</p>`;
    $("#detailModalActions").innerHTML = `<button type="button" class="btn btn-primary btn-sm" data-close-modal="detailModal">${t("close")}</button>`;
    openModal("detailModal");
  }

  function signInDemo(role, customName, userPayload = null) {
    const template = JSON.parse(JSON.stringify(DEMO_USERS[role] || DEMO_USERS.student));
    const displayName = (customName && customName.trim()) || template.thName;
    template.thName = (userPayload && userPayload.thName) || displayName;
    template.enName = (userPayload && userPayload.enName) || displayName;
    template.avatar = template.thName.slice(0, 2).toUpperCase();
    if (userPayload && userPayload.pic) template.pic = userPayload.pic;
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
    $("#navAdminConfig")?.classList.add("hidden");
    $("#mobileNavAdminConfig")?.classList.add("hidden");
    $("#accountDropdown")?.classList.add("hidden");
    $$(".role-tab").forEach((b) => b.classList.toggle("active", b.dataset.role === "all"));
    fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    renderAll();
  }

  // ==================== ADMIN CMS ====================
  const GOOGLE_CLIENT_ID = "369001727441-qtqh8v5mm0964b3niuaphh6pgtn5kdae.apps.googleusercontent.com";

  function showAdminStatus(msg, isError = false) {
    const el = $("#adminStatusMsg");
    if (!el) return;
    el.textContent = msg;
    el.className = isError ? "form-error" : "form-status";
    el.classList.remove("hidden");
    setTimeout(() => el.classList.add("hidden"), isError ? 8000 : 3500);
  }

  async function callAdminApi(action, data) {
    if (!state.adminToken) {
      showAdminStatus("กรุณาออกจากระบบแล้วเข้าสู่ระบบใหม่ด้วยบัญชี Admin เพื่อรับสิทธิ์แก้ไขข้อมูล", true);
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
        showAdminStatus(res.status === 401 ? "Session expired — please sign in as Admin again." : out.error || "Operation failed", true);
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

  function renderAdminConsole() {
    const container = $("#adminTabContent");
    if (!container) return;
    $("#adminDefaultPassWarning").classList.toggle("hidden", !state.usingDefaultPasscode);

    // TAB 1: HERO SLIDES
    if (state.adminTab === "slides") {
      const editing = SLIDES.find((s) => s.id === state.editingSlideId) || null;
      container.innerHTML = `
        <div class="admin-split">
          <div>
            <div class="sub-heading">${t("adminTabSlides")} (${SLIDES.length})</div>
            <div class="admin-list">
              ${SLIDES.map(
                (s) => `
                <div class="admin-item">
                  <img class="admin-item-thumb" src="${escapeHtml(s.imageUrl)}" alt="" />
                  <div class="admin-item-info">
                    <div class="admin-item-title">${escapeHtml(s.thTitle)}</div>
                    <div class="admin-item-sub">${escapeHtml(s.ctaTarget || "portal")} • ลำดับ ${s.sortOrder ?? 1}</div>
                  </div>
                  <div class="admin-item-actions">
                    <button type="button" class="btn btn-secondary btn-sm" data-edit-slide="${s.id}">แก้ไข</button>
                    <button type="button" class="btn btn-ghost btn-sm" data-del-slide="${s.id}">ลบ</button>
                  </div>
                </div>`
              ).join("")}
            </div>
          </div>
          <form id="adminSlideForm" class="admin-form">
            <h4>${editing ? "แก้ไขสไลด์หน้าแรก" : "เพิ่มสไลด์ใหม่"}</h4>
            <input type="hidden" name="id" value="${editing ? escapeHtml(editing.id) : ""}" />
            <div class="form-group">
              <label>ลิงก์รูปภาพแบนเนอร์ (วางลิงก์ Google Drive หรือ URL รูปได้เลย)</label>
              <input type="url" name="imageUrl" required value="${editing ? escapeHtml(editing.imageUrl) : ""}" placeholder="https://drive.google.com/file/d/.../view" />
            </div>
            <div class="form-group">
              <label>หัวข้อสไลด์ (ไทย)</label>
              <input type="text" name="thTitle" required value="${editing ? escapeHtml(editing.thTitle) : ""}" />
            </div>
            <div class="form-group">
              <label>Headline (English)</label>
              <input type="text" name="enTitle" value="${editing ? escapeHtml(editing.enTitle) : ""}" />
            </div>
            <div class="form-group">
              <label>คำอธิบายสั้น (ไทย)</label>
              <textarea name="thSubtitle" rows="2">${editing ? escapeHtml(editing.thSubtitle) : ""}</textarea>
            </div>
            <div class="form-group">
              <label>ปุ่มกด &amp; ปลายทาง</label>
              <div style="display:grid;grid-template-columns:1fr 1fr 70px;gap:8px">
                <input type="text" name="ctaLabelTh" value="${editing ? escapeHtml(editing.ctaLabelTh || "เข้าสู่ระบบบริการ") : "เข้าสู่ระบบบริการ"}" />
                <select name="ctaTarget">
                  <option value="portal" ${editing?.ctaTarget === "portal" ? "selected" : ""}>ระบบบริการ (Portal)</option>
                  <option value="news" ${editing?.ctaTarget === "news" ? "selected" : ""}>ข่าวและแกลเลอรี</option>
                  <option value="about" ${editing?.ctaTarget === "about" ? "selected" : ""}>เกี่ยวกับโรงเรียน</option>
                  <option value="staff" ${editing?.ctaTarget === "staff" ? "selected" : ""}>บุคลากร</option>
                  <option value="contact" ${editing?.ctaTarget === "contact" ? "selected" : ""}>ติดต่อเรา</option>
                </select>
                <input type="number" name="sortOrder" value="${editing?.sortOrder ?? SLIDES.length + 1}" min="1" />
              </div>
            </div>
            <div style="display:flex;gap:8px">
              <button type="submit" class="btn btn-primary btn-sm" style="flex:1">${editing ? "บันทึกสไลด์" : "เพิ่มสไลด์"}</button>
              ${editing ? '<button type="button" id="cancelSlideEdit" class="btn btn-secondary btn-sm">ยกเลิก</button>' : ""}
            </div>
          </form>
        </div>
      `;
      container.querySelectorAll("[data-edit-slide]").forEach((b) =>
        b.addEventListener("click", () => {
          state.editingSlideId = b.dataset.editSlide;
          renderAdminConsole();
        })
      );
      container.querySelectorAll("[data-del-slide]").forEach((b) =>
        b.addEventListener("click", async () => {
          if (!confirm("ยืนยันการลบสไลด์นี้?")) return;
          if (await callAdminApi("delete_slide", { id: b.dataset.delSlide })) showAdminStatus(t("adminDeleted"));
        })
      );
      container.querySelector("#cancelSlideEdit")?.addEventListener("click", () => {
        state.editingSlideId = null;
        renderAdminConsole();
      });
      container.querySelector("#adminSlideForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const payload = Object.fromEntries(fd.entries());
        payload.imageUrl = convertDriveUrlClient(payload.imageUrl, "w1600");
        if (await callAdminApi("upsert_slide", payload)) {
          state.editingSlideId = null;
          showAdminStatus(t("adminSaved"));
        }
      });
      return;
    }

    // TAB 2: ANNOUNCEMENTS + COVER + GALLERY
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
                  ${a.coverImage ? `<img class="admin-item-thumb" src="${escapeHtml(a.coverImage)}" alt="" />` : ""}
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
            <h4>${editing ? "แก้ไขข่าว / ประกาศ" : "โพสต์ข่าว / ประกาศใหม่"}</h4>
            <input type="hidden" name="id" value="${editing ? escapeHtml(editing.id) : ""}" />
            <div class="form-group">
              <label>ประเภทข่าว</label>
              <select name="cat">
                <option value="urgent" ${editing?.cat === "urgent" ? "selected" : ""}>${t("newsUrgent")}</option>
                <option value="academic" ${editing?.cat === "academic" ? "selected" : ""}>${t("newsAcademic")}</option>
                <option value="activity" ${editing?.cat === "activity" ? "selected" : ""}>${t("newsActivity")}</option>
              </select>
            </div>
            <div class="form-group">
              <label>หัวข้อข่าว (ไทย)</label>
              <input type="text" name="thTitle" required value="${editing ? escapeHtml(editing.thTitle) : ""}" />
            </div>
            <div class="form-group">
              <label>Title (English)</label>
              <input type="text" name="enTitle" value="${editing ? escapeHtml(editing.enTitle) : ""}" />
            </div>
            <div class="form-group">
              <label>ลิงก์รูปหน้าปกข่าว (Google Drive หรือ URL รูป)</label>
              <input type="url" name="coverImage" value="${editing ? escapeHtml(editing.coverImage || "") : ""}" placeholder="https://drive.google.com/file/d/.../view" />
            </div>
            <div class="form-group">
              <label>รูปภาพเพิ่มเติมในข่าว (ใส่ลิงก์ได้หลายรูป แยกบรรทัดละ 1 ลิงก์)</label>
              <textarea name="gallery" rows="2" placeholder="https://...\nhttps://...">${editing && editing.gallery ? escapeHtml(editing.gallery.join("\n")) : ""}</textarea>
            </div>
            <div class="form-group">
              <label>สรุปสั้น</label>
              <input type="text" name="thSummary" value="${editing ? escapeHtml(editing.thSummary) : ""}" />
            </div>
            <div class="form-group">
              <label>รายละเอียดข่าว</label>
              <textarea name="thBody" rows="3">${editing ? escapeHtml(editing.thBody) : ""}</textarea>
            </div>
            <div style="display:flex;gap:8px">
              <button type="submit" class="btn btn-primary btn-sm" style="flex:1">${editing ? "บันทึกข่าว" : "โพสต์ข่าว"}</button>
              ${editing ? '<button type="button" id="cancelNewsEdit" class="btn btn-secondary btn-sm">ยกเลิก</button>' : ""}
            </div>
          </form>
        </div>
      `;
      container.querySelectorAll("[data-edit-news]").forEach((btn) =>
        btn.addEventListener("click", () => {
          state.editingNewsId = btn.dataset.editNews;
          renderAdminConsole();
        })
      );
      container.querySelectorAll("[data-del-news]").forEach((btn) =>
        btn.addEventListener("click", async () => {
          if (!confirm("ยืนยันการลบข่าวนี้?")) return;
          if (await callAdminApi("delete_announcement", { id: btn.dataset.delNews })) showAdminStatus(t("adminDeleted"));
        })
      );
      container.querySelector("#cancelNewsEdit")?.addEventListener("click", () => {
        state.editingNewsId = null;
        renderAdminConsole();
      });
      container.querySelector("#adminNewsForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const payload = {
          id: fd.get("id"),
          cat: fd.get("cat"),
          thTitle: fd.get("thTitle"),
          enTitle: fd.get("enTitle") || fd.get("thTitle"),
          coverImage: fd.get("coverImage"),
          gallery: fd.get("gallery"),
          thSummary: fd.get("thSummary"),
          enSummary: fd.get("thSummary"),
          thBody: fd.get("thBody") || fd.get("thSummary"),
          enBody: fd.get("thBody") || fd.get("thSummary"),
        };
        if (await callAdminApi("upsert_announcement", payload)) {
          state.editingNewsId = null;
          showAdminStatus(t("adminSaved"));
        }
      });
      return;
    }

    // TAB 3: PHOTO GALLERY
    if (state.adminTab === "gallery") {
      const editing = GALLERY.find((g) => g.id === state.editingGalleryId) || null;
      container.innerHTML = `
        <div class="admin-split">
          <div>
            <div class="sub-heading">${t("adminTabGallery")} (${GALLERY.length})</div>
            <div class="admin-list">
              ${GALLERY.map(
                (g) => `
                <div class="admin-item">
                  <img class="admin-item-thumb" src="${escapeHtml(g.imageUrl)}" alt="" />
                  <div class="admin-item-info">
                    <div class="admin-item-title">${escapeHtml(g.thCaption)}</div>
                    <div class="admin-item-sub">${escapeHtml(g.album)} • ${escapeHtml(g.eventDate || "")}</div>
                  </div>
                  <div class="admin-item-actions">
                    <button type="button" class="btn btn-secondary btn-sm" data-edit-gal="${g.id}">แก้ไข</button>
                    <button type="button" class="btn btn-ghost btn-sm" data-del-gal="${g.id}">ลบ</button>
                  </div>
                </div>`
              ).join("")}
            </div>
          </div>
          <form id="adminGalleryForm" class="admin-form">
            <h4>${editing ? "แก้ไขภาพกิจกรรม" : "เพิ่มภาพกิจกรรมใหม่"}</h4>
            <input type="hidden" name="id" value="${editing ? escapeHtml(editing.id) : ""}" />
            <div class="form-group">
              <label>หมวดหมู่ / อัลบั้ม</label>
              <input type="text" name="album" required value="${editing ? escapeHtml(editing.album) : "กิจกรรม"}" placeholder="เช่น วิชาการ, กีฬาสี, วันสำคัญ" />
            </div>
            <div class="form-group">
              <label>ลิงก์รูปภาพ (Google Drive หรือ URL รูป)</label>
              <input type="url" name="imageUrl" required value="${editing ? escapeHtml(editing.imageUrl) : ""}" placeholder="https://drive.google.com/file/d/.../view" />
            </div>
            <div class="form-group">
              <label>คำบรรยายภาพ (ไทย)</label>
              <input type="text" name="thCaption" required value="${editing ? escapeHtml(editing.thCaption) : ""}" />
            </div>
            <div class="form-group">
              <label>Caption (English)</label>
              <input type="text" name="enCaption" value="${editing ? escapeHtml(editing.enCaption) : ""}" />
            </div>
            <div class="form-group">
              <label>วันที่กิจกรรม</label>
              <input type="date" name="eventDate" value="${editing ? escapeHtml(editing.eventDate) : offsetDateStr(0)}" />
            </div>
            <div style="display:flex;gap:8px">
              <button type="submit" class="btn btn-primary btn-sm" style="flex:1">${editing ? "บันทึกภาพ" : "เพิ่มภาพเข้าคลัง"}</button>
              ${editing ? '<button type="button" id="cancelGalEdit" class="btn btn-secondary btn-sm">ยกเลิก</button>' : ""}
            </div>
          </form>
        </div>
      `;
      container.querySelectorAll("[data-edit-gal]").forEach((b) =>
        b.addEventListener("click", () => {
          state.editingGalleryId = b.dataset.editGal;
          renderAdminConsole();
        })
      );
      container.querySelectorAll("[data-del-gal]").forEach((b) =>
        b.addEventListener("click", async () => {
          if (!confirm("ยืนยันการลบภาพนี้?")) return;
          if (await callAdminApi("delete_gallery", { id: b.dataset.delGal })) showAdminStatus(t("adminDeleted"));
        })
      );
      container.querySelector("#cancelGalEdit")?.addEventListener("click", () => {
        state.editingGalleryId = null;
        renderAdminConsole();
      });
      container.querySelector("#adminGalleryForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const payload = Object.fromEntries(fd.entries());
        payload.imageUrl = convertDriveUrlClient(payload.imageUrl, "w1200");
        if (await callAdminApi("upsert_gallery", payload)) {
          state.editingGalleryId = null;
          showAdminStatus(t("adminSaved"));
        }
      });
      return;
    }

    // TAB 4: SERVICES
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
                <div class="admin-item" style="border-left:4px solid ${escapeHtml(s.color || "#eab308")}">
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
              <input type="text" name="thTitle" required value="${editing ? escapeHtml(editing.thTitle) : ""}" />
            </div>
            <div class="form-group">
              <label>Title (English)</label>
              <input type="text" name="enTitle" value="${editing ? escapeHtml(editing.enTitle) : ""}" />
            </div>
            <div class="form-group">
              <label>ลิงก์ URL จริง</label>
              <input type="url" name="url" required value="${editing ? escapeHtml(editing.url) : "https://"}" />
            </div>
            <div class="form-group">
              <label>คำอธิบาย (ไทย)</label>
              <textarea name="thDesc" rows="2">${editing ? escapeHtml(editing.thDesc) : ""}</textarea>
            </div>
            <div class="form-group">
              <label>สีการ์ดระบบ</label>
              <div class="color-row">
                <input type="color" name="color" id="svcColorInput" value="${escapeHtml(editing?.color || "#eab308")}" />
                <div class="color-presets">
                  ${SERVICE_COLORS.map((c) => `<button type="button" class="color-swatch" style="background:${c}" data-pick-color="${c}"></button>`).join("")}
                </div>
              </div>
            </div>
            <div class="form-group">
              <label>หมวดหมู่, ไอคอน &amp; ลำดับ</label>
              <div style="display:grid;grid-template-columns:1fr 1fr 70px;gap:8px">
                <select name="category">
                  <option value="academic" ${editing?.category === "academic" ? "selected" : ""}>${t("catAcademic")}</option>
                  <option value="admin" ${editing?.category === "admin" ? "selected" : ""}>${t("catAdmin")}</option>
                  <option value="campus" ${editing?.category === "campus" ? "selected" : ""}>${t("catCampus")}</option>
                  <option value="support" ${editing?.category === "support" ? "selected" : ""}>${t("catSupport")}</option>
                </select>
                <select name="icon">${iconOptions}</select>
                <input type="number" name="sortOrder" value="${editing?.sortOrder ?? SERVICES.length + 1}" min="0" />
              </div>
            </div>
            <div class="form-group">
              <label>สิทธิ์การมองเห็น &amp; สถานะ</label>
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
      container.querySelectorAll("[data-pick-color]").forEach((sw) => sw.addEventListener("click", () => ($("#svcColorInput").value = sw.dataset.pickColor)));
      container.querySelectorAll("[data-edit-svc]").forEach((b) =>
        b.addEventListener("click", () => {
          state.editingServiceId = b.dataset.editSvc;
          renderAdminConsole();
        })
      );
      container.querySelectorAll("[data-del-svc]").forEach((b) =>
        b.addEventListener("click", async () => {
          if (!confirm("ยืนยันการลบระบบนี้?")) return;
          if (await callAdminApi("delete_service", { id: b.dataset.delSvc })) showAdminStatus(t("adminDeleted"));
        })
      );
      container.querySelector("#cancelSvcEdit")?.addEventListener("click", () => {
        state.editingServiceId = null;
        renderAdminConsole();
      });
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
          color: fd.get("color") || "#eab308",
          category: fd.get("category"),
          icon: fd.get("icon"),
          sortOrder: Number(fd.get("sortOrder") || 1),
          isActive: fd.get("isActive") === "1" ? 1 : 0,
          roles: checkedRoles.length ? checkedRoles : ["student", "teacher", "parent"],
        };
        if (await callAdminApi("upsert_service", payload)) {
          state.editingServiceId = null;
          showAdminStatus(t("adminSaved"));
        }
      });
      return;
    }

    // TAB 5: EVENTS
    if (state.adminTab === "events") {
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
                    ${ev.id ? `<button type="button" class="btn btn-ghost btn-sm" data-del-ev="${ev.id}">ลบ</button>` : ""}
                  </div>
                </div>`
              ).join("")}
            </div>
          </div>
          <form id="adminEventForm" class="admin-form">
            <h4>เพิ่มกำหนดการในปฏิทิน</h4>
            <div class="form-group"><label>วันที่ (YYYY-MM-DD)</label><input type="date" name="date" required value="${offsetDateStr(0)}" /></div>
            <div class="form-group"><label>เวลา</label><input type="text" name="time" required value="08:30 - 15:30" /></div>
            <div class="form-group"><label>ชื่อกิจกรรม (ไทย)</label><input type="text" name="th" required /></div>
            <div class="form-group"><label>Event Title (English)</label><input type="text" name="en" /></div>
            <button type="submit" class="btn btn-primary btn-full btn-sm">เพิ่มกำหนดการ</button>
          </form>
        </div>
      `;
      container.querySelectorAll("[data-del-ev]").forEach((btn) =>
        btn.addEventListener("click", async () => {
          if (!confirm("ยืนยันการลบกำหนดการนี้?")) return;
          if (await callAdminApi("delete_event", { id: Number(btn.dataset.delEv) })) showAdminStatus(t("adminDeleted"));
        })
      );
      container.querySelector("#adminEventForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        if (await callAdminApi("create_event", { date: fd.get("date"), time: fd.get("time"), th: fd.get("th"), en: fd.get("en") || fd.get("th") })) {
          showAdminStatus(t("adminSaved"));
        }
      });
      return;
    }

    // TAB 6: SCHOOL INFO & SITE SETTINGS
    container.innerHTML = `
      <form id="adminSettingsForm" class="admin-form">
        <h4>ตั้งค่าเว็บไซต์ &amp; ข้อมูลโรงเรียน (Site Config)</h4>
        <div class="admin-split">
          <div>
            <div class="form-group"><label>ชื่อโรงเรียน (ไทย / EN)</label>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
                <input type="text" name="schoolNameTh" required value="${escapeHtml(SITE_SETTINGS.schoolNameTh)}" />
                <input type="text" name="schoolNameEn" required value="${escapeHtml(SITE_SETTINGS.schoolNameEn)}" />
              </div>
            </div>
            <div class="form-group"><label>คำขวัญโรงเรียน (แถบบนสุด)</label><input type="text" name="heroMottoTh" value="${escapeHtml(SITE_SETTINGS.heroMottoTh)}" /></div>
            <div class="form-group"><label>คำโปรย &amp; ภาคเรียน</label>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
                <input type="text" name="taglineTh" value="${escapeHtml(SITE_SETTINGS.taglineTh)}" />
                <input type="text" name="semesterTh" value="${escapeHtml(SITE_SETTINGS.semesterTh)}" />
              </div>
            </div>
            <div class="form-group"><label>URL โลโก้โรงเรียน &amp; สีหลักเว็บ</label>
              <div class="color-row">
                <input type="color" name="primaryColor" value="${escapeHtml(SITE_SETTINGS.primaryColor)}" title="สีหลัก" />
                <input type="url" name="logoUrl" style="flex:1" value="${escapeHtml(SITE_SETTINGS.logoUrl)}" placeholder="https://drive.google.com/..." />
              </div>
            </div>
            <div class="form-group"><label>ตัวเลขเด่นหน้าแรก (นักเรียน / ครู / รางวัล / ปีก่อตั้ง)</label>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">
                <input type="text" name="statStudents" value="${escapeHtml(SITE_SETTINGS.statStudents)}" />
                <input type="text" name="statTeachers" value="${escapeHtml(SITE_SETTINGS.statTeachers)}" />
                <input type="text" name="statAwards" value="${escapeHtml(SITE_SETTINGS.statAwards)}" />
                <input type="text" name="statFounded" value="${escapeHtml(SITE_SETTINGS.statFounded)}" />
              </div>
            </div>
            <div class="form-group"><label>ผู้บริหาร (ชื่อ / ตำแหน่ง / URL รูป)</label>
              <input type="text" name="principalNameTh" value="${escapeHtml(SITE_SETTINGS.principalNameTh)}" placeholder="ชื่อผู้อำนวยการ" style="margin-bottom:6px" />
              <input type="text" name="principalTitleTh" value="${escapeHtml(SITE_SETTINGS.principalTitleTh)}" placeholder="ตำแหน่ง" style="margin-bottom:6px" />
              <input type="url" name="principalPhoto" value="${escapeHtml(SITE_SETTINGS.principalPhoto)}" placeholder="URL รูปผู้บริหาร" />
            </div>
          </div>
          <div>
            <div class="form-group"><label>สารจากผู้บริหาร</label><textarea name="principalQuoteTh" rows="2">${escapeHtml(SITE_SETTINGS.principalQuoteTh)}</textarea></div>
            <div class="form-group"><label>ประวัติโรงเรียน (หน้าเกี่ยวกับ)</label><textarea name="historyTh" rows="2">${escapeHtml(SITE_SETTINGS.historyTh)}</textarea></div>
            <div class="form-group"><label>วิสัยทัศน์ (Vision)</label><textarea name="visionTh" rows="2">${escapeHtml(SITE_SETTINGS.visionTh)}</textarea></div>
            <div class="form-group"><label>พันธกิจ (Mission)</label><textarea name="missionTh" rows="3">${escapeHtml(SITE_SETTINGS.missionTh)}</textarea></div>
            <div class="form-group"><label>ติดต่อ (ที่อยู่ / โทร / อีเมล)</label>
              <input type="text" name="contactAddressTh" value="${escapeHtml(SITE_SETTINGS.contactAddressTh)}" style="margin-bottom:6px" />
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
                <input type="text" name="contactPhone" value="${escapeHtml(SITE_SETTINGS.contactPhone)}" />
                <input type="email" name="contactEmail" value="${escapeHtml(SITE_SETTINGS.contactEmail)}" />
              </div>
            </div>
            <div class="form-group"><label>Google Maps Embed URL &amp; Social</label>
              <input type="url" name="mapEmbedUrl" value="${escapeHtml(SITE_SETTINGS.mapEmbedUrl)}" placeholder="https://www.google.com/maps/embed?..." style="margin-bottom:6px" />
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
                <input type="url" name="facebookUrl" value="${escapeHtml(SITE_SETTINGS.facebookUrl)}" placeholder="Facebook URL" />
                <input type="url" name="lineUrl" value="${escapeHtml(SITE_SETTINGS.lineUrl)}" placeholder="LINE URL" />
              </div>
            </div>
          </div>
        </div>
        <button type="submit" class="btn btn-primary btn-full btn-sm">บันทึกข้อมูลโรงเรียนและตั้งค่าเว็บ</button>
      </form>
    `;
    container.querySelector("#adminSettingsForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const payload = Object.fromEntries(fd.entries());
      if (await callAdminApi("upsert_settings", payload)) {
        Object.assign(SITE_SETTINGS, payload);
        applySiteSettings();
        applyLanguage();
        showAdminStatus(t("adminSaved"));
      }
    });
  }

  // ==================== EVENT BINDINGS ====================
  function bindEvents() {
    document.addEventListener("click", (e) => {
      const navEl = e.target.closest("[data-nav]");
      if (navEl) {
        e.preventDefault();
        navigateTo(navEl.dataset.nav);
        return;
      }

      const dot = e.target.closest("[data-slide-dot]");
      if (dot) {
        state.slideIdx = Number(dot.dataset.slideDot);
        renderHomeSlider();
        return;
      }

      const albBtn = e.target.closest("[data-album]");
      if (albBtn) {
        state.galleryAlbum = albBtn.dataset.album;
        renderNewsPage();
        return;
      }

      const docCatBtn = e.target.closest("[data-doc-cat]");
      if (docCatBtn) {
        state.docCategory = docCatBtn.dataset.docCat;
        renderDocsPage();
        return;
      }

      if (e.target.closest("[data-open-feedback]")) {
        e.preventDefault();
        openModal("feedbackModal");
        return;
      }

      const lbEl = e.target.closest("[data-lightbox-list]");
      if (lbEl) {
        const list = lbEl.dataset.lightboxList === "home" ? GALLERY.slice(0, 5) : getFilteredGallery();
        openLightbox(
          list.map((g) => ({ imageUrl: g.imageUrl, caption: state.lang === "th" ? g.thCaption : g.enCaption })),
          Number(lbEl.dataset.lightboxIdx)
        );
        return;
      }

      if (e.target.closest("[data-org-zoom]")) {
        if (SITE_SETTINGS.orgChartImage) {
          openLightbox(
            [{ imageUrl: SITE_SETTINGS.orgChartImage, caption: state.lang === "th" ? "แผนผังโครงสร้างองค์กร" : "Organization Chart" }],
            0
          );
        }
        return;
      }

      if (e.target.closest("[data-open-admission]")) {
        openModal("admissionModal");
        return;
      }

      const pinBtn = e.target.closest("[data-pin-id]");
      if (pinBtn) {
        e.stopPropagation();
        const id = pinBtn.dataset.pinId;
        state.pinned = state.pinned.includes(id) ? state.pinned.filter((p) => p !== id) : [...state.pinned, id];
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

    $("#mobileMenuBtn")?.addEventListener("click", () => $("#mobileNavDrawer")?.classList.toggle("hidden"));

    $("#slidePrev")?.addEventListener("click", () => {
      const count = SLIDES.filter((s) => s.isActive !== 0).length || SLIDES.length;
      state.slideIdx = (state.slideIdx - 1 + count) % count;
      renderHomeSlider();
    });
    $("#slideNext")?.addEventListener("click", () => {
      const count = SLIDES.filter((s) => s.isActive !== 0).length || SLIDES.length;
      state.slideIdx = (state.slideIdx + 1) % count;
      renderHomeSlider();
    });

    $("#lightboxPrev")?.addEventListener("click", () => {
      state.lightboxIdx = (state.lightboxIdx - 1 + state.lightboxItems.length) % state.lightboxItems.length;
      updateLightboxView();
    });
    $("#lightboxNext")?.addEventListener("click", () => {
      state.lightboxIdx = (state.lightboxIdx + 1) % state.lightboxItems.length;
      updateLightboxView();
    });

    $$(".lang-btn").forEach((btn) =>
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        applyLanguage();
      })
    );

    $("#themeToggle")?.addEventListener("click", () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      applyTheme();
    });

    $("#serviceSearch")?.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderServices();
      renderAnnouncements();
    });

    $("#newsSearchInput")?.addEventListener("input", (e) => {
      state.newsSearch = e.target.value;
      renderNewsPage();
    });

    $("#staffSearchInput")?.addEventListener("input", (e) => {
      state.staffSearch = e.target.value;
      renderStaffPage();
    });

    $("#docSearchInput")?.addEventListener("input", (e) => {
      state.docSearch = e.target.value;
      renderDocsPage();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT" && state.page === "portal") {
        e.preventDefault();
        $("#serviceSearch")?.focus();
      } else if (e.key === "Escape") {
        closeModal("loginModal");
        closeModal("detailModal");
        closeModal("adminModal");
        closeModal("lightboxModal");
        closeModal("admissionModal");
        closeModal("feedbackModal");
        closeSplashPopup();
      } else if (!$("#lightboxModal")?.classList.contains("hidden")) {
        if (e.key === "ArrowLeft") $("#lightboxPrev")?.click();
        if (e.key === "ArrowRight") $("#lightboxNext")?.click();
      }
    });

    $$(".role-tab").forEach((tab) =>
      tab.addEventListener("click", () => {
        state.roleFilter = tab.dataset.role;
        $$(".role-tab").forEach((b) => b.classList.toggle("active", b === tab));
        renderServices();
      })
    );

    $("#categoryChips")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      state.categoryFilter = btn.dataset.cat;
      renderCategoryChips();
      renderServices();
    });

    $("#teacherSiteSearch")?.addEventListener("input", (e) => {
      state.teacherSiteSearch = e.target.value;
      renderTeacherSitesPage();
    });
    $("#teacherSiteDeptChips")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-ts-dept]");
      if (!btn) return;
      state.teacherSiteDept = btn.dataset.tsDept;
      renderTeacherSitesPage();
    });

    $("#resetFiltersBtn")?.addEventListener("click", () => {
      state.roleFilter = "all";
      state.categoryFilter = "all";
      state.searchQuery = "";
      if ($("#serviceSearch")) $("#serviceSearch").value = "";
      $$(".role-tab").forEach((b) => b.classList.toggle("active", b.dataset.role === "all"));
      renderCategoryChips();
      renderServices();
      renderAnnouncements();
    });

    const handleNewsFilterClick = (e, containerSel) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      state.newsFilter = btn.dataset.newsCat;
      $$(`${containerSel} .chip`).forEach((c) => c.classList.toggle("active", c === btn));
      renderAnnouncements();
      renderNewsPage();
    };
    $("#newsFilters")?.addEventListener("click", (e) => handleNewsFilterClick(e, "#newsFilters"));
    $("#newsPageFilters")?.addEventListener("click", (e) => handleNewsFilterClick(e, "#newsPageFilters"));

    $("#headerAuthBtn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!state.user) {
        initGoogleSignIn();
        openModal("loginModal");
      } else {
        $("#accountDropdown")?.classList.toggle("hidden");
      }
    });
    $("#dropdownSwitchBtn")?.addEventListener("click", () => {
      $("#accountDropdown")?.classList.add("hidden");
      initGoogleSignIn();
      openModal("loginModal");
    });
    $("#dropdownLogoutBtn")?.addEventListener("click", () => {
      $("#accountDropdown")?.classList.add("hidden");
      signOut();
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".auth-menu-wrap")) {
        $("#accountDropdown")?.classList.add("hidden");
      }
    });
    $("#openLoginCardBtn")?.addEventListener("click", () => {
      initGoogleSignIn();
      openModal("loginModal");
    });
    $("#switchRoleBtn")?.addEventListener("click", () => {
      initGoogleSignIn();
      openModal("loginModal");
    });
    $("#logoutBtn")?.addEventListener("click", signOut);

    $("#openAdminBtn")?.addEventListener("click", () => {
      window.location.href = "admin.html";
    });

    $$(".admin-tab").forEach((tab) =>
      tab.addEventListener("click", () => {
        state.adminTab = tab.dataset.adminTab;
        $$(".admin-tab").forEach((b) => b.classList.toggle("active", b === tab));
        renderAdminConsole();
      })
    );

    $("#loginForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const username = $("#loginUsername").value.trim();
      const password = $("#loginPassword").value;
      const errEl = $("#loginError");
      errEl.classList.add("hidden");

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

        const displayName = (state.lang === "th" ? data.user?.thName : data.user?.enName) || username;
        signInDemo(detectedRole, displayName, data.user || null);
        closeModal("loginModal");
      } catch {
        errEl.textContent = "Cannot reach /api/auth";
        errEl.classList.remove("hidden");
      }
    });

    $("#prevMonthBtn")?.addEventListener("click", () => {
      state.calMonth--;
      if (state.calMonth < 0) {
        state.calMonth = 11;
        state.calYear--;
      }
      renderCalendar();
    });
    $("#nextMonthBtn")?.addEventListener("click", () => {
      state.calMonth++;
      if (state.calMonth > 11) {
        state.calMonth = 0;
        state.calYear++;
      }
      renderCalendar();
    });
    $("#calendarGrid")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".cal-day[data-date]");
      if (!btn) return;
      const clicked = btn.dataset.date;
      state.selectedDate = state.selectedDate === clicked ? null : clicked;
      renderCalendar();
    });

    $$("[data-adm-mode]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const mode = btn.dataset.admMode;
        $$("[data-adm-mode]").forEach((b) => b.classList.toggle("active", b === btn));
        $("#admissionApplyForm")?.classList.toggle("hidden", mode !== "apply");
        $("#admissionCheckForm")?.classList.toggle("hidden", mode !== "check");
      })
    );

    $("#admissionApplyForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const msgEl = $("#admissionApplyMsg");
      msgEl.classList.add("hidden");
      const payload = Object.fromEntries(new FormData(e.target).entries());
      try {
        const res = await fetch("/api/admissions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const out = await res.json();
        if (!res.ok || !out.ok) {
          msgEl.className = "form-error";
          msgEl.textContent = out.error || "ส่งใบสมัครไม่สำเร็จ";
          msgEl.classList.remove("hidden");
          return;
        }
        msgEl.className = "form-status";
        msgEl.textContent = `ส่งใบสมัครสำเร็จ! เลขที่ใบสมัครของคุณคือ ${out.id} (กรุณาจดบันทึกไว้ตรวจสอบสถานะ)`;
        msgEl.classList.remove("hidden");
        e.target.reset();
      } catch {
        msgEl.className = "form-error";
        msgEl.textContent = "ไม่สามารถเชื่อมต่อระบบรับสมัครได้";
        msgEl.classList.remove("hidden");
      }
    });

    $("#admissionCheckForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const q = $("#admCheckQuery").value.trim();
      const box = $("#admissionCheckResult");
      box.innerHTML = `<p class="panel-desc">กำลังค้นหา...</p>`;
      try {
        const res = await fetch(`/api/admissions?q=${encodeURIComponent(q)}`);
        const out = await res.json();
        if (!res.ok || !out.ok || !out.results || out.results.length === 0) {
          box.innerHTML = `<p class="form-error">ไม่พบใบสมัครที่ตรงกับ "${escapeHtml(q)}"</p>`;
          return;
        }
        box.innerHTML = out.results
          .map(
            (r) => `
          <div class="admin-item" style="margin-bottom:8px">
            <div class="admin-item-info">
              <div class="admin-item-title">${escapeHtml(r.id)} — ${escapeHtml(r.student_name)}</div>
              <div class="admin-item-sub">${escapeHtml(r.level)}</div>
            </div>
            <span class="badge badge-semester">${escapeHtml(r.status)}</span>
          </div>`
          )
          .join("");
      } catch {
        box.innerHTML = `<p class="form-error">ไม่สามารถเชื่อมต่อระบบตรวจสอบสถานะได้</p>`;
      }
    });

    $$("[data-fb-mode]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const mode = btn.dataset.fbMode;
        $$("[data-fb-mode]").forEach((b) => b.classList.toggle("active", b === btn));
        $("#feedbackSubmitForm")?.classList.toggle("hidden", mode !== "send");
        $("#feedbackTrackForm")?.classList.toggle("hidden", mode !== "track");
      })
    );

    $("#feedbackSubmitForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const msgEl = $("#feedbackSubmitMsg");
      msgEl.classList.add("hidden");
      const payload = Object.fromEntries(new FormData(e.target).entries());
      try {
        const res = await fetch("/api/feedback", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const out = await res.json();
        if (!res.ok || !out.ok) {
          msgEl.className = "form-error";
          msgEl.textContent = out.error || "ส่งเรื่องไม่สำเร็จ";
          msgEl.classList.remove("hidden");
          return;
        }
        msgEl.className = "form-status";
        msgEl.textContent = `ส่งเรื่องถึงผู้อำนวยการเรียบร้อยแล้ว! เลขที่อ้างอิงของคุณคือ ${out.id}`;
        msgEl.classList.remove("hidden");
        e.target.reset();
      } catch {
        msgEl.className = "form-error";
        msgEl.textContent = "ไม่สามารถเชื่อมต่อระบบสายตรงได้";
        msgEl.classList.remove("hidden");
      }
    });

    $("#feedbackTrackForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const q = $("#fbTrackQuery").value.trim();
      const box = $("#feedbackTrackResult");
      box.innerHTML = `<p class="panel-desc">กำลังค้นหา...</p>`;
      try {
        const res = await fetch(`/api/feedback?q=${encodeURIComponent(q)}`);
        const out = await res.json();
        if (!res.ok || !out.ok || !out.item) {
          box.innerHTML = `<p class="form-error">${escapeHtml(out.error || "ไม่พบเลขที่อ้างอิงนี้")}</p>`;
          return;
        }
        const it = out.item;
        box.innerHTML = `
          <div class="admin-item" style="flex-direction:column;align-items:stretch;gap:6px">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
              <strong>${escapeHtml(it.id)} — ${escapeHtml(it.subject)}</strong>
              <span class="badge badge-semester">${escapeHtml(it.status)}</span>
            </div>
            <div class="admin-item-sub">ประเภท: ${escapeHtml(it.topic_type)}</div>
            ${it.reply_note ? `<div style="margin-top:4px;padding:8px 10px;border-radius:8px;background:var(--surface);border:1px solid var(--border);font-size:0.85rem"><strong>คำชี้แจงจากโรงเรียน:</strong> ${escapeHtml(it.reply_note)}</div>` : ""}
          </div>
        `;
      } catch {
        box.innerHTML = `<p class="form-error">ไม่สามารถเชื่อมต่อระบบตรวจสอบสถานะได้</p>`;
      }
    });

    // Floating Quick Contact FAB
    $("#fabToggle")?.addEventListener("click", (e) => {
      e.stopPropagation();
      const menu = $("#fabMenu");
      if (!menu) return;
      const willOpen = menu.classList.contains("hidden");
      menu.classList.toggle("hidden", !willOpen);
      $("#fabToggle").setAttribute("aria-expanded", String(willOpen));
      $("#fabToggle .fab-icon-open")?.classList.toggle("hidden", willOpen);
      $("#fabToggle .fab-icon-close")?.classList.toggle("hidden", !willOpen);
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest("#fabContact")) {
        $("#fabMenu")?.classList.add("hidden");
        $("#fabToggle")?.setAttribute("aria-expanded", "false");
        $("#fabToggle .fab-icon-open")?.classList.remove("hidden");
        $("#fabToggle .fab-icon-close")?.classList.add("hidden");
      }
    });

    // Splash Popup dismiss controls
    $("#splashCloseBtn")?.addEventListener("click", closeSplashPopup);
    $("#splashOkBtn")?.addEventListener("click", closeSplashPopup);
    $("#splashPopupModal")?.addEventListener("click", (e) => {
      if (e.target === $("#splashPopupModal")) closeSplashPopup();
    });

    $$(".modal-backdrop").forEach((backdrop) =>
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
          if (backdrop.id === "splashPopupModal") closeSplashPopup();
          else backdrop.classList.add("hidden");
        }
      })
    );

    window.addEventListener("popstate", () => {
      const p = getPageFromLocation();
      if (p !== state.page) navigateTo(p, { replace: true });
    });

    window.addEventListener("hashchange", () => {
      const h = (window.location.hash || "").replace(/^#/, "").trim().toLowerCase();
      if (VALID_PAGES.includes(h)) navigateTo(h, { replace: true });
    });
  }

  let splashShownOnce = false;
  function todayIsoLocal() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function closeSplashPopup() {
    if ($("#splashDismissToday")?.checked) {
      localStorage.setItem("portal_popup_dismissed_date", todayIsoLocal());
    }
    closeModal("splashPopupModal");
  }

  function maybeShowSplashPopup() {
    if (splashShownOnce) return;
    if (String(SITE_SETTINGS.popupEnabled) !== "1") return;
    const hasImg = Boolean(String(SITE_SETTINGS.popupImage || "").trim());
    const hasTitle = Boolean(String(SITE_SETTINGS.popupTitle || "").trim());
    if (!hasImg && !hasTitle) return;
    if (localStorage.getItem("portal_popup_dismissed_date") === todayIsoLocal()) return;

    splashShownOnce = true;
    const imgWrap = $("#splashImageWrap");
    const imgEl = $("#splashPopupImg");
    const titleEl = $("#splashPopupTitle");
    const ctaEl = $("#splashPopupCta");
    if (hasImg && imgWrap && imgEl) {
      imgEl.src = convertDriveUrlClient(SITE_SETTINGS.popupImage, "w1600");
      imgWrap.classList.remove("hidden");
    } else {
      imgWrap?.classList.add("hidden");
    }
    if (titleEl) titleEl.textContent = SITE_SETTINGS.popupTitle || "";
    if (ctaEl) {
      const link = String(SITE_SETTINGS.popupLink || "").trim();
      if (link) {
        ctaEl.href = link;
        ctaEl.textContent = SITE_SETTINGS.popupButtonText || "ดูรายละเอียดเพิ่มเติม";
        ctaEl.classList.remove("hidden");
      } else {
        ctaEl.classList.add("hidden");
      }
    }
    openModal("splashPopupModal");
  }

  async function hydrateFromD1() {
    if (window.location.protocol === "file:") return;
    try {
      const res = await fetch("/api/portal", { headers: { Accept: "application/json" } });
      if (!res.ok) return;
      const data = await res.json();
      if (data.source !== "d1") return;

      if (Array.isArray(data.services) && data.services.length > 0) SERVICES = data.services;
      if (Array.isArray(data.announcements) && data.announcements.length > 0) ANNOUNCEMENTS = data.announcements;
      if (Array.isArray(data.events) && data.events.length > 0) CALENDAR_EVENTS = data.events;
      if (Array.isArray(data.slides) && data.slides.length > 0) SLIDES = data.slides;
      if (Array.isArray(data.gallery) && data.gallery.length > 0) GALLERY = data.gallery;
      if (Array.isArray(data.teachers) && data.teachers.length > 0) TEACHERS = data.teachers;
      if (Array.isArray(data.extraStaff)) EXTRA_STAFF = data.extraStaff;
      if (Array.isArray(data.documents) && data.documents.length > 0) DOCUMENTS = data.documents;
      if (Array.isArray(data.menus)) MENUS = data.menus;
      if (Array.isArray(data.teacherSites)) TEACHER_SITES = data.teacherSites;
      if (Array.isArray(data.bellSchedule) && data.bellSchedule.length > 0) BELL_SCHEDULE = data.bellSchedule;
      if (data.settings && Object.keys(data.settings).length > 0) {
        Object.assign(SITE_SETTINGS, data.settings);
        applySiteSettings();
        applyLanguage();
        maybeShowSplashPopup();
        return;
      }
      renderAll();
      maybeShowSplashPopup();
    } catch {
      // Keep built-in fallback data when offline
    }
  }

  let googleGisInitialized = false;

  async function handleGoogleCredentialResponse(response) {
    const errEl = $("#loginError");
    if (errEl) errEl.classList.add("hidden");
    if (!response || !response.credential) return;

    try {
      const res = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential: response.credential }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (errEl) {
          errEl.textContent = data.error || "ไม่สามารถเข้าสู่ระบบด้วย Google ได้";
          errEl.classList.remove("hidden");
        }
        return;
      }

      const detectedRole = data.role || "teacher";
      if (detectedRole === "admin" && data.token) {
        state.adminToken = data.token;
        localStorage.setItem("portal_admin_token", data.token);
      } else {
        state.adminToken = "";
        localStorage.removeItem("portal_admin_token");
      }

      const displayName = (state.lang === "th" ? data.user?.thName : data.user?.enName) || "Teacher";
      signInDemo(detectedRole, displayName, data.user || null);
      closeModal("loginModal");
    } catch {
      if (errEl) {
        errEl.textContent = "ไม่สามารถเชื่อมต่อ /api/auth/google ได้";
        errEl.classList.remove("hidden");
      }
    }
  }

  function initGoogleSignIn() {
    const btnWrap = $("#googleSignInBtn");
    if (!btnWrap || !window.google?.accounts?.id) return;
    if (!googleGisInitialized) {
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleGoogleCredentialResponse,
      });
      googleGisInitialized = true;
    }
    btnWrap.innerHTML = "";
    window.google.accounts.id.renderButton(btnWrap, {
      theme: "outline",
      size: "large",
      width: 340,
      text: "signin_with",
      shape: "pill",
      locale: state.lang === "th" ? "th" : "en",
    });
  }

  // Init
  applySiteSettings();
  applyTheme();
  bindEvents();
  navigateTo(state.page, { replace: true, skipScroll: true });
  applyLanguage();
  startSlideAutoPlay();
  hydrateFromD1();
  window.addEventListener("load", initGoogleSignIn);
})();
