# BMS Progress Format v1 — วิธีเขียนและส่งไฟล์รายงานความคืบหน้า (.md)

เอกสารนี้สำหรับ **นักพัฒนาและผู้จัดการโครงการ** ที่ต้องส่งรายงานความคืบหน้างานพัฒนาเข้า
**Atlas Platform** (เมนู **งานพัฒนา**) — ข้อมูลจะแสดงในหน้า **ภาพรวมงานพัฒนา** และ **ภาพรวมผู้บริหาร**
แยกตามแอป Atlas Dashboard / Atlas Home Care / MyAtlas / ระบบส่งเยี่ยมบ้าน

> **ใครส่งได้**: ทุกบัญชี Atlas ที่เข้าสู่ระบบด้วย **ชื่อผู้ใช้/รหัสผ่าน** ส่งรายงานได้ทุกงาน
> บัญชีที่เข้าด้วย **Google** ดูข้อมูลได้อย่างเดียว ส่งรายงานหรือสร้าง API token ไม่ได้

> หลักการ: เขียนเป็น Markdown ที่คนอ่านรู้เรื่อง แต่ใช้ **หัวข้อและตารางตามที่กำหนดเท่านั้น**
> ระบบจะ **คำนวณ % เองจาก checkbox** ตัวเลข % ที่พิมพ์มาใช้เพื่อเทียบเท่านั้น

---

## 1. กติกาพื้นฐาน

| เรื่อง | กติกา |
|---|---|
| 1 ไฟล์ | = 1 งาน/โปรเจกต์ |
| ชื่อไฟล์ | `<work_id>.md` เช่น `HF-ATLAS-RAM.md` (ระบบไม่ได้บังคับ แต่ช่วยไม่ให้สับสน) |
| Encoding | UTF-8 |
| รอบส่ง | อย่างน้อย **สัปดาห์ละ 1 ครั้ง** ส่งซ้ำในสัปดาห์เดียวกันได้ ระบบใช้ฉบับล่าสุด (เก็บฉบับเก่าไว้เป็นประวัติ) |
| วิธีส่ง | อัปโหลดที่หน้า **ส่งรายงาน** หรือเรียก API (ข้อ 6) |
| ภาษา | ไทยหรืออังกฤษก็ได้ แต่ **ชื่อหัวข้อ `##` และค่าในช่องที่เป็นตัวเลือก (enum) ต้องตรงตามเอกสารนี้** |

ถ้าไฟล์ผิดรูปแบบ ระบบจะ **ไม่รับ** และบอกเลขบรรทัดที่ผิด ถ้ารับได้แต่มีจุดน่าสงสัย ระบบจะรับพร้อม **คำเตือน** (ข้อ 5)

---

## 2. ส่วนหัวไฟล์ (Front matter) — บังคับ

ต้องอยู่บรรทัดแรกของไฟล์ ครอบด้วย `---`

```yaml
---
format: bms-progress/1
work_id: HF-ATLAS-RAM
title: Atlas HomeCare – Risk & Alert Map
department: Health Flow
project: Atlas HomeCare
app: ATLAS_HOMECARE
workstream: Product Development
owner: Nuntachai
co_owners: [HealthFlow Dev]
report_date: 2026-11-26
start_date: 2026-11-01
due_date: 2026-12-20
status: IN_PROGRESS
risk: HIGH
impact: กระทบกำหนด Go-live ของ รพ. นำร่อง
---
```

| ช่อง | บังคับ | รูปแบบ | ความหมาย |
|---|:-:|---|---|
| `format` | ✔ | `bms-progress/1` | เวอร์ชันของรูปแบบไฟล์ |
| `work_id` | ✔ | `A-Z 0-9 -` ยาว 3–40 ตัว | รหัสงาน **ห้ามเปลี่ยน** หลังส่งครั้งแรก — ใช้ผูกประวัติทุกสัปดาห์ |
| `title` | ✔ | ข้อความ | ชื่องาน |
| `department` | ✔ | ข้อความ | ฝ่าย/ทีมที่ทำงานนี้ เช่น `Health Flow` — เขียนได้อิสระ ระบบไม่ตรวจกับรายชื่อใด ๆ (แต่ควรใช้ค่าเดิมทุกสัปดาห์) |
| `project` | | ข้อความ | ชื่อโครงการใหญ่ที่งานนี้สังกัด — ถ้าไม่ใส่ `app` ระบบใช้ช่องนี้เดาแอป (ดู 2.1) |
| `app` | | `ATLAS_DASHBOARD` `ATLAS_HOMECARE` `MYATLAS` `HOME_VISIT_REFER` | แอปที่งานนี้สังกัด ใช้จัดกลุ่มในหน้าภาพรวม (ดู 2.1) |
| `workstream` | | ข้อความ | กลุ่มงานสำหรับหน้าภาพรวม เช่น `Product Development`, `Implementation`, `Marketing` (ไม่ใส่ = `อื่น ๆ`) |
| `owner` | ✔ | ข้อความ | ผู้รับผิดชอบหลัก |
| `co_owners` | | รายการ `[a, b]` | ผู้ร่วมรับผิดชอบ |
| `report_date` | ✔ | `YYYY-MM-DD` (ค.ศ.) | วันที่ของข้อมูลในรายงานนี้ ใช้หาสัปดาห์ที่รายงาน |
| `start_date` | ✔ | `YYYY-MM-DD` | วันเริ่มงาน |
| `due_date` | ✔ | `YYYY-MM-DD` | วันครบกำหนด / Target Release |
| `status` | ✔ | ดูตาราง Status | สถานะงานตามที่ผู้ส่งประเมิน |
| `risk` | ✔ | `LOW` `MEDIUM` `HIGH` `CRITICAL` | ระดับความเสี่ยงตามที่ผู้ส่งประเมิน |
| `impact` | | ข้อความ 1 บรรทัด | ผลกระทบถ้างานนี้ไม่สำเร็จ/ล่าช้า |
| `release` | | ชื่อรุ่น 1–20 ตัว `0-9 A-Z a-z . -` เช่น `"2.5.3"` | รุ่นแอปที่งานนี้สังกัด (ดู 2.2) — ใส่ในเครื่องหมายคำพูด |
| `parent` | | `work_id` ของงานรุ่น เช่น `HF-AHC-01` | งานนี้เป็นฟีเจอร์ที่ออกในรุ่นของงานนั้น (ดู 2.2) — ห้ามเป็น `work_id` ของงานนี้เอง |

**Status ที่ใช้ได้**

| ค่า | แสดงในหน้างานพัฒนา |
|---|---|
| `NOT_STARTED` | ยังไม่ได้ทำ |
| `IN_PROGRESS` | กำลังดำเนินการ |
| `IN_REVIEW` | รอตรวจสอบ |
| `WAITING_INFO` | รอข้อมูล |
| `WAITING_DECISION` | รอผู้บริหารตัดสินใจ |
| `DONE` | เสร็จแล้ว |
| `CANCELLED` | ยกเลิก |

> "ล่าช้า" **ไม่ต้องใส่เอง** — ระบบตั้งให้เมื่อเลย `due_date` แล้วสถานะยังไม่ใช่ `DONE`/`CANCELLED`

### 2.1 `app` — งานนี้เป็นของแอปไหน (ไม่บังคับ)

| ค่า | แอป | ยอดขายที่แสดงคู่กันในภาพรวมผู้บริหาร |
|---|---|---|
| `ATLAS_DASHBOARD` | Atlas Dashboard | ระบบอื่น ๆ |
| `ATLAS_HOMECARE` | Atlas Home Care | ระบบเยี่ยมบ้าน |
| `MYATLAS` | MyAtlas | MyAtlas Platform |
| `HOME_VISIT_REFER` | ระบบส่งเยี่ยมบ้าน | ระบบเยี่ยมบ้าน |

- ใส่ `app` ได้เลยถ้ารู้ (แนะนำ) — ค่าอื่นนอกจากสี่ค่านี้ ระบบ **ไม่รับไฟล์**
- ถ้า **ไม่ใส่** `app` ระบบเดาจาก `project` (ไม่สนตัวพิมพ์เล็ก/ใหญ่และช่องว่าง):
  `Atlas HomeCare` / `Atlas Home Care` → `ATLAS_HOMECARE`, `MyAtlas` → `MYATLAS`, `Atlas Dashboard` → `ATLAS_DASHBOARD`, `ระบบส่งเยี่ยมบ้าน` → `HOME_VISIT_REFER`
- ถ้าเดาไม่ได้ ระบบ **รับไฟล์พร้อมคำเตือน** `APP_UNKNOWN` และแสดงงานในกลุ่ม "ไม่ระบุแอป"
- แอปของงานจะเปลี่ยนตามไฟล์ใหม่ก็ต่อเมื่อผู้ส่งเป็นคนที่ส่งงานนี้ครั้งแรก หรือเป็นผู้ดูแลระบบ

### 2.2 `release` / `parent` — รุ่นแอป (ไม่บังคับ)

หน้า **ภาพรวมงานพัฒนา** มีส่วน **รุ่นแอป (Release)** ที่รวมงานตามรุ่น: 1 รุ่น = **งานรุ่น** (ติดตามการออกรุ่น: รวมโค้ด · ทดสอบทั้งรุ่น · ส่งสโตร์)
และ **ฟีเจอร์ของรุ่น** (งานพัฒนาแต่ละเรื่องที่จะออกในรุ่นนั้น)

```yaml
# งานรุ่น
release: "2.5.3"
# ฟีเจอร์ของรุ่น 2.5.3
release: "2.5.3"
parent: HF-AHC-01
```

- ใส่ `release` เป็นข้อความในเครื่องหมายคำพูด (`"2.5.3"`) — ยาว 1–20 ตัว ใช้ได้เฉพาะ `0-9 A-Z a-z . -` ไม่เช่นนั้น **ไม่รับไฟล์**
- `parent` ต้องเป็นรูปแบบ `work_id` และต้องไม่ใช่งานนี้เอง ไม่เช่นนั้น **ไม่รับไฟล์** · ถ้ายังไม่มีงาน `parent` ในระบบ ระบบ **รับไฟล์พร้อมคำเตือน** `PARENT_UNKNOWN`
- **ไม่ใส่ก็ได้** — ระบบเดาจาก `title`:
  - ชื่องานมี `(→ X.Y.Z)` เช่น `เก็บสถิติการใช้งานแอป (→ 2.5.3)` → เป็น **ฟีเจอร์** ของรุ่น `2.5.3`
  - ไม่มี `(→ …)` แต่มีเลขรุ่น `X.Y.Z` ในชื่อ เช่น `Atlas HomeCare 2.5.3 (รุ่นแก้ไข)` → เป็น **งานรุ่น** `2.5.3`
  - ไม่มีทั้งสองอย่าง → อยู่กลุ่ม "ไม่ระบุรุ่น"
- งานที่มี `parent` ถือเป็นฟีเจอร์เสมอ ถ้าไม่ใส่ `release` จะใช้รุ่นของงาน `parent`
- ความคืบหน้าของรุ่น = % ของงานรุ่น (ถ้าไม่มีงานรุ่น ใช้ค่าเฉลี่ยของฟีเจอร์) · ความพร้อมออกรุ่น = `## Release Readiness` ของงานรุ่น

---

## 3. เนื้อหา — หัวข้อที่ระบบอ่าน

ใช้หัวข้อระดับ `##` ตามชื่อด้านล่าง (สะกดตรงตัว ไม่สนตัวพิมพ์เล็ก/ใหญ่)
จะมีหัวข้ออื่นเพิ่มก็ได้ ระบบจะเก็บไว้แสดงในหน้ารายละเอียดแต่ไม่นำไปคำนวณ

| หัวข้อ | บังคับ | ใช้ทำอะไร |
|---|:-:|---|
| `## Phases` | ✔ | น้ำหนักของแต่ละ phase |
| `## Tasks` | ✔ | checkbox ใช้คำนวณ % |
| `## Summary` | ✔ | ปัญหา / วิธีแก้ / สรุปผล / แผนถัดไป |
| `## Issues` | | ปัญหาและ blocker |
| `## Decisions` | | เรื่องที่ต้องให้ผู้บริหารตัดสินใจ |
| `## Testing` | | ผลทดสอบ |
| `## This Week` | | งานที่ทำในสัปดาห์นี้ (checkbox) |
| `## Next Week` | | แผนสัปดาห์หน้า (checkbox) |
| `## Release Readiness` | | รายการความพร้อมก่อน Release (checkbox — ระบบคำนวณ %) |
| `## Change Log` | | ประวัติการแก้เอกสาร |

### 3.1 `## Phases` — ตาราง บังคับ

```markdown
## Phases

| Phase | Weight | Progress |
|---|---:|---:|
| Requirement | 10 | 100 |
| Design | 10 | 100 |
| Development | 40 | 70 |
| Integration | 15 | 50 |
| Testing | 15 | 30 |
| UAT | 5 | 0 |
| Production | 5 | 0 |
```

- `Phase` — ชื่อ phase ตั้งเองได้ แต่ต้องไม่ซ้ำกัน
- `Weight` — จำนวนเต็ม **รวมทุกแถวต้องได้ 100** (ใส่ `%` ต่อท้ายได้)
- `Progress` — ไม่บังคับ เป็น % ที่ผู้ส่งประเมินเอง ระบบใช้ **เทียบ** กับค่าที่คำนวณได้
  (ถ้า phase นั้นไม่มี task เลย ระบบจะใช้ค่านี้แทน และติดป้าย "ประเมินเอง")
- `Start` / `End` — ไม่บังคับ วันที่ `YYYY-MM-DD` ใช้วาด **Timeline (Gantt)** ในหน้าโครงการ
  (`End` ต้องไม่มาก่อน `Start`; ใส่คอลัมน์แล้วเว้นว่างบางแถวได้)

```markdown
| Phase | Weight | Progress | Start | End |
|---|---:|---:|---|---|
| Development | 40 | 70 | 2026-11-01 | 2026-11-30 |
```

### 3.2 `## Tasks` — checkbox บังคับ

แบ่งเป็น `### <ชื่อ Phase>` ให้ **ตรงกับชื่อในตาราง Phases**
ภายในจะแบ่งเป็นโมดูลย่อยด้วย `####` ก็ได้ ทุก checkbox ภายใต้ phase นั้นนับรวมกัน

```markdown
## Tasks

### Development

#### F01 Risk Map
- [x] Map Component
- [x] Patient Marker
- [ ] Marker Clustering
- [ ] Heatmap

#### F02 Alert Engine
- [x] BP Rule
- [ ] Glucose Rule

### Testing
- [x] Unit test: Alert Engine
- [ ] Integration test
```

- `- [x]` = เสร็จ, `- [ ]` = ยังไม่เสร็จ (ใช้ได้แค่สองแบบนี้)
- checkbox นอก `### Phase` ระบบไม่นับ และจะเตือน
- **โมดูล/ฟีเจอร์** (`####`) แสดงในตาราง "ความคืบหน้ารายฟีเจอร์" ของหน้าโครงการ
  ระบุสถานะต่อท้ายหัวข้อได้ด้วย ` — ` เช่น `#### F02 Case Manager — AT_RISK`
  ค่าที่ใช้ได้: `NOT_STARTED` `IN_PROGRESS` `ON_TRACK` `AT_RISK` `BLOCKED` `DONE`
  ข้อความหลัง ` — ` ที่ไม่ใช่ค่าเหล่านี้ (เช่น `#### F05 SLA — API`) ถือเป็นส่วนของชื่อโมดูล ไม่ใช่ error
  ถ้าไม่ระบุ ระบบตั้งให้: เสร็จครบ = `DONE`, ยังไม่เสร็จสักข้อ = `NOT_STARTED`, นอกนั้น = `IN_PROGRESS`

**วิธีคำนวณ**

```
Phase %   = จำนวน [x] ÷ จำนวน checkbox ทั้งหมดใน phase × 100
Overall % = Σ (Weight × Phase %) ÷ 100
```

ตัวอย่าง: Development มี 8 task เสร็จ 5 → 62.5% × น้ำหนัก 40 = ได้ 25 คะแนนจาก 40

### 3.3 `## Summary` — บังคับ

ใช้หัวข้อย่อย 4 หัวข้อนี้ (ตรงกับช่อง ปัญหา / แนวทางแก้ / สรุปผล / Next Action ในหน้างาน)

```markdown
## Summary

### Problem
ยังไม่สรุป SLA การเยี่ยมบ้าน ทำให้ทำ SLA Timer และ Escalation ไม่ได้

### Solution
เสนอใช้ SLA 3 วันทุกเคสไปก่อน แล้วออกแบบ DB ให้รองรับ SLA ตามกลุ่มโรคภายหลัง

### Result
Risk Marker และ Alert Queue เสร็จ ผ่านทดสอบ 42 จาก 80 เคส

### Next Action
- [ ] สรุป SLA — Product Owner — 2026-11-30
- [ ] ปิด Heatmap — Frontend — 2026-12-04
- [ ] ปิด Assignment API — Backend — 2026-12-04
```

- `Next Action` — 1 บรรทัดต่อ 1 งาน รูปแบบ `- [ ] งาน — ผู้รับผิดชอบ — YYYY-MM-DD`
  (ผู้รับผิดชอบและวันที่ไม่บังคับ แต่ถ้าไม่มีระบบจะเตือน)
- ห้ามเว้นว่างทั้งหัวข้อ ถ้าไม่มีปัญหาให้เขียน `ไม่มี`

### 3.4 `## Issues` — ตาราง

```markdown
## Issues

| ID | Issue | Impact | Owner | Status | Due |
|---|---|---|---|---|---|
| ISS-001 | ยังไม่สรุป SLA | HIGH | Product | BLOCKED | 2026-11-30 |
| ISS-002 | CGM API Timeout | MEDIUM | Backend | OPEN | |
```

- `Impact`: `LOW` `MEDIUM` `HIGH` `CRITICAL`
- `Status`: `OPEN` `BLOCKED` `RESOLVED` — เขียน `CLOSED` ได้ ระบบถือว่าเท่ากับ `RESOLVED`
- `ID` ห้ามซ้ำในไฟล์ และควรใช้รหัสเดิมทุกสัปดาห์ เพื่อให้ระบบติดตามได้ว่าปัญหาค้างกี่สัปดาห์

### 3.5 `## Decisions` — ตาราง

```markdown
## Decisions

| ID | Topic | Options | Owner | Due | Status |
|---|---|---|---|---|---|
| DEC-001 | Home Visit SLA | A: ทุก Case ภายใน 3 วัน / B: ตามกลุ่มโรค | Product Owner | 2026-11-30 | PENDING |
```

- `Status`: `PENDING` `DECIDED`
- มี `PENDING` อย่างน้อย 1 แถว → งานนี้ขึ้นในกลุ่ม **"ต้องตัดสินใจ"** ในหน้า **ภาพรวมผู้บริหาร** และ **ภาพรวมงานพัฒนา**
- เมื่อตัดสินใจแล้ว ให้เปลี่ยนเป็น `DECIDED` และเขียนผลไว้ในช่อง `Options` เช่น `เลือก A`

### 3.6 `## Testing` — ตาราง

```markdown
## Testing

| Total | Passed | Failed | Pending |
|---:|---:|---:|---:|
| 80 | 42 | 8 | 30 |
```

- ต้องได้ `Passed + Failed + Pending = Total`
- คอลัมน์ `Kind` (ไม่บังคับ): `manual` (test case ที่คนทดสอบ) หรือ `automated` (ชุดเทสต์อัตโนมัติ) เช่น
  `| Total | Passed | Failed | Pending | Kind |` — ค่าอื่น **ไม่รับไฟล์** · ถ้าไม่ใส่ ระบบถือว่า Total เกิน 500 = `automated`
  ชุดอัตโนมัติแสดงป้าย "เทสต์อัตโนมัติ" และไม่นำไปรวมกับจำนวน test case ของงานอื่น
- ระบบคำนวณเอง: **อัตราผ่าน (หลัก)** = Passed ÷ Total, **ผ่านจากที่ทดสอบแล้ว** = Passed ÷ (Passed + Failed), **ทดสอบไปแล้ว** = (Passed + Failed) ÷ Total
- รายการเคสที่ fail สำคัญ เขียนเป็น bullet ต่อใต้ตารางได้ ระบบแสดงตามที่เขียน

### 3.7a `## This Week` / `## Next Week` — checkbox (ไม่บังคับ)

```markdown
## This Week
- [x] ปรับปรุง Home Visit Map
- [ ] พัฒนา Risk Marker และ Heatmap

## Next Week
- [ ] UAT Risk & Alert Map
```

ไม่นำไปคำนวณ % รวม — แสดงในหน้าโครงการเท่านั้น

### 3.7b `## Release Readiness` — checkbox (ไม่บังคับ)

```markdown
## Release Readiness
- [x] Requirement Complete
- [x] Development Complete
- [ ] Security Test
- [ ] User Manual
```

ระบบคำนวณ **ความพร้อมก่อน Release %** = จำนวน `[x]` ÷ ทั้งหมด (ไม่นำไปรวมใน % ความคืบหน้า)

### 3.7 `## Change Log` — ตาราง (ไม่บังคับ)

```markdown
| Date | Version | Change |
|---|---|---|
| 2026-11-26 | 1.0 | Add Progress Tracking |
```

---

## 4. ระบบตีความข้อมูลอย่างไร

| สิ่งที่แสดงในหน้าภาพรวม | มาจาก |
|---|---|
| แอป | `app` ใน front matter หรือเดาจาก `project` (ข้อ 2.1) |
| ความคืบหน้า % | คำนวณจาก `## Tasks` + น้ำหนักใน `## Phases` |
| สถานะ | `status` ใน front matter — แต่จะเป็น **ล่าช้า** ถ้าเลย `due_date` |
| ระดับความเสี่ยง | ค่าที่สูงกว่าระหว่าง `risk` กับ `Impact` ของ Issue ที่ยังไม่ `RESOLVED` |
| ต้องตัดสินใจ | มี Decision ที่เป็น `PENDING` |
| ปัญหา / วิธีแก้ / สรุปผล / สิ่งที่ต้องทำ | `## Summary` |
| ยังไม่ส่งรายงาน | งานที่เคยส่งแล้ว แต่สัปดาห์นี้ยังไม่ส่ง |
| รุ่นแอป (Release) | `release` / `parent` หรือเดาจาก `title` (ข้อ 2.2) · สิ่งที่ขวางการออกรุ่น = Issue `HIGH`/`CRITICAL` ที่ยังเปิด + Next Action ที่เลยกำหนดหรือครบกำหนดใน 7 วัน ของงานรุ่นและฟีเจอร์ |
| รอทีมอื่น | Next Action ที่ยังไม่ติ๊ก จัดกลุ่มตาม **ผู้รับผิดชอบ** (ไม่สนตัวพิมพ์เล็ก/ใหญ่) — ชื่อเดียวกับ `owner`/`co_owners` ของงาน หรือ `Dev` ถือเป็นทีมพัฒนาเอง แสดงท้ายสุด · Next Action เดียวกัน (ข้อความ + ผู้รับผิดชอบ + วันที่ตรงกัน) ที่อยู่หลายงานนับครั้งเดียว |
| กำหนดใน 7 วัน | Next Action ที่ยังไม่ติ๊ก · Decision `PENDING` · Issue ที่ยังเปิด ที่มีวันที่ — เลยกำหนดแล้ว (สีแดง) หรือครบกำหนดภายใน 7 วัน |
| ปรับแผน / ลดลง | % รวมต่ำกว่าฉบับก่อน (ฉบับล่าสุดของสัปดาห์ก่อน หรือฉบับก่อนหน้าในสัปดาห์เดียวกัน): ถ้าชื่อหรือน้ำหนัก Phase เปลี่ยน แสดง **ปรับแผน** (ไม่ใช่งานถอยหลัง) · ถ้า Phase เหมือนเดิม แสดง **ลดลง** |
| ประเด็นที่เชื่อมกัน | ข้อความที่อ้าง `<work_id> ISS-<เลข>` ของงานอื่น เช่น `(ติดตามที่ HF-AHC-01 ISS-001)` = ประเด็นเดียวกัน แสดง "เชื่อมกับ HF-AHC-01 ISS-001" และนับครั้งเดียวที่งานต้นทาง · Issue `HIGH` ที่เขียนว่า "เลื่อนไปงานแยก" แต่ยังไม่มีงานใดอ้างถึง จะขึ้น "ยังไม่มีงานติดตาม" |

---

## 5. การตรวจไฟล์

### ไม่รับไฟล์ (ต้องแก้แล้วส่งใหม่)

- ไม่มี front matter หรือขาดช่องที่บังคับ
- `format` ไม่ใช่ `bms-progress/1`
- ค่า enum ไม่ตรง (`status`, `risk`, `app`, `Impact`, `Status`)
- `Start`/`End` ใน Phases ไม่ใช่วันที่ หรือ `End` มาก่อน `Start`
- วันที่ไม่ใช่รูปแบบ `YYYY-MM-DD` หรือ `due_date` มาก่อน `start_date`
- ไม่มีหัวข้อที่บังคับ (`Phases`, `Tasks`, `Summary`)
- น้ำหนักใน `Phases` รวมไม่ได้ 100 หรือมี phase ชื่อซ้ำ
- `### Phase` ใน Tasks ไม่มีอยู่ในตาราง Phases
- ID ใน Issues หรือ Decisions ซ้ำกัน
- ไฟล์มีอักขระ NUL (ไบต์ศูนย์) (`INVALID_CHARACTER`)
- ตาราง Testing รวมไม่ตรง หรือ `Kind` ไม่ใช่ `manual` / `automated`
- `release` ผิดรูปแบบ หรือ `parent` ไม่ใช่รูปแบบ `work_id` / เป็นงานนี้เอง
- ส่งจากบัญชีที่ดูได้อย่างเดียว (เข้าด้วย Google) — ต้องเข้าสู่ระบบด้วยชื่อผู้ใช้/รหัสผ่าน Atlas
- งานถูกผู้ดูแลระบบปิดใช้งานแล้ว (`WORK_INACTIVE`)
- `report_date` เก่ากว่าสัปดาห์ก่อนหน้า (ส่งย้อนหลังได้ไม่เกิน 1 สัปดาห์)
- `report_date` อยู่ในสัปดาห์ถัดไป (ต้องอยู่ในสัปดาห์ปัจจุบันหรือสัปดาห์ก่อนหน้าเท่านั้น)

> ห้ามใส่ข้อมูลผู้ป่วย (ชื่อ, HN, เลขบัตร, ที่อยู่) ในไฟล์รายงาน

### รับไฟล์พร้อมคำเตือน

- % ที่ประเมินเอง (`Progress`) ต่างจากที่ระบบคำนวณเกิน 10 จุด
- phase ที่ไม่มี task เลย (ใช้ค่าที่ประเมินเอง)
- checkbox อยู่นอก `### Phase`
- Next Action ไม่มีผู้รับผิดชอบหรือวันที่
- Decision ที่ `PENDING` เลยวันครบกำหนดแล้ว
- ความคืบหน้าไม่ขยับจากสัปดาห์ก่อน
- `report_date` เป็นวันในอนาคตของสัปดาห์ปัจจุบัน หรืออยู่ในสัปดาห์ก่อนหน้า
- สถานะท้ายหัวข้อโมดูลที่เกือบถูก เช่น `— AT RISK` หรือ `— ON_HOLD` (ระบบถือเป็นส่วนของชื่อโมดูล คำนวณสถานะให้เอง)
- `department` ต่างจากที่บันทึกไว้ของงานนี้ (ระบบใช้ค่าเดิมต่อไป)
- ระบุแอปไม่ได้ — ไม่มี `app` และ `project` ไม่ตรงกับชื่อแอป (`APP_UNKNOWN`, งานไปอยู่กลุ่ม "ไม่ระบุแอป")
- ไฟล์ระบุ `app` ต่างจากที่บันทึกไว้ แต่ผู้ส่งไม่ใช่ผู้สร้างงานหรือผู้ดูแล — ระบบใช้แอปเดิม (`APP_CHANGE_IGNORED`)
- บรรทัดที่หน้าตาเหมือน checkbox แต่รูปแบบผิด เช่น `- []` หรือ `- [ ]งาน` — ระบบไม่นับ (`CHECKBOX_MALFORMED`) ให้เขียน `- [ ] งาน`
- `parent` ยังไม่มีในระบบ (`PARENT_UNKNOWN`) — ตรวจ `work_id` ของงานรุ่น หรือส่งรายงานงานรุ่นก่อน

---

## 6. วิธีส่ง

### 6.1 ผ่านหน้าเว็บ

1. เข้าเมนู **งานพัฒนา → ส่งรายงาน (.md)** (ต้องเข้าสู่ระบบด้วยชื่อผู้ใช้/รหัสผ่าน Atlas)
2. ลากไฟล์ `.md` มาวาง (หลายไฟล์พร้อมกันได้)
3. ระบบแสดงผลตรวจ: ข้อผิดพลาดพร้อมเลขบรรทัด, คำเตือน, และ % ที่คำนวณได้
4. ถ้าไม่มีข้อผิดพลาด กด **ยืนยันส่ง**

### 6.2 ผ่าน API (สำหรับสคริปต์ / CI)

สร้าง API token ได้ที่หน้า **งานพัฒนา → API Key** (https://apim.bmscloud.in.th/progress/tokens) (ระบบแสดง token ครั้งเดียวตอนสร้าง
และยกเลิกได้ทุกเมื่อ) token ใช้ได้กับการส่งรายงาน (`POST /api/progress/reports`) และอ่านรายงานล่าสุดที่ส่งแล้ว (`GET /api/progress/reports/latest`) เท่านั้น เปิดหน้าอื่นหรือ API อื่นของ Atlas ไม่ได้

```bash
# ตรวจอย่างเดียว ไม่บันทึก
curl -X POST "https://<atlas>/api/progress/reports?dry_run=1" \
  -H "Authorization: Bearer $BMS_PROGRESS_TOKEN" \
  -H "Content-Type: text/markdown; charset=utf-8" \
  --data-binary @HF-ATLAS-RAM.md

# ส่งจริง
curl -X POST "https://<atlas>/api/progress/reports" \
  -H "Authorization: Bearer $BMS_PROGRESS_TOKEN" \
  -H "Content-Type: text/markdown; charset=utf-8" \
  --data-binary @HF-ATLAS-RAM.md
```

ผลลัพธ์เป็น JSON:

```json
{
  "accepted": true,
  "work_id": "HF-ATLAS-RAM",
  "week": "2026-W48",
  "version": 2,
  "app": "ATLAS_HOMECARE",
  "progress": { "overall": 49.9, "declared": 60.0, "phases": [{ "name": "Development", "computed": 51.9, "declared": 70 }] },
  "errors": [],
  "warnings": [{ "line": 28, "code": "PROGRESS_MISMATCH", "message": "Development ประเมินเอง 70% แต่คำนวณได้ 51.9%" }]
}
```

ไฟล์ผิดรูปแบบได้ HTTP `422` พร้อม `accepted: false` และรายการ `errors` ที่มี `line`, `code`, `message`

**ขอผลการแยกไฟล์กลับมา (`include=parsed`)** — เมื่อเรียกแบบตรวจอย่างเดียว ใส่ `?dry_run=1&include=parsed` แล้วผลของแต่ละไฟล์จะมีฟิลด์ `parsed` (รายงานที่ระบบแยกได้ ได้แก่ `meta`, `progress`, `summary`, `issues`, `decisions` ฯลฯ) เพิ่มมาด้วย ใช้ได้เฉพาะ dry-run — การส่งจริงจะไม่คืน `parsed`

**อ่านรายงานล่าสุดที่ส่งแล้ว** (token ใช้ได้) — ใช้เทียบกับรายงานสัปดาห์นี้ก่อนส่ง:

```bash
curl "https://<atlas>/api/progress/reports/latest?work_id=HF-ATLAS-RAM" \
  -H "Authorization: Bearer $BMS_PROGRESS_TOKEN"
```

คืน `200` พร้อม `{ work_id, title, app, week, version, submittedAt, progress: { overall, declared, phases[] }, parsed, markdown }` ของเวอร์ชันล่าสุด (`isLatest`) ในสัปดาห์ล่าสุดที่เคยส่งของงานนั้น (`markdown` คือไฟล์ต้นฉบับที่ส่งไว้) · `400` ถ้า `work_id` ไม่ตรงรูปแบบ `^[A-Z0-9-]{3,40}$` · `404` ถ้าไม่มีงานหรือยังไม่เคยส่งรายงาน · `401` ถ้า token ผิด สคริปต์ `compare.mjs` ใน skill ใช้สองส่วนนี้พิมพ์สรุปเทียบสัปดาห์ก่อน

### 6.3 ให้ Claude Code ช่วยเขียนและส่ง

ดาวน์โหลด skill `bms-progress-report` (`/downloads/bms-progress-report.skill`) จากหน้า **ส่งรายงาน (.md)** หรือหน้ารูปแบบไฟล์นี้ แตกไปที่ `~/.claude/skills/` แล้วตั้ง `BMS_PROGRESS_TOKEN` — Claude Code จะร่างรายงานตามรูปแบบนี้และส่งผ่าน API ให้

---

## 7. ไฟล์ตัวอย่าง

- แม่แบบเปล่า (ทั่วไป): [`templates/PROGRESS-TEMPLATE.md`](templates/PROGRESS-TEMPLATE.md)
- แม่แบบตามแอป (มี task / Release Readiness ที่เหมาะกับแอปนั้น และผ่านตัวตรวจ — แก้วันที่และข้อความตัวอย่างก่อนส่ง):
  - Atlas Home Care: [`templates/TEMPLATE-ATLAS_HOMECARE.md`](templates/TEMPLATE-ATLAS_HOMECARE.md)
  - MyAtlas: [`templates/TEMPLATE-MYATLAS.md`](templates/TEMPLATE-MYATLAS.md)
  - Atlas Dashboard: [`templates/TEMPLATE-ATLAS_DASHBOARD.md`](templates/TEMPLATE-ATLAS_DASHBOARD.md)
  - ระบบส่งเยี่ยมบ้าน: [`templates/TEMPLATE-HOME_VISIT_REFER.md`](templates/TEMPLATE-HOME_VISIT_REFER.md)
- ตัวอย่างที่กรอกครบ (แปลงจาก TLS Atlas HomeCare – Risk & Alert Map): [`templates/EXAMPLE-HF-ATLAS-RAM.md`](templates/EXAMPLE-HF-ATLAS-RAM.md)
