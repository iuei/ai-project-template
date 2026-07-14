## Why

当前模板将较完整的上下文读取、责任田协作、OpenSpec 和全量验证要求应用到大多数任务，使派生项目的简单修改也承担了高风险变更的流程成本。对只服务中小型项目的模板，完整责任田体系的人员角色、所有权和生命周期成本高于收益，应以轻量模块边界取代，同时保留数据、权限、公共契约和发布安全门禁。

## What Changes

- 引入四级任务风险分类，分别规定需求确认、上下文读取、模块影响、OpenSpec 和验证门禁。
- 删除责任田地图、Owner/守门人、五类所有权、生命周期、交接和巡检流程，改为“主模块 + 受影响模块 + 公共边界”。
- 将默认读取改为“基础上下文必读，相关上下文按影响加载”，同一任务链路内不重复读取未变更文档。
- 将验证改为先执行受影响范围检查，仅在共享契约、构建配置、发布或高风险变更时升级为全仓检查。
- 增加离线优先、联网操作按需执行、长时间命令持续输出和运行时版本预检要求。
- 同步项目事实、模块边界、贡献指南、完成定义、README、新项目创建流程和 OpenSpec 规则，避免文档相互冲突。

## Capabilities

### New Capabilities

- `risk-based-ai-development-workflow`: 定义 AI 任务的风险分级、按需上下文加载、OpenSpec 升级条件、分层验证和离线执行行为。

### Modified Capabilities

无。当前 `openspec/specs/` 中没有已建立的模板流程规格。

## Impact

- 主模块：项目开发治理文档。
- 受影响公共边界：OpenSpec 流程和质量验证规范。
- 主要文件：`AGENTS.md`、`PROJECT.md`、`docs/architecture/module-boundaries.md`、`docs/checklists/definition-of-done.md`、`CONTRIBUTING.md`、`README.md`、`新项目创建流程.md` 与 `openspec/config.yaml`；删除 `docs/responsibility/`。
- 不改变业务架构边界、数据模型、API、权限或外部依赖；不引入新依赖。
