---
name: bms-progress-report
description: Write, check and submit the weekly development-progress report (.md, "BMS Progress Format v1") to Atlas at apim.bmscloud.in.th. Use this whenever a BMS / HealthFlow developer wants to send, prepare, update or fix their weekly progress report ("ส่งรายงานความคืบหน้า", "อัปเดต progress", "ทำไฟล์ .md ส่ง Atlas", "รายงานประจำสัปดาห์งานพัฒนา", "แก้ไฟล์ HF-…​.md ที่ส่งไม่ผ่าน"), mentions work IDs like HF-AHC-01, Atlas Home Care / MyAtlas / Atlas Dashboard / ระบบส่งเยี่ยมบ้าน (home-visit referral) development status, or asks why their progress file was rejected — even if they don't say "skill" or name the format.
---

# BMS weekly progress report → Atlas

Skill version: 1.3.0 (2026-11-27)

Developers report weekly progress as one Markdown file per work item. Atlas (https://apim.bmscloud.in.th) reads the file, **computes progress itself from the checkboxes**, and shows it to executives on "ภาพรวมผู้บริหาร" and "ภาพรวมงานพัฒนา". Your job: produce a truthful, valid file, check it against the real server, and submit it only when the developer agrees.

Talk to the developer in Thai (they write Thai); keep technical tokens (field names, enum values) exactly as specified.

## Files in this skill
- `references/format.md` — the full, authoritative format spec (Thai). Read the sections you need: §2 front matter, §3 sections, §5 what gets rejected / warned. Read it before writing a file from scratch.
- `assets/TEMPLATE-ATLAS_HOMECARE.md`, `assets/TEMPLATE-MYATLAS.md`, `assets/TEMPLATE-ATLAS_DASHBOARD.md`, `assets/TEMPLATE-HOME_VISIT_REFER.md` — per-app templates (tasks and Release Readiness tailored to that app; they pass the checker as-is).
- `assets/template.md` — generic blank template with every section (fallback when no per-app template fits).
- `assets/example-HF-AHC-01.md` — a real, accepted report; the best model for tone and level of detail.
- `scripts/submit.mjs` — checks (dry-run) or submits files through the Atlas API. Node 18+.
- `scripts/compare.mjs` — dry-runs one file and compares it with the last submitted version (week-over-week summary in Thai). Read-only. Node 18+.

## Workflow

### 1. Find or start the file
- If the developer already has a report (e.g. `HF-AHC-01_….md` from last week), **update that file** — keep `work_id` unchanged forever (it links every week's history), bump `report_date`, tick the boxes that are now done, refresh Summary / Issues / Decisions / This Week / Next Week, and add a Change Log row.
- Otherwise pick the template matching the work's app — `assets/TEMPLATE-ATLAS_HOMECARE.md` (Atlas HomeCare), `assets/TEMPLATE-MYATLAS.md` (MyAtlas), `assets/TEMPLATE-ATLAS_DASHBOARD.md` (Atlas Dashboard) or `assets/TEMPLATE-HOME_VISIT_REFER.md` (ระบบส่งเยี่ยมบ้าน, work IDs HF-HVR-…); ask the developer if it is unclear which app. Copy it to `<work_id>_<short-name>.md`, replace the example dates (`report_date` etc.), titles, tasks and placeholder rows with real content, and delete tasks that don't apply. If no per-app template fits, use the generic `assets/template.md`.

### 2. Gather the facts from the project, not from imagination
Executives make decisions from this file, so every line must be true. Look at what the repo can tell you — recent `git log` (since last report date), merged branches/PRs, open TODO/issue lists, test results, release notes — and **ask the developer** for what only they know: blockers, decisions needed from management, dates, owner names, test counts. Do not invent percentages, test numbers, dates, or tasks; leave an item unticked or ask rather than guess.

### 3. Write it — the rules that matter most
- **Front matter** (between `---`): `format: bms-progress/1`; `work_id` uses only `A-Z 0-9 -` (3–40 chars); `report_date` must fall in the **current or previous ISO week** (Asia/Bangkok) — use today's date; dates are `YYYY-MM-DD` (Gregorian, not พ.ศ.); `status` ∈ `NOT_STARTED IN_PROGRESS IN_REVIEW WAITING_INFO WAITING_DECISION DONE CANCELLED`; `risk` ∈ `LOW MEDIUM HIGH CRITICAL`; `app` ∈ `ATLAS_DASHBOARD ATLAS_HOMECARE MYATLAS HOME_VISIT_REFER` (optional — Atlas infers it from `project` such as "Atlas HomeCare"); `department` is free text.
- **Releases** (optional, §2.2): a release-tracking work may set `release: "2.5.3"` (quoted, 1–20 chars `0-9 A-Z a-z . -`); a feature that ships in it sets `release` and `parent: <work_id of the release work>` (never its own work_id; an unknown parent only warns `PARENT_UNKNOWN`). Without them Atlas infers from the title: `(→ 2.5.3)` = feature of 2.5.3, a bare `2.5.3` = the release work. Keep whichever convention the team already uses.
- **Cross-references**: when an issue is the same problem as another work's issue, write `(ติดตามที่ HF-AHC-01 ISS-001)` — Atlas shows it as linked and counts it once. A HIGH issue marked "เลื่อนไปงานแยก" is flagged "ยังไม่มีงานติดตาม" until some report references it, so suggest creating/naming the follow-up work.
- **Re-planning**: if phases are renamed/re-weighted and the % drops, Atlas shows "ปรับแผน" (not a regression); say why in the Change Log.
- **Progress comes from checkboxes.** `- [x]` done / `- [ ]` not done (a space inside the brackets — `- []` is malformed). Group tasks under `### <Phase>` headings that exactly match the `## Phases` table; module sub-headings `#### F01 Name — ON_TRACK` are optional (status ∈ `NOT_STARTED IN_PROGRESS ON_TRACK AT_RISK BLOCKED DONE`).
- `## Phases` weights must sum to **100**. The `Progress` column is the developer's own estimate; Atlas warns when it differs from the checkbox result by more than 10 points — make them agree, preferably by ticking the right boxes rather than editing numbers.
- `## Summary` needs non-empty `### Problem`, `### Solution`, `### Result`, `### Next Action` (write `ไม่มี` if there is genuinely nothing). Next Action lines: `- [ ] งาน — ผู้รับผิดชอบ — YYYY-MM-DD`.
- Issues: Impact `LOW MEDIUM HIGH CRITICAL`, Status `OPEN BLOCKED RESOLVED` (`CLOSED` is accepted as `RESOLVED`). Keep issue IDs stable across weeks so Atlas can track how long they stay open.
- Decisions: Status `PENDING` / `DECIDED`. Only put things here that need someone else to decide; when decided, record the choice in Options (e.g. `… — เลือก A`).
- Testing table: `Passed + Failed + Pending = Total`. Optional `Kind` column: `manual` | `automated` (without it Atlas treats Total > 500 as an automated suite, labelled "เทสต์อัตโนมัติ" and kept out of cross-work test-case sums).
- Each `##` section appears **once** (a duplicate `## Tasks` is rejected).
- **No patient data** — no names, HN, ID numbers, addresses. Describe cases generically.

### 4. Check against the real server (dry-run)
Ask the developer for an API token if `BMS_PROGRESS_TOKEN` isn't set. They create it at **https://apim.bmscloud.in.th/progress/tokens** (must be logged in with an Atlas username/password — Google logins are view-only); the token is shown once and starts with `bmsp_`. Never write the token into a file in the repo; use an environment variable for the current shell.

```bash
export BMS_PROGRESS_TOKEN=bmsp_...         # PowerShell: $env:BMS_PROGRESS_TOKEN="bmsp_..."
node <skill-dir>/scripts/submit.mjs HF-AHC-01_AtlasHomeCare-2.5.3.md
```

The dry-run uses the server's real validator and saves nothing. It prints ✔/✘ per file plus `ERROR`/`WARN` lines with line numbers and Thai messages. Fix every ERROR. Treat WARNs seriously too (they usually mean the numbers don't match the checkboxes, a date is off, or a decision is overdue) — fix them or explain to the developer why they're acceptable. Repeat until clean.

If the developer has no token or no Node, they can drag the file onto https://apim.bmscloud.in.th/progress/submit instead — the page shows the same check before they confirm.

### 4.5 เทียบกับสัปดาห์ก่อน (ก่อนถามว่าจะส่งไหม)
เมื่อ dry-run ผ่านแล้ว ให้รันสคริปต์เทียบกับรายงานล่าสุดที่เคยส่งเข้า Atlas (ใช้ token เดิม ไม่บันทึกอะไร):

```bash
node <skill-dir>/scripts/compare.mjs HF-AHC-01_AtlasHomeCare-2.5.3.md
```

สคริปต์พิมพ์สรุปภาษาไทย: ความคืบหน้ารวมและรายเฟสที่เปลี่ยน (`53.6% → 72.5% (+18.9)`), งานที่ติ๊กเสร็จใหม่, งานที่ **ติ๊กออก** (เคยเสร็จแต่ตอนนี้ไม่เสร็จ, ขึ้น ⚠), ปัญหาใหม่/ปิดแล้ว/ยังเปิดค้าง, การตัดสินใจใหม่/ที่ตัดสินแล้ว/ที่เลยกำหนด, Next Action ที่เลยกำหนดแต่ยังไม่ติ๊ก และคำเตือน (ความคืบหน้าไม่เปลี่ยน, report_date เก่ากว่ารายงานล่าสุด) ถ้ายังไม่เคยส่งจะขึ้น "ยังไม่เคยส่ง (รายงานแรก)"

แสดงสรุปนี้ให้ผู้พัฒนาดูทั้งหมด แล้ว **ชี้ประเด็นที่ต้องตัดสินใจ**: งานที่ติ๊กออก (ตั้งใจหรือพิมพ์ผิด), ความคืบหน้าไม่เปลี่ยนทั้งที่ทำงานไป, รายการที่เลยกำหนด (ต้องอัปเดตวันที่/สถานะหรือไม่), issue ที่ค้างหลายสัปดาห์ จากนั้นขอให้ผู้พัฒนา **ยืนยันหรือแก้ไฟล์** — ถ้าแก้ ให้รัน dry-run (ข้อ 4) และ compare ซ้ำ ห้ามข้ามไปส่งจริงโดยที่ผู้พัฒนายังไม่เห็นสรุปนี้ exit code 0 = dry-run ผ่าน, 1 = ไฟล์ถูกปฏิเสธ (แก้ ERROR ก่อน), 2 = ปัญหา token/เครือข่าย

### 5. Submit — only after the developer says so
Show a short summary (work_id, week, computed %, status/risk, open issues, pending decisions) and ask for confirmation. Then:

```bash
node <skill-dir>/scripts/submit.mjs --confirm HF-AHC-01_AtlasHomeCare-2.5.3.md
```

Resubmitting in the same week is fine — Atlas keeps every version and shows the latest. After submitting, point them to `https://apim.bmscloud.in.th/progress/<work_id>` to see the result.

## Troubleshooting
- `REPORT_TOO_OLD` / `REPORT_DATE_FUTURE_WEEK` → set `report_date` to today.
- `WEIGHT_SUM` → Phases weights don't total 100 (or a weight cell isn't an integer).
- `PHASE_UNKNOWN` → a `### Phase` under Tasks isn't in the Phases table (spelling must match).
- `SECTION_DUPLICATE`, `SECTION_REQUIRED`, `SUMMARY_EMPTY` → fix the section structure.
- `PROGRESS_MISMATCH` (warning) → declared Progress ≠ checkbox result by >10 points.
- `WORK_INACTIVE` → an admin closed this work in Atlas; ask the project admin.
- `PARENT_UNKNOWN` (warning) → `parent` names a work Atlas has not seen yet; check the release work_id or submit the release report first. `ENUM_INVALID` on `release`/`parent` → bad version label or parent = own work_id.
- `APP_CHANGE_IGNORED` (warning) → only the creator of the work or an admin can move it to another app.
- HTTP 401 → token wrong or revoked; create a new one. HTTP 403 → token/session isn't from a username/password login.
- Full list of rules: `references/format.md` §5.
