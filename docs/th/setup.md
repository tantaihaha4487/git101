---
title: ติดตั้ง Git และตั้งค่าเริ่มต้น
description: เรียนการติดตั้ง Git การตั้งค่า user name/email และการตรวจสอบว่าเครื่องพร้อมใช้งานแล้ว
---

# ติดตั้ง Git และตั้งค่าเริ่มต้น

Git คือเครื่องมือเก็บประวัติการเปลี่ยนแปลงของไฟล์ ก่อนใช้บทถัดไปให้แน่ใจก่อนว่าเครื่องมี Git พร้อมใช้งาน

## สิ่งที่ต้องมี

- Terminal หรือ PowerShell
- Git ติดตั้งแล้ว
- โฟลเดอร์สำหรับเก็บงานฝึก

## คำสั่งเริ่มต้น

```bash
git --version
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

## จุดที่มือใหม่พลาดบ่อย

- ลืมตั้งค่า name/email ทำให้ commit ไม่สวย
- พิมพ์คำสั่งผิดเพราะยังไม่คุ้น terminal
- สับสนระหว่าง Git กับ GitHub

## ฝึกทำ

1. เช็กเวอร์ชัน Git ของเครื่อง
2. ตั้งค่า name และ email ของตัวเอง
3. เปิด terminal ใหม่แล้วลอง `git config --global user.name`

## สรุป

บทนี้ทำให้เครื่องพร้อมใช้งาน Git แล้ว บทถัดไปจะอธิบายคำศัพท์สำคัญอย่าง repository, staging area, และ commit
