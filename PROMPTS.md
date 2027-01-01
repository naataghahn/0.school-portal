# PROMPTS.md — คลัง Prompt ข้อกำหนดโปรแกรม และแนวคิดการออกแบบ (`0.school-portal`)

รวบรวมความต้องการหลัก (Requirements), แนวคิดการออกแบบ (Design Philosophy), และชุด Prompt สำคัญที่ใช้พัฒนาโปรเจกต์ **`0.school-portal`** เพื่อให้การต่อยอดในแชทใหม่หรือกับ AI Agent ตัวอื่นทำได้ต่อเนื่องไม่หลุดกรอบ

---

## 1. แนวคิดการออกแบบและข้อกำหนดหลัก (Core Design Philosophy)

### 1.1 แนวคิดระบบร่วม (Unified School Ecosystem)
- ใช้ฐานข้อมูลกลาง **Cloudflare D1 (`school-db`)** ร่วมกับระบบอีก 3 โปรแกรม (`1.school-system`, `2.hr-system`, `3.timetable-system`) และเตรียมรองรับ `6.library-system` ในอนาคต
- **Single Source of Truth:** ข้อมูลครู (`Teachers`), นักเรียน (`Students`), คาบเรียน (`Period_Settings`), และชื่อโรงเรียน/เทอม (`Config`, `TT_Config`) อ่านตรงจาก `school-db` โดยไม่ต้องกรอกซ้ำ
- **Zero-Build & Low Maintenance:** ใช้ Vanilla HTML/CSS/JS + Cloudflare Pages Functions เพื่อให้ deploy อัตโนมัติทันทีที่ `git push` โดยไม่ต้องดูแล dependency ซับซ้อน

### 1.2 อัตลักษณ์และการแบ่งโทนสี (Visual Identity)
- **หน้าบ้านสาธารณะ (`index.html`):**
  - ธีม **เหลือง–ขาว สว่างทันสมัย (Modern Editorial)** สะท้อนสีประจำโรงเรียนวัฒนศึกษา (เหลือง–ดำ) โดยใช้สีดำ/ชาร์โคลเข้มเฉพาะ **Footer ด้านล่าง** ไม่ให้หน้าเว็บมืดทึบ
  - Font หลัก: **`Sarabun`** + `Plus Jakarta Sans`
  - Navbar 2 แถว: แถวบน โลโก้ + เครื่องมือ + ปุ่มบัญชีแบบ **Avatar วงกลม**, แถวล่าง เมนูหลักเต็มความกว้าง 100% รองรับเมนูย่อย Dropdown และ Clean URLs ไม่มี `#`
- **หน้าหลังบ้าน (`admin.html`):**
  - แยกหน้าเต็มจอ ไม่ใช้ Popup (เพื่อไม่ให้เผลอกดปิดแล้วหลุดจากงาน)
  - ธีม **Deep Navy Sidebar (`#0b2a5b → #0e3a78 → #082047`) + Slate Workspace** ให้กลมกลืนเป็นชุดเดียวกับ `1.school-system`

### 1.3 กฎข้อมูลและสิทธิ์ (Data & Auth Principles)
- ตรวจสอบบทบาทอัตโนมัติจาก `Teachers` และ `Students` (ไม่มีช่องเลือกประเภทผู้ใช้และไม่มีปุ่ม Demo Login)
- รองรับ **Sign in with Google (OAuth GIS)** สำหรับครู/ผู้ดูแล โดยตรวจ ID Token ฝั่ง Backend (`aud`, `email_verified`) และจับคู่กับ `Teachers`
- หน้าบุคลากร (`/staff`) และเว็บครู (`/teachers`) แสดง **ครูประจำชั้น** โดย **ไม่เปิดเผย `Role` ระบบ** หรือรหัสพนักงานดิบต่อสาธารณะ
- ระดับชั้นที่ถูกต้องของโรงเรียนวัฒนศึกษา: **ป.1 – ม.3 (เน้นภาษาจีน) ไม่มีระดับอนุบาล**

---

## 2. Prompt แม่แบบสำหรับเริ่มงานกับ AI ในแชทใหม่ (Session Bootstrap Prompt)

ใช้คัดลอกวางเมื่อเปิดแชทใหม่เพื่อให้ AI เข้าใจบริบททั้งหมดในครั้งเดียว:

```text
กรุณาอ่านไฟล์ AGENTS.md, HANDOVER.md และ TODO.md ในโปรเจกต์ d:\Code\0.school-portal ก่อนเริ่มงานทุกครั้ง
โปรเจกต์นี้เป็นเว็บไซต์โรงเรียนวัฒนศึกษา (Wattanasuksa School) และ School Portal บน Cloudflare Pages + D1 (school-db)
- หน้าบ้าน (index.html, app.js, styles.css): ธีมเหลือง–ขาว สีเข้มเฉพาะ Footer, Clean URLs ไม่มี #, ปุ่มบัญชี Avatar วงกลม, ห้ามแสดง Role ระบบในหน้าบุคลากร
- หลังบ้าน (admin.html, admin.js): ธีม Deep Navy เหมือน 1.school-system
- ทุกครั้งที่แก้ JS/CSS ให้ขยับ cache-bust (?v=YYYYMMDDx) ใน index.html / admin.html และรัน node --check ทุกไฟล์ก่อน commit/push
```

---

## 3. รวบรวม Prompt สำคัญที่ใช้สร้างฟีเจอร์หลักของโปรเจกต์

### 3.1 การออกแบบหน้าแรกสไตล์ Modern Editorial (6 องค์ประกอบ)
```text
ออกแบบหน้าแรก (#home) ของเว็บไซต์โรงเรียนวัฒนศึกษาในสไตล์ Modern Editorial โทนเหลือง–ขาว สว่างสะอาดตา (สีเข้มเฉพาะ Footer) ให้ครบทั้ง 6 ส่วน:
1. แถบข่าวตัววิ่ง (News Ticker) ใต้แถบเมนูหลัก หยุดเมื่อชี้เมาส์ และเปิด/ปิดได้จากหลังบ้าน
2. ป๊อปอัปประกาศ / วันสำคัญหน้าแรก (Splash Popup) พร้อมตัวเลือก "ไม่ต้องแสดงอีกในวันนี้"
3. ข่าวประชาสัมพันธ์ล่าสุดแบบ Magazine Layout (ข่าวเด่น 1 การ์ดใหญ่ + 3 การ์ดแนวนอน)
4. คลังภาพกิจกรรมแบบ Bento Grid (ภาพแรกขยาย 2x2) คลิกขยาย Lightbox ได้
5. ปุ่มติดต่อด่วนมุมขวาล่าง (FAB) กางเมนู LINE OA / โทรด่วน / สายตรงผู้อำนวยการ
6. แถบหน่วยงานที่เกี่ยวข้องเหนือ Footer (ศธ., สช., สพฐ., คุรุสภา, DLTV, สทศ.) แก้ไขรายการได้จากหลังบ้าน
```

### 3.2 ระบบ Google OAuth GIS + ตรวจสอบสิทธิ์จาก `school-db`
```text
เพิ่มปุ่ม Sign in with Google (OAuth GIS) คู่กับฟอร์มล็อกอินเดิม โดยตรวจ ID Token ฝั่ง Backend ผ่าน oauth2.googleapis.com/tokeninfo (เช็ก aud และ email_verified) แล้วจับคู่อีเมลกับตาราง Teachers ใน school-db พร้อมตรวจคอลัมน์ Role เพื่อกำหนดสิทธิ์ Admin และออก Shared SSO Cookie (wtn_sso) สำหรับใช้งานร่วมกันบนโดเมน *.wtn.ac.th
```

### 3.3 ระบบเมนูย่อย Dropdown และหน้า Portal เว็บไซต์/Portfolio ครู
```text
1. เพิ่มระบบจัดการเมนูหลักและเมนูย่อย (Dropdown Navbar) ในหลังบ้านที่เชื่อมโยงได้ทั้งลิงก์ภายในเว็บ (Clean URLs ไม่มี #) และลิงก์ภายนอก พร้อมปุ่มนำเข้าเมนูมาตรฐาน, ซ่อน/แสดง และเรียงลำดับ ▲/▼
2. เพิ่มหน้า Portal รวมเว็บไซต์ สื่อการสอน และ Portfolio ของครู (/teachers) แสดงเป็นการ์ดพร้อมรูปครู ชั้นประจำชั้น กลุ่มสาระ และปุ่มเปิดเว็บครู พร้อมปุ่มดึงรายชื่อครูทั้งหมดจากตาราง Teachers ในคลิกเดียว และสิทธิ์ Teacher Self-Service ให้ครูเข้ามาแก้ไขลิงก์ของตัวเองและส่งข่าวกิจกรรมเข้าคิวรอ Admin อนุมัติได้
```

### 3.4 Prompt สร้างภาพแผนผังโครงสร้างองค์กร 6 ระดับ (สำหรับ Gemini Image / Canva)
```text
IMPORTANT: Do NOT redraw, alter, beautify, or regenerate any person's face. Copy and paste the EXACT original photographs attached by the user directly into each circular portrait frame, preserving 100% identical faces, facial features, skin tone, hairstyles, and expressions. Keep all Thai text spelled strictly as provided with zero typos.

Create a modern, clean, flat-vector corporate infographic Organization Chart (แผนผังโครงสร้างองค์กร) in 4:3 or vertical 3:4 balanced layout for a Thai private school named "โรงเรียนวัฒนศึกษา (Wattanasuksa School)".

Official School Color Palette: Warm golden yellow (#eab308 / #facc15), jet/charcoal black (#18181b), crisp white rounded cards (#ffffff), soft warm cream background (#fffdf7), thin golden connector lines, clean modern Thai sans-serif typography (Sarabun / Prompt).

Header: "แผนผังโครงสร้างการบริหารงาน โรงเรียนวัฒนศึกษา" | Subtitle: "Wattanasuksa School • 公立中华学校 • อำเภอพาน จังหวัดเชียงราย"

Strict top-down 6-level hierarchical structure:
- Level 1 (Dark Black Card, Gold Border): มูลนิธิเมืองพานสงเคราะห์
- Level 2 (Dark Charcoal Card, Gold Top): ประธานฝ่ายการศึกษามูลนิธิเมืองพานสงเคราะห์ | นายสุรพัฒน์ ศรีธรรม
- Level 3 (White Card, Gold Border): ผู้รับใบอนุญาตโรงเรียนวัฒนศึกษา | นางรัชนีกร วณิชกุลวิริยะ
- Level 4 (White Card, Gold Border): ผู้จัดการโรงเรียนวัฒนศึกษา | นายรังสรรค์ จันทร์ประสิทธิ์
- Level 5 (Highlighted Bright Yellow Card): ผู้อำนวยการโรงเรียนวัฒนศึกษา | นางอรทัย ชุมพลกุล
- Level 6 (4 Equal White Cards side by side, Gold Top Border):
  1) หัวหน้ากลุ่มงานธุรการ-การเงิน | นางรักษิณา ชัยมาลา
  2) หัวหน้ากลุ่มงานบริหารทั่วไป | นายศราวุฒิ มูลกลาง
  3) หัวหน้ากลุ่มงานวิชาการและภาษาจีน | นายอดิวัฒน์ แรงดีประเสริฐ
  4) หัวหน้ากลุ่มงานวิชาการ-วัดผล | นายโกเวทย์ มนปัญญา
```

### 3.5 Prompt ตรวจประเมินหน้าเว็บจริง (Live UX/UI Audit Prompt)
```text
เข้าตรวจสอบเว็บไซต์จริงทั้งบน Desktop (1440px), Mobile (390px) และ Dark Mode ทุกหน้า (/, /about, /news, /staff, /teachers, /awards, /docs, /portal, /contact) เพื่อตรวจหา:
- ปัญหาจอมือถือล้นแนวนอน (horizontal overflow) หรือปุ่มเมนูถูกดันหลุดจอ
- รูปภาพแตก (naturalWidth === 0), console error, network 4xx/5xx หรือ request ซ้ำซ้อน
- ความต่างสี (contrast) ในโหมดสว่าง/มืด และข้อมูลตัวอย่างหรือข้อมูลภายในที่ยังไม่เหมาะสำหรับเผยแพร่สาธารณะ
แล้วจัดลำดับรายการแก้ไขเป็น P0 / P1 / P2 / P3
```
