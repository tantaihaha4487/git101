---
layout: home
title: Git101
description: Beginner Git course in Thai and English with step-by-step examples, exercises, and projects.

hero:
  name: Git101
  text: Learn Git from zero / เรียน Git จากศูนย์
  tagline: เริ่มจาก terminal, commit, branch, remote, และ pull request แบบเข้าใจง่าย
  actions:
    - theme: brand
      text: เริ่มเรียนภาษาไทย
      link: /th/
    - theme: alt
      text: Start with English
      link: /en/
    - theme: alt
      text: ดูโปรเจกต์ฝึกทำ
      link: /th/projects

features:
  - title: เริ่มจากศูนย์จริง
    details: เรียนตั้งแต่ติดตั้ง Git ตั้งค่า user name และ email ไปจนถึงสร้าง repo แรกของตัวเอง
  - title: เข้าใจ commit และ branch
    details: อธิบาย working tree, staging area, commit, branch, merge และ remote แบบเห็นภาพ
  - title: ฝึกกับสถานการณ์จริง
    details: มีตัวอย่างคำสั่ง แบบฝึกหัด และโปรเจกต์เล็ก ๆ สำหรับใช้ Git กับงานจริง
---

## เหมาะกับใคร

Git101 เหมาะกับคนที่เพิ่งเริ่มใช้ Git หรือยังไม่มั่นใจกับคำสั่งพื้นฐานอย่าง `add`, `commit`, `push`, `branch`, และ `merge` ถ้าคุณอยากใช้ Git กับงานจริงได้อย่างไม่กลัวพลาด คอร์สนี้ออกแบบมาเพื่อคุณ

This course is for beginners who want to understand Git instead of memorizing random commands. You will learn the everyday workflow that turns file changes into commits and shared work.

## เส้นทางแนะนำ

| เป้าหมาย | ไปที่ |
| --- | --- |
| เริ่มจากศูนย์เป็นภาษาไทย | [Git101 ภาษาไทย](/th/) |
| เรียนหรือทบทวนเป็นภาษาอังกฤษ | [Git101 English](/en/) |
| ดูภาพรวมเวลาเรียน 4 สัปดาห์ | [Roadmap ภาษาไทย](/th/roadmap) |
| ฝึกทำงานกับ branch และ remote | [Projects](/th/projects) |

## Course map

```mermaid
flowchart LR
  A[Setup] --> B[Basics]
  B --> C[Repository]
  C --> D[Staging and Commits]
  D --> E[History]
  E --> F[Branching]
  F --> G[Merging]
  G --> H[Remote]
  H --> I[Undo]
  I --> J[Collaboration]
  J --> K[Projects]
```
