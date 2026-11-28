#!/usr/bin/env node
/**
 * 模板/派生项目质量检查（无第三方依赖）。
 *
 * 默认检查：Markdown 内部链接、敏感信息、模板残留、占位符统计。
 * 加 --strict 时，任何错误（含占位符）都会以非零状态退出，适合派生项目初始化后使用。
 */
import { readdir, readFile, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import process from "node:process";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const options = {
  strict: process.argv.includes("--strict"),
  skipOpenspec: process.argv.includes("--skip-openspec"),
  json: process.argv.includes("--json"),
};

const errors = [];
const warnings = [];
const info = [];

const IGNORED_DIRS = new Set([".git", "node_modules", ".pnpm-store", "dist", "lib", "coverage"]);
const TEXT_EXTENSIONS = new Set([".md", ".json", ".yaml", ".yml", ".js", ".mjs", ".ts", ".tsx", ".jsx", ".py", ".sh", ".txt", ".example", ".toml"]);
const SECRET_PATTERNS = [
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /AKIA[0-9A-Z]{16}/,
  /ghp_[A-Za-z0-9]{36}/,
  /xox[baprs]-[A-Za-z0-9-]{10,}/,
  /sk-[A-Za-z0-9]{20,}/,
];

async function walk(dir, out = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory() && IGNORED_DIRS.has(entry.name)) continue;
    const absolute = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(absolute, out);
    else out.push(absolute);
  }
  return out;
}

const files = await walk(root);
const markdownFiles = files.filter((file) => file.endsWith(".md"));
const linkPattern = /!?\[[^\]]*\]\(([^)]+)\)/g;
let checkedLinks = 0;

for (const file of markdownFiles) {
  const text = await readFile(file, "utf8");
  for (const match of text.matchAll(linkPattern)) {
    const raw = match[1].trim();
    if (!raw || /^(https?:|#|mailto:|tel:)/.test(raw)) continue;
    const target = raw.split("#")[0];
    if (!target) continue;
    checkedLinks += 1;
    const resolved = path.resolve(path.dirname(file), target);
    if (!existsSync(resolved)) {
      errors.push(`失效链接：${path.relative(root, file)} -> ${raw}`);
    }
  }
}
info.push(`检查 Markdown 链接 ${checkedLinks} 个`);

const placeholderPattern = /待填写|待确认|待选择|尚未配置/g;
const placeholders = [];
for (const file of files) {
  const relative = path.relative(root, file);
  if (!file.endsWith(".md")) continue;
  if (relative.startsWith("openspec/changes/archive/")) continue;
  const text = await readFile(file, "utf8");
  const count = (text.match(placeholderPattern) ?? []).length;
  if (count > 0) placeholders.push({ file: relative, count });
}
placeholders.sort((a, b) => b.count - a.count);
const totalPlaceholders = placeholders.reduce((sum, item) => sum + item.count, 0);
if (totalPlaceholders > 0) {
  info.push(`占位符 ${totalPlaceholders} 处，分布：${placeholders.slice(0, 8).map((item) => `${item.file}(${item.count})`).join(", ")}`);
}

for (const file of files) {
  const extension = path.extname(file);
  if (!TEXT_EXTENSIONS.has(extension) && !file.endsWith("VERSION")) continue;
  if (file === fileURLToPath(import.meta.url)) continue;
  const { size } = await stat(file);
  if (size > 1024 * 1024) continue;
  const text = await readFile(file, "utf8");
  for (const pattern of SECRET_PATTERNS) {
    if (pattern.test(text)) {
      errors.push(`疑似密钥：${path.relative(root, file)} 匹配 ${pattern}`);
      break;
    }
  }
}

const statusFile = path.join(root, ".ai/STATUS.md");
if (existsSync(statusFile)) {
  const status = await readFile(statusFile, "utf8");
  if (status.includes("模板基线阶段")) {
    warnings.push("`.ai/STATUS.md` 仍是模板自身状态；派生项目请运行 scripts/init-project.mjs 重置。");
  }
}

const projectFile = path.join(root, "PROJECT.md");
if (existsSync(projectFile)) {
  const project = await readFile(projectFile, "utf8");
  if (project.includes("- 项目名称：待填写")) warnings.push("`PROJECT.md` 尚未填写项目名称。");
}

const changesDir = path.join(root, "openspec/changes");
if (existsSync(changesDir)) {
  const entries = await readdir(changesDir, { withFileTypes: true });
  const active = entries.filter((entry) => entry.isDirectory() && entry.name !== "archive").map((entry) => entry.name);
  if (active.length > 0) info.push(`进行中/待归档的 OpenSpec change：${active.join(", ")}`);
}

if (!options.skipOpenspec) {
  const result = spawnSync("openspec", ["validate", "--all", "--strict"], { cwd: root, encoding: "utf8" });
  if (result.error?.code === "ENOENT") {
    warnings.push("未找到 openspec CLI，跳过规格校验（可运行 npx @fission-ai/openspec@1.6.0 validate --all --strict）。");
  } else if (result.status !== 0) {
    errors.push(`OpenSpec 校验失败：\n${(result.stdout ?? "") + (result.stderr ?? "")}`);
  } else {
    info.push("OpenSpec 严格校验通过");
  }
}

if (options.strict && totalPlaceholders > 0) {
  errors.push(`仍有 ${totalPlaceholders} 处占位符未处理（--strict 模式）。`);
}

const report = { errors, warnings, info, placeholders };
if (options.json) {
  console.log(JSON.stringify(report, null, 2));
} else {
  for (const line of info) console.log(`INFO  ${line}`);
  for (const line of warnings) console.warn(`WARN  ${line}`);
  for (const line of errors) console.error(`ERROR ${line}`);
  console.log(`\n结果：${errors.length} 个错误，${warnings.length} 个警告。`);
}

process.exit(options.strict && errors.length > 0 ? 1 : 0);
