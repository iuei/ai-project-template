# 项目状态

> 最后更新：2026-11-28

## 当前项目阶段

模板 1.0.0 基座化完成，等待派生为真实项目。长期项目阶段以 `PROJECT.md` 的“基本信息”为准；本文件只保存当前进度、任务与阻塞。

## 已完成内容

- 模板治理内核：项目事实、AI 规则、模块边界、ADR、OpenSpec、安全与验收文档骨架。
- 风险分级开发流程与轻量多 Agent 协作层（Claude Code / Codex / DeepSeek Harness）。
- 1.0.0 基座化：归档 3 个模板自身 change 并沉淀长期规格；新增 `VERSION`、`CHANGELOG.md` 和升级指南；新增 `scripts/init-project.mjs` 与 `scripts/check-template.mjs`；新增模板质量 CI。
- 修正 `LICENSE` 版权主体，清理 `.DS_Store` 与无意义 `.gitkeep`。

## 当前进行中的任务

- 无。模板尚未承载真实业务开发任务。

## 待处理任务

- 派生项目后填写 `PROJECT.md` 的真实项目事实与技术约束。
- 按实际架构保留或删除空模块目录，并补充相应的质量门禁。
- 为第一个真实需求建立 OpenSpec change，并在需要时更新本文件。

## 已知问题

- 模板技术中立，不含 build/typecheck、lint、测试和运行时 CI；派生项目必须自行初始化。
- 模板治理规格保留在 `openspec/specs/`；派生项目可用 `node scripts/init-project.mjs --drop-template-specs` 清理。
