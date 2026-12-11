#!/usr/bin/env node
// Consistency check for the showcase seed. Run from the repo root: node showcase/check.mjs
import { execFileSync } from "node:child_process";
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
  return execFileSync("git", ["-C", root, ...args], { encoding: "utf8" });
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
const taskIds = [...tasks.matchAll(/^  - seed_id: (\S+)$/gm)].map((m) => m[1]);
if (new Set(taskIds).size !== taskIds.length) fail("tasks.yaml: duplicate seed_id");
for (const [, list] of tasks.matchAll(/^    labels: \[(.*)\]$/gm)) {
  for (const label of list.split(",").map((s) => s.trim())) {
    if (!declared.includes(label)) fail(`tasks.yaml: label ${label} is not declared`);
  }
}
for (const label of declared.filter((l) => l.startsWith("persona:"))) {
  if (!tasks.includes(label + ",") && !tasks.includes(label + "]")) fail(`tasks.yaml: no task for ${label}`);
}
for (const [, ref] of tasks.matchAll(/docs\/ledgerly\/(\S+?\.md)/g)) {
  if (!existsSync(path.join(showcase, "library", ref))) fail(`tasks.yaml: missing doc docs/ledgerly/${ref}`);
}
if (/\{(sha|test|a11y):/.test(tasks)) fail("tasks.yaml: unrendered token");

const shallow = git("rev-parse", "--is-shallow-repository").trim() === "true";
const prDir = path.join(showcase, "library", "prs");
for (const name of readdirSync(prDir).filter((n) => n !== "index.md")) {
  const text = readFileSync(path.join(prDir, name), "utf8");
  const fm = frontmatter(text);
  const sha = fm.sha ?? fm.head_sha;
  if (!sha || fm.short_sha !== sha.slice(0, 7)) fail(`${name}: sha and short_sha disagree`);
  if (shallow) continue;
  try {
    git("cat-file", "-e", `${sha}^{commit}`);
  } catch {
    fail(`${name}: commit ${sha} not in this clone`);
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
  maya: "frozen through the end of the fiscal year",
  noor: "stays held until dark `--danger`",
  sam: "`status` is the canonical key",
  diego: "the planned month-end export",
  lena: "does not block a release until the client migration merges",
};
const everything = walk(showcase)
  .filter((f) => /\.(md|yaml|json)$/.test(f))
  .concat(walk(path.join(root, ".cursor")).filter((f) => f.endsWith(".md")));
for (const [persona, phrase] of Object.entries(OWNER_ONLY)) {
  const hits = everything.filter((f) => readFileSync(f, "utf8").includes(phrase));
  const notes = path.join(showcase, "team", persona, "notes.md");
  if (hits.length !== 1 || hits[0] !== notes) {
    fail(`owner-only fact for ${persona} found in: ${hits.map((h) => path.relative(root, h)).join(", ") || "nowhere"}`);
  }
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
