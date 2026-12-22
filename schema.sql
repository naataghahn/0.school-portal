-- Complete School Website & Portal schema for Cloudflare D1: school-db
-- Uses portal_ prefix to avoid conflicts with existing tables from the other 3 programs.

CREATE TABLE IF NOT EXISTS portal_services (
  id TEXT PRIMARY KEY,
  icon TEXT NOT NULL,
  category TEXT NOT NULL,
  roles TEXT NOT NULL,
  th_title TEXT NOT NULL,
  en_title TEXT NOT NULL,
  th_desc TEXT NOT NULL,
  en_desc TEXT NOT NULL,
  url TEXT NOT NULL,
  color TEXT NOT NULL DEFAULT '#eab308',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS portal_announcements (
  id TEXT PRIMARY KEY,
  cat TEXT NOT NULL,
  th_date TEXT NOT NULL,
  en_date TEXT NOT NULL,
  th_title TEXT NOT NULL,
  en_title TEXT NOT NULL,
  th_summary TEXT NOT NULL,
  en_summary TEXT NOT NULL,
  th_body TEXT NOT NULL,
  en_body TEXT NOT NULL,
  cover_image TEXT NOT NULL DEFAULT '',
  gallery_json TEXT NOT NULL DEFAULT '[]',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS portal_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event_date TEXT NOT NULL,
  event_time TEXT NOT NULL,
  th_title TEXT NOT NULL,
  en_title TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS portal_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS portal_slides (
  id TEXT PRIMARY KEY,
  image_url TEXT NOT NULL,
  th_title TEXT NOT NULL,
  en_title TEXT NOT NULL,
  th_subtitle TEXT NOT NULL,
  en_subtitle TEXT NOT NULL,
  cta_label_th TEXT NOT NULL DEFAULT 'ระบบบริการออนไลน์',
  cta_label_en TEXT NOT NULL DEFAULT 'Online Services',
  cta_target TEXT NOT NULL DEFAULT 'portal',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS portal_gallery (
  id TEXT PRIMARY KEY,
  album TEXT NOT NULL,
  image_url TEXT NOT NULL,
  th_caption TEXT NOT NULL,
  en_caption TEXT NOT NULL,
  event_date TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS portal_staff_extra (
  id TEXT PRIMARY KEY,
  group_name TEXT NOT NULL DEFAULT 'คณะกรรมการสถานศึกษา',
  name TEXT NOT NULL,
  position TEXT NOT NULL,
  department TEXT NOT NULL DEFAULT '',
  photo_url TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS portal_admissions (
  id TEXT PRIMARY KEY,
  student_name TEXT NOT NULL,
  birth_date TEXT NOT NULL DEFAULT '',
  level TEXT NOT NULL,
  parent_name TEXT NOT NULL,
  parent_phone TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'รอตรวจสอบ',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS portal_documents (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL DEFAULT 'เอกสารทั่วไป',
  ita_code TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  file_url TEXT NOT NULL,
  doc_date TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS portal_feedback (
  id TEXT PRIMARY KEY,
  topic_type TEXT NOT NULL DEFAULT 'ข้อเสนอแนะ',
  sender_name TEXT NOT NULL DEFAULT 'ไม่ประสงค์ออกนาม',
  contact TEXT NOT NULL DEFAULT '',
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'รับเรื่องแล้ว',
  reply_note TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Seed initial services
INSERT OR IGNORE INTO portal_services (id, icon, category, roles, th_title, en_title, th_desc, en_desc, url, color, sort_order) VALUES
('lms', 'book', 'academic', '["student","teacher"]', 'ระบบฐานข้อมูลกลาง & วิชาการ', 'Central Academic System', 'เช็กชื่อเข้าเรียน ผลการเรียน ปพ.3 ชุมนุม และเยี่ยมบ้านนักเรียน', 'Attendance, grades, transcripts, clubs, and student home visits.', 'https://lms.school.ac.th', '#ca8a04', 1),
('hr-staff', 'users', 'admin', '["teacher"]', 'ระบบบุคลากร (HR System)', 'HR & Staff Portal', 'ลงเวลาปฏิบัติงาน ยื่นใบลาออนไลน์ จัดการพัสดุและครุภัณฑ์', 'Staff check-in, leave requests, and asset inventory management.', 'https://hr.school.ac.th', '#18181b', 2),
('timetable', 'calendar', 'academic', '["student","teacher","parent"]', 'ระบบจัดตารางสอนออนไลน์', 'Online Timetable System', 'ตรวจสอบตารางเรียน ตารางสอน และตารางสอนแทนแบบเรียลไทม์', 'View class timetables, teacher schedules, and substitution logs.', 'https://schedule.school.ac.th', '#d97706', 3),
('grades', 'award', 'academic', '["student","teacher","parent"]', 'ระบบวัดผลและผลการเรียน', 'Grades & Academic Report', 'ตรวจสอบเกรดเฉลี่ย คะแนนเก็บรายวิชา และรายงานผลพัฒนาการผู้เรียน', 'Check GPA, subject scores, and student progress reports.', 'https://grade.school.ac.th', '#0f766e', 4),
('attendance', 'clipboard', 'admin', '["teacher","parent","student"]', 'เช็กชื่อและบันทึกการมาเรียน', 'Attendance & Leave System', 'บันทึกเวลาเข้า-ออกโรงเรียน แจ้งลาป่วย/ลากิจออนไลน์สำหรับผู้ปกครอง', 'Track daily attendance and submit student leave requests online.', 'https://attendance.school.ac.th', '#059669', 5),
('library', 'library', 'academic', '["student","teacher","parent"]', 'ห้องสมุดดิจิทัล & E-Book', 'Digital Library & E-Books', 'สืบค้นหนังสือ ยืม-คืนสื่อการเรียนรู้ และฐานข้อมูลวิจัยออนไลน์', 'Search catalog, borrow e-books, and browse academic databases.', 'https://library.school.ac.th', '#2563eb', 6),
('helpdesk', 'lifeBuoy', 'support', '["student","teacher","parent"]', 'ศูนย์ช่วยเหลือและแจ้งซ่อมไอที', 'IT Helpdesk & Support', 'รีเซ็ตรหัสผ่าน แจ้งปัญหาอินเทอร์เน็ต หรือขอรับคำปรึกษาการใช้งาน', 'Reset passwords, report Wi-Fi issues, or request technical support.', 'https://help.school.ac.th', '#52525b', 7);

-- Seed initial announcements with cover images
INSERT OR IGNORE INTO portal_announcements (id, cat, th_date, en_date, th_title, en_title, th_summary, en_summary, th_body, en_body, cover_image, gallery_json) VALUES
('ann-1', 'urgent', '21 ธ.ค. 2569', '21 Dec 2026', 'เปิดรับสมัครนักเรียนใหม่ ประจำปีการศึกษา 2570', 'New Student Admissions Open — Academic Year 2027', 'เปิดรับสมัครระดับชั้นอนุบาล ประถมศึกษา และมัธยมศึกษา พร้อมทุนส่งเสริมความสามารถพิเศษ', 'Admissions open for Kindergarten, Primary, and Secondary levels with talent scholarships.', 'โรงเรียนวัฒนศึกษาเปิดรับสมัครนักเรียนใหม่ประจำปีการศึกษา 2570 สามารถติดต่อสอบถามได้ที่ห้องธุรการ หรือติดตามรายละเอียดกำหนดการสอบคัดเลือกผ่านเว็บไซต์โรงเรียน', 'Watthanashuksa School welcomes applications for Academic Year 2027. Visit the Admissions Office or check the portal calendar for exam dates.', 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=80', '["https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80"]'),
('ann-2', 'academic', '18 ธ.ค. 2569', '18 Dec 2026', 'สัปดาห์วิชาการและนิทรรศการโครงงานนวัตกรรมนักเรียน', 'Academic Week & Student Innovation Exhibition', 'ชมผลงานโครงงานวิทยาศาสตร์ คอมพิวเตอร์ และศิลปะสร้างสรรค์ของนักเรียนทุกระดับชั้น', 'Explore science, coding, and creative arts projects by students across all grades.', 'กลุ่มสาระการเรียนรู้ร่วมจัดงานสัปดาห์วิชาการ เปิดเวทีให้นักเรียนนำเสนอโครงงานนวัตกรรมและทักษะการสื่อสาร พร้อมเชิญผู้ปกครองร่วมชมผลงาน', 'Join our annual Academic Week featuring student-led science and innovation booths, creative showcases, and open classrooms.', 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80', '["https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80"]'),
('ann-3', 'activity', '14 ธ.ค. 2569', '14 Dec 2026', 'กิจกรรมกีฬาสีสัมพันธ์และวันผู้ปกครองพบครู', 'Annual Sports Day & Parent-Teacher Open House', 'รวมภาพบรรยากาศขบวนพาเหรด การแข่งขันกีฬา และกิจกรรมพบปะครูที่ปรึกษา', 'Highlights from the Sports Day parade, athletics competitions, and parent consultations.', 'โรงเรียนวัฒนศึกษาจัดกิจกรรมกีฬาสีสัมพันธ์เพื่อส่งเสริมความสามัคคี น้ำใจนักกีฬา และเปิดโอกาสให้ผู้ปกครองพบครูที่ปรึกษาเพื่อร่วมพัฒนาผู้เรียน', 'Our school hosted the Annual Sports Day to promote teamwork and healthy living alongside Parent-Teacher homeroom meetings.', 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1000&q=80', '[]');

-- Seed sample calendar events
INSERT OR IGNORE INTO portal_events (id, event_date, event_time, th_title, en_title) VALUES
(1, '2026-12-22', '09:00 - 11:30', 'ประชุมหัวหน้าชั้นเรียนและสภานักเรียน', 'Student Council & Class Leaders Meeting'),
(2, '2026-12-25', '08:30 - 15:00', 'วันเปิดบ้านวิชาการ (Academic Open House)', 'Academic Open House Day'),
(3, '2026-12-28', 'ตลอดวัน / All Day', 'กำหนดส่งบทคัดย่อโครงงานวิทยาศาสตร์', 'Science Project Abstract Deadline');

-- Seed hero slides
INSERT OR IGNORE INTO portal_slides (id, image_url, th_title, en_title, th_subtitle, en_subtitle, cta_label_th, cta_label_en, cta_target, sort_order) VALUES
('slide-1', 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=80', 'มุ่งสู่ความเป็นเลิศทางวิชาการและคุณธรรม', 'Empowering Learners for a Brighter Future', 'โรงเรียนวัฒนศึกษา — สถานศึกษาแห่งการเรียนรู้ยุคดิจิทัล เชื่อมโยงนักเรียน ครู และผู้ปกครองไว้ในที่เดียว', 'Watthanashuksa School — A modern learning community connecting students, teachers, and parents.', 'เข้าสู่ระบบบริการ', 'Open Portal', 'portal', 1),
('slide-2', 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=80', 'นวัตกรรมการเรียนรู้สู่ศตวรรษที่ 21', '21st Century Innovation & Learning', 'บูรณาการเทคโนโลยีสารสนเทศ ตารางเรียนออนไลน์ และระบบดูแลช่วยเหลือนักเรียนอย่างครบวงจร', 'Integrating smart campus systems, digital classrooms, and student care.', 'ดูข่าวและกิจกรรม', 'News & Gallery', 'news', 2);

-- Seed gallery
INSERT OR IGNORE INTO portal_gallery (id, album, image_url, th_caption, en_caption, event_date, sort_order) VALUES
('gal-1', 'วิชาการ', 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80', 'กิจกรรมโครงงานและทักษะการทำงานเป็นทีม', 'Student Collaborative Project Workshop', '2026-12-10', 1),
('gal-2', 'กิจกรรม', 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80', 'บรรยากาศการจัดการเรียนรู้เชิงรุกในห้องเรียน', 'Active Learning Classroom Session', '2026-12-05', 2),
('gal-3', 'กีฬาและดนตรี', 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80', 'กิจกรรมส่งเสริมสุขภาพและกีฬาภายในโรงเรียน', 'Annual School Sports & Athletics', '2026-11-28', 3),
('gal-4', 'เทคโนโลยี', 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80', 'ห้องปฏิบัติการคอมพิวเตอร์และนวัตกรรมดิจิทัล', 'Digital Technology & Coding Lab', '2026-11-20', 4);

-- Seed default site settings (White-Yellow-Charcoal theme)
INSERT OR IGNORE INTO portal_settings (key, value) VALUES
('schoolNameTh', 'โรงเรียนวัฒนศึกษา'),
('schoolNameEn', 'Watthanashuksa School'),
('taglineTh', 'วิชาการเด่น เน้นคุณธรรม ก้าวล้ำเทคโนโลยี'),
('taglineEn', 'Knowledge, Virtue, and Innovation'),
('semesterTh', 'ภาคเรียนที่ 1 / 2569'),
('semesterEn', 'Semester 1 / 2026'),
('primaryColor', '#eab308'),
('accentColor', '#18181b'),
('logoUrl', 'https://drive.google.com/thumbnail?id=1I9gfOYHPcNMftZabvUzLgbctmOvkTbVt&sz=w500'),
('heroMottoTh', 'วิชาการเด่น เน้นคุณธรรม ก้าวล้ำเทคโนโลยี'),
('heroMottoEn', 'Excellence in Knowledge, Virtue, and Innovation'),
('visionTh', 'มุ่งพัฒนาผู้เรียนให้มีความเป็นเลิศทางวิชาการ มีคุณธรรมจริยธรรม และทักษะดิจิทัลที่ก้าวทันโลกยุคใหม่'),
('visionEn', 'To nurture students with academic excellence, strong ethics, and modern digital competencies.'),
('missionTh', '1. จัดการเรียนรู้เชิงรุก (Active Learning) ที่ผู้เรียนเป็นศูนย์กลาง\n2. ส่งเสริมคุณธรรม จริยธรรม และจิตสาธารณะ\n3. พัฒนาระบบสารสนเทศและสิ่งแวดล้อมที่เอื้อต่อการเรียนรู้'),
('missionEn', '1. Deliver student-centered Active Learning.\n2. Cultivate integrity and community spirit.\n3. Advance digital infrastructure for modern education.'),
('historyTh', 'โรงเรียนวัฒนศึกษามุ่งมั่นจัดการศึกษาที่มีคุณภาพ ผสานองค์ความรู้สมัยใหม่เข้ากับภูมิปัญญาไทย พร้อมนำระบบดิจิทัลมาเชื่อมโยงการดูแลนักเรียน ครู และผู้ปกครองอย่างใกล้ชิด'),
('historyEn', 'Watthanashuksa School is dedicated to quality education that blends modern innovation with strong values, connecting students, teachers, and parents seamlessly.'),
('principalNameTh', 'ผู้อำนวยการโรงเรียนวัฒนศึกษา'),
('principalNameEn', 'School Director'),
('principalTitleTh', 'ผู้อำนวยการสถานศึกษา'),
('principalTitleEn', 'Director of Watthanashuksa School'),
('principalPhoto', 'https://drive.google.com/thumbnail?id=1I9gfOYHPcNMftZabvUzLgbctmOvkTbVt&sz=w500'),
('principalQuoteTh', 'เราเชื่อว่าการศึกษาที่ดีคือการสร้างพื้นที่แห่งโอกาส ความสุข และการเติบโตอย่างรอบด้านให้กับนักเรียนทุกคน'),
('principalQuoteEn', 'We believe great education creates space for opportunity, joy, and holistic growth for every student.'),
('statStudents', '850+'),
('statTeachers', '65+'),
('statAwards', '120+'),
('statFounded', '2535'),
('contactEmail', 'info@watthanashuksa.ac.th'),
('contactPhone', '02-123-4567'),
('contactAddressTh', 'โรงเรียนวัฒนศึกษา'),
('contactAddressEn', 'Watthanashuksa School'),
('mapEmbedUrl', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3759.843820742765!2d99.73816306584577!3d19.54831759903775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30d771cba49caf01%3A0x459d8847386e58b4!2z4LmC4Lij4LiH4LmA4Lij4Li14Lii4LiZ4Lin4Lix4LiS4LiZ4Lio4Li24LiB4Lip4Liy!5e0!3m2!1sth!2sth!4v1797869162196!5m2!1sth!2sth'),
('orgChartImage', ''),
('facebookUrl', 'https://facebook.com'),
('lineUrl', 'https://line.me'),
('youtubeUrl', 'https://youtube.com');
