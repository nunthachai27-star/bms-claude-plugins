# BMS Claude Code plugins

Marketplace ของทีม BMS HealthFlow สำหรับ Claude Code

## ติดตั้ง (ครั้งเดียว)

```
/plugin marketplace add nunthachai27-star/bms-claude-plugins
/plugin install bms-progress-report@bms-tools
```

หรือจาก terminal: `claude plugin marketplace add nunthachai27-star/bms-claude-plugins` แล้ว `claude plugin install bms-progress-report@bms-tools`

ถ้า repo เป็น private: เครื่องต้องมีสิทธิ์ git อยู่แล้ว (เช่น `gh auth login` หรือ SSH key) — ถ้าไม่มี SSH key บน Windows ให้ตั้ง `CLAUDE_CODE_PLUGIN_PREFER_HTTPS=1`

## เปิดอัปเดตอัตโนมัติ (แนะนำ)

พิมพ์ `/plugin` → แท็บ **Marketplaces** → เลือก `bms-tools` → เปิด auto-update
(ค่าเริ่มต้นของ marketplace ทีมคือปิด) — Claude Code จะเช็กเวอร์ชันใหม่ให้เองหลังเริ่มใช้งาน

อัปเดตเอง: `/plugin marketplace update bms-tools` แล้ว `/plugin update bms-progress-report@bms-tools` (หรือปุ่ม Update now ในแท็บ Installed) จากนั้น `/reload-plugins`

## ใช้งาน

ตั้ง API key (สร้างที่ https://apim.bmscloud.in.th/progress/tokens):
- bash: `export BMS_PROGRESS_TOKEN=bmsp_...`
- PowerShell: `$env:BMS_PROGRESS_TOKEN="bmsp_..."`

แล้วพิมพ์ใน Claude Code เช่น "ช่วยทำรายงานความคืบหน้าประจำสัปดาห์ของ HF-AHC-01 แล้วส่งเข้า Atlas"

## สำหรับผู้ดูแล: ออกเวอร์ชันใหม่

1. แก้ไฟล์ใน `plugins/bms-progress-report/skills/bms-progress-report/`
2. **เพิ่มเลข `version`** ใน `plugins/bms-progress-report/.claude-plugin/plugin.json` (ถ้าไม่เพิ่ม เครื่องนักพัฒนาจะไม่ได้รับเวอร์ชันใหม่)
3. `claude plugin validate --strict .` แล้ว commit + push

ต้นฉบับ skill อยู่ใน repo Atlas: `tools/claude-skills/bms-progress-report/`
