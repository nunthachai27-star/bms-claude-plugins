#!/usr/bin/env node
// Check (dry-run) or submit BMS Progress Format v1 reports to Atlas.
//
//   node submit.mjs report.md [more.md ...]            # check only (dry-run) — nothing is saved
//   node submit.mjs --confirm report.md [more.md ...]  # save for real
//
// Env:
//   BMS_PROGRESS_TOKEN  required — API token from https://apim.bmscloud.in.th/progress/tokens
//   BMS_PROGRESS_URL    optional — default https://apim.bmscloud.in.th
//
// Exit codes: 0 = every file accepted, 1 = at least one file rejected, 2 = usage / auth / network problem.
// Needs Node.js 18+ (built-in fetch, FormData, Blob).

import { readFile, stat } from "node:fs/promises";
import { basename } from "node:path";

const MAX_FILE = 1024 * 1024; // 1 MB per file (server limit)
const MAX_TOTAL = 10 * 1024 * 1024; // 10 MB per request (server limit)
const MAX_FILES = 20;

const args = process.argv.slice(2);
const confirm = args.includes("--confirm");
const files = args.filter((a) => !a.startsWith("--"));
const base = (process.env.BMS_PROGRESS_URL || "https://apim.bmscloud.in.th").replace(/\/+$/, "");
const token = process.env.BMS_PROGRESS_TOKEN || "";

function fail(msg) {
  console.error(`✘ ${msg}`);
  process.exit(2);
}

if (files.length === 0) fail("usage: node submit.mjs [--confirm] report.md [more.md ...]");
if (!token.startsWith("bmsp_")) {
  fail("ไม่พบ BMS_PROGRESS_TOKEN (ต้องขึ้นต้นด้วย bmsp_) — สร้าง token ได้ที่ " + base + "/progress/tokens แล้ว export BMS_PROGRESS_TOKEN=...");
}
if (files.length > MAX_FILES) fail(`ส่งได้ครั้งละไม่เกิน ${MAX_FILES} ไฟล์`);

const form = new FormData();
let total = 0;
for (const f of files) {
  if (!f.toLowerCase().endsWith(".md")) fail(`${f}: ต้องเป็นไฟล์ .md`);
  let size;
  try {
    size = (await stat(f)).size;
  } catch {
    fail(`${f}: อ่านไฟล์ไม่ได้`);
  }
  if (size > MAX_FILE) fail(`${f}: ใหญ่เกิน 1 MB`);
  total += size;
  const text = await readFile(f, "utf8");
  form.append("files", new Blob([text], { type: "text/markdown" }), basename(f));
}
if (total > MAX_TOTAL) fail("ขนาดรวมเกิน 10 MB — แบ่งส่งหลายครั้ง");

const url = `${base}/api/progress/reports${confirm ? "" : "?dry_run=1"}`;
let res;
try {
  res = await fetch(url, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: form });
} catch (e) {
  fail(`เชื่อมต่อ ${base} ไม่ได้: ${e.message}`);
}

if (res.status === 401) fail("token ไม่ถูกต้องหรือถูกยกเลิกแล้ว — สร้างใหม่ที่ " + base + "/progress/tokens");
if (res.status === 403) fail("ไม่มีสิทธิ์ส่งรายงาน (token ต้องสร้างจากการล็อกอินด้วยชื่อผู้ใช้/รหัสผ่าน Atlas)");
if (res.status === 413) fail("ไฟล์ใหญ่เกินกำหนด (1 MB ต่อไฟล์ / 10 MB ต่อครั้ง)");

let body;
try {
  body = await res.json();
} catch {
  fail(`เซิร์ฟเวอร์ตอบกลับไม่ใช่ JSON (HTTP ${res.status})`);
}
if (!Array.isArray(body.results)) fail(body.error || `HTTP ${res.status}`);

const line = (d) => `  ${d.line ? "บรรทัด " + d.line : "—"}  ${d.code}  ${d.message}`;
let rejected = 0;
console.log(confirm ? "ส่งจริง (บันทึกเข้าระบบ)\n" : "ตรวจอย่างเดียว (dry-run) — ยังไม่บันทึก\n");
for (const r of body.results) {
  if (r.accepted) {
    const pct = r.progress ? `${r.progress.overall}%` : "";
    const ver = confirm && r.version ? ` · version ${r.version}` : "";
    console.log(`✔ ${r.file}  ${r.work_id}  ${r.week}  ${r.app ?? "ยังไม่ระบุแอป"}  ${pct}${ver}`);
  } else {
    rejected++;
    console.log(`✘ ${r.file}  ${r.work_id ?? ""}`);
  }
  for (const e of r.errors || []) console.log("  ERROR" + line(e).slice(1));
  for (const w of r.warnings || []) console.log("  WARN " + line(w).slice(1));
}
if (!confirm && rejected === 0) console.log("\nผ่านทุกไฟล์ — ส่งจริงด้วย: node submit.mjs --confirm " + files.join(" "));
process.exit(rejected ? 1 : 0);
