# AGENTS.md — กฎการทำงานของ AI และมาตรฐานการพัฒนา (`0.school-portal`)

ไฟล์นี้กำหนดกฎ มาตรฐาน และข้อห้ามสำหรับ AI Coding Agent และนักพัฒนาทุกคนที่เข้ามาแก้ไขโปรเจกต์ **`0.school-portal`** (เว็บไซต์และพอร์ทัลโรงเรียนวัฒนศึกษา)

---

## 1. ภาพรวมโปรเจกต์และบริบทระบบร่วม
- **โปรเจกต์:** `0.school-portal` (Cloudflare Pages + Pages Functions, Zero-Build Vanilla HTML/CSS/JS)
- **ฐานข้อมูลกลาง:** Cloudflare D1 ชื่อ **`school-db`** (binding ชื่อ `DB` ใน `wrangler.jsonc`) ใช้ร่วมกับอีก 3 ระบบของโรงเรียน:
  1. `1.school-system` (ระบบวิชาการ/นักเรียน/ครู)
  2. `2.hr-system` (ระบบบุคลากร HR)
  3. `3.timetable-system` (ระบบตารางสอน)
- **ข้อกำหนดตารางฐานข้อมูล:**
  - ตารางร่วมของระบบหลักเป็น **PascalCase** (`Teachers`, `Students`, `Config`, `TT_Config`, `Period_Settings`)
  - ตารางเฉพาะของพอร์ทัลต้องใช้ prefix **`portal_`** เสมอ (`portal_settings`, `portal_services`, `portal_announcements`, `portal_events`, `portal_slides`, `portal_gallery`, `portal_staff_extra`, `portal_admissions`, `portal_documents`, `portal_feedback`, `portal_menus`, `portal_teacher_sites`, `portal_awards`, `portal_videos`, `portal_stats_daily`, `portal_audit_logs`)
  - เมื่อเพิ่มตารางหรือคอลัมน์ใหม่ ต้องเพิ่ม `CREATE TABLE IF NOT EXISTS` / `ALTER TABLE` (ใน `try/catch`) ไว้ใน `ensurePortalSchema()` ของ `functions/api/admin.js` และเขียน fallback query ใน `functions/api/portal.js` เสมอ เพื่อไม่ให้หน้าเว็บพังหากยังไม่ได้รัน SQL manual

---

## 2. ข้อกำหนดด้าน UI/UX และธีม (ห้ามละเมิด)
1. **ธีมหน้าบ้าน (`index.html`):**
   - ต้องเป็นโทน **เหลือง–ขาว สว่างสะอาดตา** (`#eab308` / `#fef9c3` / `#fffdf7`)
   - ใช้สีดำ/ชาร์โคลเข้ม (`#18181b`) **เฉพาะแถบ Footer ด้านล่าง (`.site-footer`)** และป้ายเน้นเล็กๆ เท่านั้น ห้ามทำให้หน้าบ้านโดยรวมมืดทึบ
   - ห้ามให้ค่า `TT_Config.PRIMARY_COLOR` จากระบบตารางสอนมาทับธีมสีเหลือง–ขาวของพอร์ทัลใน `functions/api/portal.js`
   - ทุกคอมโพเนนต์ใหม่ต้องรองรับ **`[data-theme="dark"]`** ครบและมีความต่างสี (contrast) อ่านได้ชัดเจน
   - ทุกหน้าต้องรองรับจอมือถือตั้งแต่ **`390px`** ขึ้นไป โดย **ห้ามเกิด horizontal overflow** (`scrollWidth <= innerWidth`)
2. **ธีมหลังบ้าน (`admin.html`):**
   - คงธีม **Deep Navy Sidebar (`#0b2a5b → #0e3a78 → #082047`) + พื้นที่ทำงานสี Slate สว่าง (`#f8fafc`)** ให้ตรงแนวทางเดียวกับ `1.school-system`
   - ทุก Grid ที่มี input ต้องใส่ `min-width: 0` และใช้ `minmax(0, 1fr)` เพื่อป้องกันกล่องข้อมูลซ้อนทับกัน
3. **Navbar & ปุ่มบัญชี:**
   - ใช้ Navbar แบบ **2 แถว** (แถวบน: โลโก้ + เครื่องมือ + ปุ่มบัญชีวงกลม Avatar; แถวล่าง: เมนูหลักเต็มความกว้าง 100%)
   - **ห้ามเพิ่มปุ่ม `⚙️ จัดการหลังบ้าน` ซ้ำบนแถบเมนูหลัก** ให้วางเฉพาะในเมนู Dropdown ใต้รูป Avatar (`#accountDropdown`), เมนูมือถือ และการ์ดใน `/portal`
4. **ข้อมูลโรงเรียนวัฒนศึกษาที่ถูกต้อง (ห้ามใส่ข้อมูลผิด):**
   - ชื่อภาษาอังกฤษ: **`Wattanasuksa School`** (ไม่ใช่ `Watthanashuksa`) • ชื่อจีน: **`公立中华学校`**
   - ระดับชั้นที่เปิดสอน: **ป.1 – ม.3 (เน้นภาษาจีน) — ไม่มีระดับอนุบาล**
   - หน้าทำเนียบบุคลากร (`/staff`) และ Global Search: **แสดง `ครูประจำชั้น ...` ห้ามแสดง `Role` ระบบ** (`Admin,Teacher`, `assistant admin`) และห้ามแสดงรหัสพนักงานตัวเลขดิบหรือคำว่า `All`
5. **Routing & Cache-Bust:**
   - ใช้ **Clean URLs ไม่มี `#`** (`/`, `/about`, `/news`, `/staff`, `/teachers`, `/awards`, `/docs`, `/portal`, `/contact`) และรองรับลิงก์เดิม `#...` / bare path อัตโนมัติโดยไม่รีโหลดทั้งหน้า
   - ใน `index.html` ใช้ path แบบ root-relative (`/styles.css?v=...`, `/app.js?v=...`, `/admin.html`) เสมอ เพื่อไม่ให้ asset พังเมื่อเปิดหน้าย่อย
   - **ทุกครั้งที่แก้ไข `styles.css`, `app.js`, หรือ `admin.js` ต้องขยับเลข `?v=YYYYMMDDx`** ใน `index.html` และ/หรือ `admin.html` เสมอ

---

## 3. กฎด้านความปลอดภัยและการยืนยันตัวตน (Security Rules)
1. **ห้ามนำ `#loginRole` dropdown หรือปุ่ม "ทดลองเข้าสู่ระบบด่วน (Quick Demo Login)" กลับมาเด็ดขาด** — การตรวจบทบาทต้องตรวจจริงจากตาราง `Teachers` และ `Students` ใน `school-db` เท่านั้น
2. **สิทธิ์ Admin (`POST /api/admin`)** ต้องตรวจสอบผ่าน `getAdminActor(request, env)` ซึ่งเช็กทั้งลายเซ็น HMAC-SHA256, วันหมดอายุ `exp`, และตรวจ `Teachers.Role` จาก `school-db` ทุกครั้ง
3. **สิทธิ์ Teacher Self-Service (`POST /api/teacher`)** ต้องผ่าน `getTeacherActor(request, env)` (บล็อกนักเรียน 100%) และตรวจสอบความเป็นเจ้าของ (`owner_teacher_id`) ทุกครั้งก่อนแก้ไขหรือลบเว็บไซต์ครู ส่วนข่าวที่ครูส่งต้องบันทึกเป็นฉบับร่าง (`is_active = 0`) เสมอ
4. **ห้ามเปิดเผย Secret ออกใน `/api/portal` หรือฝั่ง Frontend:**
   - `lineChannelToken` ต้องถูกกรองออกใน `functions/api/portal.js` เสมอ (ส่งได้เฉพาะ flag `hasLineChannelToken: "1"`)
   - ห้ามใส่ API Key, Private Secret, รหัสผ่านจริง หรือ `.env` ลงใน Git repository
5. **ป้องกัน XSS:** ทุกข้อความที่ดึงจากฐานข้อมูลและนำมาแสดงด้วย `innerHTML` ต้องผ่าน `escapeHtml()` / `esc()` เสมอ หากมีการแปลง Markdown (เช่น เนื้อหาข่าว) ต้อง escape HTML ก่อนแปลงเสมอ และจำกัด URL ลิงก์/YouTube ด้วย regex ที่รัดกุม
6. **ห้ามใส่ `TRIM()` ครอบคอลัมน์ใน SQL query ของ `Teachers`/`Students`** (คงรูปแบบให้สอดคล้องกับระบบอื่นและตามคำสั่งเจ้าของโปรเจกต์)

---

## 4. มาตรฐานการเขียนโค้ดและขั้นตอนก่อน Commit
1. **ไม่มี Build Tool:** เขียนโค้ดให้รันได้ตรงๆ บนเบราว์เซอร์สมัยใหม่และ Cloudflare Workers runtime (Web Crypto API, `fetch`, `URL`, `Response.json`) ห้ามใช้ Node-only API (`fs`, `crypto` ของ Node) ในโฟลเดอร์ `functions/` หรือ `lib/`
2. **Google Drive Image URL:** ลิงก์รูปภาพทั้งหมดที่รับจากผู้ใช้ต้องรองรับการแปลงลิงก์ Google Drive เป็น `https://drive.google.com/thumbnail?id=<ID>&sz=<size>` อัตโนมัติ
3. **ตรวจสอบก่อน Commit & Push ทุกครั้ง:**
   - รัน `node --check` กับทุกไฟล์ JS ที่แก้ไข (ทั้งหน้าบ้าน, หลังบ้าน, `lib/`, `functions/`)
   - ทดสอบ boot & regression logic (เช่น `test_phase_a/b/c/d`) ให้ผ่าน 100% ก่อน `git push`
4. **ห้ามแก้ไข/ลบตารางของระบบอื่นใน `school-db`** (`Teachers`, `Students`, `Subjects`, `Attendance`, `HR_Config`, `Timetable_Slots`, `TT_Config`, `Period_Settings` ฯลฯ) — โปรเจกต์นี้อ่านตารางเหล่านั้นแบบ **Read-Only** เท่านั้น

---

## 5. ข้อควรจำสำหรับสภาพแวดล้อม Windows
- ใช้คำสั่ง PowerShell 5.1 (คั่นคำสั่งด้วย `;` และเช็ก `$LASTEXITCODE` แทน `&&`)
- เวลารัน `Get-Content` อ่านไฟล์ที่มีภาษาไทย ให้ระบุ `-Encoding UTF8` เสมอเพื่อป้องกันอักขระเพี้ยน
- การรัน `git push` หรือคำสั่งที่ต้องออกเครือข่ายต้องรันในโหมดที่เชื่อมต่อ GitHub ได้
