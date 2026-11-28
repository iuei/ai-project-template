## 1. 治理边界

- [x] 1.1 明确模板只面向中小型项目，以主模块、受影响模块和公共边界替代独立治理实体。
- [x] 1.2 定义 L0–L3 风险分级、OpenSpec 触发条件、公共边界和分层验证要求。

## 2. 核心工作流

- [x] 2.1 更新 `AGENTS.md`，实现 L0–L3 任务分级、基础必读与条件加载、同链路上下文复用和 OpenSpec 升级条件。
- [x] 2.2 在 `AGENTS.md` 中实现从目标到全仓的逐级验证、运行时/包管理器预检、离线优先和长命令输出规则，同时保留高风险确认门禁。

## 3. 配套文档与模板行为

- [x] 3.1 同步 `docs/checklists/definition-of-done.md`、`docs/development/testing.md` 和 `CONTRIBUTING.md` 的分层验证与诚信报告规则。
- [x] 3.2 同步 `README.md`、`新项目创建流程.md` 和 `openspec/config.yaml`，确保模板介绍、人工指南和 OpenSpec 不再要求所有任务执行同一条完整链路。
- [x] 3.3 补充 `.gitignore` 的本地 npm 缓存忽略项，避免派生项目将仓库内缓存交给 Git、IDE 或通用备份扫描。

## 4. 验证

- [x] 4.1 执行 OpenSpec 状态/校验、Markdown 结构、内部链接与关键术语一致性检查，并确认未引入业务、API、数据、权限、运行时依赖或发布影响。
- [x] 4.2 根据模板当前技术中立状态，如实记录 build/typecheck、lint/format、test 和功能验证中已执行、未配置与不适用的项目。

## 5. 中小型项目轻量治理

- [x] 5.1 更新 proposal、design 和 spec，明确删除责任田体系并使用主模块、受影响模块和公共边界。
- [x] 5.2 删除 `docs/responsibility/` 全部文件，并清理项目事实、导航和流程中的所有引用。
- [x] 5.3 更新 `AGENTS.md`、`PROJECT.md`、`docs/architecture/module-boundaries.md` 和 `openspec/config.yaml` 的轻量模块边界规则。
- [x] 5.4 简化 `README.md`、`新项目创建流程.md`、`CONTRIBUTING.md` 和完成定义，删除 Owner/守门人和责任田门禁。
- [x] 5.5 执行 OpenSpec 严格校验、Markdown 结构/链接、删除引用、YAML 和安全门禁保留检查。
