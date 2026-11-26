#!/usr/bin/env node
// Compare a local weekly report with the last version submitted to Atlas (read-only, nothing is saved).
//
//   node compare.mjs report.md
//
// Steps: dry-run the file (server validator, `include=parsed`) -> read work_id -> GET the latest
// submitted report of that work -> print a Thai week-over-week summary.
//
// Env:
//   BMS_PROGRESS_TOKEN  required — API token from https://apim.bmscloud.in.th/progress/tokens
//   BMS_PROGRESS_URL    optional — default https://apim.bmscloud.in.th
//
// Exit codes: 0 = dry-run accepted, 1 = rejected, 2 = usage / auth / network problem.
// Needs Node.js 18+ (built-in fetch, FormData, Blob). No dependencies.

import { readFile, stat } from "node:fs/promises";
import { basename, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_FILE = 1024 * 1024; // 1 MB per file (server limit)

// ───────────────────────── pure comparison (exported for tests) ─────────────────────────

const round1 = (n) => Math.round(n * 10) / 10;
const signed = (n) => (n > 0 ? "+" : "") + round1(n);
const norm = (s) => s.trim().replace(/\s+/g, " ").toLowerCase();

/** ISO week key (YYYY-Www) of a YYYY-MM-DD date. */
export function isoWeekKey(ymd) {
  const d = new Date(`${ymd}T00:00:00Z`);
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day); // Thursday of that week decides the year
  const year = d.getUTCFullYear();
  const week = Math.ceil(((d - new Date(Date.UTC(year, 0, 1))) / 86400000 + 1) / 7);
  return `${year}-W${String(week).padStart(2, "0")}`;
}

/** Today's date (YYYY-MM-DD) in Asia/Bangkok. */
export function todayBangkok(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Bangkok" }).format(now);
}

/** Checkbox tasks under `## Tasks`, grouped by `### Phase`: [{ phase, text, done }]. */
export function extractTasks(markdown) {
  const tasks = [];
  let inTasks = false;
  let phase = "";
  let fence = false;
  for (const raw of String(markdown ?? "").split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(raw)) fence = !fence;
    if (fence) continue;
    const h2 = /^##\s+(.*?)\s*#*\s*$/.exec(raw);
    if (h2) {
      inTasks = norm(h2[1]) === "tasks";
      phase = "";
      continue;
    }
    if (!inTasks) continue;
    const h3 = /^###\s+(.*?)\s*#*\s*$/.exec(raw);
    if (h3) {
      phase = h3[1].trim();
      continue;
    }
    const cb = /^\s*[-*+]\s+\[([ xX])\]\s+(.*\S)\s*$/.exec(raw);
    if (cb) tasks.push({ phase, text: cb[2].trim(), done: cb[1] !== " " });
  }
  return tasks;
}

const taskKey = (t) => `${norm(t.phase)}\u0000${norm(t.text)}`;
const groupByPhase = (tasks) => {
  const m = new Map();
  for (const t of tasks) m.set(t.phase, [...(m.get(t.phase) ?? []), t.text]);
  return [...m].map(([phase, items]) => ({ phase, items }));
};

/**
 * prev: { parsed, markdown?, week?, version? } of the last submitted report, or null (first report).
 * cur:  { parsed, markdown? } of the local file (dry-run result).  today: YYYY-MM-DD (Asia/Bangkok).
 */
export function compareReports(prev, cur, today) {
  const c = cur.parsed;
  const out = {
    workId: c.meta.workId,
    first: !prev,
    prev: prev ? { week: prev.week ?? null, version: prev.version ?? null, overall: round1(prev.parsed.progress.overall) } : null,
    overall: round1(c.progress.overall),
    delta: null,
    phaseDeltas: [],
    newlyDone: [],
    regressions: [],
    issues: { added: [], resolved: [], stillOpen: [] },
    decisions: { newPending: [], newlyDecided: [], overdue: [] },
    overdueActions: [],
    warnings: [],
  };

  // overdue items depend only on the current report
  const past = (due) => !!due && due < today;
  out.decisions.overdue = c.decisions.filter((d) => d.status === "PENDING" && past(d.due));
  out.overdueActions = c.summary.nextActions.filter((a) => !a.done && past(a.due));
  if (!prev) return out;

  const p = prev.parsed;
  out.delta = round1(out.overall - out.prev.overall);

  const prevPhases = new Map(p.progress.phases.map((x) => [norm(x.name), x]));
  for (const ph of c.progress.phases) {
    const old = prevPhases.get(norm(ph.name));
    const from = old ? round1(old.computed) : null;
    const to = round1(ph.computed);
    if (from === null || from !== to) out.phaseDeltas.push({ name: ph.name, from, to, delta: from === null ? null : round1(to - from) });
  }

  // tasks (text lives in the markdown; parsed only has per-phase counts)
  if (prev.markdown != null && cur.markdown != null) {
    const before = new Map(extractTasks(prev.markdown).map((t) => [taskKey(t), t]));
    const now = extractTasks(cur.markdown);
    out.newlyDone = groupByPhase(now.filter((t) => t.done && before.get(taskKey(t))?.done === false));
    out.regressions = groupByPhase(now.filter((t) => !t.done && before.get(taskKey(t))?.done === true));
  }

  const prevIssues = new Map(p.issues.map((i) => [i.id, i]));
  const isOpen = (i) => i.status !== "RESOLVED";
  for (const i of c.issues) {
    const old = prevIssues.get(i.id);
    if (!old) {
      if (isOpen(i)) out.issues.added.push(i);
    } else if (isOpen(old) && !isOpen(i)) out.issues.resolved.push(i);
    else if (isOpen(old) && isOpen(i)) out.issues.stillOpen.push(i);
  }
  const curIds = new Set(c.issues.map((i) => i.id));
  for (const old of p.issues) if (isOpen(old) && !curIds.has(old.id)) out.issues.resolved.push({ ...old, status: "RESOLVED", removed: true });

  const prevDec = new Map(p.decisions.map((d) => [d.id, d]));
  for (const d of c.decisions) {
    const old = prevDec.get(d.id);
    if (d.status === "PENDING" && !old) out.decisions.newPending.push(d);
    if (d.status === "DECIDED" && old?.status === "PENDING") out.decisions.newlyDecided.push(d);
  }

  if (out.delta === 0) out.warnings.push("ความคืบหน้ารวมไม่เปลี่ยนจากสัปดาห์ก่อน — ถ้าสัปดาห์นี้มีงานเสร็จ อย่าลืมติ๊ก [x]");
  if (prev.week && c.meta.reportDate && isoWeekKey(c.meta.reportDate) < prev.week) {
    out.warnings.push(`report_date ${c.meta.reportDate} (${isoWeekKey(c.meta.reportDate)}) เก่ากว่ารายงานล่าสุดที่ส่งไว้ (${prev.week}) — ควรใช้วันที่ปัจจุบัน`);
  }
  return out;
}

/** Thai text rendering of compareReports() output. */
export function formatComparison(r) {
  const L = [];
  if (r.first) {
    L.push(`${r.workId}: ยังไม่เคยส่ง (รายงานแรก) — ความคืบหน้า ${r.overall}%`);
  } else {
    const label = [r.prev.week, r.prev.version != null ? `v${r.prev.version}` : null].filter(Boolean).join(" ");
    L.push(`${r.workId}: ${r.prev.overall}% → ${r.overall}% (${signed(r.delta)})  [ก่อนหน้า: ${label || "ไม่ทราบ"}]`);
  }
  const section = (title, rows) => {
    if (rows.length === 0) return;
    L.push("", title);
    L.push(...rows);
  };
  const phases = r.phaseDeltas.map((d) => (d.from === null ? `  • ${d.name}: ใหม่ ${d.to}%` : `  • ${d.name}: ${d.from}% → ${d.to}% (${signed(d.delta)})`));
  section("ความคืบหน้ารายเฟสที่เปลี่ยน", phases);
  const tasks = (groups, mark) => groups.flatMap((g) => [`  ${g.phase || "(ไม่มีเฟส)"}`, ...g.items.map((t) => `    ${mark} ${t}`)]);
  section("งานที่ติ๊กเสร็จใหม่", tasks(r.newlyDone, "✔"));
  section("⚠ ติ๊กออก (เคยเสร็จ ตอนนี้ไม่เสร็จ) — ตรวจว่าตั้งใจหรือไม่", tasks(r.regressions, "⚠"));
  const iss = (i) => `${i.id} ${i.issue} [${i.impact}]`;
  section("ปัญหา (Issues)", [
    ...r.issues.added.map((i) => `  + ใหม่: ${iss(i)}`),
    ...r.issues.resolved.map((i) => `  ✔ ปิดแล้ว: ${i.id} ${i.issue}`),
    ...r.issues.stillOpen.map((i) => `  … ยังเปิดอยู่ตั้งแต่สัปดาห์ก่อน: ${iss(i)}`),
  ]);
  const dec = (d) => `${d.id} ${d.topic}`;
  section("การตัดสินใจ (Decisions)", [
    ...r.decisions.newPending.map((d) => `  + รอตัดสินใจใหม่: ${dec(d)}`),
    ...r.decisions.newlyDecided.map((d) => `  ✔ ตัดสินใจแล้ว: ${dec(d)}`),
    ...r.decisions.overdue.map((d) => `  ⚠ เลยกำหนด (${d.due}) ยัง PENDING: ${dec(d)}`),
  ]);
  section("⚠ Next Action เลยกำหนดและยังไม่ติ๊ก", r.overdueActions.map((a) => `  • ${a.text}${a.owner ? ` — ${a.owner}` : ""} — ${a.due}`));
  section("คำเตือน", r.warnings.map((w) => `  ⚠ ${w}`));
  if (L.length === 1) L.push("", "ไม่มีความเปลี่ยนแปลงอื่นที่ต้องรายงาน");
  return L.join("\n");
}

// ───────────────────────── CLI (only when run directly) ─────────────────────────

async function main() {
  const args = process.argv.slice(2);
  const files = args.filter((a) => !a.startsWith("--"));
  const base = (process.env.BMS_PROGRESS_URL || "https://apim.bmscloud.in.th").replace(/\/+$/, "");
  const token = process.env.BMS_PROGRESS_TOKEN || "";
  const fail = (msg) => {
    console.error(`✘ ${msg}`);
    process.exit(2);
  };

  if (files.length !== 1) fail("usage: node compare.mjs report.md");
  const file = files[0];
  if (!token.startsWith("bmsp_")) {
    fail("ไม่พบ BMS_PROGRESS_TOKEN (ต้องขึ้นต้นด้วย bmsp_) — สร้าง token ได้ที่ " + base + "/progress/tokens แล้ว export BMS_PROGRESS_TOKEN=...");
  }
  if (!file.toLowerCase().endsWith(".md")) fail(`${file}: ต้องเป็นไฟล์ .md`);
  let size;
  try {
    size = (await stat(file)).size;
  } catch {
    fail(`${file}: อ่านไฟล์ไม่ได้`);
  }
  if (size > MAX_FILE) fail(`${file}: ใหญ่เกิน 1 MB`);
  const text = await readFile(file, "utf8");

  const auth = { Authorization: `Bearer ${token}` };
  const call = async (url, init) => {
    let res;
    try {
      res = await fetch(url, { ...init, headers: { ...auth, ...init?.headers } });
    } catch (e) {
      fail(`เชื่อมต่อ ${base} ไม่ได้: ${e.message}`);
    }
    if (res.status === 401) fail("token ไม่ถูกต้องหรือถูกยกเลิกแล้ว — สร้างใหม่ที่ " + base + "/progress/tokens");
    if (res.status === 403) fail("ไม่มีสิทธิ์ (token ต้องสร้างจากการล็อกอินด้วยชื่อผู้ใช้/รหัสผ่าน Atlas)");
    if (res.status === 413) fail("ไฟล์ใหญ่เกินกำหนด (1 MB ต่อไฟล์)");
    let body = null;
    try {
      body = await res.json();
    } catch {
      if (res.status !== 404) fail(`เซิร์ฟเวอร์ตอบกลับไม่ใช่ JSON (HTTP ${res.status})`);
    }
    return { status: res.status, body };
  };

  // 1) dry-run the local file and ask for the parsed report
  const form = new FormData();
  form.append("files", new Blob([text], { type: "text/markdown" }), basename(file));
  const dry = await call(`${base}/api/progress/reports?dry_run=1&include=parsed`, { method: "POST", body: form });
  if (!Array.isArray(dry.body?.results)) fail(dry.body?.error || `HTTP ${dry.status}`);
  const r = dry.body.results[0];

  const line = (d) => `  ${d.line ? "บรรทัด " + d.line : "—"}  ${d.code}  ${d.message}`;
  const diagnostics = () => {
    for (const e of r.errors || []) console.log("  ERROR" + line(e).slice(1));
    for (const w of r.warnings || []) console.log("  WARN " + line(w).slice(1));
  };
  if (!r.accepted || !r.parsed) {
    console.log(`✘ ${r.file}  ${r.work_id ?? ""}`);
    diagnostics();
    process.exit(1);
  }

  // 2) latest submitted version of the same work (404 = never submitted)
  const prevRes = await call(`${base}/api/progress/reports/latest?work_id=${encodeURIComponent(r.work_id)}`);
  if (prevRes.status !== 404 && prevRes.status !== 200) fail(prevRes.body?.error || `HTTP ${prevRes.status}`);
  const prev = prevRes.status === 200 ? prevRes.body : null;

  console.log("เทียบกับสัปดาห์ก่อน (dry-run — ยังไม่บันทึก)\n");
  console.log(formatComparison(compareReports(prev, { parsed: r.parsed, markdown: text }, todayBangkok())));
  console.log("");
  console.log(`✔ ${r.file}  ${r.work_id}  ${r.week}  ${r.app ?? "ยังไม่ระบุแอป"}  ${r.progress ? r.progress.overall + "%" : ""}`);
  diagnostics();
  process.exit(0);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) await main();
