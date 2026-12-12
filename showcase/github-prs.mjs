#!/usr/bin/env node
// Mirrors the showcase PR history as real pull requests in this repo's own GitHub remote.
// seed-project runs it only when the seeding member answers yes. It never force-pushes and never writes main.
//
//   node showcase/github-prs.mjs plan [--remote origin] [--offline]
//   node showcase/github-prs.mjs push <id> [--remote origin] [--apply] [--no-pr-check]
//   node showcase/github-prs.mjs advance <id> [--remote origin] [--apply]
//   node showcase/github-prs.mjs link --store <project store root> [--apply]
//   node showcase/github-prs.mjs status [--remote origin] [--wait 30]
//
// <id> is PR-002 … PR-015, designer/contrast-tokens, or backend/suggested-credit-client-v2.
// push and advance print the git commands and change nothing without --apply.
// push looks up the step's pull request with `gh` when the head branch is missing; --no-pr-check skips that
// for a coordinator that already read every PR in one pass.
// status reads pull request state with `gh` (read only) and retries while GitHub is still marking merges.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const showcase = path.join(root, "showcase");
const prDir = path.join(showcase, "library", "prs");
const seed = JSON.parse(readFileSync(path.join(showcase, "seed.json"), "utf8"));
const BASE = seed.github_prs.base_branch;
const BUNDLE = path.join(root, seed.github_prs.bundle);
const argv = process.argv.slice(2);
const command = argv[0];
const flag = (name) => argv.includes(`--${name}`);
const option = (name, fallback) => {
  const i = argv.indexOf(`--${name}`);
  return i > 0 && argv[i + 1] ? argv[i + 1] : fallback;
};
const positional = argv.slice(1).find((a, i, all) => !a.startsWith("--") && !all[i - 1]?.match(/^--(remote|store|wait)$/));
const remote = option("remote", "origin");
const apply = flag("apply");

function git(...args) {
  return execFileSync("git", ["-C", root, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
}
function tryGit(...args) {
  try {
    return git(...args);
  } catch {
    return null;
  }
}
// gh is optional: null means "unknown", and callers fall back to git alone.
function gh(...args) {
  try {
    return execFileSync("gh", args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  } catch {
    return null;
  }
}
function githubPrs(repo) {
  const out = repo && gh("pr", "list", "--repo", repo, "--state", "all", "--limit", "200", "--json", "number,url,state,isDraft,headRefName,baseRefName");
  if (!out) return null;
  try {
    return JSON.parse(out);
  } catch {
    return null;
  }
}
const sleep = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
const hasCommit = (sha) => tryGit("cat-file", "-e", `${sha}^{commit}`) !== null;
// A remote tip this clone doesn't have can't be on the showcase chain.
const isAncestor = (sha, tip) => Boolean(tip) && hasCommit(tip) && tryGit("merge-base", "--is-ancestor", sha, tip) !== null;

function frontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) return {};
  return Object.fromEntries(
    match[1].split("\n").map((line) => {
      const i = line.indexOf(":");
      const raw = line.slice(i + 1).trim();
      let value = raw;
      if (/^["[]/.test(raw)) {
        try {
          value = JSON.parse(raw);
        } catch {}
      }
      return [line.slice(0, i).trim(), value];
    }),
  );
}

function section(text, heading) {
  const match = text.match(new RegExp(`\\n## ${heading}\\n\\n([\\s\\S]*?)(?=\\n## |$)`));
  return match ? match[1].trim() : "";
}

// GitHub turns "#123" into a link to issue 123 in this repo, which would point at the wrong PR.
// Wrap hex-like tokens in code spans and spell out any other "#<digit>".
export function safeText(text) {
  return text
    .split(/(`[^`]*`)/)
    .map((part, i) => (i % 2 ? part : part.replace(/#([0-9a-fA-F]{3,8}\b|\d)/g, (m, ref) => (ref.length > 1 ? `\`${m}\`` : `No. ${ref}`))))
    .join("");
}

// Relative Library links don't resolve on GitHub; keep their text.
const plainLinks = (text) =>
  text
    .split("\n")
    .filter((line) => !/^Scenarios: /.test(line))
    .join("\n")
    .replace(/\[([^\]]+)\]\((?!https?:)[^)]+\)/g, "$1")
    .trim();
const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);
export function bareIssueRefs(text) {
  return text
    .split(/(`[^`]*`)/)
    .filter((_, i) => i % 2 === 0)
    .flatMap((part) => part.match(/(^|[^\w&`])#\d+\b/g) ?? []);
}

function tasksByPr() {
  const text = readFileSync(path.join(showcase, "tasks.yaml"), "utf8");
  const out = {};
  let title = null;
  for (const line of text.split("\n")) {
    const t = line.match(/^    title: "?(.*?)"?$/);
    if (t) title = t[1];
    const p = line.match(/^    pr: "?(.*?)"?$/);
    if (p) (out[p[1]] ??= []).push(title);
  }
  return out;
}

function pages() {
  return readdirSync(prDir)
    .filter((n) => n !== "index.md")
    .sort()
    .map((name) => {
      const text = readFileSync(path.join(prDir, name), "utf8");
      return { name, text, fm: frontmatter(text) };
    });
}

export function buildPlan() {
  const all = pages();
  const tasks = tasksByPr();
  const merged = all.filter((p) => p.fm.pr).sort((a, b) => a.fm.pr.localeCompare(b.fm.pr));
  const branches = all.filter((p) => !p.fm.pr).sort((a, b) => a.fm.pushed_on.localeCompare(b.fm.pushed_on));
  const rootPage = merged[0];
  const steps = [];
  const footer = (id) =>
    [
      "",
      "---",
      "Created by the Ledgerly showcase seed (`seed-project`) so tracked tasks open a real diff.",
      id ? `GitHub numbers this pull request differently; in the showcase it is ${id}.` : null,
      "Commit authors are showcase roles with `.example` addresses, not GitHub users.",
    ]
      .filter((line) => line !== null)
      .join("\n");
  const taskLine = (id) => (tasks[id] ? [`- Tracked task: ${tasks[id].join("; ")}`] : []);

  for (const page of merged.slice(1)) {
    const { fm } = page;
    const prev = merged[merged.indexOf(page) - 1].fm;
    const body = [
      `Mirrors **${fm.pr}** from the Ledgerly showcase history. Merged there on ${fm.merged_on}.`,
      "",
      `- Author: ${fm.author}`,
      `- Reviewed by: ${(fm.reviewers ?? []).join(", ") || "none"}`,
      `- Commit: \`${fm.short_sha}\` on \`${fm.branch}\``,
      `- Library page: \`docs/ledgerly/prs/${page.name}\``,
      ...taskLine(fm.pr),
      "",
      "## Summary",
      "",
      plainLinks(section(page.text, "Summary")),
      footer(fm.pr),
    ].join("\n");
    steps.push({
      id: fm.pr,
      kind: "merged",
      page: `docs/ledgerly/prs/${page.name}`,
      head_branch: fm.branch,
      head_sha: fm.sha,
      base_branch: BASE,
      base_sha: prev.sha,
      draft: false,
      title: safeText(`${fm.pr}: ${fm.title}`),
      body: safeText(body),
    });
  }
  for (const page of branches) {
    const { fm } = page;
    const [, basePr, baseShort] = fm.base.match(/^(PR-\d{3}) (\w+)$/);
    const baseSha = merged.find((p) => p.fm.pr === basePr).fm.sha;
    if (!baseSha.startsWith(baseShort)) throw new Error(`${page.name}: base ${fm.base} does not match ${basePr}`);
    const body = [
      `Mirrors the open showcase branch **${fm.branch}**. Status there: ${fm.status}, pushed ${fm.pushed_on}, not merged.`,
      "",
      `- Author: ${fm.author}`,
      `- Head: \`${fm.short_sha}\` on top of ${basePr} (\`${baseShort}\`)`,
      `- Base: \`${BASE}\`, the mirror branch. Merging here does not change \`main\`.`,
      `- Library page: \`docs/ledgerly/prs/${page.name}\``,
      ...taskLine(fm.branch),
      "",
      "## Summary",
      "",
      plainLinks(section(page.text, "Summary")),
      "",
      "## Where it stands",
      "",
      plainLinks(section(page.text, "Where it stands")),
      footer(null),
    ].join("\n");
    steps.push({
      id: fm.branch,
      kind: "open",
      page: `docs/ledgerly/prs/${page.name}`,
      head_branch: fm.branch,
      head_sha: fm.head_sha,
      base_branch: BASE,
      base_sha: baseSha,
      draft: fm.status === "Draft",
      title: safeText(`${fm.branch}: ${capitalize(fm.title.replace(/^Draft: /, ""))}`),
      body: safeText(body),
    });
  }
  return {
    base_branch: BASE,
    root: { id: rootPage.fm.pr, sha: rootPage.fm.sha, page: `docs/ledgerly/prs/${rootPage.name}`, note: "Root commit: no parent to open a pull request against. Links point at the commit." },
    steps,
  };
}

function githubRepo() {
  const url = tryGit("config", "--get", `remote.${remote}.url`);
  if (!url) return null;
  const match = url.match(/github\.com[:/]([^/]+)\/([^/]+?)(?:\.git)?\/?$/);
  return match ? `${match[1]}/${match[2]}` : null;
}

function remoteHeads() {
  const out = {};
  for (const line of git("ls-remote", "--heads", remote).split("\n").filter(Boolean)) {
    const [sha, ref] = line.split("\t");
    out[ref.replace("refs/heads/", "")] = sha;
  }
  return out;
}

function bundleHeads() {
  if (!existsSync(BUNDLE)) return {};
  return Object.fromEntries(
    git("bundle", "list-heads", BUNDLE)
      .split("\n")
      .filter(Boolean)
      .map((line) => line.split(" "))
      .map(([sha, ref]) => [sha, ref]),
  );
}

function preflight(plan, offline) {
  const blockers = [];
  if (git("rev-parse", "--is-shallow-repository") === "true") {
    blockers.push("Shallow clone. Run `git fetch --unshallow` first.");
    return blockers;
  }
  const inBundle = bundleHeads();
  const missing = [plan.root.sha, ...plan.steps.map((s) => s.head_sha)].filter((sha) => !hasCommit(sha) && !inBundle[sha]);
  if (missing.length) {
    blockers.push(
      `${missing.length} showcase commit(s) are not in this clone (first: ${missing[0].slice(0, 7)}). The repo was probably created from a template or squashed, so its history differs from the showcase.`,
    );
  }
  if (!offline) {
    if (!githubRepo()) blockers.push(`Remote "${remote}" is not a GitHub repository.`);
  }
  return blockers;
}

// showcase/history may point at a showcase commit, or past the last one once a member merges an open PR into it.
function checkBaseTip(plan, tip) {
  if (!tip) return;
  const chain = [plan.root.sha, ...plan.steps.filter((s) => s.kind === "merged").map((s) => s.head_sha)];
  if (chain.includes(tip)) return;
  if (!hasCommit(tip)) tryGit("fetch", "--quiet", remote, `+refs/heads/${BASE}:refs/showcase-remote/history`);
  if (isAncestor(chain.at(-1), tip)) return;
  throw new Error(`${BASE} is at ${tip.slice(0, 7)}, which is neither a showcase commit nor after the last one. Someone moved it; not touching it.`);
}

function findStep(plan, id) {
  const step = plan.steps.find((s) => s.id === id);
  if (!step) throw new Error(`Unknown id ${id}. Use one of: ${plan.steps.map((s) => s.id).join(", ")}`);
  return step;
}

function ensureLocal(sha) {
  if (hasCommit(sha)) return;
  if (!apply) {
    console.log(`would import ${sha.slice(0, 7)} from ${path.relative(root, BUNDLE)}`);
    return;
  }
  git("fetch", "--quiet", BUNDLE, "+refs/heads/*:refs/showcase-bundle/*");
  if (!hasCommit(sha)) throw new Error(`${sha.slice(0, 7)} is not in ${path.relative(root, BUNDLE)}`);
}

function pushRef(sha, branch) {
  const args = ["push", "--quiet", remote, `${sha}:refs/heads/${branch}`];
  console.log(`${apply ? "run" : "would run"}: git ${args.join(" ")}`);
  if (apply) git(...args);
}

function cmdPlan() {
  const plan = buildPlan();
  const offline = flag("offline");
  const blockers = preflight(plan, offline);
  let heads = {};
  if (!offline && !blockers.length) heads = remoteHeads();
  const state = (branch, sha) => (!heads[branch] ? "missing" : heads[branch] === sha ? "ok" : "differs");
  const repo = offline ? null : githubRepo();
  const out = {
    repo,
    remote,
    blockers,
    base_branch: plan.base_branch,
    base_remote: offline ? null : heads[plan.base_branch] ?? "missing",
    root: { ...plan.root, url: repo ? `https://github.com/${repo}/commit/${plan.root.sha}` : null },
    steps: plan.steps.map((s) => ({ ...s, head_remote: offline ? null : state(s.head_branch, s.head_sha) })),
  };
  console.log(JSON.stringify(out, null, 2));
  if (blockers.length) process.exit(2);
}

function cmdPush() {
  const plan = buildPlan();
  const step = findStep(plan, positional);
  const blockers = preflight(plan, false);
  if (blockers.length) throw new Error(blockers.join("\n"));
  const heads = remoteHeads();
  checkBaseTip(plan, heads[BASE]);
  ensureLocal(step.head_sha);
  if (!heads[BASE]) {
    if (step !== plan.steps[0]) throw new Error(`${BASE} is missing on ${remote}. Start with ${plan.steps[0].id}.`);
    pushRef(step.base_sha, BASE);
  } else if (!isAncestor(step.base_sha, heads[BASE])) {
    throw new Error(`${BASE} is at ${heads[BASE].slice(0, 7)}, expected ${step.base_sha.slice(0, 7)} or later before ${step.id}. Finish the earlier steps first.`);
  }
  const current = heads[step.head_branch];
  // A missing branch whose commit is already on the base was merged and then deleted. Don't bring it back.
  if (!current && isAncestor(step.head_sha, heads[BASE])) {
    return console.log(`${step.head_branch} is gone from ${remote}, and ${step.head_sha.slice(0, 7)} is already on ${BASE}. Merged and deleted; not re-pushing it.`);
  }
  if (!current && !flag("no-pr-check")) {
    const closed = githubPrs(githubRepo())?.find((pr) => pr.headRefName === step.head_branch && pr.state !== "OPEN");
    if (closed) {
      return console.log(`${step.head_branch} is gone from ${remote}, and its pull request ${closed.url} is ${closed.state.toLowerCase()}. Not re-pushing it.`);
    }
  }
  if (current === step.head_sha) console.log(`${step.head_branch} already at ${step.head_sha.slice(0, 7)}`);
  else if (current) throw new Error(`${step.head_branch} exists on ${remote} at ${current.slice(0, 7)}, not ${step.head_sha.slice(0, 7)}. Not overwriting it.`);
  else pushRef(step.head_sha, step.head_branch);
}

function cmdAdvance() {
  const plan = buildPlan();
  const step = findStep(plan, positional);
  if (step.kind !== "merged") throw new Error(`${step.id} stays open. Only merged steps advance ${BASE}.`);
  const tip = remoteHeads()[BASE];
  checkBaseTip(plan, tip);
  if (tip === step.head_sha) return console.log(`${BASE} already at ${step.head_sha.slice(0, 7)}`);
  if (isAncestor(step.head_sha, tip)) return console.log(`${BASE} is already past ${step.id}`);
  if (tip !== step.base_sha) throw new Error(`${BASE} is at ${tip?.slice(0, 7) ?? "missing"}, expected ${step.base_sha.slice(0, 7)}. Not moving it.`);
  pushRef(step.head_sha, BASE);
}

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

// Adds GitHub links to the seeded Library copy. Member-owned docs/team files are left alone.
export function linkDoc(text, file, byId, byPage) {
  const name = path.basename(file);
  let out = text;
  const own = byPage[name];
  if (own) {
    const { id, url } = own;
    const fmEnd = out.indexOf("\n---\n", 4);
    const fmText = out.slice(0, fmEnd);
    const line = `pr_url: "${url}"`;
    out = /\npr_url: /.test(fmText) ? out.replace(/\npr_url: .*/, `\n${line}`) : `${fmText}\n${line}${out.slice(fmEnd)}`;
    const label = own.kind === "commit" ? `commit ${own.sha.slice(0, 7)}` : id;
    const banner = `**On GitHub:** [${label}](${url})`;
    out = /\n\*\*On GitHub:\*\* .*/.test(out)
      ? out.replace(/\n\*\*On GitHub:\*\* .*/, `\n${banner}`)
      : out.replace(/^(# .*\n)/m, `$1\n${banner}\n`);
  }
  const lines = out.split("\n");
  let fence = false;
  let inFm = lines[0] === "---";
  for (let i = inFm ? 1 : 0; i < lines.length; i++) {
    if (inFm) {
      if (lines[i] === "---") inFm = false;
      continue;
    }
    if (/^```/.test(lines[i])) fence = !fence;
    if (fence || /^#/.test(lines[i]) || /^\*\*On GitHub:\*\*/.test(lines[i])) continue;
    lines[i] = lines[i]
      .split(/(`[^`]*`)/)
      .map((part, k) => {
        if (k % 2) return part;
        // Links to a PR or branch page get a sibling GitHub link.
        part = part.replace(/\[([^\]]+)\]\(([^)\s]*?([\w-]+\.md))\)(?! \(\[GitHub\])/g, (m, _t, _href, base) =>
          byPage[base] ? `${m} ([GitHub](${byPage[base].url}))` : m,
        );
        // Plain PR-0NN mentions become links, unless already inside link text.
        return part.replace(/(?<![[\w/-])(PR-\d{3})(?![\]\w(-])/g, (m, id) => (byId[id] ? `[${id}](${byId[id].url})` : m));
      })
      .join("");
  }
  return lines.join("\n");
}

function cmdLink() {
  const store = option("store");
  if (!store) throw new Error("--store <project store root> is required");
  const marker = path.join(store, "docs/ledgerly/.seed.json");
  const recorded = JSON.parse(readFileSync(marker, "utf8")).github_prs?.prs ?? {};
  const plan = buildPlan();
  const byId = {};
  const byPage = {};
  const add = (id, page, entry) => {
    if (!entry?.url) return;
    byId[id] = { id, ...entry };
    byPage[path.basename(page)] = byId[id];
  };
  add(plan.root.id, plan.root.page, recorded[plan.root.id] && { ...recorded[plan.root.id], kind: "commit", sha: plan.root.sha });
  for (const step of plan.steps) add(step.id, step.page, recorded[step.id]);
  const files = walk(path.join(store, "docs/ledgerly")).filter((f) => f.endsWith(".md"));
  let changed = 0;
  for (const file of files) {
    const before = readFileSync(file, "utf8");
    const after = linkDoc(before, file, byId, byPage);
    if (after === before) continue;
    changed++;
    console.log(`${apply ? "updated" : "would update"} ${path.relative(store, file)}`);
    if (apply) writeFileSync(file, after);
  }
  console.log(`${changed} file(s) ${apply ? "updated" : "to update"}, ${Object.keys(byId).length} link target(s)`);
}

// One bulk read after all steps. GitHub marks a fast-forwarded PR merged a few seconds after the push,
// so an OPEN merged step is retried until --wait runs out before it counts as a problem.
function cmdStatus() {
  const plan = buildPlan();
  const repo = githubRepo();
  if (!repo) throw new Error(`Remote "${remote}" is not a GitHub repository.`);
  const deadline = Date.now() + Number(option("wait", "30")) * 1000;
  let rows;
  for (;;) {
    const prs = githubPrs(repo);
    if (!prs) {
      console.error(`✗ gh could not list pull requests in ${repo}. Read them with your GitHub tools instead.`);
      process.exit(3);
    }
    rows = plan.steps.map((step) => {
      const mine = prs.filter((pr) => pr.headRefName === step.head_branch);
      const pr = mine.find((p) => p.baseRefName === step.base_branch) ?? mine[0];
      const row = { id: step.id, kind: step.kind, expected: step.kind === "merged" ? "merged" : "open", base_branch: step.base_branch };
      if (!pr) return { ...row, issue: "missing" };
      const state = pr.state.toLowerCase();
      const out = { ...row, number: pr.number, url: pr.url, state, base: pr.baseRefName, draft: pr.isDraft };
      if (pr.baseRefName !== step.base_branch) return { ...out, issue: "wrong-base" };
      if (step.kind === "merged" && state !== "merged") return { ...out, issue: state === "open" ? "not-merged-yet" : state };
      if (step.kind === "open" && state === "closed") return { ...out, issue: "closed" };
      if (step.kind === "open" && state === "merged") return { ...out, note: "merged by a member" };
      if (step.kind === "open" && pr.isDraft !== step.draft) return { ...out, issue: step.draft ? "should-be-draft" : "should-not-be-draft" };
      return out;
    });
    if (!rows.some((r) => r.issue === "not-merged-yet") || Date.now() >= deadline) break;
    sleep(3000);
  }
  const ok = rows.every((r) => !r.issue);
  console.log(JSON.stringify({ repo, ok, steps: rows }, null, 2));
  if (!ok) process.exit(1);
}

const commands = { plan: cmdPlan, push: cmdPush, advance: cmdAdvance, link: cmdLink, status: cmdStatus };
if (import.meta.url === `file://${process.argv[1]}`) {
  if (!commands[command]) {
    console.error("usage: node showcase/github-prs.mjs plan|push <id>|advance <id>|status [--wait 30]|link --store <dir> [--remote origin] [--apply]");
    process.exit(64);
  }
  try {
    commands[command]();
  } catch (error) {
    console.error(`✗ ${error.message}`);
    process.exit(1);
  }
}
