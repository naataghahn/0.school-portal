-- Migration v6: Document & ITA Download Center + Direct-to-Director Feedback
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

INSERT OR IGNORE INTO portal_documents (id, category, ita_code, title, description, file_url, doc_date, sort_order) VALUES
('doc-ita-o1', 'ITA / ข้อมูลสาธารณะ', 'O1', 'โครงสร้างและอำนาจหน้าที่ของสถานศึกษา', 'เอกสารแสดงโครงสร้างการบริหารงานและอำนาจหน้าที่โรงเรียนวัฒนศึกษา', 'https://drive.google.com', '2026-12-01', 1),
('doc-ita-o2', 'ITA / ข้อมูลสาธารณะ', 'O2', 'ข้อมูลผู้บริหารและช่องทางการติดต่อสถานศึกษา', 'รายละเอียดผู้บริหาร เบอร์โทรศัพท์ อีเมล และแผนที่สถานศึกษา', 'https://drive.google.com', '2026-12-01', 2),
('doc-cal-2569', 'วิชาการ', '', 'ปฏิทินการศึกษา ประจำปีการศึกษา 2569 (PDF)', 'กำหนดการเปิด-ปิดภาคเรียน วันสอบ และกิจกรรมสำคัญตลอดปีการศึกษา', 'https://drive.google.com', '2026-11-15', 3),
('doc-handbook', 'การรับสมัคร', '', 'ระเบียบการรับสมัครนักเรียนและคู่มือนักเรียน', 'คุณสมบัติ เอกสารประกอบการสมัคร และแนวปฏิบัติสำหรับนักเรียนและผู้ปกครอง', 'https://drive.google.com', '2026-12-10', 4);
