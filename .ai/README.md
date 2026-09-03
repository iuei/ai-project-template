# 轻量多 Agent 协作

本目录为 Claude Code、Codex、DeepSeek Harness 与人工贡献者提供受 Git 追踪的短期协作上下文。它只补足项目状态和任务交接，不替代既有的权威文档。

## 权威信息位置

| 内容 | 权威位置 |
|---|---|
| 开发规则与验证要求 | `AGENTS.md` |
| 项目目标、技术栈与约束 | `PROJECT.md` |
| 模块与架构边界 | `docs/architecture/` |
| 当前需求与实施任务 | `openspec/` |
| 重要技术决策 | `docs/decisions/`（ADR） |
| 当前项目快照 | `.ai/STATUS.md` |
| 最近任务交接 | `.ai/HANDOFF.md` |

## 使用方式

1. 开始任务时，先遵循 `AGENTS.md` 的上下文读取规则；如在接续共享工作，再阅读 `STATUS.md` 和 `HANDOFF.md`。
2. 仅在项目阶段、当前任务、待处理项或已知问题实际变化时更新 `STATUS.md`。
3. 暂停、完成或转交可续接工作时更新 `HANDOFF.md`，记录完成内容、验证结果、下一步和已知风险。
4. 重要且长期的技术决策仍使用 `docs/decisions/` 的 ADR；不要在本目录重复记录。

保持记录简短、面向当前行动。编辑前检查 Git 状态；并发协作时以最新提交和当前快照为准。不得写入密钥、个人数据、受限文档或完整过程日志。

## 可选项目共享 Skill

`.agents/skills/` 是项目内可共享 Skill 的可选扩展位置。它不修改任何 Agent 的全局配置，也不要求所有 Agent 自动发现或执行同一种格式；详情见 [共享 Skill 说明](../.agents/skills/README.md)。
