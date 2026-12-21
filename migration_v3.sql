-- Migration v3 for existing school-db instances
-- Adds cover_image & gallery_json to portal_announcements, plus portal_slides, portal_gallery, and school website settings.

ALTER TABLE portal_announcements ADD COLUMN cover_image TEXT NOT NULL DEFAULT '';
ALTER TABLE portal_announcements ADD COLUMN gallery_json TEXT NOT NULL DEFAULT '[]';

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

INSERT OR IGNORE INTO portal_slides (id, image_url, th_title, en_title, th_subtitle, en_subtitle, cta_label_th, cta_label_en, cta_target, sort_order) VALUES
('slide-1', 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=80', 'มุ่งสู่ความเป็นเลิศทางวิชาการและคุณธรรม', 'Empowering Learners for a Brighter Future', 'โรงเรียนวัฒนศึกษา — สถานศึกษาแห่งการเรียนรู้ยุคดิจิทัล เชื่อมโยงนักเรียน ครู และผู้ปกครองไว้ในที่เดียว', 'Watthanashuksa School — A modern learning community connecting students, teachers, and parents.', 'เข้าสู่ระบบบริการ', 'Open Portal', 'portal', 1),
('slide-2', 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=80', 'นวัตกรรมการเรียนรู้สู่ศตวรรษที่ 21', '21st Century Innovation & Learning', 'บูรณาการเทคโนโลยีสารสนเทศ ตารางเรียนออนไลน์ และระบบดูแลช่วยเหลือนักเรียนอย่างครบวงจร', 'Integrating smart campus systems, digital classrooms, and student care.', 'ดูข่าวและกิจกรรม', 'News & Gallery', 'news', 2);

INSERT OR IGNORE INTO portal_gallery (id, album, image_url, th_caption, en_caption, event_date, sort_order) VALUES
('gal-1', 'วิชาการ', 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80', 'กิจกรรมโครงงานและทักษะการทำงานเป็นทีม', 'Student Collaborative Project Workshop', '2026-12-10', 1),
('gal-2', 'กิจกรรม', 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80', 'บรรยากาศการจัดการเรียนรู้เชิงรุกในห้องเรียน', 'Active Learning Classroom Session', '2026-12-05', 2),
('gal-3', 'กีฬาและดนตรี', 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80', 'กิจกรรมส่งเสริมสุขภาพและกีฬาภายในโรงเรียน', 'Annual School Sports & Athletics', '2026-11-28', 3),
('gal-4', 'เทคโนโลยี', 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80', 'ห้องปฏิบัติการคอมพิวเตอร์และนวัตกรรมดิจิทัล', 'Digital Technology & Coding Lab', '2026-11-20', 4);

INSERT OR REPLACE INTO portal_settings (key, value) VALUES
('primaryColor', '#eab308'),
('accentColor', '#18181b');

INSERT OR IGNORE INTO portal_settings (key, value) VALUES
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
('mapEmbedUrl', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3759.843820742765!2d99.73816306584577!3d19.54831759903775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30d771cba49caf01%3A0x459d8847386e58b4!2z4LmC4Lij4LiH4LmA4Lij4Li14Lii4LiZ4Lin4Lix4LiS4LiZ4Lio4Li24LiB4Lip4Liy!5e0!3m2!1sth!2sth!4v1797869162196!5m2!1sth!2sth'),
('facebookUrl', 'https://facebook.com'),
('lineUrl', 'https://line.me'),
('youtubeUrl', 'https://youtube.com');
