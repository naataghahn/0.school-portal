# HANDOVER.md — เอกสารส่งต่องานพัฒนา (`0.school-portal`)

**อัปเดตล่าสุด:** 1 มกราคม 2570 (2027-01-01)  
**Commit ล่าสุดก่อนชุดเอกสารนี้:** `6d9ebf7` (branch `main`, remote: `https://github.com/naataghahn/0.school-portal.git`)  
**สภาพแวดล้อมจริง:** Cloudflare Pages (`https://portal.wtn.ac.th/`) เชื่อมต่อ Cloudflare D1 (`school-db`)  
**เว็บหลักเดิม (รอสลับโดเมนเมื่อเติมเนื้อหาครบ):** `https://www.wtn.ac.th/` (Google Sites)

---

## 1. สถานะการพัฒนาปัจจุบัน (Current Status)

ระบบโครงสร้างหลักทั้ง **หน้าบ้าน (`index.html` / `app.js` / `styles.css`)**, **หลังบ้านเต็มจอ (`admin.html` / `admin.js`)**, และ **Serverless APIs (`functions/api/*` + `lib/*`)** ถูกพัฒนาและทดสอบอัตโนมัติครบ **ทุกเฟส (Phase A, B, C, D) + แก้ไขผลตรวจหน้าเว็บจริง (P0–P3)** แล้ว

### งานที่เสร็จสมบูรณ์แล้ว (Completed)
- **ระบบยืนยันตัวตน & SSO:**
  - ล็อกอินผ่าน `Teachers` และ `Students` ใน `school-db` (Plain Text, SHA-1, SHA-256, ตรวจ `Status`/`Resign_Date`)
  - Sign in with Google (OAuth GIS) ยืนยัน ID Token ฝั่ง Backend และจับคู่อีเมลกับตาราง `Teachers`
  - Shared SSO Cookie (`wtn_sso`, `Domain=.wtn.ac.th`) + `/api/sso/verify` + `/api/auth/logout`
  - แก้บั๊ก 401 (`signAdminToken` เคยถูก `...extra` ทับ `role: "admin"`) และขยายอายุ Admin Token เป็น 7 วัน พร้อมเด้งกลับหน้า Login อัตโนมัติเมื่อ 401
- **หน้าบ้านสไตล์ Modern Editorial (Clean URLs ไม่มี `#`):**
  - 9 หน้าสมบูรณ์: `/`, `/about`, `/news` (รองรับ `/news?id=...` + ปุ่มแชร์ LINE/FB/Copy), `/staff` (แสดงครูประจำชั้น ซ่อน Role ระบบ), `/teachers`, `/awards`, `/docs` (ITA + นับยอดดาวน์โหลด + วันที่ พ.ศ.), `/portal`, `/contact` (แผนที่จริง + ลิงก์โทร/อีเมล)
  - Navbar 2 แถว + ปุ่มบัญชีแบบ Avatar กลม (`#headerAuthBtn.is-avatar`) + เมนูย่อย Dropdown (Desktop) และ Accordion (Mobile) + เอาปุ่ม `จัดการหลังบ้าน` ที่ซ้ำบนแถบเมนูออกแล้ว
  - 6 องค์ประกอบ Modern Editorial: News Ticker, Splash Popup, Magazine News, Bento Gallery (แก้ช่องว่างกรณี 4 รูป), Related Agencies Strip (แก้ไขได้), Floating FAB (ไอคอน SVG สีเข้มคมชัด)
  - ค้นหารวมทั้งเว็บ (`🔍` / `Ctrl+K`), ปฏิทินสาธารณะหน้าแรก + Google Calendar, คลังวิดีโอ YouTube, แถบสถิติผู้เข้าชมท้ายเว็บ, Dark Mode ครบทุกส่วน และ SWR Cache ลดการกะพริบ
- **ระบบหลังบ้าน Admin CMS (`admin.html` — 13 แท็บ ธีมน้ำเงินกรมท่า `1.school-system`):**
  - ภาพรวม Dashboard + สถิติผู้เข้าชม/ดาวน์โหลด + แจ้งเตือนใบสมัคร/สายตรงรอตรวจ + **Audit Log** + **ปุ่มนำเข้าข้อมูลจริงจาก `www.wtn.ac.th` (`migrate_wtn_data`)**
  - จัดการ สไลด์, ข่าว (Rich Toolbar + ปักหมุด + ฉบับร่าง + YouTube + ไฟล์แนบ), คลังภาพ, รางวัล, วิดีโอ YouTube, บุคลากรภายนอก & ผังองค์กร, เว็บครู (**พร้อมปุ่มดึงรายชื่อครูทั้ง 36 ท่านในคลิกเดียว**), เมนู & เมนูย่อย, ระบบบริการ, ปฏิทิน, ใบสมัครเรียน (+ Export CSV), เอกสาร & ITA, สายตรง ผอ. (+ Export CSV) และตั้งค่าเว็บ + LINE Messaging API
- **ระบบอัตโนมัติ & การแบ่งเบาภาระ (Phase D):**
  - แจ้งเตือนเข้า LINE อัตโนมัติ (LINE Messaging API) สำหรับใบสมัครเรียนใหม่, สายตรง ผอ., และข่าวจากครูรออนุมัติ + ปุ่มทดสอบส่งในหน้าตั้งค่า
  - **Teacher Self-Service (`/api/teacher` + `#teacherSelfModal`):** ครูแก้เว็บ/Portfolio ของตัวเองและส่งข่าวเข้าคิวรอ Admin อนุมัติได้

---

## 2. ปัญหาที่พบระหว่างพัฒนาและวิธีแก้ (Known Issues & Fixes)

| ปัญหาที่พบ | สาเหตุ | วิธีแก้ไขที่ใช้ |
|---|---|---|
| กดบันทึกหลังบ้านขึ้น `401 เซสชันหมดอายุ` ตลอด | `signAdminToken` วาง `role: "admin"` ก่อน `...extra` ทำให้ `Role` จาก DB (`"Admin"`) มาทับ | ย้าย `role: "admin"` ไว้หลัง `...extra` และตรวจ `isAdminRole(payload.role)` ใน `lib/auth.js` (`38b9b95`) |
| ลบ `#` ในเมนูหลังบ้านแล้วคลิกกระพริบดำทั้งหน้า | ลิงก์ bare path (เช่น `about` ไม่มี `/`) ไม่ถูกมองว่าเป็น internal SPA route | อัปเดต `linkAttrs()` ใน `app.js` รองรับทั้ง `/about`, `about`, และ `#about` (`0256890`) |
| จอมือถือ `390px` Header ล้นขวา กดเมนู `☰` ไม่ได้ | แถวบนวางโลโก้+ชื่อ+ปุ่มทั้งหมดไม่ยุบ | ปรับ CSS มือถือ (`≤ 640px`) ตัดคำชื่อ, ซ่อน `TH/EN` และข้อความ `เข้าสู่ระบบ` บนจอแคบ (`526668c`) |
| วาง `<iframe>` Google Maps แล้วเบราว์เซอร์แจ้ง "โปรดป้อน URL" | Input เดิมเป็น `type="url"` | เปลี่ยนเป็น `type="text"` และ parse `src` + resolve short link ฝั่ง backend (`65129c7`) |
| รูปตัวอย่าง Unsplash ในข่าวแตก (`ERR_BLOCKED_BY_ORB`) | ลิงก์ `photo-1523050854058` โดนบล็อก | ถอดลิงก์เสียออกและเอา `src=""` ออกจาก modal `<img>` ที่ซ่อนอยู่ (`526668c`) |
| หน้า `/staff` แสดง `Role` ระบบและรหัสพนักงาน | ดึง `tc.role` และ `tc.id` มาโชว์ตรงๆ | ซ่อน `Role` ทุกจุด แสดง `ครูประจำชั้น ...` และยก ผอ. ขึ้นอันดับแรก (`1ee2290`) |
| **ความเสี่ยงก่อนเปิด Repo เป็น Public** | `lib/auth.js` มีค่า fallback `DEFAULT_SECRET` หากไม่ได้ตั้ง `ADMIN_SECRET` ใน Cloudflare | **ต้องตั้ง `ADMIN_SECRET` (32+ ตัวอักษรสุ่ม) ใน Cloudflare Pages Environment Variables ก่อนเปลี่ยน GitHub เป็น Public** (และควรลบ fallback secret ออกในรอบถัดไป) |

---

## 3. เช็กลิสต์ก่อนเปิดใช้งานจริง / เปลี่ยนโดเมนหลัก (`www.wtn.ac.th`)

1. **ความปลอดภัยก่อนเปิด GitHub Public:** ตั้ง `ADMIN_SECRET` ใน Cloudflare Pages → Settings → Environment Variables (ทั้ง Production & Preview) แล้วกด Retry Deployment
2. **เติมข้อมูลจริงใน `admin.html`:**
   - กด **📥 นำเข้าข้อมูลจริงจาก www.wtn.ac.th** (หากยังไม่ได้กด)
   - เปลี่ยนสไลด์ทดสอบในแท็บ **🖼️ สไลด์หน้าแรก** เป็นภาพแบนเนอร์แนวนอนของโรงเรียนจริง 2–3 ภาพ
   - ลงข่าวจริงอย่างน้อย 4 ข่าว, ภาพกิจกรรมจริง ≥ 5 ภาพ, ปฏิทินการศึกษาจริง, รางวัลเด่น, วิดีโอ YouTube แนะนำโรงเรียน และลิงก์ LINE OA จริง
   - แนบรูปผังองค์กร 6 ระดับ (หรือปรับผัง HTML/CSS 6 ระดับ)
   - กด **+ ดึงรายชื่อครูทั้งหมด** ในแท็บ **🧑‍🏫 เว็บครู** และทยอยเติมลิงก์เว็บครู
3. **Google OAuth Console:** ตรวจสอบ Authorized JavaScript Origins ให้ครอบคลุมทั้ง `https://portal.wtn.ac.th` และ `https://www.wtn.ac.th`
4. **สลับ DNS Custom Domain บน Cloudflare:** เมื่อพร้อมย้ายจาก Google Sites ให้ผูก Custom Domain `www.wtn.ac.th` ที่โปรเจกต์ Cloudflare Pages และลบ/แก้ CNAME เดิมที่ชี้ไป Google Sites

---

## 4. แนวทางพัฒนาต่อ (Next Development Roadmap)
- **ปรับแผนผังองค์กรอัตโนมัติเป็น 6 ระดับตรงตามจริง** (มูลนิธิฯ → ประธานฝ่ายการศึกษาฯ → ผู้รับใบอนุญาต → ผู้จัดการ → ผอ. → หัวหน้า 4 กลุ่มงาน) และซ่อนกล่องอัตโนมัติเมื่อแนบรูปผังเอง
- **เพิ่มหน้า/Modal “ค่าบำรุงการศึกษา & ระเบียบการแต่งกาย”** ย้ายข้อมูล ป.1–ม.3 (4,200 / 3,800 บาท) และโปสเตอร์ชุดนักเรียน 8 ชุดจาก `www.wtn.ac.th`
- **โปรเจกต์แยก `6.library-system` (ระบบห้องสมุดดิจิทัล)** ในแชท/โปรเจกต์ใหม่ แล้วนำลิงก์มาเชื่อมใน `/portal` + ใช้ `wtn_sso` ร่วมกัน
- **เพิ่มความแข็งแรง Auth:** ลบ `DEFAULT_SECRET` fallback ใน `lib/auth.js` หลังตั้ง `ADMIN_SECRET` บน Cloudflare แล้ว
