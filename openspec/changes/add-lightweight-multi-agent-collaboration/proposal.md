## Why

Claude Code、Codex 和 DeepSeek Harness 可在同一仓库中使用现有项目事实、开发规则和 ADR，但缺少轻量、可共享的当前状态与任务交接记录。增加一组按需维护的项目内协作文件，可减少切换 Agent 时重复传递上下文，同时不恢复复杂的责任田或流程治理。

## What Changes

- 在现有 `AGENTS.md` 中补充多 Agent 协作的最小读取与更新约定。
- 增加 `.ai/` 协作入口，记录项目当前状态和最近一次任务交接。
- 复用既有 `PROJECT.md`、架构文档、OpenSpec 与 `docs/decisions/` ADR，避免重复记录项目事实、架构和重要技术决策。
- 预留可选的项目共享 Skill 位置，但不修改任何 Agent 的全局配置，也不要求各 Agent 使用相同的 Skill 加载机制。

## Capabilities

### New Capabilities

- `lightweight-multi-agent-collaboration`: 定义多个 Coding Agent 在同一项目中按需共享规则、项目状态、任务交接、重要决策入口与可选项目 Skill 的行为。

### Modified Capabilities

无。`openspec/specs/` 中没有既有能力规格。

## Impact

- 主模块：项目开发治理文档。
- 受影响公共边界：所有读取项目内协作文档的 Coding Agent。
- 预计修改：`AGENTS.md`，以及新增 `.ai/` 下的 Markdown 文档。
- 不影响业务代码、API、数据、权限、运行时、依赖或发布配置。
