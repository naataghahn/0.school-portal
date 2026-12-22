-- Migration v5: Online Student Admissions table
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
