# 🏫 โรงเรียนวัฒนศึกษา — เว็บไซต์และพอร์ทัลโรงเรียน (`0.school-portal`)

> **Wattanasuksa School (`公立中华学校`)** — อำเภอพาน จังหวัดเชียงราย (ก่อตั้ง พ.ศ. 2491 • เปิดสอนระดับ ป.1–ม.3 เน้นภาษาจีน)

เว็บไซต์หลักของโรงเรียนและศูนย์รวมระบบบริการออนไลน์ (Unified School Website, CMS & Portal) พัฒนาแบบ **Zero-Build Static Frontend + Cloudflare Pages Functions** เชื่อมต่อฐานข้อมูลกลาง **Cloudflare D1 (`school-db`)** ร่วมกับระบบงานอื่นของโรงเรียน (`1.school-system`, `2.hr-system`, `3.timetable-system`)

---

## 1. ภาพรวมสถาปัตยกรรม (Architecture)

```mermaid
flowchart LR
  User["นักเรียน / ครู / ผู้ปกครอง / บุคคลทั่วไป"]
  Admin["ผู้ดูแลระบบ (Teachers.Role = Admin)"]

  subgraph CF["Cloudflare Pages (Static + Functions)"]
    FE["Public SPA\nindex.html + app.js + styles.css"]
    CMS["Admin CMS\nadmin.html + admin.js"]
    API["Pages Functions (/api/*)\nportal, auth, google, logout,\nsso/verify, admin, teacher,\nadmissions, feedback, track"]
    LIB["Shared Libs\nlib/auth.js + lib/line.js"]
  end

  D1[("Cloudflare D1\nschool-db")]
  GAuth["Google OAuth GIS\n(oauth2.googleapis.com)"]
  LINE["LINE Messaging API\n(Push Notification)"]

  User --> FE
  Admin --> CMS
  FE --> API
  CMS --> API
  API --> LIB
  LIB --> D1
  API --> D1
  API --> GAuth
  LIB --> LINE
```

### เทคโนโลยีที่ใช้ (Tech Stack)
- **Frontend:** Vanilla HTML5, CSS3 (Responsive + Light/Dark Theme, Font `Sarabun` / `Plus Jakarta Sans`), Vanilla ES6 JavaScript (Zero build step, Clean URL SPA via History API, SWR `localStorage` cache)
- **Backend / Serverless API:** Cloudflare Pages Functions (`/functions/api/*`) + Web Crypto API (HMAC-SHA256 tokens, SHA-1/SHA-256 password verification)
- **Database:** Cloudflare D1 (SQLite) ชื่อ `school-db` (ใช้ร่วมกับระบบโรงเรียนทั้งชุด ตารางเฉพาะพอร์ทัลใช้ prefix `portal_`)
- **Authentication & SSO:**
  - ล็อกอินด้วยรหัสประจำตัว/รหัสผ่านจากตาราง `Teachers` และ `Students` (รองรับ Plain Text, SHA-1, SHA-256 และเช็กสถานะนักเรียน `Status`/`Resign_Date`)
  - **Sign in with Google (Google Identity Services / OAuth GIS)** ยืนยัน ID Token ฝั่ง Backend และจับคู่อีเมลกับตาราง `Teachers`
  - **Shared SSO Cookie (`wtn_sso`)** (`Domain=.wtn.ac.th`, `HttpOnly`, `SameSite=Lax`) พร้อม `/api/sso/verify` สำหรับระบบย่อยบนซับโดเมนเดียวกัน
- **External Integrations:** Google Drive Image Thumbnail Auto-Converter, Google Maps Embed Auto-Normalizer, Google Calendar Event Links, YouTube Lazy Embeds, LINE Messaging API Push Alerts

---

## 2. โครงสร้างไฟล์ (Project Structure)

```text
0.school-portal/
├── index.html                  # หน้าเว็บไซต์โรงเรียน & พอร์ทัลหลัก (Public SPA)
├── app.js                      # Logic หน้าบ้านทั้งหมด (Routing, Render, Search, Teacher Self-Service)
├── styles.css                  # CSS รวม (หน้าบ้านธีมเหลือง–ขาว + หลังบ้านธีมน้ำเงินกรมท่า + Dark Mode)
├── admin.html                  # หน้าจัดการหลังบ้านเต็มจอ (Admin CMS)
├── admin.js                    # Logic หลังบ้าน 13 แท็บ (Dashboard, CRUD, Reorder, Preview, CSV, Migration)
├── wrangler.jsonc              # Cloudflare Pages & D1 Binding (DB -> school-db)
├── schema.sql                  # สคีมาฐานข้อมูลอ้างอิงเริ่มต้น
├── migration_v2.sql ~ v6.sql   # สคริปต์ migration อ้างอิง (ระบบสร้างตารางให้อัตโนมัติผ่าน ensurePortalSchema)
├── lib/
│   ├── auth.js                 # HMAC-SHA256 Admin/SSO token, Teachers.Role verification, getAdminActor, getTeacherActor
│   └── line.js                 # LINE Messaging API Push Notification helper (ดึง target + Admin LINE_UID)
└── functions/
    └── api/
        ├── portal.js           # GET /api/portal — ดึงข้อมูลหน้าเว็บ & ตั้งค่าทั้งหมดจาก school-db
        ├── auth.js             # POST /api/auth — ล็อกอิน Teachers & Students + ออก wtn_sso cookie
        ├── auth/google.js      # POST /api/auth/google — ล็อกอิน Google OAuth GIS (เฉพาะ Teachers)
        ├── auth/logout.js      # POST /api/auth/logout — ล้าง wtn_sso cookie
        ├── sso/verify.js       # GET /api/sso/verify — ตรวจสอบเซสชัน SSO สำหรับระบบย่อย
        ├── admin.js            # POST /api/admin — CRUD หลังบ้านทั้งหมด + Audit Log + นำเข้าข้อมูลจริง
        ├── teacher.js          # POST /api/teacher — Teacher Self-Service (แก้เว็บตัวเอง & ส่งข่าวรออนุมัติ)
        ├── admissions.js       # GET/POST /api/admissions — รับสมัครเรียนออนไลน์ & ตรวจสอบสถานะ
        ├── feedback.js         # GET/POST /api/feedback — สายตรงผู้อำนวยการ & ติดตามสถานะ
        └── track.js            # POST /api/track — นับสถิติผู้เข้าชมรายวัน & ยอดดาวน์โหลดเอกสาร ITA
```

---

## 3. ฟังก์ชันหลักทั้งหมด (Features)

### หน้าเว็บไซต์สาธารณะ (`index.html` — Clean URLs ไม่มี `#`)
- **`/` (หน้าแรก Modern Editorial):** แถบข่าวตัววิ่ง (News Ticker), ป๊อปอัปประกาศ/วันสำคัญ (Splash Popup), Hero Slider, แถบสถิติ 4 ตัวเลข, สารจากผู้บริหาร, การ์ดหลักสูตร ป.1–ม.3 เน้นภาษาจีน, แบนเนอร์รับสมัครเรียนออนไลน์, ข่าวล่าสุดแบบ Magazine (1 ใหญ่ + 3 เล็ก), พรีวิวระบบบริการ, คลังภาพ Bento Grid, พรีวิวรางวัลเด่น, ปฏิทินกิจกรรม + ปุ่มเพิ่มลง Google Calendar, คลังวิดีโอ YouTube, แถบหน่วยงานที่เกี่ยวข้อง, สถิติผู้เข้าชมท้ายเว็บ และปุ่มติดต่อด่วนมุมขวาล่าง (FAB)
- **`/about` (เกี่ยวกับโรงเรียน):** ประวัติความเป็นมา (พ.ศ. 2491), วิสัยทัศน์, พันธกิจ, ผู้บริหาร และแผนผังโครงสร้างองค์กร
- **`/news` (ข่าวและแกลเลอรี):** ค้นหา/กรองข่าว, รองรับ **Deep Link `/news?id=...`** + ปุ่มแชร์ **LINE / Facebook / คัดลอกลิงก์**, เนื้อหาข่าวจัดรูปแบบ (ตัวหนา/หัวข้อ/รายการ/ลิงก์/วิดีโอ YouTube/ไฟล์แนบ), คลังภาพ Lightbox แยกอัลบั้ม และคลังวิดีโอ YouTube
- **`/staff` (บุคลากร):** ทำเนียบครูจากตาราง `Teachers` แสดง **ครูประจำชั้น** (ไม่เปิดเผย `Role` ระบบและรหัสพนักงาน) + บุคลากรภายนอก/คณะกรรมการมูลนิธิฯ + แผนผังองค์กร
- **`/teachers` (เว็บครู & สื่อการสอน):** พอร์ทัลการ์ดรวมเว็บไซต์ สื่อการสอน และ Portfolio ของครูแต่ละท่าน กรองตามกลุ่มสาระและค้นหาได้
- **`/awards` (รางวัล & ผลงาน):** รวมรางวัลและความภาคภูมิใจ กรองตามปีการศึกษา หมวดหมู่ และคำค้นหา
- **`/docs` (เอกสาร & ITA):** ศูนย์ดาวน์โหลดเอกสารและข้อมูลความโปร่งใสสถานศึกษา (O1–O37) แสดงวันที่ พ.ศ. ไทย และนับยอดดาวน์โหลดจริง
- **`/portal` (ระบบบริการ):** ศูนย์รวมลิงก์ระบบงาน (MIS, HR, Kiosk, SIS ฯลฯ), ปักหมุดรายการโปรด, กรองตามบทบาท, ปฏิทินการศึกษาแบบเดือน และตารางเวลาคาบเรียนจาก `Period_Settings`
- **`/contact` (ติดต่อเรา):** ที่อยู่, โทรศัพท์ (`tel:`), อีเมล (`mailto:`), โซเชียลมีเดีย, Google Maps Embed และแบนเนอร์สายตรงผู้อำนวยการ
- **Global Search (`🔍` / `Ctrl+K`):** ค้นหาพร้อมกัน 6 หมวด (ข่าว, เอกสาร ITA, รางวัล, เว็บครู, บุคลากร, ระบบบริการ)
- **Teacher Self-Service (`👩‍🏫 พื้นที่ครู`):** ครูที่ล็อกอินเข้ามาจัดการลิงก์เว็บ/Portfolio ของตัวเองและส่งข่าวเข้าคิวรอ Admin อนุมัติได้

### ระบบจัดการหลังบ้าน (`admin.html` — 13 แท็บ ธีมน้ำเงินกรมท่า)
- **📊 ภาพรวม (Dashboard):** สถิติผู้เข้าชม (วันนี้/เดือนนี้/สะสม), ยอดดาวน์โหลดเอกสาร ITA, แจ้งเตือนใบสมัครรอตรวจและสายตรง ผอ. รอตอบ, ปุ่มนำเข้าข้อมูลจริงจาก `www.wtn.ac.th` และ **Audit Log** บันทึกประวัติการแก้ไขทุกครั้ง
- **จัดการเนื้อหาครบทุกส่วน:** สไลด์หน้าแรก, ข่าวสาร (Rich Toolbar + ปักหมุด + ฉบับร่าง + YouTube + ไฟล์แนบ), คลังภาพ, รางวัล & ผลงาน, คลังวิดีโอ YouTube, บุคลากรภายนอก & ผังองค์กร, เว็บครู (พร้อมปุ่มดึงรายชื่อครูทั้ง 36 ท่านในคลิกเดียว), เมนูหลัก & เมนูย่อย Dropdown, ระบบบริการ, ปฏิทินการศึกษา, ใบสมัครเรียนออนไลน์ (+ Export Excel CSV), เอกสาร & ITA, สายตรง ผอ. (+ Export Excel CSV) และตั้งค่าเว็บ & LINE Messaging API

---

## 4. วิธีติดตั้งและ Deploy (Setup & Deployment)

### ขั้นตอนที่ 1: เตรียมฐานข้อมูล Cloudflare D1
ระบบจะสร้างตาราง `portal_*` ให้อัตโนมัติเมื่อเรียก `/api/admin` ครั้งแรก หรือรัน SQL ด้วยตัวเองได้ผ่าน Wrangler:
```powershell
npx wrangler d1 execute school-db --remote --file=schema.sql
```

### ขั้นตอนที่ 2: Deploy บน Cloudflare Pages
1. เข้า **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git** เลือก repository นี้
2. ตั้งค่า Build:
   - **Framework preset:** `None`
   - **Build command:** *(เว้นว่าง)*
   - **Build output directory:** `.`
3. ผูกฐานข้อมูล D1 ที่ **Settings → Bindings → Add → D1 database**:
   - **Variable name:** `DB`
   - **D1 database:** `school-db`

### ขั้นตอนที่ 3: ตั้งค่า Environment Variables (สำคัญมากสำหรับความปลอดภัย!)
ไปที่ **Cloudflare Pages → Settings → Environment Variables** (ตั้งทั้ง **Production** และ **Preview**):

| ตัวแปร | จำเป็นหรือไม่ | คำอธิบาย |
|---|---|---|
| `ADMIN_SECRET` | **จำเป็นมาก (ห้ามเว้นว่างหากเปิด Repo เป็น Public!)** | คีย์สุ่มความยาว 32+ ตัวอักษร สำหรับเซ็น HMAC-SHA256 Token (`Admin` และ `wtn_sso`) |
| `GOOGLE_CLIENT_ID` | แนะนำ | Google OAuth Client ID (ถ้าไม่ตั้งจะใช้ค่าเริ่มต้นของโรงเรียน) |
| `LINE_CHANNEL_ACCESS_TOKEN` | ทางเลือก | Long-lived Token ของ LINE Messaging API (หรือกรอกเก็บใน `admin.html → Config เว็บ`) |
| `ADMIN_PASSCODE` | ทางเลือก | รหัสฉุกเฉินสำหรับล็อกอินด้วยชื่อ `admin` (ปิดไว้โดยค่าเริ่มต้นเพื่อความปลอดภัย) |

> **หลังตั้งค่า Environment Variables แล้ว ให้กด Retry Deployment 1 ครั้งเพื่อให้มีผลทันที**

### ขั้นตอนที่ 4: การเริ่มต้นใช้งานครั้งแรก
1. เข้า `/admin.html` ด้วยบัญชีครูที่มีสิทธิ์ `Role` เป็น `Admin` ในตาราง `Teachers` (รหัสผ่านปกติหรือ Google)
2. ที่หน้า **📊 ภาพรวม (Dashboard)** กด **📥 นำเข้าข้อมูลจริงจาก www.wtn.ac.th** (หากเริ่มตั้งค่าใหม่)
3. ไปที่ **🧭 เมนูหลัก & เมนูย่อย** กด **+ นำเข้าเมนูมาตรฐาน** เพื่อจัดการเมนูและเมนูย่อย
4. ไปที่ **🧑‍🏫 เว็บครู & สื่อการสอน** กด **+ ดึงรายชื่อครูทั้งหมด** แล้วเติมลิงก์เว็บครูแต่ละท่าน
5. ไปที่ **🖼️ สไลด์หน้าแรก** อัปโหลดลิงก์รูปแบนเนอร์แนวนอนของโรงเรียน (Google Drive ต้องตั้งแชร์เป็น **“ทุกคนที่มีลิงก์”**)

---

## 5. การตรวจสอบโค้ดในเครื่อง (Local Verification)

ตรวจสอบ syntax ทุกไฟล์ JS ด้วย Node.js (Windows PowerShell):
```powershell
$files = @(
  "app.js","admin.js","lib/auth.js","lib/line.js",
  "functions/api/auth.js","functions/api/auth/google.js","functions/api/auth/logout.js",
  "functions/api/sso/verify.js","functions/api/admissions.js","functions/api/feedback.js",
  "functions/api/track.js","functions/api/teacher.js","functions/api/admin.js","functions/api/portal.js"
)
foreach ($f in $files) { node --check $f }
```
