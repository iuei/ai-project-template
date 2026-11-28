#!/usr/bin/env node
/**
 * 项目初始化脚本（无第三方依赖）。
 *
 * 用途：把模板副本初始化为一个新项目。默认只做安全、可逆的整理；
 * 删除模块、初始化 Git 等动作都会在输出中列出。
 *
 * 用法：
 *   node scripts/init-project.mjs
 *   node scripts/init-project.mjs --yes --name my-project
 *   node scripts/init-project.mjs --yes --name my-project --skip-git --dry-run
 */
import { readdir, readFile, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import process from "node:process";
import readline from "node:readline/promises";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TEMPLATE_SPECS = [
  "lightweight-multi-agent-collaboration",
  "multi-agent-template-compatibility",
  "risk-based-ai-development-workflow",
];

function parseArgs(argv) {
  const options = {
    yes: false,
    dryRun: false,
    skipGit: false,
    force: false,
    dropTemplateSpecs: false,
    gitInit: false,
    help: false,
    name: null,
    goal: null,
    users: null,
    keep: null,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--yes" || arg === "-y") options.yes = true;
    else if (arg === "--dry-run") options.dryRun = true;
    else if (arg === "--skip-git") options.skipGit = true;
    else if (arg === "--force") options.force = true;
    else if (arg === "--drop-template-specs") options.dropTemplateSpecs = true;
    else if (arg === "--git-init") options.gitInit = true;
    else if (arg === "--name") options.name = argv[++i] ?? null;
    else if (arg === "--goal") options.goal = argv[++i] ?? null;
    else if (arg === "--users") options.users = argv[++i] ?? null;
    else if (arg === "--keep") options.keep = argv[++i] ?? null;
    else if (arg === "--help" || arg === "-h") options.help = true;
    else {
      console.error(`未知参数：${arg}`);
      process.exit(2);
    }
  }
  return options;
}

const options = parseArgs(process.argv.slice(2));

if (options.help) {
  console.log(`项目初始化脚本

用法：node scripts/init-project.mjs [选项]

选项：
  --name <名称>          项目名称（默认使用目录名）
  --goal <描述>          产品目标（写入 PROJECT.md）
  --users <描述>         目标用户（写入 PROJECT.md）
  --keep <列表>          保留的模块，逗号分隔（如 apps/web,packages/domain）；其余空模块删除
  --yes, -y              非交互模式；保留全部模块、不删除规格、不初始化 Git
  --git-init             非交互模式下执行 git init（需显式指定）
  --dry-run              只打印计划，不写文件
  --skip-git             不执行 git init
  --drop-template-specs  删除模板治理规格（openspec/specs/ 下的三个模板能力）
  --force                允许在疑似模板仓库本身运行
  --help, -h             显示帮助`);
  process.exit(0);
}

for (const required of ["AGENTS.md", "PROJECT.md", "openspec/config.yaml"]) {
  if (!existsSync(path.join(root, required))) {
    console.error(`当前目录不是模板根目录（缺少 ${required}）：${root}`);
    process.exit(1);
  }
}

const projectFile = path.join(root, "PROJECT.md");
const projectFacts = await readFile(projectFile, "utf8");
if (!options.force && existsSync(path.join(root, ".git")) && existsSync(path.join(root, "VERSION")) && projectFacts.includes("- 项目名称：待填写")) {
  console.error("检测到疑似在模板仓库本身运行。请先把模板复制到新目录（不要复制 .git），或使用 --force。");
  process.exit(1);
}

const interactive = !options.yes && Boolean(process.stdin.isTTY);
if (!interactive && !options.yes) {
  console.log("非交互环境：使用默认值（保留全部模块、不删除规格、不初始化 Git）。");
}
const rl = interactive ? readline.createInterface({ input: process.stdin, output: process.stdout }) : null;
const ask = async (question, fallback = "") => {
  if (!rl) return fallback;
  const answer = (await rl.question(question)).trim();
  return answer || fallback;
};

async function listModules() {
  const modules = [];
  for (const group of ["apps", "services", "packages"]) {
    const groupDir = path.join(root, group);
    if (!existsSync(groupDir)) continue;
    for (const entry of await readdir(groupDir, { withFileTypes: true })) {
      if (entry.isDirectory()) modules.push({ group, name: entry.name, rel: `${group}/${entry.name}` });
    }
  }
  return modules;
}

async function updateProjectFacts(name) {
  let text = projectFacts;
  text = text.replace(/^- 项目名称：.*$/m, `- 项目名称：${name}`);
  if (options.goal) text = text.replace(/^- 产品目标：.*$/m, `- 产品目标：${options.goal}`);
  if (options.users) text = text.replace(/^- 目标用户：.*$/m, `- 目标用户：${options.users}`);
  if (!options.dryRun) await writeFile(projectFile, text, "utf8");
}

async function pruneModules(modules, keep) {
  const removed = [];
  const skipped = [];
  for (const module of modules) {
    if (keep.includes(module.rel)) continue;
    const absolute = path.join(root, module.rel);
    const entries = await readdir(absolute);
    if (entries.length === 1 && entries[0] === "README.md") {
      if (!options.dryRun) await rm(absolute, { recursive: true, force: true });
      removed.push(module.rel);
    } else {
      skipped.push(`${module.rel}（非空，未删除）`);
    }
  }
  return { removed, skipped };
}

function initialStatus() {
  return `# 项目状态

> 最后更新：${new Date().toISOString().slice(0, 10)}

## 当前项目阶段

新项目初始化阶段。项目事实以 \`PROJECT.md\` 为准；本文件只保存当前进度、任务与阻塞。

## 已完成内容

- 从模板派生并完成初始化脚本处理。

## 当前进行中的任务

- 填写 \`PROJECT.md\` 的项目目标、技术栈、模块边界和非功能要求。

## 待处理任务

- 按实际架构保留或删除空模块目录。
- 初始化技术栈与 build/typecheck/lint/test/CI。
- 完成核心架构决策并创建第一个真实 OpenSpec change。
- 在 \`PROJECT.md\` 中记录所用模板版本（根目录 \`VERSION\`）。

## 已知问题

- build/typecheck、lint/format、测试和 CI 尚未配置。
`;
}

function initialHandoff() {
  return `# Agent 交接

> 最后更新：${new Date().toISOString().slice(0, 10)}

## 最近交接

- 日期与处理 Agent：待填写
- 任务/范围：待填写
- 已完成：待填写
- 工作区与提交状态：待填写
- 已执行验证及结果：待填写
- 下一步：填写 \`PROJECT.md\` 并初始化技术栈。
- 已知风险：待填写

## 下次交接模板

- 日期与处理 Agent：
- 任务/范围：
- 已完成：
- 工作区与提交状态：
- 已执行验证及结果：
- 下一步：
- 已知风险或需要人工决定的问题：

只保留最近一次可续接的交接。长期架构决定写入 ADR，需求与实施进度写入 OpenSpec，不在此重复。
`;
}

async function resetAi() {
  if (options.dryRun) return;
  await writeFile(path.join(root, ".ai/STATUS.md"), initialStatus(), "utf8");
  await writeFile(path.join(root, ".ai/HANDOFF.md"), initialHandoff(), "utf8");
}

async function dropTemplateSpecs() {
  const specsDir = path.join(root, "openspec/specs");
  const removed = [];
  for (const spec of TEMPLATE_SPECS) {
    const target = path.join(specsDir, spec);
    if (existsSync(target)) {
      if (!options.dryRun) await rm(target, { recursive: true, force: true });
      removed.push(spec);
    }
  }
  if (!options.dryRun && existsSync(specsDir)) {
    const remaining = await readdir(specsDir);
    if (remaining.length === 0) await writeFile(path.join(specsDir, ".gitkeep"), "", "utf8");
  }
  return removed;
}

const defaultName = options.name || path.basename(root);
const projectName = await ask(`项目名称（默认 ${defaultName}）：`, defaultName);
const goal = options.goal || (await ask("产品目标（可留空）：", ""));
const users = options.users || (await ask("目标用户（可留空）：", ""));

const modules = await listModules();
let keep = modules.map((module) => module.rel);
if (options.keep) {
  const requested = options.keep.split(/[,\s]+/).filter(Boolean);
  const unknown = requested.filter((item) => !modules.some((module) => module.rel === item));
  if (unknown.length > 0) {
    console.error(`未知模块：${unknown.join(", ")}`);
    process.exit(1);
  }
  keep = requested;
} else if (rl) {
  console.log("\n可保留模块（回车=全部保留）：");
  modules.forEach((module, index) => console.log(`  ${index + 1}. ${module.rel}`));
  const answer = (await rl.question("输入要保留的序号，逗号或空格分隔：")).trim();
  if (answer) {
    keep = answer
      .split(/[,\s]+/)
      .map((item) => modules[Number(item) - 1]?.rel)
      .filter(Boolean);
  }
}

const dropSpecs = options.dropTemplateSpecs || (rl ? (await ask("删除模板治理规格（openspec/specs 下三个模板能力）？[y/N]：", "n")).toLowerCase() === "y" : false);
const runGitInit = !options.skipGit && (options.gitInit || (rl ? (await ask("初始化 Git 仓库？[Y/n]：", "y")).toLowerCase() !== "n" : false));

if (rl) rl.close();

console.log("\n=== 初始化计划 ===");
console.log(`项目名称：${projectName}`);
console.log(`产品目标：${goal || "保持待填写"}`);
console.log(`目标用户：${users || "保持待填写"}`);
console.log(`保留模块：${keep.length ? keep.join(", ") : "无"}`);
console.log(`重置 .ai 状态：${options.dryRun ? "计划中" : "是"}`);
console.log(`删除模板治理规格：${dropSpecs ? "是" : "否"}`);
console.log(`初始化 Git：${runGitInit ? "是" : "否"}`);
if (options.dryRun) console.log("（dry-run：不会写入任何文件）");

await updateProjectFacts(projectName);
const { removed, skipped } = await pruneModules(modules, keep);
await resetAi();
const removedSpecs = dropSpecs ? await dropTemplateSpecs() : [];

if (runGitInit && !options.dryRun && !existsSync(path.join(root, ".git"))) {
  let result = spawnSync("git", ["init", "-b", "main"], { cwd: root, stdio: "inherit" });
  if (result.status !== 0) result = spawnSync("git", ["init"], { cwd: root, stdio: "inherit" });
  if (result.status !== 0) console.warn("git init 失败，请手工执行。");
}

console.log("\n=== 完成 ===");
if (removed.length) console.log(`已删除空模块：${removed.join(", ")}`);
if (skipped.length) console.log(`跳过非空模块：${skipped.join(", ")}`);
if (removedSpecs.length) console.log(`已删除模板治理规格：${removedSpecs.join(", ")}`);
console.log("下一步：");
console.log("1. 填写 PROJECT.md 的技术栈、运行形态、模块边界和非功能要求。");
console.log("2. 按实际架构初始化 build/typecheck、lint/format、测试和 CI。");
console.log("3. 清理完占位后运行 node scripts/check-template.mjs --strict 作为门禁。");
console.log("4. 完成核心架构决策并创建第一个真实 OpenSpec change。");
console.log("5. 确认后提交项目初始化基线（中文提交信息）。");
