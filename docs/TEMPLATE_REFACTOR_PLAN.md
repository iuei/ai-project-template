# 模板重构实施计划（阶段 B / C）

> 配套文档：[审计报告](TEMPLATE_AUDIT.md) · [目标架构](TEMPLATE_ARCHITECTURE.md)
> 状态：计划稿，等待确认；**阶段 B 尚未执行，未修改任何原有文件**。
> 目标版本：`2.0.0`

---

## 0. 实施原则

1. **保留优先**：现有治理内核（L0–L3、OpenSpec、模块边界、ADR、安全、状态/交接、版本化）保留，不做推翻式重写。
2. **不删除未确认文件**：所有删除/归档动作单独列出，获得确认后执行；迁移期用短指针文件保持链接兼容。
3. **单一权威**：新增文档前先确认它解决什么问题、谁消费、与现有文件是否重复；重复内容合并，不新造第二份。
4. **按档位裁剪**：Light/Standard/Full 对应 T1/T2/T3；模板可以包含全部模板，派生项目只保留必需文档。
5. **每批可回退**：每批开始前有基线；每批结束运行检查；失败可回退，不跨批混改。
6. **先规则/流程，后工具**：检查脚本最后按最终结构重写，避免中途反复改校验逻辑。
7. **不伪造验证**：阶段 C 只报告实际执行的检查；未安装/未验证的工具如实标注。

---

## 1. 变更总览

| 类别 | 数量（约） | 说明 |
|---|---:|---|
| 新增文档/模板 | 45–55 | 规则、流程、产品、架构、模块、设计、质量、模板演进 |
| 修改现有文件 | 25–30 | AGENTS、README、PROJECT、SECURITY、CI、脚本、配置等 |
| 迁移/合并为指针 | 6–8 | 旧流程、安全基线、测试、发布、发布检查、状态 |
| 删除候选（需确认） | 21 个占位 + 6 个重复/迁移文件 | 17 个空模块 README + 4 个分组 README；重复/迁移文件见 2.13；无业务内容 |
| 新增脚本/配置 | 5 | smoke、manifest、PR 模板、检查模式、CI 更新 |
| 目标版本 | `2.0.0` | 目录/规则/门禁有不兼容调整，需要迁移说明 |

**重要**：新增文档数量看起来多，但大部分是 T2/T3 模板，派生项目按档位只保留一部分；Light 项目实际只填 T1 的 10 余个文件。每个新增文件必须在“消费者/触发条件”列有明确答案，否则不进入实施。

---

## 2. 文件变更清单

> 动作说明：`新增`、`重写`、`扩展`、`更新`、`迁移为指针`、`合并`、`删除候选`、`保留`。
> “需确认”表示阶段 B 执行前需要用户明确同意；未确认时保留原文件。

### 2.1 根目录

| 路径 | 动作 | 目的/内容 | 消费者/触发 | 风险 |
|---|---|---|---|---|
| `AGENTS.md` | 重写 | 单一规则入口：读取顺序、最高原则、L0–L3 + 档位、G1/G2/G3、任务卡、修改边界、文档同步、验证、危险操作、规则索引、工具适配、冲突处理 | 所有 AI 任务 | 中：规则迁移需保证不丢现有安全/Git 要求 |
| `CLAUDE.md` | 保留 | 只导入 `AGENTS.md`；可加一行“规则正文见 AGENTS.md” | Claude Code | 低 |
| `README.md` | 重写/精简 | 人类快速开始、模板能力、阅读路径、版本/升级、许可证；流程细节移到 workflow | 新用户/新成员 | 低：现有内容需迁移，不丢失 |
| `PROJECT.md` | 扩展 | 增加模板版本、档位、MVP、成功指标、功能/页面摘要、门禁链接；保留现有字段 | 所有 AI/人 | 中：字段变化需 init/check 同步 |
| `PROJECT_STATE.md` | 新增 | 当前阶段、G1/G2/G3、冻结决策、进行中任务、阻塞、下一步、质量命令状态 | 所有 AI/人 | 中：替代 `.ai/STATUS.md`，需迁移 |
| `CONTRIBUTING.md` | 更新 | 任务卡、分支、代码审查、文档同步、提交格式；修正“跨田契约”笔误 | 贡献者/AI | 低 |
| `SECURITY.md` | 扩展/去重 | 安全政策、密钥、权限、AI、桌面、依赖、漏洞报告、production-ready 门禁；吸收 `security-baseline.md` | 所有人 | 中：合并需保留现有条款 |
| `CHANGELOG.md` | 重写/扩展 | 增加 2.0.0 条目：变更类型、影响、迁移、验证；保留 1.0.0 历史 | 派生项目维护者 | 低 |
| `VERSION` | 更新 | `1.0.0` → `2.0.0` | 升级流程 | 低 |
| `LICENSE` | 保留 | 确认版权主体；派生项目自行确认 | 所有人 | 低 |
| `.editorconfig` | 保留 | 可加 Markdown/JSON/YAML 规则 | 开发者 | 低 |
| `.gitattributes` | 保留 | 可加 `*.json text eol=lf` | 开发者 | 低 |
| `.gitignore` | 更新 | 保留现有忽略；增加新产物（如 `template-smoke-*`）；不放宽工具目录；如确需工具规则文件，加窄例外 | 开发者 | 低 |
| `.env.example` | 保留/微调 | 保留变量名占位；不写真实值 | 开发者 | 低 |
| `template-manifest.json` | 新增 | 受管文件 `replace/merge/never`、版本、profile | 升级/检查/初始化 | 中：需与脚本一致 |
| `新项目创建流程.md` | 迁移为指针 | 正文合并到 `docs/DEVELOPMENT_WORKFLOW.md`；保留 10–20 行指针，标注 deprecated/替代路径 | 旧链接/首次使用者 | 低：不直接删除 |

### 2.2 根目录配置/协作

| 路径 | 动作 | 目的/内容 | 消费者/触发 | 风险 |
|---|---|---|---|---|
| `.ai/README.md` | 更新 | 说明 `PROJECT_STATE.md` 与 `.ai/HANDOFF.md` 的边界；`.ai/STATUS.md` 迁移说明 | 多 Agent | 低 |
| `.ai/STATUS.md` | 迁移为指针 | 指向 `PROJECT_STATE.md`；保留一个版本周期，下一 MINOR 删除（需确认） | 旧链接/Agent | 低：迁移期双文件需避免权威冲突 |
| `.ai/HANDOFF.md` | 扩展 | 增加分支、提交、门禁、质量证据、下一步、风险 | 跨 Agent 接手 | 低 |
| `.agents/skills/README.md` | 保留 | 可选共享 Skill 约定；不修改全局配置 | 多 Agent | 低 |
| `.github/workflows/template-quality.yml` | 更新 | Node 固定；`check --profile template --ci`；`smoke-template`；OpenSpec 固定版本 | 模板 CI | 中：CI 失败策略需先验证 |
| `.github/pull_request_template.md` | 新增 | 任务卡、风险、门禁、复用、测试证据、文档、迁移/回滚、截图 | 贡献者 | 低 |

### 2.3 `docs/` 核心

| 路径 | 动作 | 目的/内容 | 消费者/触发 | 风险 |
|---|---|---|---|---|
| `docs/README.md` | 重写 | 权威位置表、阅读路径（新 AI/新成员/产品/架构/UI/测试/发布/模板维护） | 所有人 | 低 |
| `docs/DEVELOPMENT_WORKFLOW.md` | 新增 | 16 阶段、三档、G1/G2/G3、每阶段目标/输入/操作/AI/人工/输出/验收/完成条件、CR、追溯链 | 项目全生命周期 | 高：核心文档，需与 AGENTS/PROJECT_STATE 一致 |
| `docs/TEMPLATE_AUDIT.md` | 新增（已完成） | 本审计报告 | 模板维护/阶段 A 确认 | 低；派生项目初始化时移除 |
| `docs/TEMPLATE_ARCHITECTURE.md` | 新增（已完成） | 目标架构 | 模板维护/阶段 A 确认 | 低；派生项目移除 |
| `docs/TEMPLATE_REFACTOR_PLAN.md` | 新增（本文件） | 文件变更清单/批次/验证/决策 | 模板维护/阶段 A 确认 | 低；派生项目移除 |
| `docs/TEMPLATE_ACCEPTANCE.md` | 阶段 C 新增 | 验收报告：逐项检查/证据/遗留 | 交付验收 | 低 |
| `docs/upgrading-template.md` | 重写 | 基于 manifest 的安全升级：替换/合并/项目自有；禁止整体覆盖；回滚 | 派生项目维护 | 高：修复现有冲突 |

### 2.4 `docs/rules/`

| 路径 | 动作 | 目的/内容 | 消费者/触发 | 风险 |
|---|---|---|---|---|
| `docs/rules/RULES-INDEX.md` | 新增 | GOV 规则 + 专项规则总索引；等级/范围/触发/检查/文件 | 所有任务 | 中：索引需与专项文件一致 |
| `docs/rules/frontend.md` | 新增 | FE-xxx：复用、状态、数据获取、表单、路由、可访问性、性能、错误上报 | 前端任务 | 中：避免绑定框架 |
| `docs/rules/backend.md` | 新增 | BE-xxx：契约、验证、授权、事务/幂等、审计、外部服务、日志、迁移 | 后端任务 | 中 |
| `docs/rules/database.md` | 新增 | DB-xxx：命名、约束、索引、租户、时间/金额、迁移/回滚、查询性能 | DB 任务 | 中 |
| `docs/rules/ui-ux.md` | 新增 | UI-xxx：层级、布局、状态、反馈、响应式、无障碍、文案克制 | UI 任务 | 中 |
| `docs/rules/components.md` | 新增 | CMP-xxx：生命周期、分层、注册、文档、测试、废弃 | 组件任务 | 中 |
| `docs/rules/testing.md` | 新增 | TEST-xxx：计划、层级、数据、回归、证据、AI/RAG 评测 | 测试/验收 | 中 |
| `docs/rules/security.md` | 新增 | SEC-xxx：密钥、信任边界、权限、供应链、桌面、AI 提示注入 | 安全相关任务 | 中 |
| `docs/rules/documentation.md` | 新增 | DOC-xxx：单一权威、更新矩阵、ADR、链接、占位符、变更记录 | 文档/架构/接口变更 | 中 |

### 2.5 `docs/ai-tools/`、`docs/project/`

| 路径 | 动作 | 目的/内容 | 消费者/触发 | 风险 |
|---|---|---|---|---|
| `docs/ai-tools/TOOL_ADAPTERS.md` | 新增 | Claude/Codex/Trae/DSH/通用：入口、机制、验证、限制；禁止复制规则 | 换工具/新会话 | 中：只能写已验证/官方支持，不夸大 |
| `docs/project/GATES.md` | 新增 | G1/G2/G3 审批记录、冻结范围、工件版本、CR、审批人/日期 | 阶段门禁 | 高：必须与 workflow/state 一致 |

### 2.6 `docs/product/`

| 路径 | 动作 | 目的/内容 | 消费者/触发 | 风险 |
|---|---|---|---|---|
| `docs/product/prd.md` | 新增 | PRD 模板：背景、目标、用户、MVP、非目标、用户故事、FR/NFR、验收、依赖、开放问题 | G1/开发/测试 | 高：核心需求基线 |
| `docs/product/features.md` | 新增 | 功能清单：ID、优先级、模块、状态、验收、关联 FR | 产品/项目状态 | 中 |
| `docs/product/flows.md` | 新增 | 业务流程：角色、触发、主流程、异常、权限、状态 | 产品/UI/测试 | 中 |
| `docs/product/pages.md` | 新增 | 页面规划：页面 ID、路由、角色、布局、组件、状态、权限 | UI/前端/测试 | 中 |
| `docs/product/domain-model.md` | 扩展 | 保留现有说明；增加实体/值对象/聚合/不变量/状态模板 | 架构/DB/模块 | 低 |
| `docs/product/roles-and-permissions.md` | 扩展 | 保留现有；增加角色矩阵、数据范围、权限执行点 | 架构/API/UI/测试 | 低 |

### 2.7 `docs/architecture/`

| 路径 | 动作 | 目的/内容 | 消费者/触发 | 风险 |
|---|---|---|---|---|
| `docs/architecture/tech-stack.md` | 新增 | 技术选型：约束、候选、矩阵、推荐/替代、成本/部署/维护、ADR 链接、冻结状态 | G2/开发/运维 | 高：不能预设技术栈 |
| `docs/architecture/source-layout.md` | 新增 | Light/Standard/Full 的源码布局模式；何时创建 apps/services/packages/infra；不预建空模块 | 初始化/架构 | 中 |
| `docs/architecture/system-context.md` | 扩展 | 保留现有；增加 C4 上下文/容器/组件、信任边界、外部系统 | 架构/安全/模块 | 低 |
| `docs/architecture/frontend-backend.md` | 新增 | 前端/后端/数据库职责、状态所有权、数据流、校验分层、权限执行点、错误处理、API 边界、缓存/离线 | 前后端/模块/测试 | 中：避免职责重叠 |
| `docs/architecture/module-boundaries.md` | 扩展/调整 | 保留现有规则；把强制分层改为可选架构模式；增加模块清单链接、公共边界、消费者 | 模块/开发 | 中：需去掉与“技术中立”的冲突 |
| `docs/architecture/data-ownership.md` | 扩展 | 保留现有；增加数据表/权威来源/读写者/保留/敏感级别 | DB/模块/安全 | 低 |
| `docs/architecture/database-design.md` | 新增 | ERD/实体/关系/约束/索引/租户/时间/金额/迁移策略/数据字典 | DB/开发/测试 | 中 |
| `docs/architecture/api-contracts.md` | 新增 | API 约定、端点、请求/响应/错误、认证、分页、版本、幂等、契约测试 | 前后端/测试 | 中 |
| `docs/architecture/deployment.md` | 新增 | 运行拓扑、环境、配置、可观测性、备份、回滚、发布 | 运维/交付 | 中 |
| `docs/architecture/dependency-rules.md` | 保留/微调 | 依赖规则；增加“落实到 lint/构建约束”的检查方式 | 架构/开发 | 低 |

### 2.8 `docs/modules/`

| 路径 | 动作 | 目的/内容 | 消费者/触发 | 风险 |
|---|---|---|---|---|
| `docs/modules/README.md` | 新增 | 模块清单/生命周期/文档规则/验收规则/FR 映射 | 架构/开发/新 AI | 中 |
| `docs/modules/_TEMPLATE.md` | 新增 | 模块开发文档模板（13 项 + 状态/验收/变更/限制） | 每个重要模块 | 中 |
| `docs/modules/MOD-xxx-<name>.md` | 按需新增 | 真实模块文档；不创建虚假业务模块 | 模块开发/验收 | 低：只在真实项目创建 |

### 2.9 `docs/design/` 与 `design/`

| 路径 | 动作 | 目的/内容 | 消费者/触发 | 风险 |
|---|---|---|---|---|
| `docs/design/README.md` | 新增 | 设计系统分层、使用方式、与框架的关系 | UI/前端 | 中 |
| `docs/design/principles.md` | 新增 | 通用设计原则：层级、清晰、一致、反馈、效率、克制、无障碍 | UI/产品/前端 | 中 |
| `docs/design/tokens.md` | 新增 | Token 分层/命名/类别/亮暗主题/主题覆盖 | UI/前端 | 中 |
| `docs/design/layout.md` | 新增 | 应用壳、页面模板、栅格、响应式、密度 | UI/前端 | 中 |
| `docs/design/components.md` | 新增 | 组件注册表 + 分层 + 复用决策 + 生命周期 | 前端/组件开发 | 高：核心复用机制 |
| `docs/design/interactions.md` | 新增 | 状态、表单、表格、弹窗、导航、反馈、键盘 | UI/前端/测试 | 中 |
| `docs/design/accessibility.md` | 新增 | WCAG 2.2 AA 基线、焦点、对比度、标签、减少动效 | UI/前端/测试 | 中 |
| `docs/design/visual-acceptance.md` | 新增 | 视口/主题/状态/截图/检查项/证据 | UI/测试/交付 | 中 |
| `docs/design/components/_TEMPLATE.md` | 新增 | 单组件文档模板（用途/API/状态/示例/测试/变更） | 组件开发 | 中 |
| `design/tokens.json` | 新增 | 跨框架 token 源（primitive/semantic） | 前端/设计工具 | 中：需可解析、可覆盖 |
| `design/tokens.css` | 新增 | CSS 自定义属性参考实现 | Web/Electron/Tauri WebView | 低：参考实现，不是唯一实现 |

### 2.10 `docs/quality/` 与 `docs/checklists/`

| 路径 | 动作 | 目的/内容 | 消费者/触发 | 风险 |
|---|---|---|---|---|
| `docs/quality/quality-gates.md` | 新增 | Light/Standard/Full 门禁矩阵、命令槽位、证据格式、阻断条件 | 所有开发/交付 | 高：核心质量机制 |
| `docs/quality/test-plan.md` | 新增 | 范围、层级、环境、数据、自动化、进入/退出、AI/RAG 评测 | 测试/开发 | 中：合并现有 testing.md |
| `docs/quality/test-cases.md` | 新增（T2/T3） | 用例 ID/FR/模块/前置/步骤/预期/类型/自动化/状态 | 测试/验收 | 中 |
| `docs/quality/tracking.md` | 新增 | 缺陷 BUG-xxx + 技术债 DEBT-xxx 表 | 开发/测试/复盘 | 中 |
| `docs/quality/code-review.md` | 新增 | 审查清单、阻断条件、证据 | 评审/合并 | 中 |
| `docs/quality/ci.md` | 新增 | CI 阶段、必需检查、分支保护、产物、失败处理 | 开发/运维 | 中 |
| `docs/quality/delivery.md` | 新增 | 交付/发布/迁移/回滚/发布后验证/审批 | 交付/运维 | 中：合并现有 release.md / release-readiness.md |
| `docs/checklists/definition-of-ready.md` | 新增 | 任务就绪：需求/验收/模块/设计/门禁/依赖 | 开发前 | 中 |
| `docs/checklists/definition-of-done.md` | 更新 | 引用质量门禁；增加文档/复用/追溯/视觉/安全；不重复定义 | 任务完成 | 中 |
| `docs/checklists/release-readiness.md` | 迁移为指针 | 内容合并到 `docs/quality/delivery.md`；保留短指针或下一版本删除 | 旧链接 | 低 |
| `docs/development/testing.md` | 迁移为指针 | 内容合并到 `docs/quality/test-plan.md` | 旧链接 | 低 |
| `docs/development/release.md` | 迁移为指针 | 内容合并到 `docs/quality/delivery.md` | 旧链接 | 低 |
| `docs/development/setup.md` | 保留/扩展 | 环境、运行时、启动、故障排查；Node 22+ 脚本前提 | 开发者 | 低 |

### 2.11 `docs/decisions/`、安全、领域、模板

| 路径 | 动作 | 目的/内容 | 消费者/触发 | 风险 |
|---|---|---|---|---|
| `docs/decisions/README.md` | 更新 | ADR 索引、状态、命名、何时创建 | 架构/决策 | 低 |
| `docs/decisions/ADR-000-template.md` | 增强 | 增加状态 `frozen`、决策类别、可逆性、影响模块、复审日期、CR 链接 | 架构/决策 | 低 |
| `docs/security/security-baseline.md` | 合并/迁移为指针 | 内容吸收到 `SECURITY.md` + `docs/rules/security.md`；保留短指针或下一版本删除 | 安全/开发 | 中：避免权威重复 |
| `docs/security/threat-model.md` | 扩展 | 资产/信任边界/威胁/控制/剩余风险/负责人/验证 | 安全/架构 | 低 |
| `docs/desktop/*` | 保留/微调 | 桌面分层、本地数据、更新、签名、跨平台 | 桌面项目 | 低 |
| `docs/knowledge/*` | 保留/扩展 | 摄取/索引/检索/引用/权限/评测 | RAG/知识库 | 低 |
| `docs/template/EVOLUTION.md` | 新增 | 改进建议、提升标准、审批、版本、发布、废弃 | 模板维护/复盘 | 中 |
| `docs/examples/WALKTHROUGH.md` | 新增（可选） | Light 档填写示例；严格标注示例，不含虚假业务模块 | 新用户/演示 | 低：需避免被误当真实需求 |

### 2.12 脚本、CI、OpenSpec、配置

| 路径 | 动作 | 目的/内容 | 消费者/触发 | 风险 |
|---|---|---|---|---|
| `scripts/init-project.mjs` | 重写/加固 | `--profile light|standard|full`；幂等/防覆盖；包含 infra；写入版本/档位；移除模板专用文档；不自动 push | 初始化 | 高：数据安全 |
| `scripts/check-template.mjs` | 重写/加固 | `--profile template|project`、`--ci`、`--strict`；必需文件、链接、规则 ID、门禁、版本、密钥、占位符 | CI/交付 | 高：误报/漏报 |
| `scripts/smoke-template.mjs` | 新增 | 临时派生 Light/Standard，验证初始化/检查/门禁占位 | CI/模板维护 | 中 |
| `scripts/README.md` | 更新 | 脚本用途、命令、维护者、限制 | 维护者 | 低 |
| `openspec/config.yaml` | 更新 | 新流程/门禁/PRD/模块/设计/质量规则；中文/英文策略 | OpenSpec 用户 | 中：避免与 AGENTS 冲突 |
| `openspec/specs/*` | 保留（模板） | 模板治理规格；派生项目默认清空/归档；`--keep-template-specs` 可选 | 模板/派生项目 | 中：需明确默认行为 |
| `apps/*`、`services/*`、`packages/*`、`infra/*` 占位 README | 删除候选（需确认） | 17 个空模块 + 4 个分组 README；由 `source-layout.md` + profile 生成替代 | 初始化/架构 | 中：无业务内容，但会改变目录结构 |
| `tests/README.md` | 保留/微调 | 项目测试入口；模板冒烟测试说明 | 开发/测试 | 低 |

### 2.13 删除/归档候选清单（必须单独确认）

| 路径 | 原因 | 替代 | 风险 |
|---|---|---|---|
| `apps/web/README.md` | 空模块占位，技术选型前无意义 | `source-layout.md` + profile | 低 |
| `apps/desktop/README.md` | 同上 | 同上 | 低 |
| `apps/admin/README.md` | 同上 | 同上 | 低 |
| `apps/README.md` | 分组占位 | `source-layout.md` | 低 |
| `services/api/README.md` | 空模块占位 | 同上 | 低 |
| `services/worker/README.md` | 空模块占位 | 同上 | 低 |
| `services/ai/README.md` | 空模块占位 | 同上 | 低 |
| `services/README.md` | 分组占位 | 同上 | 低 |
| `packages/domain/README.md` | 空模块占位；且预设架构 | `module-boundaries.md` + profile | 低 |
| `packages/contracts/README.md` | 同上 | 同上 | 低 |
| `packages/data-access/README.md` | 同上 | 同上 | 低 |
| `packages/ui/README.md` | 空模块占位；改由设计系统/组件注册表说明 | `docs/design/` + `packages/ui`（真实项目创建） | 低 |
| `packages/auth/README.md` | 空模块占位 | 模块/权限文档 | 低 |
| `packages/audit/README.md` | 空模块占位 | 模块/安全文档 | 低 |
| `packages/knowledge/README.md` | 空模块占位 | 知识库文档 | 低 |
| `packages/config/README.md` | 空模块占位 | 配置文档 | 低 |
| `packages/README.md` | 分组占位 | `source-layout.md` | 低 |
| `infra/database/README.md` | 空模块占位；init 未处理 | `database-design.md` + profile | 低 |
| `infra/migrations/README.md` | 同上 | 同上 | 低 |
| `infra/deployment/README.md` | 同上 | `deployment.md` + profile | 低 |
| `infra/README.md` | 分组占位 | 同上 | 低 |
| `新项目创建流程.md` | 与 README/workflow 重复 | `docs/DEVELOPMENT_WORKFLOW.md` + 指针 | 低 |
| `docs/security/security-baseline.md` | 与 SECURITY.md 重复 | SECURITY.md + rules/security.md + 指针 | 中 |
| `docs/checklists/release-readiness.md` | 与 delivery 重复 | quality/delivery.md + 指针 | 低 |
| `docs/development/testing.md` | 与 test-plan 重复 | quality/test-plan.md + 指针 | 低 |
| `docs/development/release.md` | 与 delivery 重复 | quality/delivery.md + 指针 | 低 |
| `.ai/STATUS.md` | 被 PROJECT_STATE 替代 | PROJECT_STATE.md + 指针 | 中 |

**处理原则**：

- 先迁移内容并验证链接，再删除；删除前保留一个提交/标签。
- 用户未确认的删除项一律保留；检查脚本对重复权威给出警告，不自动删除。
- 空模块占位可以先保留但排除出“必需文件”，等确认后再删；不要在同一批里既删又改规则。

---

## 3. 实施批次

### B0：基线与保护（0.5 天）

**目标**：在任何重构前建立可回退基线。

- 确认当前工作区状态；如不是 Git 仓库，建议 `git init` + 基线提交（需确认），或完整备份。
- 记录当前快照、文件数、检查结果。
- 保留阶段 A 新增的 3 份文档。
- 不删除、不重命名任何现有文件。

**验收**：可回退；审计/架构/计划三份文档存在。

### B1：规则与流程（2–3 天）

**目标**：先建立“AI 知道该怎么做、什么时候停”的治理层。

- 重写 `AGENTS.md`；新增 `docs/rules/*`、`docs/ai-tools/TOOL_ADAPTERS.md`。
- 新增 `docs/DEVELOPMENT_WORKFLOW.md`、`docs/project/GATES.md`、`PROJECT_STATE.md`、`docs/checklists/definition-of-ready.md`。
- 扩展 `PROJECT.md`、`CONTRIBUTING.md`、`SECURITY.md`、`.ai/*`。
- 更新 `README.md` 为精简入口；`新项目创建流程.md` 改为指针。
- 更新 `docs/README.md` 为权威位置表/阅读路径。

**验收**：

- `AGENTS.md` 可在 5 分钟内读完；能定位专项规则。
- 16 阶段和 G1/G2/G3 无自相矛盾。
- `PROJECT_STATE.md` 能显示阶段/门禁/任务/质量状态。
- 所有链接指向现有文件；不引用尚未创建的文件（用代码路径描述）。
- 现有 L0–L3、安全、Git 规则没有丢失。

### B2：产品与架构（2–3 天）

**目标**：建立需求、技术选型、架构、数据库、API 事实层。

- 新增 `docs/product/prd.md`、`features.md`、`flows.md`、`pages.md`；扩展 `domain-model.md`、`roles-and-permissions.md`。
- 新增 `docs/architecture/tech-stack.md`、`source-layout.md`、`database-design.md`、`api-contracts.md`、`deployment.md`；扩展 `system-context.md`、`module-boundaries.md`、`data-ownership.md`。
- 增强 `docs/decisions/`；更新 `openspec/config.yaml`。
- `PROJECT.md` 增加真实项目填写位置（仍保持待填写）。

**验收**：

- 从 PRD FR 能定位到模块/架构/数据/API 文档。
- 技术选型模板不预设框架；包含推荐/替代/成本/部署/维护。
- 模块边界不再强制 monorepo；给出可选架构模式。
- 数据库/API/部署模板覆盖租户、时间/金额、迁移、错误、版本、回滚。
- 链接/占位符检查通过（允许项目事实占位）。

### B3：模块与 UI（2–3 天）

**目标**：建立模块事实和可复用 UI 资产。

- 新增 `docs/modules/README.md`、`_TEMPLATE.md`。
- 新增 `docs/design/*`、`design/tokens.json`、`design/tokens.css`。
- 更新 `packages/ui` 的说明（如保留）或由 `source-layout` 指向真实实现位置。
- 模块文档模板覆盖你列的 13 项 + 验收/变更/限制。

**验收**：

- 模块模板能让新 AI 不依赖聊天记录理解模块。
- 设计系统分层清楚：原则/项目主题/框架实现/组件代码不混淆。
- 组件注册表字段完整；复用决策流程可执行。
- Tokens 可被 CSS 使用；不绑定 Vue/React。
- 不创建虚假业务模块；示例只在 `docs/examples/` 或模板说明中。

### B4：质量与交付（2 天）

**目标**：把“完成”变成可检查的门禁。

- 新增 `docs/quality/quality-gates.md`、`test-plan.md`、`test-cases.md`、`tracking.md`、`code-review.md`、`ci.md`、`delivery.md`。
- 更新 `docs/checklists/definition-of-done.md`；合并 `release-readiness.md`、`testing.md`、`release.md` 为指针。
- 新增 `.github/pull_request_template.md`；更新 CI（模板部分）。
- 在 `PROJECT_STATE.md` 增加质量命令/证据表。

**验收**：

- Light/Standard/Full 门禁矩阵可执行；命令槽位清楚。
- G3 前必需门禁不能是“尚未配置”。
- 缺陷/技术债/审查/交付记录有模板。
- 不伪造通过；未配置/不适用有明确写法。
- CI 能在错误时阻断（模板自身先验证）。

### B5：脚本、版本、升级、清理（2 天）

**目标**：让模板可初始化、可检查、可升级、可迭代。

- 重写 `scripts/init-project.mjs`、`scripts/check-template.mjs`；新增 `scripts/smoke-template.mjs`、`template-manifest.json`。
- 更新 `scripts/README.md`、`.github/workflows/template-quality.yml`、`.gitignore`。
- 更新 `VERSION`（2.0.0）、`CHANGELOG.md`、`docs/upgrading-template.md`。
- 新增 `docs/template/EVOLUTION.md`。
- 执行删除/归档候选（仅限已确认项）；空模块占位替换为 profile 生成。
- 更新 `openspec/config.yaml` 和模板规格处理策略。

**验收**：

- `init-project --profile light/standard/full --dry-run` 计划正确；重复执行不覆盖状态。
- `check-template --profile template --ci` 错误阻断；`--strict` 占位符阻断。
- `smoke-template` 在临时目录通过。
- 升级指南不再整体覆盖 `docs/architecture/`；manifest 策略可执行。
- 2.0.0 迁移说明完整。

### B6：验证与交付（1–2 天）

**目标**：按最终验收标准逐项验证并输出报告。

- 运行链接、规则 ID、必需文件、门禁、密钥、占位符检查。
- 运行 smoke（Light/Standard）。
- 验证工具入口（DSH 实际；Claude/Codex 如可用；Trae 静态）。
- 走一遍“新项目 → G1 → G2 → 模块开发 → G3”的最小 walkthrough。
- 输出 `docs/TEMPLATE_ACCEPTANCE.md`。
- 修复阻断项；非阻断项记录遗留/风险。

**验收**：第 6 节验收清单全部有证据或明确遗留。

---

## 4. 阶段 C 验证计划

### 4.1 验证矩阵

| # | 检查 | 方法 | 通过标准 |
|---|---|---|---|
| 1 | 文件完整性 | `check-template --profile template --ci` + 人工核对目标树 | 必需文件存在；无悬空引用 |
| 2 | 链接正确 | 检查脚本遍历 Markdown 本地链接 | 0 失效链接 |
| 3 | 重复内容 | 检索关键标题/规则/表格；人工审查权威位置 | 每个事实只有一个权威；指针不复制正文 |
| 4 | 规则 ID | 脚本校验唯一性 + 索引引用 + 专项文件存在 | 无重复/无孤儿/无缺失 |
| 5 | 总规则入口 | 检查 `AGENTS.md` 是否在根目录、`CLAUDE.md` 是否只导入、工具矩阵是否存在 | 新会话能定位入口 |
| 6 | 专项触发 | 检查每个规则文件的“何时加载”和索引 | 任务类型能映射到规则文件 |
| 7 | 流程可启动 | 临时派生 Light/Standard；填最小事实；走 G1/G2 记录 | 新项目能按流程启动 |
| 8 | 门禁阻断 | 模拟 G2 未通过/质量命令未配置；运行检查 | 检查报错/阻断；不能静默通过 |
| 9 | 工具适配 | DSH 实际；Claude/Codex 可用则验证；Trae 静态核对 | 入口/规则/状态能被读出；未验证项标注 |
| 10 | 示例项目 | `smoke-template` + `docs/examples/WALKTHROUGH.md` | Light 档能完整填写并检查通过 |
| 11 | 质量门禁 | 运行模板自身检查/CI；检查派生项目门禁表 | 错误阻断；证据格式可读 |
| 12 | 升级/迭代 | 模拟 manifest 升级 + 改进建议流程 | 不覆盖项目自有文件；版本/迁移可追溯 |

### 4.2 建议命令

```bash
# 模板结构/链接/规则/密钥（错误阻断）
node scripts/check-template.mjs --profile template --ci

# 模板严格模式（占位符也阻断；发布前）
node scripts/check-template.mjs --profile template --strict

# 派生项目检查
node scripts/check-template.mjs --profile project --ci

# 冒烟：临时派生 Light/Standard
node scripts/smoke-template.mjs

# OpenSpec 固定版本校验（安装后/CI）
npx --yes @fission-ai/openspec@1.6.0 validate --all --strict
```

### 4.3 验收报告

`docs/TEMPLATE_ACCEPTANCE.md` 至少包含：

- 验收日期/版本/环境；
- 逐项检查结果（通过/失败/不适用）；
- 证据（命令、输出、文件链接、截图/记录）；
- 未通过项/遗留风险/负责人；
- 与用户 11 条验收标准的对照；
- 发布建议（可发布/需修复后发布）。

### 4.4 工具验证说明

- **DSH**：本会话已验证项目根 `AGENTS.md` 被加载；阶段 C 再让新会话复述规则入口/G2 状态。
- **Claude Code**：本机有 `claude 2.1.317`；阶段 C 可用非交互方式验证 `CLAUDE.md` 导入（需用户允许调用）。
- **Codex**：本机有 `codex-cli 0.166.0`；阶段 C 可验证根 `AGENTS.md` 加载（需用户允许调用）。
- **Trae**：本机无 CLI/IDE 自动化；只做官方文档与文件静态核对，不声称运行时验证。
- **通用工具**：以 `AGENTS.md` + 手动读取兜底。

---

## 5. 风险与回滚

| 风险 | 影响 | 缓解 | 回滚 |
|---|---|---|---|
| 文档爆炸 | 维护成本高、AI 上下文膨胀 | T1/T2/T3 + profile；每个文件必须有消费者；合并重复 | 删除未使用模板/恢复指针 |
| 规则冲突 | AI 行为不一致 | 单一权威表；规则 ID/索引；检查脚本 | 恢复上一版规则；记录冲突 |
| 破坏派生项目 | 升级覆盖项目决策 | manifest 分层；项目自有文件 never；升级指南 | 备份/标签；恢复项目文件 |
| 初始化数据丢失 | 状态/交接被覆盖 | 幂等；已存在文件拒绝覆盖；`--force` 明确 | 从 Git/备份恢复 |
| CI 误通过 | 质量问题进入仓库 | `--ci` 错误阻断；smoke；测试检查脚本自身 | 修复检查逻辑；补测试 |
| 工具适配夸大 | 换工具后规则不生效 | 只写已验证/官方支持；验证矩阵；待验证标注 | 修正文档/入口 |
| 流程过重 | 小项目放弃使用 | Light 档 + 合并阶段 + T1；不强制所有文档 | 调整档位/裁剪 |
| 用户审批疲劳 | 流程停在审批 | 批次审批；推荐默认值；G1/G2/G3 只保留关键点 | 合并审批/记录授权 |

**回滚策略**：

- B0 建立 Git 标签/备份；每批结束打标签。
- 删除/迁移前保留原文件或指针；不直接 `rm` 未确认文件。
- 失败时回退该批次，不跨批回滚；记录原因。
- 不用 `git push --force` 改写共享历史。

---

## 6. 需要你确认的决策

以下是阶段 B 开始前需要确认的关键选择。每项给出推荐默认值；你可以回复“按推荐执行”，或逐项修改。

| # | 决策 | 推荐 | 备选 | 影响 |
|---|---|---|---|---|
| D1 | 是否采用 16 阶段 + Light/Standard/Full 三档 + G1/G2/G3？ | **是** | 只保留 L0–L3；或只做阶段不做档位 | 决定流程重量和模板结构 |
| D2 | 是否把 `.ai/STATUS.md` 迁移为根目录 `PROJECT_STATE.md`？ | **是**；旧文件保留一个版本指针 | 保留 `.ai/STATUS.md`，只扩展字段 | 影响状态权威位置和工具发现 |
| D3 | 派生项目是否默认清空模板治理规格（`openspec/specs/`）？ | **是**；`--keep-template-specs` 可选 | 默认保留，手动清理 | 影响派生项目规格纯净度 |
| D4 | 是否移除 17 个固定空模块，改为 profile 生成源码布局？ | **是** | 保留空模块，仅完善裁剪 | 影响目录结构和小项目体验 |
| D5 | 是否合并重复文档（README/新项目流程；SECURITY/安全基线；testing/release/release-readiness）？ | **是**，旧文件保留指针一个版本 | 保留双份，只加交叉引用 | 影响单一权威和维护成本 |
| D6 | 是否引入 UI 设计系统 + Tokens + 组件注册表？ | **是**；中性 token，不绑定框架 | 只写原则，不提供 tokens/registry | 影响 UI 一致性和组件复用 |
| D7 | 是否引入 `template-manifest.json` + `smoke-template.mjs` + `--ci/--strict` 检查模式？ | **是** | 只改现有脚本，不做 manifest/smoke | 影响升级安全和 CI 可信度 |
| D8 | 是否允许删除/归档 21 个空模块/分组占位和重复文档（逐项确认）？ | **是**；先迁移/指针，再删除 | 全部保留，仅标记 deprecated | 影响目录整洁和规则权威 |
| D9 | 示例项目采用哪种形式？ | **smoke 脚本 + 一份 Light 档 WALKTHROUGH 文档**；不提交虚假业务代码 | 提交一个真实示例应用；或完全不做示例 | 影响验证成本和“示例项目”验收 |
| D10 | 文档语言/命名策略？ | **正文中文；代码/ID/路径英文；保留现有中文文件名做指针，不强行重命名** | 全英文；或全中文路径 | 影响可读性和链接兼容 |
| D11 | 是否增加根 `package.json` 作为模板工具入口？ | **暂不增加**；文档注明 Node 22+，继续用 `node scripts/...` | 增加 `package.json`（scripts/engines，无依赖） | 影响技术中立观感和命令一致性 |
| D12 | 是否保留现有 `docs/TEMPLATE_*.md` 在派生项目中？ | **模板保留；派生项目初始化时移除** | 保留为项目参考 | 影响项目文档纯净度 |

**如果你没有特别偏好，建议回复：**

```text
按推荐方案执行：D1–D12 全选推荐；允许先迁移/指针、后删除；阶段 B 分批提交，不自动 push。
```

---

## 7. 阶段 B 进入条件

- [ ] 你已阅读 `docs/TEMPLATE_AUDIT.md`、`docs/TEMPLATE_ARCHITECTURE.md`、本计划。
- [ ] 你已确认 D1–D12（至少 D1–D8、D12）。
- [ ] 你同意“先迁移/指针、后删除”，删除清单逐项确认。
- [ ] 你同意 2.0.0 主版本升级和迁移说明。
- [ ] 你同意阶段 B 分批执行、每批结束汇报/验证，不自动 push。
- [ ] 当前工作区有基线（Git 标签/备份）。

## 8. 阶段 C 交付条件

- [ ] 所有必需文件存在；链接 0 失效。
- [ ] 规则 ID 唯一、索引完整、专项触发明确。
- [ ] 16 阶段/G1–G3/冻结/CR 文档一致。
- [ ] Light/Standard 冒烟派生项目通过。
- [ ] 工具入口矩阵有验证记录；未验证项如实标注。
- [ ] 质量门禁可执行；错误可阻断；不伪造通过。
- [ ] `docs/TEMPLATE_ACCEPTANCE.md` 完成，逐项对照 11 条验收标准。
- [ ] 版本/CHANGELOG/升级指南/manifest 同步。
- [ ] 遗留风险和后续计划明确。

---

## 9. 工作量与批次建议

| 批次 | 内容 | 预计 |
|---|---|---|
| B0 | 基线/保护 | 0.5 天 |
| B1 | 规则/流程/状态 | 2–3 天 |
| B2 | 产品/架构 | 2–3 天 |
| B3 | 模块/UI | 2–3 天 |
| B4 | 质量/交付 | 2 天 |
| B5 | 脚本/版本/升级/清理 | 2 天 |
| B6 | 验证/验收 | 1–2 天 |
| 合计 | — | 10–14 个工作日（可按批次压缩） |

实际执行时以“每批可验证”为准，不追求一次改完；任何一批发现规则冲突/范围膨胀，先停下调整设计，不硬推。

---

## 10. 本计划不做的事

- 不在阶段 A/B 修改任何现有文件；阶段 A 只新增本报告/架构/计划。
- 不自动删除、不自动 push、不自动合并项目规则到模板。
- 不替用户选择技术栈或业务方案。
- 不声称未验证的工具/检查已通过。
- 不把“文件数量”当作完成标准；以可执行、可验证、可维护为准。
