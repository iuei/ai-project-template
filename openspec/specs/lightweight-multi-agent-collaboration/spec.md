# lightweight-multi-agent-collaboration Specification

## Purpose
定义跨 Agent 的轻量协作层：项目状态的唯一来源、任务交接的边界，以及可选项目共享 Skill 的存放与使用约定。
## Requirements
### Requirement: 共享协作入口
项目 SHALL 提供一个受版本控制的轻量协作入口，供 Claude Code、Codex、DeepSeek Harness 和人工贡献者读取项目当前状态与最近交接信息。该入口 MUST 指向既有的项目规则、架构和 ADR 文档，而不得复制这些长期事实。

#### Scenario: Agent 开始新任务
- **WHEN** Agent 在项目中开始分析或修改任务
- **THEN** Agent 能从全局规则定位并按需读取 `PROJECT.md`、`AGENTS.md`、项目状态和最近交接信息

#### Scenario: 长期项目事实已存在
- **WHEN** 项目目标、架构边界或重要技术决策已有权威文档
- **THEN** 协作入口仅引用 `PROJECT.md`、架构文档或 ADR，而不创建相同职责的副本

### Requirement: 最小状态与交接记录
项目 SHALL 以易维护的 Markdown 模板分别记录当前项目阶段、已完成内容、进行中任务、待处理任务、已知问题，以及最近一次 Agent 交接的完成项、工作区状态、下一步与验证情况。记录 MUST 限于当前且可行动的信息，不得演化为任务数据库或强制工作流。

#### Scenario: Agent 完成可交接的工作
- **WHEN** Agent 暂停、完成或将任务转交给另一 Agent
- **THEN** Agent 可更新最近交接记录，使下一 Agent 能了解已完成工作、剩余步骤、验证结果和已知风险

#### Scenario: 项目状态发生实际变化
- **WHEN** 项目阶段、当前任务、待处理项或已知问题发生变化
- **THEN** Agent 可更新项目状态记录，并保留简洁的当前快照

### Requirement: 可选项目共享 Skill 约定
项目 SHALL 提供一个清晰但可选的项目内 Skill 扩展位置。该约定 MUST 不修改任何 Agent 的全局 Skill 配置，也 MUST 不要求所有 Agent 使用相同的发现或执行机制。

#### Scenario: 新增可共享 Skill
- **WHEN** 团队决定为项目添加通用 Skill
- **THEN** Skill 可放入项目约定的位置，并附带适用范围、使用方式和与全局配置隔离的说明

#### Scenario: Agent 不支持该 Skill 格式
- **WHEN** 某个 Agent 不支持项目内 Skill 的原生自动发现
- **THEN** Agent 仍可阅读其文档并使用项目规则与协作记录完成任务，不会因该 Skill 目录而受阻

