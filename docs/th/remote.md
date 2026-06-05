---
title: Remote และ GitHub
description: เรียนการเชื่อม Git กับ GitHub ด้วย remote, push, pull, และ fetch
---

# Remote และ GitHub

Remote คือ repository ที่อยู่นอกเครื่องของคุณ เช่น GitHub เมื่อเข้าใจ remote แล้วคุณจะสามารถแชร์งานและรับงานกลับมาได้

## คำสั่งหลัก

```bash
git remote -v
git push origin main
git pull origin main
git fetch origin
```

## วิธีคิด

- `push` ส่ง commit จากเครื่องคุณไปยัง remote
- `pull` ดึงการเปลี่ยนแปลงจาก remote เข้ามา
- `fetch` ดึงข้อมูลมาแต่ยังไม่รวมทันที

## จุดที่มือใหม่พลาดบ่อย

- สับสนว่า push กับ pull ทำงานคนละทิศ
- ลืมเช็ก branch ก่อน push
- คิดว่า Git กับ GitHub คือสิ่งเดียวกัน

## ฝึกทำ

1. เช็ก remote ของ repository
2. ลอง push branch ที่สร้างเอง
3. ใช้ `git fetch` แล้วดูความต่างก่อน merge

## สรุป

ถ้าคุณเชื่อม local repository กับ GitHub ได้ คุณก็พร้อมเริ่มทำงานร่วมกับคนอื่น
