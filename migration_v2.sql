-- Migration v2 for existing school-db instances
-- Run this in Cloudflare D1 Console if you already ran schema.sql previously.

ALTER TABLE portal_services ADD COLUMN color TEXT NOT NULL DEFAULT '#2563eb';

CREATE TABLE IF NOT EXISTS portal_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

INSERT OR IGNORE INTO portal_settings (key, value) VALUES
('schoolNameTh', 'โรงเรียนสาธิตนวัตกรรม'),
('schoolNameEn', 'Satit Innovation School'),
('taglineTh', 'ศูนย์รวมระบบบริการการศึกษา'),
('taglineEn', 'Unified Education Services Portal'),
('semesterTh', 'ภาคเรียนที่ 2 / 2569'),
('semesterEn', 'Semester 2 / 2026'),
('primaryColor', '#1d4ed8'),
('accentColor', '#d97706'),
('logoUrl', ''),
('contactEmail', 'info@school.ac.th'),
('contactPhone', '02-123-4567'),
('contactAddressTh', 'เลขที่ 99 ถนนการศึกษา เขตปทุมวัน กรุงเทพฯ 10330'),
('contactAddressEn', '99 Education Rd, Pathum Wan, Bangkok 10330');
