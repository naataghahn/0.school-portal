-- School Portal tables for shared Cloudflare D1 database: school-db
-- Uses portal_ prefix to avoid conflicts with existing tables from the other 3 programs.

CREATE TABLE IF NOT EXISTS portal_services (
  id TEXT PRIMARY KEY,
  icon TEXT NOT NULL,
  category TEXT NOT NULL,
  roles TEXT NOT NULL, -- JSON array string e.g. '["student","teacher"]'
  th_title TEXT NOT NULL,
  en_title TEXT NOT NULL,
  th_desc TEXT NOT NULL,
  en_desc TEXT NOT NULL,
  url TEXT NOT NULL,
  color TEXT NOT NULL DEFAULT '#2563eb',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS portal_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS portal_announcements (
  id TEXT PRIMARY KEY,
  cat TEXT NOT NULL, -- urgent | academic | activity
  th_date TEXT NOT NULL,
  en_date TEXT NOT NULL,
  th_title TEXT NOT NULL,
  en_title TEXT NOT NULL,
  th_summary TEXT NOT NULL,
  en_summary TEXT NOT NULL,
  th_body TEXT NOT NULL,
  en_body TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS portal_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event_date TEXT NOT NULL, -- YYYY-MM-DD
  event_time TEXT NOT NULL,
  th_title TEXT NOT NULL,
  en_title TEXT NOT NULL
);

-- Seed initial services
INSERT OR IGNORE INTO portal_services (id, icon, category, roles, th_title, en_title, th_desc, en_desc, url, color, sort_order) VALUES
('lms', 'book', 'academic', '["student","teacher"]', 'ระบบจัดการการเรียนรู้ (LMS)', 'Learning Management (LMS)', 'ส่งการบ้าน ดาวน์โหลดเอกสารประกอบการเรียน และทำแบบทดสอบออนไลน์', 'Submit assignments, access course materials, and take online quizzes.', 'https://lms.school.ac.th', '#2563eb', 1),
('grades', 'award', 'academic', '["student","teacher","parent"]', 'ระบบวัดผลและผลการเรียน', 'Grades & Academic Report', 'ตรวจสอบเกรดเฉลี่ย คะแนนเก็บรายวิชา และรายงานผลพัฒนาการผู้เรียน', 'Check GPA, subject scores, and student progress reports.', 'https://grade.school.ac.th', '#7c3aed', 2),
('timetable', 'calendar', 'academic', '["student","teacher","parent"]', 'ตารางเรียนและตารางสอน', 'Timetable & Room Schedule', 'ดูตารางเรียนรายสัปดาห์ ห้องเรียน และตารางสอบกลางภาค/ปลายภาค', 'View weekly class schedules, room assignments, and exam timetables.', 'https://schedule.school.ac.th', '#0284c7', 3),
('attendance', 'clipboard', 'admin', '["teacher","parent","student"]', 'เช็กชื่อและบันทึกการมาเรียน', 'Attendance & Leave System', 'บันทึกเวลาเข้า-ออกโรงเรียน แจ้งลาป่วย/ลากิจออนไลน์สำหรับผู้ปกครอง', 'Track daily attendance and submit student leave requests online.', 'https://attendance.school.ac.th', '#059669', 4),
('tuition', 'wallet', 'admin', '["parent","student"]', 'การเงินและค่าบำรุงการศึกษา', 'Tuition & Billing Portal', 'พิมพ์ใบแจ้งชำระเงิน ชำระผ่าน QR Code และดาวน์โหลดใบเสร็จรับเงิน', 'Download invoices, pay via QR, and access official receipts.', 'https://finance.school.ac.th', '#d97706', 5),
('hr-staff', 'users', 'admin', '["teacher"]', 'ระบบงานบุคคลและเอกสารครู', 'Staff HR & Leave Portal', 'ยื่นใบลาครู ดาวน์โหลดสลิปเงินเดือน และจัดการภาระงานสอน', 'Submit staff leave, view payslips, and manage teaching workloads.', 'https://hr.school.ac.th', '#0d9488', 6),
('library', 'library', 'academic', '["student","teacher","parent"]', 'ห้องสมุดดิจิทัล & E-Book', 'Digital Library & E-Books', 'สืบค้นหนังสือ ยืม-คืนสื่อการเรียนรู้ และฐานข้อมูลวิจัยออนไลน์', 'Search catalog, borrow e-books, and browse academic databases.', 'https://library.school.ac.th', '#4f46e5', 7),
('canteen', 'utensils', 'campus', '["student","parent","teacher"]', 'บัตรอาหารอัจฉริยะ (Smart Canteen)', 'Smart Canteen & Top-up', 'เติมเงินบัตรอาหาร ดูเมนูประจำวัน และตรวจสอบประวัติการใช้จ่าย', 'Top up meal cards, check daily menus, and view spending history.', 'https://canteen.school.ac.th', '#ea580c', 8),
('bus', 'bus', 'campus', '["parent","student"]', 'ติดตามรถรับ-ส่งนักเรียน', 'School Bus GPS Tracker', 'ดูตำแหน่งรถรับ-ส่งแบบเรียลไทม์ พร้อมแจ้งเตือนเมื่อใกล้ถึงจุดรับ', 'Track school bus routes in real time with arrival notifications.', 'https://bus.school.ac.th', '#ca8a04', 9),
('mail', 'mail', 'support', '["student","teacher"]', 'อีเมลองค์กร (@school.ac.th)', 'School Workspace Mail', 'รับส่งอีเมลทางการของโรงเรียนและใช้งานพื้นที่เก็บไฟล์คลาวด์', 'Access official school email and cloud drive storage.', 'https://mail.school.ac.th', '#dc2626', 10),
('helpdesk', 'lifeBuoy', 'support', '["student","teacher","parent"]', 'ศูนย์ช่วยเหลือและแจ้งซ่อมไอที', 'IT Helpdesk & Support', 'รีเซ็ตรหัสผ่าน แจ้งปัญหาอินเทอร์เน็ต หรือขอรับคำปรึกษาการใช้งาน', 'Reset passwords, report Wi-Fi issues, or request technical support.', 'https://help.school.ac.th', '#475569', 11),
('counseling', 'shield', 'campus', '["student","parent"]', 'แนะแนวและปรึกษานักเรียน', 'Counseling & Guidance', 'นัดหมายครูแนะแนว วางแผนศึกษาต่อ และข้อมูลทุนการศึกษา', 'Book counselor appointments, university planning, and scholarships.', 'https://guidance.school.ac.th', '#db2777', 12);

-- Seed default site settings
INSERT OR IGNORE INTO portal_settings (key, value) VALUES
('schoolNameTh', 'โรงเรียนวัฒนศึกษา'),
('schoolNameEn', 'Watthanashuksa School'),
('taglineTh', 'ศูนย์รวมระบบบริการการศึกษา'),
('taglineEn', 'Unified Education Services Portal'),
('semesterTh', 'ภาคเรียนที่ 1 / 2569'),
('semesterEn', 'Semester 1 / 2026'),
('primaryColor', '#1d4ed8'),
('accentColor', '#d97706'),
('logoUrl', 'https://drive.google.com/thumbnail?id=1I9gfOYHPcNMftZabvUzLgbctmOvkTbVt&sz=w500'),
('contactEmail', 'info@watthanashuksa.ac.th'),
('contactPhone', '02-123-4567'),
('contactAddressTh', 'โรงเรียนวัฒนศึกษา'),
('contactAddressEn', 'Watthanashuksa School');

-- Seed initial announcements
INSERT OR IGNORE INTO portal_announcements (id, cat, th_date, en_date, th_title, en_title, th_summary, en_summary, th_body, en_body) VALUES
('ann-1', 'urgent', '13 ธ.ค. 2569', '13 Dec 2026', 'ประกาศกำหนดการลงทะเบียนเรียนและชำระค่าบำรุงการศึกษา ภาคเรียนที่ 2/2569', 'Course Registration & Tuition Payment Schedule — Semester 2/2026', 'ผู้ปกครองและนักเรียนสามารถดำเนินการผ่านระบบการเงินได้ตั้งแต่วันนี้ถึง 25 ธ.ค. 2569', 'Parents and students can complete registration and billing online until 25 Dec 2026.', 'ฝ่ายทะเบียนและงานการเงินขอแจ้งกำหนดการลงทะเบียนเรียนและชำระค่าบำรุงการศึกษาประจำภาคเรียนที่ 2 ปีการศึกษา 2569 โดยสามารถพิมพ์ใบแจ้งยอดและชำระผ่าน QR PromptPay ในระบบการเงินออนไลน์ได้ทันที', 'The Registrar and Finance Office announces the Semester 2/2026 registration and tuition payment window. Invoices and QR PromptPay options are available in the Tuition & Billing Portal until 25 Dec 2026.'),
('ann-2', 'academic', '11 ธ.ค. 2569', '11 Dec 2026', 'เปิดรับสมัครโครงงานวิทยาศาสตร์และนวัตกรรมระดับมัธยมศึกษา', 'Call for Submissions: Secondary Science & Innovation Fair', 'ส่งบทคัดย่อโครงงานผ่านระบบ LMS ภายในวันที่ 20 ธ.ค. 2569', 'Submit project abstracts via the LMS portal by 20 Dec 2026.', 'กลุ่มสาระการเรียนรู้วิทยาศาสตร์และเทคโนโลยีเชิญชวนนักเรียนระดับ ม.1 - ม.6 ส่งผลงานเข้าประกวดในงาน Satit Innovation Fair 2026 ชิงทุนสนับสนุนโครงงานและเกียรติบัตรระดับโรงเรียน', 'The Science & Technology Department invites Grade 7–12 students to submit project abstracts for the Satit Innovation Fair 2026 via the LMS portal.'),
('ann-3', 'activity', '9 ธ.ค. 2569', '9 Dec 2026', 'งานกีฬาสีสัมพันธ์และกิจกรรมวันผู้ปกครองพบครู (Open House)', 'Annual Sports Day & Parent-Teacher Open House', 'ขอเชิญผู้ปกครองร่วมชมขบวนพาเหรดและพบครูที่ปรึกษา ณ อาคารอเนกประสงค์', 'Parents are invited to join the Sports Day parade and meet homeroom teachers.', 'โรงเรียนจัดกิจกรรมกีฬาสีสัมพันธ์ควบคู่กับช่วงพบปะครูที่ปรึกษาเพื่อรับฟังพัฒนาการของผู้เรียนรายบุคคล กรุณาลงทะเบียนเข้าร่วมล่วงหน้าผ่านพอร์ทัลผู้ปกครอง', 'Join us for our Annual Sports Day alongside individual Parent-Teacher consultations at the Multi-Purpose Hall.');

-- Seed sample calendar events
INSERT OR IGNORE INTO portal_events (id, event_date, event_time, th_title, en_title) VALUES
(1, '2026-12-15', '09:00 - 11:30', 'ประชุมหัวหน้าชั้นเรียนและสภานักเรียน', 'Student Council & Class Leaders Meeting'),
(2, '2026-12-18', '08:30 - 15:00', 'วันเปิดบ้านวิชาการ (Academic Open House)', 'Academic Open House Day'),
(3, '2026-12-20', 'ตลอดวัน / All Day', 'กำหนดส่งบทคัดย่อโครงงานวิทยาศาสตร์', 'Science Project Abstract Deadline');
