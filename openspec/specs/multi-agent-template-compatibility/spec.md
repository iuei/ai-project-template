# multi-agent-template-compatibility Specification

## Purpose
定义 Claude Code、Codex 与 DeepSeek Harness 共享同一套项目规则、状态和可选 Skill 的兼容要求，避免多份规则正文漂移。
## Requirements
### Requirement: Agent 原生规则入口
项目 SHALL 为 Claude Code 提供项目级指令入口，并 MUST 复用 `AGENTS.md` 作为唯一规则正文，不得维护两份独立规则。Codex 或 DeepSeek Harness 读取 `AGENTS.md` 时 MUST 获得相同的项目约束。

#### Scenario: Claude Code 启动项目会话
- **WHEN** Claude Code 从项目根目录启动并加载项目指令
- **THEN** Claude Code 通过根目录入口导入 `AGENTS.md`，无需人工重复粘贴规则

#### Scenario: 规则发生变化
- **WHEN** 项目更新开发或验证规则
- **THEN** 规则只需在 `AGENTS.md` 修改，其他 Agent 入口不保存规则副本

### Requirement: 可发现的项目 Skill 扩展位置
项目 SHALL 将可选的共享 Skill 放在受 Git 追踪的 `.agents/skills/`。项目 MUST 继续忽略 `.agents/` 中其他本地状态，且 MUST 不修改任何 Agent 的全局 Skill 配置。

#### Scenario: 团队新增共享 Skill
- **WHEN** 团队在 `.agents/skills/` 中增加自说明的项目 Skill
- **THEN** 该 Skill 可以进入版本控制，并能被支持该项目路径的 Agent 发现

#### Scenario: Agent 不支持自动发现
- **WHEN** 某个 Agent 不原生扫描 `.agents/skills/`
- **THEN** 该 Agent 仍可读取 Skill 说明并手动使用，基础项目规则与交接机制不受影响

### Requirement: 单一状态与交接边界
项目 SHALL 以 `PROJECT.md` 保存稳定项目事实、以 `.ai/STATUS.md` 保存当前任务和阻塞、以 `.ai/HANDOFF.md` 保存最近一次任务交接。README MUST 只导航到当前状态，不得维护第二份实时状态清单；交接记录 MUST 包含分支、基准提交、工作区和关联 change。

#### Scenario: 项目状态更新
- **WHEN** 当前任务、进度或阻塞发生变化
- **THEN** Agent 更新 `.ai/STATUS.md`，README 和 `PROJECT.md` 不复制该短期进度

#### Scenario: Agent 接续任务
- **WHEN** Agent 读取最近交接
- **THEN** Agent 能确认交接对应的分支、基准提交、工作区状态和 OpenSpec change

### Requirement: 可复现的工具安装说明
模板 SHALL 记录经过验证的 OpenSpec 版本，并 MUST 在安装或使用前提供版本核对方式。安装示例不得使用未固定的 `latest` 标签。

#### Scenario: 新项目安装 OpenSpec
- **WHEN** 使用者按 README 安装 OpenSpec
- **THEN** 安装命令选择模板验证过的明确版本，并可通过版本命令核对

### Requirement: Agent 高风险安装与发布门禁
Agent MUST 在没有用户明确授权时拒绝全局安装、依赖升级或执行远程安装脚本。派生项目在项目事实、威胁模型、权限边界、质量门禁和发布检查未完成前 MUST NOT 被标记为 production-ready。

#### Scenario: 未授权的环境级安装
- **WHEN** 完成任务需要全局安装、升级依赖或执行从网络获取的安装脚本，且用户未明确要求该动作
- **THEN** Agent 说明范围和风险并等待确认

#### Scenario: 派生项目准备生产发布
- **WHEN** 项目准备声明 production-ready
- **THEN** 项目事实、安全与权限边界、构建测试和发布检查均已有真实配置与验证证据

