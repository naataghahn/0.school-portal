-- Migration v4: External Staff / Board Members & Organization Chart Image
CREATE TABLE IF NOT EXISTS portal_staff_extra (
  id TEXT PRIMARY KEY,
  group_name TEXT NOT NULL DEFAULT 'คณะกรรมการสถานศึกษา',
  name TEXT NOT NULL,
  position TEXT NOT NULL,
  department TEXT NOT NULL DEFAULT '',
  photo_url TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0
);

INSERT OR IGNORE INTO portal_settings (key, value) VALUES
('orgChartImage', '');
