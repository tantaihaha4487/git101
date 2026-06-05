---
title: Stage และ Commit
description: เรียนการใช้ git add และ git commit เพื่อบันทึกงานเป็นขั้นตอนที่ชัดเจน
---

# Stage และ Commit

`git add` คือการเลือกไฟล์ที่จะบันทึก ส่วน `git commit` คือการสร้างภาพถ่ายของงานในช่วงเวลานั้น ถ้าใช้สองคำสั่งนี้เป็น คุณจะเริ่มทำงานกับ Git ได้จริง

## คำสั่งหลัก

```bash
git add file.txt
git add .
git commit -m "Write first draft"
```

## วิธีคิด

- แก้ไฟล์ใน working tree
- ใช้ `git add` ย้ายสิ่งที่ต้องการไป staging area
- ใช้ `git commit` บันทึกเป็นประวัติ

## จุดที่มือใหม่พลาดบ่อย

- ใช้ `git add .` โดยไม่ตั้งใจใส่ไฟล์ที่ยังไม่ควร commit
- เขียนข้อความ commit สั้นเกินไป เช่น `fix`
- ลืมตรวจ `git status` ก่อน commit

## ฝึกทำ

1. แก้ไฟล์หนึ่งไฟล์แล้วรัน `git add .`
2. commit ด้วยข้อความที่อธิบายสิ่งที่เปลี่ยนจริง ๆ

## สรุป

ถ้าคุณอ่าน `git status` แล้วเข้าใจว่ามีอะไร staged และอะไรยังไม่ staged แปลว่าคุณเข้าใจหัวใจของ workflow ขั้นต้นแล้ว
