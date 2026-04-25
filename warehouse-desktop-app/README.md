# Warehouse Desktop App

แอปเดสก์ท็อปสำหรับบริหารจัดการคลังสินค้า (Thai-first UI)

## โครงสร้างที่มี

- `main.js` - Electron main process
- `../warehouse-mockup/index.html` - หน้าจอแอปหลัก
- `run-app.bat` - รันแอปแบบเร็ว
- `build-exe.bat` - สร้างไฟล์ติดตั้ง EXE

## ก่อนเริ่ม (สำคัญมาก)

ต้องให้เครื่องใช้งาน `npm` ได้ก่อน:

1. เปิด PowerShell แล้วรัน `npm -v`
2. ถ้าขึ้นว่าไม่พบคำสั่ง:
   - ติดตั้ง Node.js แบบ LTS จาก [nodejs.org](https://nodejs.org/)
   - ตอนติดตั้งให้เลือกติดตั้ง npm
   - ปิด/เปิด Terminal ใหม่ แล้วทดสอบ `npm -v` อีกครั้ง

## วิธีรันแอป (Development)

1. เปิด Terminal
2. เข้าโฟลเดอร์:
   - `cd d:\cursor\project\warehouse-desktop-app`
3. ติดตั้ง dependency:
   - `npm install`
4. รันแอป:
   - `npm start`

ทางลัด:

- ดับเบิลคลิก `run-app.bat`

## วิธีรัน backend (ถ้าต้องการตรวจสิทธิ์จากระบบกลาง)

เปิดอีกหน้าต่าง Terminal:

1. `cd d:\cursor\project\warehouse-backend`
2. `node server.js`

ตรวจสุขภาพ API:

- เปิดเบราว์เซอร์ที่ `http://localhost:4000/health`

## วิธีสร้าง EXE ให้ผู้ใช้ใช้งานได้ทันที

1. เข้าโฟลเดอร์:
   - `cd d:\cursor\project\warehouse-desktop-app`
2. ติดตั้ง dependency:
   - `npm install`
3. สร้างไฟล์ติดตั้ง:
   - `npm run dist`

หรือใช้ทางลัด:

- ดับเบิลคลิก `build-exe.bat`

ไฟล์ output จะอยู่ที่:

- `d:\cursor\project\warehouse-desktop-app\dist`

โดยปกติจะได้:

- `.exe` แบบ installer (NSIS)
- `.exe` แบบ portable

## สรุป error ที่พบบ่อยและวิธีแก้

1. `npm is not recognized`
   - ติดตั้ง Node.js LTS ใหม่และเปิด terminal ใหม่

2. Build EXE ไม่ผ่านเพราะ antivirus หรือสิทธิ์โฟลเดอร์
   - รัน terminal แบบ Administrator ชั่วคราว แล้วลองใหม่

3. เปิดแอปได้แต่ API ใช้ไม่ได้
   - ตรวจว่า backend รันอยู่ที่ `http://localhost:4000`
   - ถ้าไม่รัน แอปยังทำงานได้ด้วย local fallback
