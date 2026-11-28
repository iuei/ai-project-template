## Context

模板已建立以 `AGENTS.md` 为规则正文、以 `.ai/` 为短期状态层的协作结构，但 Claude Code 默认项目入口缺失，`.ai/skills/` 也只是自定义文档目录。README 仍复制当前状态并使用浮动 OpenSpec 安装版本，交接记录没有可验证的 Git 基线。

主模块是项目开发治理与多 Agent 协作文档。受影响公共边界是 Claude Code、Codex 和 DeepSeek Harness 的项目规则与 Skill 发现入口；不涉及业务代码、数据、API、权限实现或运行时依赖。信任边界位于 Agent 执行环境、网络安装源和项目版本控制之间。

无需 C4 图：本变更只调整仓库内文档入口和安全约定，不新增运行时组件、服务集成或数据流。

## Goals / Non-Goals

**Goals:**

- 让 Claude Code 自动进入同一份项目规则，同时保持 `AGENTS.md` 单一来源。
- 为项目 Skill 提供至少可被通用 Agent 约定识别的版本控制位置。
- 消除实时状态副本，并让交接可以绑定 Git 与 OpenSpec 状态。
- 固定模板验证的 OpenSpec 版本，补足环境级安装与生产就绪门禁。

**Non-Goals:**

- 不强制三个 Agent 使用完全相同的 Skill 自动加载机制。
- 不创建真实项目 Skill、Agent 全局配置、CI 或业务技术栈。
- 不重写或拆分 `AGENTS.md` 的领域专项规则。
- 不删除空业务模块，也不归档既有 OpenSpec change。

## Decisions

### 1. 用 `CLAUDE.md` 导入 `AGENTS.md`

根目录 `CLAUDE.md` 只包含简短说明和 `@AGENTS.md` 导入。`AGENTS.md` 继续是唯一规则正文，避免两个入口发生漂移。

替代方案是复制完整内容；未采用，因为会产生双重维护。符号链接也未采用，因为 Windows 和部分 Git 环境对链接支持不一致。

### 2. 将项目 Skill 扩展点迁移到 `.agents/skills/`

移动当前仅含说明、没有真实 Skill 的目录，并在 `.gitignore` 中先忽略 `.agents/*`，再只放行 `.agents/skills/` 及其内容。Agent 专属缓存和本地状态仍不进入 Git。

替代方案是继续使用 `.ai/skills/`；未采用，因为该路径没有原生发现能力。为三个 Agent 各建一份 Skill 副本也未采用，因为会造成实现漂移。

### 3. 明确三种状态的权威边界

`PROJECT.md` 只保存长期事实；`.ai/STATUS.md` 保存短期任务与阻塞；`.ai/HANDOFF.md` 保存最近交接。README 的实时状态改为链接，不再复制状态值。HANDOFF 增加分支、基准提交、工作区和 change 字段。

### 4. 固定模板验证的 OpenSpec 版本

README 使用当前已验证的 `@fission-ai/openspec@1.6.0`，并要求运行 `openspec --version`。版本升级必须作为有意变更重新验证，而不是由 `latest` 隐式发生。

### 5. 将环境级安装和生产就绪视为显式安全门禁

`AGENTS.md` 规定未经明确授权不得执行全局安装、依赖升级或远程安装脚本；`SECURITY.md` 规定派生项目完成真实项目事实、安全、权限、质量和发布检查后才能声明 production-ready。

## Risks / Trade-offs

- [DeepSeek Harness 同时读取两个入口] → `CLAUDE.md` 不保存独立规则，只引用 `AGENTS.md`，不形成冲突指令。
- [部分 Agent 不扫描 `.agents/skills/`] → 保留格式无关说明和手动读取退路，不让基础协作依赖 Skill 自动发现。
- [固定版本随时间变旧] → 版本升级通过明确变更完成，优先保证可复现性。
- [状态文件仍可能过期] → 只在短期状态文件保存当前进度，并让 HANDOFF 绑定 Git 基线。
- [新增确认影响自动化] → 仅环境级或网络高风险安装需要额外授权；用户已经明确要求的依赖操作不重复确认。

## Migration Plan

1. 创建 `CLAUDE.md` 并验证只导入 `AGENTS.md`。
2. 将 `.ai/skills/README.md` 移到 `.agents/skills/README.md`，同步规则、导航与 ignore 例外。
3. 更新 README、STATUS、HANDOFF、AGENTS 和 SECURITY 的职责与安全约定。
4. 执行 OpenSpec 严格校验、Markdown 链接与结构检查、Git ignore 行为测试和最终差异审查。

回退时可恢复 `.ai/skills/README.md`、删除 `CLAUDE.md` 并还原相关文档；所有内容均受 Git 保护，无数据迁移、运行时恢复或外部服务切换。

## Open Questions

无。真实项目 Skill 格式和其他 Agent 专属适配器在出现实际 Skill 后再决定。
