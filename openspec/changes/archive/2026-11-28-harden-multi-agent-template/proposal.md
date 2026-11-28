## Why

现有轻量多 Agent 协作层已经统一了项目事实、状态和交接位置，但 Claude Code 缺少原生项目入口，项目 Skill 目录也不在 Agent 的默认发现路径中。安装版本、状态权威来源和交接 Git 基线仍需收紧，才能让模板在不增加复杂工作流的前提下稳定用于 Claude Code、Codex 和 DeepSeek Harness。

## What Changes

- 增加 Claude Code 项目指令桥接文件，只导入既有 `AGENTS.md`，不复制规则。
- **BREAKING（项目内可选 Skill 路径）**：将空的共享 Skill 扩展位置从 `.ai/skills/` 调整为 `.agents/skills/`，并仅允许该子目录进入 Git。
- 在 README 中补充多 Agent 协作入口和权威状态导航，移除重复的实时状态副本。
- 将 OpenSpec 安装示例从浮动 `latest` 改为模板实际验证的固定版本，并增加版本核对。
- 补充全局安装、远程安装脚本、依赖升级和 production-ready 的安全门禁。
- 在状态与交接记录中明确稳定事实、短期状态和 Git 基线的边界。

## Capabilities

### New Capabilities

- `multi-agent-template-compatibility`: 定义 Claude Code 规则入口、可发现的项目 Skill 扩展位置、单一状态来源、可复现工具版本和安全交接行为。

### Modified Capabilities

无。`openspec/specs/` 中尚无已归档的能力规格；本变更对未归档的轻量协作层作兼容性加固。

## Impact

- 主模块：项目开发治理与多 Agent 协作文档。
- 受影响公共边界：Claude Code、Codex、DeepSeek Harness 的项目指令与 Skill 发现入口。
- 主要文件：`CLAUDE.md`、`AGENTS.md`、`.gitignore`、`.ai/`、`.agents/skills/`、`README.md`、`SECURITY.md`。
- 迁移：删除空的 `.ai/skills/README.md` 并在 `.agents/skills/README.md` 保留等价说明；仓库当前没有实际项目 Skill。
- 不影响业务代码、API、数据、权限、运行时依赖或发布配置，也不修改任何 Agent 的全局配置。
