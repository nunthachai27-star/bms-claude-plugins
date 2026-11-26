---
format: bms-progress/1
work_id: MA-XXX-XX             # แก้เป็นรหัสงานจริง เช่น MA-APP-01
title: ชื่องาน — ชื่อรุ่น/ฟีเจอร์   # แก้เป็นชื่องานจริง
department: Health Flow
project: MyAtlas
app: MYATLAS
workstream: MyAtlas Growth
# release: "3.2.0"        # (ไม่บังคับ) รุ่นแอปที่งานนี้สังกัด — งานรุ่น (ติดตามการออกรุ่น) ใส่ release อย่างเดียว ดู PROGRESS-FORMAT ข้อ 2.2
# parent: HF-MYA-01       # (ไม่บังคับ) ถ้างานนี้เป็นฟีเจอร์ของรุ่น ใส่ work_id ของงานรุ่น (หรือเขียน "(→ 3.2.0)" ท้าย title)
owner: ชื่อผู้รับผิดชอบ   # แก้เป็นชื่อจริง
co_owners: []
report_date: 2026-11-26   # แก้เป็นวันที่ส่งจริง (ค.ศ.) — ต้องอยู่ในสัปดาห์ปัจจุบันหรือสัปดาห์ก่อนหน้า
start_date: 2026-11-16    # แก้เป็นวันที่จริง
due_date: 2026-12-31      # แก้เป็นวันที่จริง
status: IN_PROGRESS
risk: LOW
impact: ผลกระทบถ้างานล่าช้า   # แก้เป็นผลกระทบจริงต่อผู้ใช้/ผู้บริหาร
---

# ชื่องาน — ชื่อรุ่น/ฟีเจอร์

แม่แบบรายงานสำหรับ MyAtlas (แอปมือถือฝั่งผู้ป่วย/ประชาชน) — แก้ข้อความตัวอย่างทุกจุดเป็นข้อมูลจริง (workstream ใช้ `MyAtlas Growth` หรือ `Product Development` ตามงาน) ห้ามใส่ข้อมูลผู้ป่วยจริง

## Phases

| Phase | Weight | Progress | Start | End |
|---|---:|---:|---|---|
| Requirement | 10 | 100 | 2026-11-16 | 2026-11-19 |
| Design | 10 | 0 | 2026-11-19 | 2026-11-26 |
| Development | 40 | 0 | 2026-11-26 | 2026-12-10 |
| Testing | 20 | 0 | 2026-12-08 | 2026-12-18 |
| UAT | 10 | 0 | 2026-12-18 | 2026-12-23 |
| Production | 10 | 0 | 2026-12-23 | 2026-12-31 |

## Tasks

### Requirement
- [x] กำหนดกลุ่มผู้ใช้และเป้าหมายของฟีเจอร์
- [x] รับรอง requirement กับ Product Owner

### Design
- [ ] ออกแบบหน้าจอ (รองรับตัวอักษรขนาดใหญ่)
- [ ] ออกแบบข้อความขอความยินยอม PDPA และ privacy notice
- [ ] กำหนด analytics events ที่จะเก็บ

### Development

#### F01 ชื่อฟีเจอร์ตัวอย่าง — IN_PROGRESS
- [ ] พัฒนาหน้าจอและ flow หลัก
- [ ] พัฒนาหน้าขอความยินยอม PDPA / privacy notice
- [ ] พัฒนา push notification
- [ ] ส่ง analytics events ตามที่กำหนด

### Testing
- [ ] ทดสอบบน iOS (iPhone หลายรุ่น/เวอร์ชัน)
- [ ] ทดสอบบน Android (หลายรุ่น/เวอร์ชัน)
- [ ] ทดสอบ push notification (foreground / background / ปิดแอป)
- [ ] ทดสอบ accessibility: ตัวอักษรขนาดใหญ่ และ screen reader
- [ ] ตรวจ analytics events ถูกส่งครบและไม่มีข้อมูลระบุตัวตน
- [ ] ทดสอบความปลอดภัย

### UAT
- [ ] ทดสอบรับกับผู้ใช้กลุ่มตัวอย่าง
- [ ] ผู้รับผิดชอบรับรองผล UAT

### Production
- [ ] แก้ฟอร์มความเป็นส่วนตัวของ App Store / Google Play
- [ ] ส่งสโตร์และติดตามผลรีวิว
- [ ] ปล่อยให้ผู้ใช้ทั้งหมด

## This Week
- [ ] พัฒนาหน้าจอและ flow หลักของ F01
- [ ] ร่างข้อความ PDPA / privacy notice

## Next Week
- [ ] พัฒนา push notification และ analytics events
- [ ] ทดสอบ iOS / Android
- [ ] เตรียมส่งสโตร์

## Release Readiness
- [x] Requirement Complete
- [ ] Design Complete
- [ ] Development Complete
- [ ] ทดสอบ iOS ผ่าน
- [ ] ทดสอบ Android ผ่าน
- [ ] PDPA consent / privacy notice ผ่านการตรวจ
- [ ] Push notification ทำงานครบทุกสถานะ
- [ ] Accessibility / ตัวอักษรขนาดใหญ่ผ่าน
- [ ] Analytics events ครบ
- [ ] Security Test
- [ ] UAT Passed
- [ ] ฟอร์มความเป็นส่วนตัวของสโตร์ตรงกับแอป
- [ ] ส่งสโตร์แล้ว / ผ่านรีวิว
- [ ] Release Note

## Summary

### Problem
ไม่มี — แก้เป็นข้อมูลจริงของสัปดาห์นี้ (เขียน `ไม่มี` ถ้าไม่มี)

### Solution
ไม่มี — แก้เป็นข้อมูลจริงของสัปดาห์นี้ (เขียน `ไม่มี` ถ้าไม่มี)

### Result
สรุปผลสัปดาห์นี้ (แก้เป็นข้อมูลจริง — ห้ามใส่ข้อมูลผู้ป่วย)

### Next Action
- [ ] พัฒนา push notification — ผู้รับผิดชอบ — 2026-12-05
- [ ] ทดสอบ iOS / Android — ผู้รับผิดชอบ — 2026-12-15

## Issues

| ID | Issue | Impact | Owner | Status | Due |
|---|---|---|---|---|---|
| ISS-001 | ตัวอย่างปัญหา — ลบหรือแก้เป็นปัญหาจริง | MEDIUM | ผู้รับผิดชอบ | OPEN | 2026-12-02 |

## Decisions

| ID | Topic | Options | Owner | Due | Status |
|---|---|---|---|---|---|
| DEC-001 | ตัวอย่างเรื่องที่รอตัดสินใจ | A: ทางเลือกแรก / B: ทางเลือกที่สอง | Product Owner | 2026-12-02 | PENDING |

## Testing

| Total | Passed | Failed | Pending |
|---:|---:|---:|---:|
| 10 | 0 | 0 | 10 |

- TC-001 ตัวอย่างเคสทดสอบที่ยังไม่ได้รัน

## Change Log

| Date | Version | Change |
|---|---|---|
| 2026-11-26 | 0.1 | สร้างรายงานจากแม่แบบ |
