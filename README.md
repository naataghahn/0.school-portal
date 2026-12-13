# School Portal (พอร์ทัลรวมระบบโรงเรียน)

หน้าเว็บไซต์พอร์ทัลรวมระบบโรงเรียน รองรับ 2 ภาษา (TH / EN) พร้อมเชื่อมต่อฐานข้อมูล **Cloudflare D1 (`school-db`)** ผ่าน **Cloudflare Pages Functions**

## โครงสร้างไฟล์
- `index.html`, `styles.css`, `app.js` — หน้าเว็บพอร์ทัล (Static Frontend)
- `functions/api/portal.js` — API `/api/portal` สำหรับดึงข้อมูลบริการ ประกาศ และปฏิทินจาก `school-db`
- `schema.sql` — คำสั่ง SQL สร้างตาราง `portal_services`, `portal_announcements`, `portal_events` (ใช้ prefix `portal_` เพื่อไม่ให้ชนกับตารางของอีก 3 โปรแกรมใน `school-db`)
- `wrangler.jsonc` — ค่าคอนฟิก Cloudflare Pages และ D1 binding (`DB` -> `school-db`)

---

## ขั้นตอนที่ 1: นำโค้ดขึ้น GitHub
1. สร้าง Repository ใหม่บน GitHub (เช่น `school-portal`) โดยไม่ต้องติ๊กสร้าง README
2. รันคำสั่งในโฟลเดอร์โปรเจกต์:
   ```powershell
   git remote add origin https://github.com/<USERNAME>/<REPO_NAME>.git
   git push -u origin main
   ```

## ขั้นตอนที่ 2: เพิ่มตารางในฐานข้อมูล `school-db` (Cloudflare D1)
รันคำสั่งนี้ผ่าน Wrangler (หรือคัดลอกเนื้อหาใน `schema.sql` ไปรันในหน้า **Cloudflare Dashboard → Storage & Databases → D1 → school-db → Console**):
```powershell
npx wrangler d1 execute school-db --remote --file=schema.sql
```
*(หากต้องการอัปเดต `database_id` ในไฟล์ `wrangler.jsonc` ให้ดูรหัสจาก `npx wrangler d1 list`)*

## ขั้นตอนที่ 3: Deploy บน Cloudflare Pages
1. เข้า **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**
2. เลือก Repository `school-portal`
3. ตั้งค่า Build:
   - **Framework preset:** None
   - **Build command:** *(เว้นว่าง)*
   - **Build output directory:** `.`
4. กด **Save and Deploy**
5. หลัง Deploy เสร็จ ให้เข้าไปผูกฐานข้อมูล `school-db`:
   - ไปที่โปรเจกต์ → **Settings → Bindings → Add → D1 database**
   - **Variable name:** `DB`
   - **D1 database:** เลือก `school-db`
   - กด **Save** แล้วสั่ง **Retry deployment** ในแท็บ Deployments เพื่อให้ API `/api/portal` เชื่อมต่อ `school-db` ได้ทันที
