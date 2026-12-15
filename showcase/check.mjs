#!/usr/bin/env node
// Consistency check for the showcase seed. Run from the repo root: node showcase/check.mjs
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const showcase = path.join(root, "showcase");
const errors = [];
const fail = (msg) => errors.push(msg);

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

function frontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) return null;
  return Object.fromEntries(
    match[1].split("\n").map((line) => {
      const i = line.indexOf(":");
      return [line.slice(0, i).trim(), line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1")];
    }),
  );
}

function git(...args) {
  return execFileSync("git", ["-C", root, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
}

const docs = walk(path.join(showcase, "library"))
  .concat(walk(path.join(showcase, "team")))
  .filter((file) => file.endsWith(".md"));

const seen = new Map();
for (const file of docs) {
  const fm = frontmatter(readFileSync(file, "utf8"));
  const rel = path.relative(root, file);
  if (!fm?.seed_id) {
    fail(`${rel}: missing seed_id`);
    continue;
  }
  if (seen.has(fm.seed_id)) fail(`${rel}: seed_id ${fm.seed_id} also in ${seen.get(fm.seed_id)}`);
  seen.set(fm.seed_id, rel);
}

const tasks = readFileSync(path.join(showcase, "tasks.yaml"), "utf8");
const declared = [...tasks.matchAll(/^  - (\S+)$/gm)].map((m) => m[1]);

// tasks.yaml has a fixed layout: "    key: value" or "    key: |" followed by lines indented six spaces.
function parseTasks(text) {
  const out = [];
  let task = null;
  let block = null;
  for (const line of text.split("\n")) {
    const start = line.match(/^  - seed_id: (\S+)$/);
    if (start) {
      task = { seed_id: start[1] };
      out.push(task);
      block = null;
      continue;
    }
    if (!task) continue;
    const field = line.match(/^    ([a-z_]+): ?(.*)$/);
    if (field) {
      const [, key, value] = field;
      block = value === "|" ? key : null;
      task[key] = block ? "" : value.trim().replace(/^"(.*)"$/, "$1");
    } else if (block && /^      /.test(line)) {
      task[block] += `${line.slice(6)}\n`;
    } else if (block && line.trim() === "") {
      task[block] += "\n";
    } else if (!/^\s*$/.test(line)) {
      block = null;
    }
  }
  return out;
}

const parsed = parseTasks(tasks);
const taskIds = parsed.map((t) => t.seed_id);
if (new Set(taskIds).size !== taskIds.length) fail("tasks.yaml: duplicate seed_id");
if (!/^seed_version: 7$/m.test(tasks)) fail("tasks.yaml: seed_version must be 7");

const STATUSES = ["queued", "in-progress", "for-review", "done"];
const ROLES = ["PM", "Designer", "Frontend", "Backend", "QA"];
const docRoots = { "docs/ledgerly/": "library", "docs/team/": "team" };
const storeFile = (ref) => {
  const root = Object.keys(docRoots).find((r) => ref.startsWith(r));
  return root ? path.join(showcase, docRoots[root], ref.slice(root.length)) : null;
};

for (const t of parsed) {
  const id = t.seed_id;
  for (const key of ["title", "status", "labels", "description", "external_notes", "doc", "activity"]) {
    if (!t[key]?.trim()) fail(`tasks.yaml ${id}: missing ${key}`);
  }
  if (t.status && !STATUSES.includes(t.status)) fail(`tasks.yaml ${id}: unknown status ${t.status}`);
  if (/seed_id/.test(t.description ?? "")) fail(`tasks.yaml ${id}: description must not contain seed_id`);
  if (/\n/.test((t.external_notes ?? "").trim())) fail(`tasks.yaml ${id}: external_notes must be one line`);
  if (t.doc) {
    const file = storeFile(t.doc);
    if (!file || !t.doc.endsWith(".md") || !existsSync(file)) {
      fail(`tasks.yaml ${id}: doc ${t.doc} is not a page under showcase/library or showcase/team`);
    }
  }
  const entries = (t.activity ?? "").split("\n").filter((l) => l.trim());
  if (entries.length < 2 || entries.length > 4) fail(`tasks.yaml ${id}: activity needs 2 to 4 entries, found ${entries.length}`);
  for (const entry of entries) {
    const m = entry.match(/^(\d{4}-\d{2}-\d{2}) (\w+): \S/);
    if (!m || !ROLES.includes(m[2])) fail(`tasks.yaml ${id}: activity entry should be "YYYY-MM-DD Role: text": ${entry}`);
  }
}
for (const t of parsed) {
  for (const label of (t.labels ?? "").replace(/^\[|\]$/g, "").split(",").map((s) => s.trim()).filter(Boolean)) {
    if (!declared.includes(label)) fail(`tasks.yaml: label ${label} is not declared`);
  }
}
for (const label of declared.filter((l) => l.startsWith("persona:"))) {
  if (!parsed.some((t) => (t.labels ?? "").includes(label))) fail(`tasks.yaml: no task for ${label}`);
}
for (const [ref] of tasks.matchAll(/docs\/(?:ledgerly|team)\/[\w./-]+?\.md/g)) {
  const file = storeFile(ref);
  if (!file || !existsSync(file)) fail(`tasks.yaml: missing doc ${ref}`);
}
if (/\{(sha|test|a11y):/.test(tasks)) fail("tasks.yaml: unrendered token");

const seedConfig = JSON.parse(readFileSync(path.join(showcase, "seed.json"), "utf8"));
if (seedConfig.seed_version !== 7) fail("seed.json: seed_version must be 7");
const claimSkill = readFileSync(path.join(root, ".cursor/skills/claim-persona/SKILL.md"), "utf8");
for (const needle of ["AskQuestion", "## Join", "Unclaimed", "All five roles are taken"]) {
  if (!claimSkill.includes(needle)) fail(`claim-persona: role prompt rule missing "${needle}"`);
}
for (const key of ["script", "bundle", "procedure"]) {
  if (!existsSync(path.join(root, seedConfig.github_prs?.[key] ?? "missing"))) fail(`seed.json: github_prs.${key} does not exist`);
}
if (seedConfig.github_prs?.default !== "off") fail("seed.json: github_prs.default must be off");

const shallow = git("rev-parse", "--is-shallow-repository").trim() === "true";
const prDir = path.join(showcase, "library", "prs");
// The open branches ship in a bundle, so a copy made from main alone still has them.
const bundled = Object.fromEntries(
  git("bundle", "list-heads", path.join(root, seedConfig.github_prs.bundle))
    .trim()
    .split("\n")
    .map((line) => line.split(" ")),
);
for (const name of readdirSync(prDir).filter((n) => n !== "index.md")) {
  const text = readFileSync(path.join(prDir, name), "utf8");
  const fm = frontmatter(text);
  const sha = fm.sha ?? fm.head_sha;
  if (!sha || fm.short_sha !== sha.slice(0, 7)) fail(`${name}: sha and short_sha disagree`);
  if (fm.head_sha && bundled[fm.head_sha] !== `refs/heads/${fm.branch}`) fail(`${name}: ${fm.branch} at ${fm.short_sha} is not in the open-branches bundle`);
  if (shallow) continue;
  try {
    git("cat-file", "-e", `${sha}^{commit}`);
  } catch {
    if (!fm.head_sha) fail(`${name}: commit ${sha} not in this clone`);
    continue;
  }
  if (fm.pr && !git("log", "-1", "--format=%s", sha).includes(`(${fm.pr})`)) {
    fail(`${name}: commit subject does not cite ${fm.pr}`);
  }
  const shown = git("show", "--format=", sha);
  const excerpt = text.match(/```diff\n([\s\S]*?)```/)?.[1] ?? "";
  for (const line of excerpt.split("\n").filter((l) => /^[+-]/.test(l))) {
    if (!shown.includes(line)) fail(`${name}: excerpt line not in git show: ${line}`);
  }
}

const OWNER_ONLY = {
  pm: "frozen through the end of the fiscal year",
  designer: "stays held until dark `--danger`",
  frontend: "`status` is the canonical key",
  backend: "the planned month-end export",
  qa: "does not block a release until the client migration merges",
};
// showcase/canvases/ is presenter-only and restates expected answers on purpose; ask-the-team must say it is never a history source.
// check.mjs itself holds the phrases it searches for.
const presenterOnly = path.join(showcase, "canvases") + path.sep;
const scanned = (f) => /\.(md|yaml|yml|json|tsx?|jsx?|mjs|cjs|txt)$/.test(f) && !f.startsWith(presenterOnly) && f !== new URL(import.meta.url).pathname;
const everything = walk(showcase)
  .concat(walk(path.join(root, ".cursor")))
  .filter(scanned);
const askTheTeam = readFileSync(path.join(root, ".cursor", "skills", "ask-the-team", "SKILL.md"), "utf8");
if (!askTheTeam.includes("`showcase/canvases/`") || !askTheTeam.includes("presenter-only")) {
  fail("ask-the-team must exclude showcase/canvases/ as presenter-only material that is never a history source");
}
for (const [role, phrase] of Object.entries(OWNER_ONLY)) {
  const hits = everything.filter((f) => readFileSync(f, "utf8").includes(phrase));
  const notes = path.join(showcase, "team", role, "notes.md");
  if (hits.length !== 1 || hits[0] !== notes) {
    fail(`owner-only fact for ${role} found in: ${hits.map((h) => path.relative(root, h)).join(", ") || "nowhere"}`);
  }
}

// The optional GitHub PR mirror: one step per showcase PR after the root commit, plus each open branch.
// Exit code 2 only reports blockers for running it here (a shallow clone, say); the plan is still complete.
const planRun = spawnSync(process.execPath, [path.join(showcase, "github-prs.mjs"), "plan", "--offline"], { encoding: "utf8" });
if (![0, 2].includes(planRun.status)) fail(`github-prs plan failed: ${planRun.stderr.trim()}`);
const plan = JSON.parse(planRun.stdout || '{"steps":[],"root":{}}');
const planIds = new Set(plan.steps.map((s) => s.id));
const prPages = readdirSync(prDir).filter((n) => n !== "index.md");
if (plan.steps.length !== prPages.length - 1) fail(`github-prs plan: ${plan.steps.length} steps for ${prPages.length} PR and branch pages`);
let expectedBase = plan.root.sha;
for (const step of plan.steps) {
  if (!/^(pm|designer|frontend|backend|qa)\//.test(step.head_branch)) fail(`github-prs ${step.id}: branch ${step.head_branch} has no role prefix`);
  if (!step.title.startsWith(`${step.id}: `)) fail(`github-prs ${step.id}: title must start with "${step.id}: "`);
  for (const [field, value] of [["title", step.title], ["body", step.body]]) {
    if (/(^|[^\w&`])#\d+\b/.test(value.split(/`[^`]*`/).join(""))) fail(`github-prs ${step.id}: ${field} has a bare #<number> that GitHub would link to the wrong PR`);
  }
  if (step.kind === "merged") {
    if (step.base_branch !== seedConfig.github_prs.base_branch) fail(`github-prs ${step.id}: merged steps target ${seedConfig.github_prs.base_branch}`);
    if (step.base_sha !== expectedBase) fail(`github-prs ${step.id}: base ${step.base_sha.slice(0, 7)} should be ${expectedBase.slice(0, 7)}`);
    if (!shallow && git("rev-parse", `${step.head_sha}^`).trim() !== step.base_sha) fail(`github-prs ${step.id}: base is not the commit's parent`);
    expectedBase = step.head_sha;
  } else if (step.base_branch !== seedConfig.github_prs.base_branch || step.draft !== step.id.startsWith("backend/")) {
    fail(`github-prs ${step.id}: open branches target ${seedConfig.github_prs.base_branch}, and only the backend draft is a draft`);
  }
  if (step.base_branch === "main") fail(`github-prs ${step.id}: no mirrored PR may target main`);
}
for (const t of parsed) {
  if (t.pr && !planIds.has(t.pr)) fail(`tasks.yaml ${t.seed_id}: pr ${t.pr} is not a mirrored PR or open branch`);
}

const questions = readFileSync(path.join(showcase, "team", "demo-questions.md"), "utf8");
for (const [, num] of questions.matchAll(/PR-(\d{3})/g)) {
  if (!readdirSync(prDir).some((n) => n.startsWith(`pr-${num}-`))) fail(`demo-questions.md: no page for PR-${num}`);
}

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join("\n"));
  process.exit(1);
}
console.log(
  `✓ ${seen.size} docs, ${taskIds.length} tasks, ${readdirSync(prDir).length - 1} PR pages${shallow ? " (shallow clone: SHA checks skipped)" : ""}`,
);
