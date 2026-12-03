# AI Project Template 架构复杂度与精简评估

> 评估对象：当前模板（`6b2af40`，`1.0.0`）与阶段 A 生成的 [审计报告](TEMPLATE_AUDIT.md)、[目标架构](TEMPLATE_ARCHITECTURE.md)、[重构计划](TEMPLATE_REFACTOR_PLAN.md)
> 评估日期：2026-12-03
> 评估性质：只读分析；不修改、删除、移动任何现有文件；不执行原重构计划。
> 结论先行：**原目标架构方向正确，但默认复杂度偏高。建议从“完整文档集 + 多档位 + 多规则文件”调整为“Core + Extensions + Optional，核心少而明确，专项按需生成”。**

---

## 0. 评估结论摘要

原方案解决了真实问题：缺 PRD、缺模块文档、缺 UI 规范、缺质量门禁、缺人工冻结点、缺跨工具交接。这些能力不能因为“精简”而全部砍掉。

但原方案把“能力完整”直接转化成了“默认文件完整”：

- 新增约 45–55 份文档；
- 8 个专项规则文件 + 1 个规则索引，约 80 条规则；
- 默认 16 阶段，每阶段 8 个说明字段；
- 9 份 UI 设计文档、7 份质量文档 + 检查清单、6 份产品文档、10 份架构文档；
- 3 个用户脚本 + manifest + 冒烟脚本；
- 同时使用 L0–L3、Light/Standard/Full、T1/T2/T3、领域开关、Maintenance 五套分类。

这会让模板本身变成一个需要持续维护的软件项目，而不是“复制即用、按需展开”的工程模板。小项目仍然会被大量默认文件和流程概念拖累。

**建议的精简目标：**

| 维度 | 原目标 | 精简后 |
|---|---|---|
| 核心常驻文档 | ~50 份新增 | 8–10 份 |
| 文档模板 | 分散在各目录 | 5 份统一模板，按需复制 |
| 规则文件 | 8 个专项 + 索引 | AGENTS 核心 12 条 + 4 个扩展规则文件 |
| 规则数量 | ~80 条 | ~45–50 条 |
| 默认流程 | 16 阶段 | 8 个阶段 + 16 步附录 |
| 质量文档 | 7–9 份（含检查清单） | 1 份 `QUALITY.md` + 1 份可选 `TRACKING.md` |
| UI 文档 | 9 份 | 1 份 `DESIGN_SYSTEM.md` + 可选组件文档 |
| 架构文档 | 10 份 | 2–3 份：`ARCHITECTURE.md`、`DATA_API.md`、可选 `DEPLOYMENT.md` |
| 用户脚本 | 3 个 + manifest | 2 个 + manifest，冒烟测试放 `tests/` |
| 项目活跃文档 | 未知，可能 30+ | Light 7–9，Standard 13–15，Full 20–25 |

**文件数量不是唯一目标。** 精简的判断标准是：每份文档有独立信息价值、明确触发条件、明确消费者；每条规则有明确适用条件和检查方式；每个脚本有真实必要性和可测试性。

---

## 1. 当前架构复杂度结论

### 1.1 复杂度评分

| 维度 | 原目标复杂度 | 判断 | 主要原因 |
|---|---|---|---|
| 规则入口 | 中高 | 偏高 | `AGENTS.md` + 8 个专项规则 + 索引 + 多个文档中的重复规则 |
| 文档数量 | 高 | 过高 | 45–55 份新增；产品/架构/设计/质量各自成体系 |
| 流程重量 | 高 | 过高 | 16 阶段 × 8 字段；Light 仍要理解和裁剪 |
| 分类概念 | 高 | 过高 | L0–L3 + Light/Standard/Full + T1/T2/T3 + 领域开关 + Maintenance |
| 脚本数量 | 中 | 可接受但可简化 | init/check/smoke + manifest；init 还要生成文档/裁剪模块 |
| 模板维护 | 高 | 过高 | 每次规则/文档变化要同步索引、模板、脚本、检查项 |
| 小项目体验 | 低 | 不合格 | 默认文档和目录仍然偏多；Light 只是“允许合并”，不是“默认轻” |
| 大项目能力 | 高 | 足够 | 但 Full 的能力不需要成为所有人的默认 |

### 1.2 核心判断

1. **方向正确，默认过重。** 原方案的能力清单没有问题，问题在于所有能力都作为“第一等文档/规则/阶段”存在。
2. **“三档”没有真正减负。** Light 仍然继承了 T1 文档集、16 阶段概念、8 个规则文件、质量文档和门禁字段；只是允许合并，实际使用仍要阅读大量结构。
3. **“按需加载”没有落到文件生成。** 原方案讲按需读取，但初始化仍倾向于预置完整骨架；AI 仍要面对大量空模板。
4. **模板有变成软件项目的风险。** manifest、smoke、规则 ID、检查器、文档生成、profile 裁剪，这些都需要维护；模板越像产品，越容易失去“复制即用”的价值。
5. **但也不能过度精简。** PRD/模块/质量/UI/冻结点这些能力是真实需求；精简的是“默认形态”和“重复载体”，不是删除能力。
6. **现有模板本身也有结构问题。** 17 个空模块占位、README 与 `新项目创建流程.md` 重复、`check-template` 默认错误不阻断、`init-project` 重复执行覆盖状态、升级指南覆盖项目架构决策。精简方案必须同时修复这些既有问题，不能只减少目标架构的文档数量。

### 1.3 复杂度预算建议

给模板设一个硬预算，避免后续再次膨胀：

| 预算项 | 上限 |
|---|---|
| 核心常驻文档（不含模板目录） | 10 |
| 核心治理规则（AGENTS 内） | 12 |
| 扩展规则文件 | 4 |
| 默认流程阶段 | 8 |
| 人工门禁 | 3（Light 可合并为 2） |
| 用户脚本 | 2 |
| 文档模板 | 5 |
| 新项目初始化生成的可选文档 | 0（按需由 AI 生成） |
| 项目活跃文档（Light / Standard / Full） | 7–9 / 13–15 / 20–25 |

超过预算的新增内容，必须说明“替代了哪个现有文件/规则”，否则不进入模板。

---

## 2. 原架构中值得保留的设计

以下设计不建议因为精简而放弃：

| 设计 | 保留理由 | 精简方式 |
|---|---|---|
| `AGENTS.md` 单一规则入口 | 跨 Claude Code、Codex、Trae、DSH 的统一入口，避免多份规则漂移 | 保留，但缩到 100–130 行，只放核心规则和索引 |
| L0–L3 风险分级 | 现有模板最成熟的设计，能避免所有任务走重流程 | 保留，与 8 阶段/3 档配合；不增加新分级 |
| G1/G2/G3 人工门禁 | 解决“AI 擅自改已确认方案”的关键机制 | 保留；Light 合并 G1/G2，Standard/Full 分开 |
| 任务卡 | 让“没读规则、没看门禁、没查复用”变得可见 | 保留，压缩为 8–10 行模板 |
| 先搜索再复用 | 解决组件/服务重复开发 | 保留为 1 条核心规则；专项细节按需加载 |
| 单一权威 | 解决文档重复和漂移 | 保留；用“一个事实一个文件”的短表，不建复杂索引 |
| 项目状态与交接 | 换 AI 工具后能接手 | 合并为一个 `PROJECT_STATE.md`（含最近交接），不再单独维护 STATUS/HANDOFF/GATES 三份 |
| 技术中立 | 不绑定 Vue/React/Python/PostgreSQL | 保留；用 profile + capability flags 表达，不预建源码目录 |
| 质量证据 | 解决“口头完成” | 保留；合并为一份 `QUALITY.md` + 状态表，不拆 8 份文档 |
| 模块文档 | 新 AI 不依赖聊天记录理解模块 | 保留为可选扩展；多模块项目才需要，单模块可写在 `PROJECT.md` |
| UI 设计系统 | 解决 UI 风格和组件复用 | 保留为可选扩展；合并为 1 份 `DESIGN_SYSTEM.md` + 可选 tokens |
| 模板升级安全 | 防止覆盖项目决策 | 保留；manifest 只保留 `replace/merge/never` 三个数组 |
| 工具适配矩阵 | 换工具时知道入口 | 保留，但并入 `AGENTS.md` 的一小节，不单独建文件 |
| OpenSpec | 行为变更的规格载体 | 保留为可选扩展；Light 不强制，Standard/Full 推荐 |

---

## 3. 存在过度设计风险的部分

| 部分 | 过度设计表现 | 风险 | 建议 |
|---|---|---|---|
| 文档总数 | 新增 45–55 份，几乎每个能力一份文档 | 模板维护成本高；AI 上下文膨胀；用户不知道从哪读 | 核心 8–10 份 + 5 份模板；其余按需生成 |
| 规则体系 | 8 个专项文件 + 索引 + ~80 条规则 | 规则重复、触发不清、维护困难 | 核心 12 条 + 4 个扩展文件 + ~45–50 条 |
| 16 阶段 | 默认 16 阶段，每阶段 8 个字段 | 小项目被流程吓退；AI 逐阶段填表，沟通成本高 | 默认 8 阶段；16 步作为 Full 附录 |
| 三档 + 三层 | Light/Standard/Full + T1/T2/T3 + 领域开关 + Maintenance | 概念叠加，用户需要先学分类法 | 只保留 profile + capability flags；T1/T2/T3 取消 |
| 设计系统 | 9 份设计文档 + 组件注册表 + 组件模板 | 小项目没有 UI 也要面对；设计系统维护成本高 | 1 份 `DESIGN_SYSTEM.md`；组件文档可选 |
| 质量体系 | 7 份质量文档 + 检查清单 + CI + 交付 | 小项目被重型质量流程拖累 | 1 份 `QUALITY.md` + 可选 `TRACKING.md`；测试用例可选 |
| 产品文档 | PRD + features + flows + pages + domain + roles 六份 | 信息分散，重复维护 | 1 份 `PRODUCT.md`；复杂项目再拆 |
| 架构文档 | 10 份架构文件 | 小项目写不完；边界重复 | `ARCHITECTURE.md` + `DATA_API.md` + 可选 `DEPLOYMENT.md` |
| 状态/门禁/交接 | `PROJECT_STATE.md` + `GATES.md` + `.ai/HANDOFF.md` 三份 | 权威位置重复；同步成本 | 合并为 `PROJECT_STATE.md`；Full 可拆 GATES |
| 脚本 | init 还负责 profile 骨架、文档生成、模块裁剪 | 脚本复杂、易数据丢失、难测试 | 只做“初始化事实/状态/清理模板文件”；文档由 AI 按模板生成 |
| 规则/文档生成 | 用 profile 生成大量文档 | 组合爆炸；空模板仍然存在 | 不生成可选文档；只保留 5 份模板 |
| 组件资产 | 所有 UI 都要组件注册表/组件文档/组件测试 | 小项目过度治理 | 只有共享组件/多页面复用才建注册表 |
| 模板演进 | 每个派生项目都带 EVOLUTION/审计文档 | 项目文档被模板维护内容污染 | 这些只存在于母模板 |
| CI/质量门禁 | 默认要求 CI、E2E、视觉验收 | 个人工具不需要 | 按 profile/能力启用；Light 只要求本地验证 |

### 3.1 为了“形式完整”而存在的典型文档

以下文档不是没有价值，而是不适合作为默认独立文件；应合并或按需生成：

- `features.md`、`flows.md`、`pages.md`：内容属于 `PRODUCT.md`；页面细节可归 `DESIGN_SYSTEM.md`。
- `system-context.md`、`frontend-backend.md`、`source-layout.md`、`module-boundaries.md`、`data-ownership.md`、`database-design.md`、`api-contracts.md`、`dependency-rules.md`：内容属于 `ARCHITECTURE.md` / `DATA_API.md`。
- `docs/design/` 下的 principles/tokens/layout/components/interactions/accessibility/visual-acceptance：合并为 `DESIGN_SYSTEM.md`。
- `test-plan.md`、`code-review.md`、`ci.md`、`delivery.md`：合并为 `QUALITY.md`；`test-cases.md` 仅在需要时独立。
- `definition-of-ready.md`、`definition-of-done.md`、`release-readiness.md`：合并为 `WORKFLOW.md` 的检查清单。
- `docs/project/GATES.md`：合并进 `PROJECT_STATE.md`；Full 项目可拆分。
- `RULES-INDEX.md`、`TOOL_ADAPTERS.md`：合并进 `AGENTS.md`。
- `.ai/README.md`、`.ai/HANDOFF.md`：默认合并进 `PROJECT_STATE.md`；多 Agent 场景再启用。
- `scripts/README.md`：合并进根 `README.md` 或脚本注释。

**注意**：以上是“评估建议”，不是立即删除。现有文件在实施时必须先迁移内容、保留指针/归档，再经确认删除。

---

## 4. 规则精简建议

### 4.1 规则分层

原方案：8 个专项文件 + 索引，约 80 条规则，核心与专项混杂。

建议：

| 层 | 位置 | 规则数 | 说明 |
|---|---|---:|---|
| 核心治理 | `AGENTS.md` | 12 条（GOV-01–GOV-12） | 所有任务都适用；含规则索引、文档同步、工具入口 |
| 前端/UI/组件 | `docs/rules/frontend-ui.md` | 10–12 条 | 合并 FE/UI/CMP；仅 UI 项目加载 |
| 后端/数据/API | `docs/rules/backend-data.md` | 10–12 条 | 合并 BE/DB/API；仅有后端/数据项目加载 |
| 测试/质量 | `docs/rules/testing-quality.md` | 8 条 | 测试策略、回归、契约、迁移、证据 |
| 安全 | `docs/rules/security.md` | 8 条 | 独立保留，高风险可见性高 |
| 文档 | `AGENTS.md` 的 DOC 规则 | 5 条 | 不再单独建 `documentation.md` |

合计约 45–50 条，比原方案减少约 35–40%。

**合并文件不等于合并 ID**：`FE-xxx`、`UI-xxx`、`CMP-xxx`、`BE-xxx`、`DB-xxx`、`TEST-xxx`、`SEC-xxx` 前缀保留；只是把同一任务类型的规则放进一个文件，按文件内分组索引。这样已有引用/检查不会失效，也不需要重新编号。

### 4.2 核心规则（必须保留）

| ID | 规则 | 检查方式 |
|---|---|---|
| GOV-01 | 任务开始读 `AGENTS.md`、`PROJECT.md`、`PROJECT_STATE.md`、`WORKFLOW.md` | 任务卡“已读” |
| GOV-02 | 按 L0–L3 和 profile 分级，不按文件数升级 | 任务卡 |
| GOV-03 | G1/G2 未通过，不写业务代码 | `PROJECT_STATE` 门禁状态 |
| GOV-04 | 冻结方案变更必须 CR + 人工确认 | 门禁记录/CR |
| GOV-05 | 新增组件/服务/工具前先搜索复用 | 任务卡 + PR |
| GOV-06 | 一个事实只保留一个权威文件 | 文档审查 + 链接检查 |
| GOV-07 | 不为“完整”增加无消费者的文档/规则/脚本 | 模板评审 |
| GOV-08 | 修改前输出任务卡：等级、模块、门禁、复用、验证 | 任务卡 |
| GOV-09 | 代码/配置/接口/UI 变化必须判断文档影响 | 变更清单/PR |
| GOV-10 | 未执行的验证标“不适用/尚未配置”，不得伪称通过 | 验证证据 |
| GOV-11 | 删除/迁移/权限/批量/第三方切换必须人工确认 | 确认记录 |
| GOV-12 | 规则冲突时停止并报告；工具入口以 `AGENTS.md` 为准 | 冲突记录 |

### 4.3 规则组处理建议

| 原规则组 | 处理 | 目标 |
|---|---|---|
| GOV 全局规则（8 条） | 保留并补 4 条（profile、简化、任务卡、文档影响） | `AGENTS.md` 12 条 |
| FE 前端（~10） | 保留 5–6 条；合并 3 条到 UI/组件；删除无触发条件的框架细节 | `frontend-ui.md` |
| UI/UX（~10） | 保留 5 条（层级、状态、响应式、无障碍、文案克制）；合并 3 条到设计系统文档；删除暗色/动效等条件规则 | `frontend-ui.md` + `DESIGN_SYSTEM.md` |
| CMP 组件（~8） | 保留 4 条（复用、分层、注册、测试）；组件示例/废弃流程按需 | `frontend-ui.md` |
| BE 后端（~10） | 保留 6 条（契约、验证、权限、事务/幂等、审计、外部适配） | `backend-data.md` |
| DB 数据库（~10） | 保留 5 条（命名/约束、迁移、租户、时间/金额、索引）；查询性能设为 SHOULD | `backend-data.md` |
| TEST 测试（~10） | 保留 5 条（分层、回归、契约、迁移、证据）；覆盖率/用例模板按需 | `testing-quality.md` |
| SEC 安全（~10） | 保留 6 条（密钥、信任边界、权限、租户、供应链、AI/桌面）；漏洞报告移到 `SECURITY.md` | `security.md` |
| DOC 文档（~10） | 保留 5 条（单一权威、更新矩阵、ADR、链接、变更记录）；语言/术语并入核心 | `AGENTS.md` |
| RULES-INDEX | 合并 | `AGENTS.md` 规则表 |
| TOOL_ADAPTERS | 合并 | `AGENTS.md` 工具入口小节 |

**拆分建议**：默认不再拆分规则文件；只有安全规则保持独立（高风险可见性），以及某个扩展文件超过 15 条且任务类型明显不同时，才按“任务类型”拆，不按 Vue/React/Python 等技术栈拆。技术栈差异应放在项目文档/质量命令中，不进入全局规则。

### 4.4 代表规则处置

> 原方案的规则尚未逐条落盘，下表按规则组给出代表性 ID 的处置；实施时按同一标准逐条确认。`保留` 指进入精简模板；`合并` 指并入其他规则；`按需` 指只在对应能力启用时加载；`删除/降级` 指不进入默认模板，现有文件不立即删除。

| 规则组 | 代表 ID | 处置 | 去向/说明 |
|---|---|---|---|
| 全局治理 | GOV-001–GOV-008 | 保留，补 4 条（profile、简化、任务卡、文档影响） | `AGENTS.md` |
| 前端 | FE-001 复用、FE-002 数据访问、FE-004 状态、FE-005 表单、FE-006 权限、FE-008 无障碍、FE-010 错误上报 | 保留 | `frontend-ui.md` |
| 前端 | FE-003 状态库、FE-007 类型、FE-009 性能 | 降为 SHOULD/按需 | `frontend-ui.md` |
| UI | UI-001 tokens、UI-002 文案克制、UI-004 状态、UI-005 反馈、UI-009 无障碍 | 保留 | `frontend-ui.md` + `DESIGN_SYSTEM.md` |
| UI | UI-003 页面模板、UI-006 导航、UI-007 响应式 | 保留为 SHOULD 或并入设计系统 | `DESIGN_SYSTEM.md` |
| UI | UI-008 暗色模式、UI-010 视觉验收 | 按需 | 仅支持暗色/有 UI 验收时启用 |
| 组件 | CMP-001 生命周期、CMP-002 注册、CMP-004 API 文档、CMP-005 测试、CMP-006 禁止重复 | 保留（注册/测试仅共享组件） | `frontend-ui.md` |
| 组件 | CMP-003 分层、CMP-007 废弃、CMP-008 示例 | 降为 SHOULD/可选 | `frontend-ui.md` |
| 后端 | BE-001 契约、BE-002 验证、BE-003 权限、BE-004 事务、BE-005 审计、BE-006 外部适配、BE-010 不读私有表 | 保留 | `backend-data.md` |
| 后端 | BE-007 日志、BE-008 迁移、BE-009 任务 | 保留；迁移与任务按能力加载 | `backend-data.md` |
| 数据库 | DB-001 设计、DB-002 命名、DB-003 约束、DB-004 迁移、DB-005 破坏性变更、DB-006 租户、DB-008 领域/ORM 边界、DB-010 测试数据 | 保留 | `backend-data.md` |
| 数据库 | DB-007 审计字段、DB-009 查询性能 | 降为 SHOULD/按需 | `backend-data.md` |
| 测试 | TEST-001 计划、TEST-002 不伪造、TEST-003 层级、TEST-004 数据、TEST-005 回归、TEST-006 契约、TEST-007 迁移 | 保留 | `testing-quality.md` |
| 测试 | TEST-008 UI、TEST-009 AI/RAG | 按需 | 有 UI/AI 时启用 |
| 测试 | TEST-010 覆盖率阈值 | 删除全局阈值 | 由项目定义 |
| 安全 | SEC-001 密钥、SEC-002 边界、SEC-003 权限、SEC-004 租户、SEC-005 供应链、SEC-008 数据保留、SEC-009 审计 | 保留 | `security.md` |
| 安全 | SEC-006 桌面、SEC-007 AI/提示注入 | 按需 | 桌面/AI 项目 |
| 安全 | SEC-010 漏洞报告 | 移到政策 | `SECURITY.md` |
| 文档 | DOC-001 单一权威、DOC-002 更新矩阵、DOC-003 ADR、DOC-004 文档更新、DOC-006 链接、DOC-007 占位符、DOC-008 变更记录 | 保留 | `AGENTS.md`（DOC 核心规则） |
| 文档 | DOC-005 状态头 | SHOULD | 活文档使用；模板不必强制 |
| 文档 | DOC-009 模板演进 | 模板专用 | 只在母模板 |
| 文档 | DOC-010 语言/术语 | 合并 | 并入核心风格，不单列 |

### 4.5 建议合并/删除的具体规则

> “删除”指不进入精简模板，不是删除现有文件；实施时仍需确认。

| 规则/内容 | 建议 | 原因 |
|---|---|---|
| 单独的 `docs/rules/database.md` | 合并到 `backend-data.md` | DB 规则只在有数据库时触发；单独文件增加加载成本 |
| 单独的 `docs/rules/ui-ux.md`、`components.md` | 合并到 `frontend-ui.md` | UI/组件同属前端任务；分开容易重复 |
| 单独的 `docs/rules/testing.md` | 合并到 `testing-quality.md` | 测试规则与质量门禁天然一起使用 |
| 单独的 `docs/rules/documentation.md` | 合并到 `AGENTS.md` 的 DOC 规则 | 文档规则所有任务都适用，不必二次加载 |
| `RULES-INDEX.md` | 合并到 `AGENTS.md` | 索引与入口分离会增加一层跳转 |
| `TOOL_ADAPTERS.md` | 合并到 `AGENTS.md` | 工具入口是入口的一部分，不需要独立文档 |
| UI 暗色模式规则 | 设为条件规则 | 不支持暗色的项目不应被要求 |
| 组件示例必须可运行 | 设为 SHOULD | 小项目组件可能没有独立示例 |
| 测试覆盖率统一目标 | 删除全局阈值 | 不同项目/模块差异大；由项目定义 |
| DB 查询必须 EXPLAIN | 改为 SHOULD（热点查询） | 小项目/简单查询不需要 |
| 漏洞报告流程规则 | 移到 `SECURITY.md` | 属于安全政策，不是日常编码规则 |
| 文档语言/术语规则 | 并入核心 | 单独一条规则价值低 |
| 桌面/RAG/多租户规则 | 按能力加载 | 非桌面/非 RAG/单租户项目不需要 |

### 4.6 规则触发判定

一条规则进入模板前，必须同时满足：

1. 至少适用于两类项目，或属于高风险不可协商项；
2. 有明确触发条件（任务类型/能力开关/阶段）；
3. 有可执行的检查方式（任务卡、脚本、评审、证据）；
4. 违反会造成真实后果（错误、数据丢失、安全问题、返工）；
5. 不能由另一条更通用的规则覆盖。

不满足的规则：合并、降为 SHOULD、或放到可选扩展。

### 4.7 规则可理解性、依赖与触发检查

| 检查项 | 精简后做法 | 反例（原方案风险） |
|---|---|---|
| 一条要求需要读几个文件 | 核心要求只在 `AGENTS.md`；专项细节在 1 个扩展文件 | “先搜索再复用”同时出现在 AGENTS、components、design、DoD |
| 核心与专项混杂 | AGENTS 只放 12 条核心；FE/BE/DB/UI/TEST/SEC 细节在扩展 | AGENTS 同时写架构、ERP、桌面、知识库、Git、验证 |
| 不同项目被迫遵守 | 用 capability flags 控制加载；无 UI 不读 UI 规则 | 所有项目都读 UI/DB/桌面/RAG 规则 |
| 规则依赖/循环 | `AGENTS.md` → 4 个扩展文件；扩展文件只引用核心，不互相引用 | 规则索引 → 8 文件 → 设计/质量文档 → 又回规则 |
| 规则无法触发 | 每条规则标注触发条件；无触发条件的规则不进入模板 | “组件示例必须可运行”对无组件项目无效 |
| 重复定义 | 一个事实一个权威；其他位置只链接 | 安全基线在 SECURITY、rules/security、threat-model 三处 |
| 规则数量 | ~45–50 条；超过预算需说明替代了哪条 | ~80 条，且没有删除机制 |

具体例子：

- “先搜索再复用”：只在 `AGENTS.md` 的 GOV-05 定义；前端/组件扩展只说明“查注册表”的检查方式，不重复原则。
- “权限”：只在 `security.md` 的 SEC-003 定义；UI/后端文档引用，不重复“服务端授权”长文。
- “文档同步”：只在 `AGENTS.md` 的 GOV-09 定义；不再单独建 `documentation.md`。
- “质量门禁”：只在 `QUALITY.md` 定义具体命令/证据；规则只说“按 QUALITY.md 执行”，不复制门禁表。

---

## 5. 文档精简建议

### 5.1 分类定义

| 分类 | 含义 |
|---|---|
| A. 所有项目必须存在 | 没有它就无法安全启动/交接/验收 |
| B. Standard / Full 需要 | 有产品/架构/质量/团队协作时需要 |
| C. 根据技术栈/能力生成 | 有 UI/DB/API/部署/CI 才需要 |
| D. 特定场景才需要 | 桌面、RAG、AI、多租户、多 Agent、复杂组件 |
| E. 不建议独立创建 | 内容应合并到其他权威文件，或只存在于母模板 |

对每份文档用 7 个问题判定：

1. 是否有独立的信息价值（不能只靠阅读代码/其他文档得到）？
2. 是否与其他文档重复（同一事实是否已有权威位置）？
3. 是否有明确使用场景/触发条件？
4. 是否应该由初始化脚本生成？（答案通常应是“否”，改为按需生成）
5. 是否应该根据项目类型/能力生成？
6. 是否可以合并到其他文档而不损失清晰度？
7. 是否应该作为可选文档？

只有“独立价值 + 明确触发 + 不重复”三者都成立，才保留独立文件。

### 5.2 文件级建议

#### A. 核心常驻

| 文档/文件 | 建议 | 说明 |
|---|---|---|
| `AGENTS.md` | 保留/重写 | 12 条核心规则 + 扩展规则索引 + 工具入口；100–130 行 |
| `CLAUDE.md` | 保留 | 只导入 `AGENTS.md` |
| `README.md` | 保留/精简 | 人类快速开始；不复制流程正文 |
| `PROJECT.md` | 保留/扩展 | 项目事实 + profile + capability flags + 产品/架构摘要（Light 用） |
| `PROJECT_STATE.md` | 新增并合并 | 当前阶段、G1/G2/G3、冻结决策、任务、阻塞、质量命令、最近交接 |
| `docs/README.md` | 新增 | 文档激活矩阵 + 阅读路径 + 权威位置 |
| `docs/WORKFLOW.md` | 新增 | 8 阶段 + 16 步附录 + G1/G2/G3 + CR + DoR/DoD |
| `SECURITY.md` | 保留/精简 | 最小安全政策；无数据/无认证项目可只保留密钥与依赖规则 |
| `docs/decisions/ADR-000-template.md` | 保留 | 一个 ADR 模板；不再单独建 ADR 索引文件 |
| `docs/_templates/` | 新增 | 5 份模板：PRODUCT、ARCHITECTURE、DESIGN_SYSTEM、QUALITY、MODULE；不是活跃文档 |
| `scripts/init-project.mjs`、`scripts/check-template.mjs`、`template-manifest.json` | 保留/简化 | 工具，不是文档；见第 7 节 |
| `CHANGELOG.md`、`VERSION` | 模板仓库保留 | 派生项目可选；项目版本可用 Git tag/发布说明 |

#### B. Standard / Full

| 文档 | 建议 | 说明 |
|---|---|---|
| `docs/PRODUCT.md` | 合并新建 | PRD + 功能清单 + 业务流程 + 页面规划 + 角色/领域摘要；Light 可只写 `PROJECT.md` 的产品摘要 |
| `docs/DOMAIN.md` | B（复杂领域才建） | 默认合并进 `PRODUCT.md`；领域复杂、术语多、多团队时独立 |
| `docs/ROLES.md` | B（认证/多角色才建） | 默认合并进 `PRODUCT.md`；复杂权限/多租户时独立 |
| `docs/ARCHITECTURE.md` | 合并新建 | 技术选型 + 系统边界 + 前后端职责 + 模块边界 + 数据所有权 + 依赖规则；Full 可拆分 |
| `docs/DATA_API.md` | 按需新建 | 数据库设计 + API 契约；没有 DB/API 不建 |
| `docs/QUALITY.md` | 合并新建 | 质量门禁 + 测试计划 + 代码审查 + CI + 交付/回滚；Light 用 `WORKFLOW.md` 的轻量检查清单 |
| `docs/DESIGN_SYSTEM.md` | 按需新建 | 设计原则 + tokens + 布局 + 组件注册表 + 交互 + 无障碍 + 视觉验收；无 UI 不建 |
| `docs/MODULES.md` | 按需新建 | 模块清单 + 边界 + 验收；单模块项目可只写在 `PROJECT.md` |
| `docs/modules/MOD-xxx.md` | 按需新建 | 只有独立契约/独立验收的模块才建；小模块合并到 `MODULES.md` |
| `docs/TRACKING.md` | 按需新建 | 缺陷 + 技术债；没有持续缺陷/债可不建 |
| `docs/DEPLOYMENT.md` | 按需新建 | 部署/环境/可观测性/回滚；本地工具不建 |
| `CONTRIBUTING.md` | 可选 | 团队协作时保留；个人项目把评审/提交规则放 `AGENTS.md` |
| `docs/project/GATES.md` | B（仅 Full 可选） | 默认并入 `PROJECT_STATE.md`；Full 项目审计量大时可拆分 |

#### C. 根据技术栈/能力生成

| 文档/资产 | 触发 | 说明 |
|---|---|---|
| `docs/DATA_API.md` | 有数据库或 API | 结构/契约/迁移/错误/权限 |
| `docs/DESIGN_SYSTEM.md` | 有 UI | 无 UI 不建 |
| `design/tokens.json`、`design/tokens.css` | 有 UI 且需要 token 化 | 否则设计规范可只写在 `DESIGN_SYSTEM.md` |
| `docs/DEPLOYMENT.md` | 需要部署/发布 | 本地脚本不需要 |
| `.github/workflows/project-quality.yml` 或等价 CI | 团队/发布 | 个人工具可只本地验证 |
| `docs/development/setup.md` | 有本地环境/依赖服务 | 简单工具可写在 `README` |
| `docs/quality/test-cases.md` | 需要手工/验收用例 | 单元测试在代码中；用例模板可选 |
| `docs/rules/*.md` | 任务类型/能力启用 | 不启用不加载 |
| `docs/rules/security.md` | 认证/敏感数据/AI/桌面/多租户 | 独立安全规则，高风险可见性高；无安全场景可只保留 AGENTS 核心安全规则 |

#### D. 特定场景

| 文档 | 场景 | 说明 |
|---|---|---|
| `docs/DESKTOP.md` | Windows/桌面软件 | 合并原 desktop-boundaries + local-data-and-updates |
| `docs/KNOWLEDGE.md` | RAG/知识库/Agent | 合并摄取/检索/引用；含评测要求 |
| `docs/THREAT_MODEL.md` | 认证/多租户/敏感数据/企业 | 资产、信任边界、威胁、控制、剩余风险 |
| `docs/design/components/<CMP>.md` | 共享基础/复合组件 | 组件注册表仍可放在 `DESIGN_SYSTEM.md`；单组件文档可选 |
| `docs/quality/test-cases.md` | 复杂验收/人工测试 | 不强制小项目 |
| `docs/examples/WALKTHROUGH.md` | 模板演示 | 只存在于母模板；派生项目不生成 |
| `.ai/HANDOFF.md` | 多 Agent/多人接手 | 默认合并到 `PROJECT_STATE.md`；需要时再拆 |
| `openspec/changes/` | 行为变更/复杂项目 | Light 不强制；Standard/Full 推荐 |
| 组件视觉回归/性能/安全专项 | 高风险/UI 复杂/企业 | 作为 `QUALITY.md` 的扩展检查，不单独建文档 |

#### E. 不建议独立创建（合并/模板专用）

| 目标文档 | 建议 | 合并到 |
|---|---|---|
| `docs/product/features.md`、`flows.md`、`pages.md` | 不单独创建 | `docs/PRODUCT.md`（页面细节可归 `DESIGN_SYSTEM.md`） |
| `docs/architecture/system-context.md`、`frontend-backend.md`、`source-layout.md`、`module-boundaries.md`、`data-ownership.md`、`database-design.md`、`api-contracts.md`、`dependency-rules.md` | 不单独创建 | `ARCHITECTURE.md` + `DATA_API.md`；API 契约可用 OpenAPI 文件 |
| `docs/design/README.md`、`principles.md`、`tokens.md`、`layout.md`、`components.md`、`interactions.md`、`accessibility.md`、`visual-acceptance.md` | 合并 | `docs/DESIGN_SYSTEM.md`；组件文档可选 |
| `docs/design/components/_TEMPLATE.md` | 合并 | `docs/_templates/DESIGN_SYSTEM.md` 的组件章节或单独模板 |
| `docs/quality/test-plan.md`、`code-review.md`、`ci.md`、`delivery.md` | 合并 | `docs/QUALITY.md` |
| `docs/quality/quality-gates.md` | 合并 | `docs/QUALITY.md` |
| `docs/checklists/definition-of-ready.md`、`definition-of-done.md`、`release-readiness.md` | 合并 | `docs/WORKFLOW.md` 的检查清单 |
| `docs/project/GATES.md` | 合并 | `PROJECT_STATE.md`；Full 可拆 |
| `docs/rules/RULES-INDEX.md` | 合并 | `AGENTS.md` 的规则表 |
| `docs/rules/frontend.md`、`ui-ux.md`、`components.md` | 合并 | `docs/rules/frontend-ui.md` |
| `docs/rules/backend.md`、`database.md` | 合并 | `docs/rules/backend-data.md` |
| `docs/rules/testing.md` | 合并 | `docs/rules/testing-quality.md` |
| `docs/decisions/README.md` | 合并 | `docs/README.md` 的 ADR 索引；只保留 ADR 模板 |
| `docs/ai-tools/TOOL_ADAPTERS.md` | 合并 | `AGENTS.md` 工具入口小节 |
| `.ai/README.md` | 合并 | `docs/README.md` / `AGENTS.md` |
| `.ai/HANDOFF.md` | 默认合并 | `PROJECT_STATE.md` 的“最近交接”；多 Agent 可选 |
| `scripts/README.md` | 合并 | 根 `README.md` 或脚本头注释 |
| `docs/template/EVOLUTION.md` | 模板专用 | 不在派生项目创建 |
| `docs/TEMPLATE_AUDIT.md`、`TEMPLATE_ARCHITECTURE.md`、`TEMPLATE_REFACTOR_PLAN.md`、`TEMPLATE_ACCEPTANCE.md` | 模板专用 | 派生项目初始化时移除 |
| `docs/examples/WALKTHROUGH.md` | 模板专用/可选 | 派生项目不生成 |
| `.agents/skills/README.md` | 可选 | 多 Agent/共享技能时再启用 |

### 5.3 文档按需生成机制

不要用脚本生成所有文档。规则：

1. `PROJECT.md` 记录：
   - `profile: light | standard | full`
   - `capabilities: [ui, api, db, desktop, rag, ai, multi_tenant, team]`
2. `docs/README.md` 提供“触发 → 生成 → 模板”矩阵（见下）。
3. AI 在任务开始时读取 flags；只有触发条件成立，才从 `docs/_templates/` 复制/生成对应文档。
4. `check-template --project` 只检查“核心 + 已启用能力对应的文档”，不要求未启用文档存在。
5. 合并文档必须保留清晰章节和 ID；不能因为合并而变成大杂烩。
6. 文档一旦生成，成为权威；其他文档只链接，不复制。

| 触发条件 | 生成文档 | 模板 |
|---|---|---|
| 所有项目 | `PROJECT.md`、`PROJECT_STATE.md`、`docs/WORKFLOW.md`、`docs/README.md` | 内置/模板 |
| 有产品或需求工作 | `docs/PRODUCT.md`（Light 可只写 `PROJECT.md` 摘要） | `_templates/PRODUCT.md` |
| 有技术选型/架构 | `docs/ARCHITECTURE.md`（Light 可只写 `PROJECT.md` 摘要） | `_templates/ARCHITECTURE.md` |
| 有 DB/API | `docs/DATA_API.md` | `_templates/ARCHITECTURE.md` 的数据/API 章节或单独模板 |
| 有 UI | `docs/DESIGN_SYSTEM.md`；需要 token 时生成 `design/tokens.*` | `_templates/DESIGN_SYSTEM.md` |
| 有质量/发布 | `docs/QUALITY.md`；需要缺陷/债时 `docs/TRACKING.md` | `_templates/QUALITY.md` |
| 多模块 | `docs/MODULES.md` + 必要模块文档 | `_templates/MODULE.md` |
| 桌面 | `docs/DESKTOP.md` | `_templates/ARCHITECTURE.md` 桌面章节 |
| RAG/AI | `docs/KNOWLEDGE.md` | `_templates/ARCHITECTURE.md` 知识库章节 |
| 安全敏感 | `docs/THREAT_MODEL.md` | `_templates/QUALITY.md` 安全章节 |
| 多 Agent | `.ai/HANDOFF.md` 或使用 `PROJECT_STATE` 交接章节 | 内置 |
| 行为变更/复杂项目 | `openspec/changes/` | OpenSpec CLI/模板 |
| 团队/发布 | CI 配置、`CONTRIBUTING.md` | 项目实际栈 |

**禁止**：

- 初始化时生成全部可选文档；
- 用脚本维护“profile × 文档”的组合；
- 生成空文档后长期保留“待填写”；
- 同一事实在 `PRODUCT.md` 和 `PRD.md` 两份文件重复。

### 5.4 现有模板文档的迁移建议

| 现有文件/目录 | 建议 | 目标/说明 |
|---|---|---|
| `README.md` + `新项目创建流程.md` | 合并 | `README.md` 保留快速开始；流程正文进 `docs/WORKFLOW.md`；旧文件保留短指针 |
| `SECURITY.md` + `docs/security/security-baseline.md` | 合并 | `SECURITY.md` 政策 + `docs/rules/security.md` 工程规则；旧基线保留指针 |
| `docs/development/testing.md` | 合并 | `docs/QUALITY.md` 的测试章节；旧文件指针 |
| `docs/development/release.md` | 合并 | `docs/QUALITY.md` 的交付章节；旧文件指针 |
| `docs/checklists/release-readiness.md` | 合并 | `docs/WORKFLOW.md` 的发布检查；旧文件指针 |
| `.ai/STATUS.md` | 迁移 | `PROJECT_STATE.md`；旧文件指针一个版本 |
| `.ai/HANDOFF.md` | 默认合并 | `PROJECT_STATE.md` 的“最近交接”；多 Agent 再独立 |
| `.ai/README.md` | 合并 | `docs/README.md`/`AGENTS.md`；不再独立 |
| `docs/product/domain-model.md`、`roles-and-permissions.md` | 默认合并/复杂项目保留 | `docs/PRODUCT.md`；复杂领域/权限可独立 |
| `docs/architecture/system-context.md`、`module-boundaries.md`、`data-ownership.md`、`dependency-rules.md` | 合并 | `docs/ARCHITECTURE.md`；旧文件指针 |
| `docs/data/database-conventions.md`、`migration-policy.md` | 合并 | `docs/DATA_API.md` 的数据章节；旧文件指针 |
| `docs/design/`（目标架构新建的 9 份） | 合并 | 1 份 `docs/DESIGN_SYSTEM.md`；组件文档可选 |
| `docs/quality/`（目标架构新建的 8 份） | 合并 | `docs/QUALITY.md` + 可选 `docs/TRACKING.md` |
| `docs/desktop/*` | 合并 | 1 份 `docs/DESKTOP.md`（桌面项目） |
| `docs/knowledge/*` | 合并 | 1 份 `docs/KNOWLEDGE.md`（RAG/AI 项目） |
| 17 个空模块 README + 4 个分组 README | 删除候选 | 由 `PROJECT.md` 模块表 + 按需源码布局替代；需确认 |
| `openspec/specs/` 模板治理规格 | 默认清空/归档 | 派生项目不继承模板规格；模板仓库保留 |
| `scripts/init-project.mjs`、`check-template.mjs` | 加固 | 见第 7 节；不新增文档生成脚本 |

**原则**：迁移期用短指针保持旧链接可用；内容迁移并验证后再删除。所有删除/归档仍需逐项确认。

---

## 6. 流程精简建议

### 6.1 默认 8 阶段

把 16 阶段收束为 8 个默认阶段，16 阶段作为 Full 的详细附录保留能力：

| # | 阶段 | 目标 | 主要输出 | 门禁 |
|---|---|---|---|---|
| 1 | Frame 立项 | 初始化、目标、约束、成功标准、profile | `PROJECT.md`、`PROJECT_STATE.md` | — |
| 2 | Define 定义 | 需求/PRD/可行性 | `PRODUCT.md`（Light 为 `PROJECT.md` 摘要） | **G1** |
| 3 | Decide 决策 | 技术/架构/UI/DB/API/模块 | `ARCHITECTURE.md`、`DATA_API.md`、`DESIGN_SYSTEM.md` | **G2** |
| 4 | Plan 计划 | 任务拆解、基础工程、质量命令 | 任务清单、工程骨架 | — |
| 5 | Build 开发 | 模块实现、测试、文档 | 代码、测试、模块文档 | — |
| 6 | Verify 验证 | 测试、验收、缺陷修复 | 验证证据、验收记录 | — |
| 7 | Deliver 交付 | 发布、迁移、回滚、交接 | 交付记录、发布说明 | **G3** |
| 8 | Learn 复盘 | 技术债、改进建议 | 复盘记录、`TRACKING` | — |

16 阶段与 8 阶段的映射：

| 16 阶段 | 8 阶段 |
|---|---|
| 1 项目初始化 | 1 Frame |
| 2 需求分析、3 PRD、4 可行性 | 2 Define |
| 5 技术选型、6 架构、7 UI、8 DB、9 API、10 模块 | 3 Decide |
| 11 任务拆解、12 基础工程 | 4 Plan |
| 13 模块开发 | 5 Build |
| 14 测试与验收 | 6 Verify |
| 15 部署与交付 | 7 Deliver |
| 16 复盘 | 8 Learn |

**保留完整能力**：Full 项目在 `WORKFLOW.md` 附录中逐项检查 16 步；Standard 只按 8 阶段执行；Light 合并阶段但不跳过 G1/G2/G3 记录。

### 6.2 Light

**适用**：个人工具、小型桌面软件、简单自动化、单页工具、无多租户/无复杂权限。

| 维度 | 要求 |
|---|---|
| 必须阶段 | Frame + Define（合并为一页 Brief）→ Decide（一页技术/设计说明）→ Plan（简短任务清单）→ Build → Verify → Deliver |
| 可合并 | Frame+Define 合并；Decide+Plan 可合并；Verify+Deliver 可分可合；Learn 可选 |
| 必须文档 | `AGENTS.md`、`CLAUDE.md`、`README.md`、`PROJECT.md`（含产品/架构 Brief）、`PROJECT_STATE.md`、`docs/README.md`、`docs/WORKFLOW.md`；`SECURITY.md` 最小版 |
| 可选文档 | `ADR`（重大决策）、`DESIGN_SYSTEM.md`（有 UI）、`DATA_API.md`（有 DB/API）、`TRACKING.md`（有缺陷/债） |
| 必须质量检查 | 运行/构建、lint/format（如已配置）、核心单元测试、手动快乐路径、密钥扫描、文档链接检查 |
| 可不做 | CI、E2E、视觉回归、完整测试用例、威胁模型、OpenSpec、多 Agent |
| G1/G2/G3 | **G1+G2 合并为“范围与设计冻结”**，一次人工确认；G3 交付验收单独记录 |
| 活跃文档量 | 7–9 份 |

**关键**：Light 不是“没有需求和设计”，而是“用一页 Brief 代替完整 PRD/架构文档”；冻结仍然存在。

### 6.3 Standard

**适用**：常规 Web 应用、内部管理系统、常规业务软件、单应用 + API/DB。

| 维度 | 要求 |
|---|---|
| 必须阶段 | 8 阶段全部执行；Plan 可与 Decide 部分合并 |
| 必须文档 | 核心 8–9 份 + `docs/PRODUCT.md`、`docs/ARCHITECTURE.md`、`docs/QUALITY.md`；有 DB/API 加 `DATA_API.md`；有 UI 加 `DESIGN_SYSTEM.md`；多模块加 `MODULES.md`；团队加 `CONTRIBUTING.md` |
| 可选文档 | `ADR`、`TRACKING.md`、`DEPLOYMENT.md`、`THREAT_MODEL.md`（安全敏感时） |
| 必须质量检查 | build/typecheck、lint、单元、集成、关键 E2E、依赖/密钥扫描、文档检查；CI 推荐 |
| 可合并 | 产品功能/流程/页面在 `PRODUCT.md`；架构/模块/数据在 `ARCHITECTURE.md`；质量计划/审查/CI/交付在 `QUALITY.md` |
| G1/G2/G3 | **三个独立门禁**，记录在 `PROJECT_STATE.md` |
| 活跃文档量 | 13–15 份 |

### 6.4 Full

**适用**：复杂 ERP、企业级系统、多模块 AI 产品、桌面 + 服务端、多租户、RAG/Agent。

| 维度 | 要求 |
|---|---|
| 必须阶段 | 8 阶段 + 16 步附录逐项检查；不得合并关键阶段 |
| 必须文档 | Standard 全部 + 拆分 `PRODUCT`（PRD/功能/流程/页面/角色/领域）、拆分 `ARCHITECTURE`（技术/系统/前后端/模块/数据）、`DATA_API`、`DESIGN_SYSTEM`、`QUALITY`、`MODULES` + 模块文档、`THREAT_MODEL`、`DEPLOYMENT`、测试用例/视觉验收（按需） |
| 可选文档 | 组件文档、性能/安全专项、多 Agent 交接、OpenSpec 归档 |
| 必须质量检查 | build/typecheck、lint、单元、集成、契约、E2E、迁移/回滚、安全/依赖、UI 视觉/无障碍、性能（按 NFR）、文档检查；CI 必需 |
| 门禁 | G1、G2、G3 独立；CR 记录；必要时拆分 `GATES.md` |
| 活跃文档量 | 20–25 份 |

### 6.5 G1/G2/G3 适用规则

| 模式 | G1 需求冻结 | G2 技术/UI 冻结 | G3 交付验收 |
|---|---|---|---|
| Light | 与 G2 合并为“范围与设计冻结”，一页 Brief + 一页技术/设计说明；人工确认 | 同 G1 | 单独记录；交付前人工确认 |
| Standard | 独立；PRD/Brief 冻结 | 独立；架构/UI/DB/API/模块冻结 | 独立；质量证据 + 交付确认 |
| Full | 独立；PRD + 可行性 | 独立；架构/UI/数据/API/模块 + 风险 | 独立；全量证据 + 发布/回滚确认 |
| Maintenance | 已冻结，不重复 | 已冻结，不重复 | 每次发布/交付按需 |

**AI 不能自批**：AI 可以准备门禁材料、填写草稿；`passed` 必须由人类确认。

---

## 7. 脚本精简建议

### 7.1 脚本审查

| 脚本 | 必要性 | 原方案问题 | 建议 |
|---|---|---|---|
| `scripts/init-project.mjs` | 必要 | profile/模块裁剪/文档生成/状态重置，复杂且可能覆盖数据 | 简化为“填事实、建状态、清模板文件”；不生成文档、不裁剪模块 |
| `scripts/check-template.mjs` | 必要 | 需检查 50 份文档/规则/门禁，逻辑过重；现有默认错误不阻断 | 只检查核心 + 已启用能力；错误默认阻断；`--strict` 才查占位符 |
| `scripts/smoke-template.mjs` | 有价值，但不必是用户脚本 | 第三个用户脚本；容易变成维护负担 | 移到 `tests/template/smoke.mjs`，CI 运行；不作为用户命令 |
| `template-manifest.json` | 有价值 | 复杂 schema/规则匹配 | 只保留 `replace/merge/never` 三个数组 + version |
| 文档生成脚本 | 不必要 | profile × 文档组合爆炸；空模板仍然存在 | 不建；AI 按 `docs/README.md` 和 5 份模板生成 |
| 模块裁剪脚本 | 不必要 | 先建 17 个空目录再裁剪，逻辑复杂 | 不建空目录；按需创建 |
| `scripts/README.md` | 不必要 | 与根 README/脚本注释重复 | 合并到根 `README.md` 或脚本头注释 |

### 7.2 `init-project.mjs` 精简设计

只做 5 件事：

1. 校验当前目录是模板副本（`AGENTS.md`/`PROJECT.md`/`VERSION` 等标记）。
2. 写入 `PROJECT.md`：项目名、模板版本、profile、capabilities。
3. 从模板生成 `PROJECT_STATE.md`（不覆盖已存在文件，除非 `--force`）。
4. 删除/移动模板专用文件（`docs/TEMPLATE_*`、模板 specs、示例）；不删除项目事实。
5. 可选 `git init`（显式 `--git-init`）；不自动 commit/push。

命令建议：

```bash
node scripts/init-project.mjs --name my-app --profile light --with ui,db
node scripts/init-project.mjs --name my-app --profile standard --with api,db,ui
node scripts/init-project.mjs --name my-app --profile full --with api,db,ui,desktop,rag
```

不做：

- 不交互式选择十几个模块；
- 不生成 PRODUCT/ARCHITECTURE/DESIGN/QUALITY 文档；
- 不预建 `apps/services/packages/infra`；
- 不重置已存在的状态/交接；
- 不自动 push。

预计 120–160 行。

### 7.3 `check-template.mjs` 精简设计

模式：

```bash
node scripts/check-template.mjs --template --ci
node scripts/check-template.mjs --project --ci
node scripts/check-template.mjs --project --strict
```

检查：

- 核心文件存在：`AGENTS.md`、`PROJECT.md`、`PROJECT_STATE.md`、`docs/README.md`、`docs/WORKFLOW.md`。
- 链接有效；密钥模式；规则 ID 唯一（仅 4 个规则文件 + AGENTS）。
- 根据 `PROJECT.md` 的 capabilities 检查对应文档：
  - ui → `docs/DESIGN_SYSTEM.md`
  - api/db → `docs/DATA_API.md`
  - module 数 >1 → `docs/MODULES.md`
  - standard/full → `docs/PRODUCT.md`、`docs/ARCHITECTURE.md`、`docs/QUALITY.md`
- 门禁/质量命令字段存在（不验证真实性）。
- 模板版本字段存在。
- `--strict` 才检查占位符；`--ci` 只检查错误。
- 不默认调用 OpenSpec；可加 `--openspec` 显式执行。

退出码：

- 有错误：始终非零；
- 仅警告/占位符：`--strict` 非零，否则零；
- 未配置 OpenSpec：警告，不阻断。

预计 180–220 行。

### 7.4 测试与可靠性

必须有最小测试（Node 内置 `node --test`，零依赖）：

| 测试 | 期望 |
|---|---|
| `init --dry-run` | 不写文件，输出计划 |
| `init` 在已有 `PROJECT_STATE.md` 上运行 | 拒绝覆盖，提示 `--force` |
| `init` 后 `PROJECT.md` | 含版本/profile/flags |
| `check` 遇到失效链接 | 退出码非零 |
| `check` 遇到假密钥 | 退出码非零 |
| `check --strict` 遇到占位符 | 退出码非零 |
| `check --ci` 遇到占位符 | 退出码零（模板自身） |
| `smoke` Light/Standard | 临时项目通过核心检查 |

### 7.5 过度自动化红线

不要做：

- 自动生成全部文档；
- 自动选择技术栈；
- 自动执行迁移/发布/全局安装；
- 自动 push/commit；
- 自动批准门禁；
- 用脚本“修复”文档内容；
- 为了检查而引入第三方依赖/构建链。

---

## 8. Core / Extensions / Optional 目标架构

### 8.1 结构

```text
Core（所有项目，约 10 份）
├─ AGENTS.md                     # 12 条核心规则 + 扩展索引 + 工具入口
├─ CLAUDE.md                     # 只导入 AGENTS.md
├─ README.md                     # 人类快速开始
├─ PROJECT.md                    # 事实 + profile + capability flags
├─ PROJECT_STATE.md              # 阶段/门禁/任务/质量/最近交接（合并 GATES/HANDOFF）
├─ SECURITY.md                   # 最小安全政策
├─ docs/
│  ├─ README.md                  # 文档激活矩阵 + 阅读路径
│  ├─ WORKFLOW.md                # 8 阶段 + 16 步附录 + G1/G2/G3 + CR + DoR/DoD
│  ├─ decisions/ADR-000-template.md
│  └─ _templates/                # 5 份模板，不是活跃文档
│     ├─ PRODUCT.md
│     ├─ ARCHITECTURE.md
│     ├─ DESIGN_SYSTEM.md
│     ├─ QUALITY.md
│     └─ MODULE.md
├─ scripts/
│  ├─ init-project.mjs
│  └─ check-template.mjs
├─ template-manifest.json
├─ CHANGELOG.md / VERSION        # 模板仓库；派生项目可选
└─ .editorconfig / .gitignore / .env.example

Extensions（按能力/任务启用）
├─ docs/PRODUCT.md               # Standard/Full
├─ docs/ARCHITECTURE.md          # Standard/Full
├─ docs/DATA_API.md              # 有 DB/API
├─ docs/DESIGN_SYSTEM.md         # 有 UI
├─ docs/QUALITY.md               # Standard/Full
├─ docs/TRACKING.md              # 有缺陷/技术债
├─ docs/MODULES.md               # 多模块
├─ docs/modules/<MOD>.md         # 独立模块
├─ docs/DEPLOYMENT.md            # 有部署
├─ docs/rules/
│  ├─ frontend-ui.md
│  ├─ backend-data.md
│  ├─ testing-quality.md
│  └─ security.md
├─ design/tokens.json / tokens.css  # UI 且需要 token
├─ .ai/HANDOFF.md                # 多 Agent
├─ openspec/                     # 行为变更/复杂项目
└─ .github/workflows/            # 团队/发布

Optional（场景启用）
├─ 完整组件注册表/单组件文档
├─ 视觉回归/性能/安全专项
├─ 测试用例/威胁模型
├─ 多 Agent 共享 Skill
├─ 技术栈示例模板
├─ 高级 CI/CD
└─ 模板演进/审计（仅母模板）
```

### 8.2 设计约束

1. **核心不再分 T1/T2/T3。** 用 `profile` + `capabilities` 两个字段决定文档；T1/T2/T3 只会增加学习成本。
2. **可选文档不预生成。** `docs/_templates/` 只存模板；AI 按 `docs/README.md` 的触发表生成。
3. **一个能力一份权威文档。** 产品、架构、设计、质量、模块各自只有一份默认文档；复杂项目再拆。
4. **状态只有一处。** `PROJECT_STATE.md` 同时承载门禁、质量命令、最近交接；不再维护 `.ai/STATUS.md`、`GATES.md`、`HANDOFF.md` 三份默认文件。
5. **规则只有两层。** `AGENTS.md` 核心 + 4 个扩展文件；不再有 RULES-INDEX、TOOL_ADAPTERS 独立文件。
6. **脚本只做确定性工作。** 初始化、检查；不做文档生成、不做技术选型、不做自动审批。
7. **模板维护与项目事实分离。** 审计/架构/计划/EVOLUTION 只存在于母模板；派生项目初始化时移除。

### 8.3 默认启用与按需启用

| 能力 | 默认 | 启用条件 | 说明 |
|---|---|---|---|
| 核心规则/状态/流程 | 启用 | 所有项目 | AGENTS、PROJECT、PROJECT_STATE、WORKFLOW、docs/README |
| 最小安全政策 | 启用 | 所有项目 | SECURITY.md 可只保留密钥/依赖/数据基本规则 |
| 产品 Brief | 启用 | Light | 写在 `PROJECT.md`，不建 `PRODUCT.md` |
| 架构 Brief | 启用 | Light | 写在 `PROJECT.md`，不建 `ARCHITECTURE.md` |
| 完整 PRODUCT | 可选 | Standard/Full | 需求/功能/流程/页面/角色/领域 |
| 完整 ARCHITECTURE | 可选 | Standard/Full | 技术选型/系统/前后端/模块/数据/依赖 |
| DATA_API | 可选 | 有 DB/API | 数据库设计 + API 契约 |
| DESIGN_SYSTEM | 可选 | 有 UI | 设计原则/tokens/布局/组件/交互/无障碍 |
| QUALITY | 可选 | Standard/Full | 门禁/测试/审查/CI/交付 |
| TRACKING | 可选 | 有缺陷/技术债 | 缺陷/技术债日志 |
| MODULES | 可选 | 多模块 | 模块清单/边界/验收 |
| 4 个扩展规则文件 | 可选 | 对应任务/能力 | frontend-ui/backend-data/testing-quality/security |
| OpenSpec | 可选 | 行为变更/复杂项目 | Light 不强制 |
| CI/CD | 可选 | 团队/发布 | 本地工具不需要 |
| 多 Agent 交接 | 可选 | 多 Agent/多人接手 | 默认用 `PROJECT_STATE` 的交接章节 |
| 桌面/RAG/威胁模型 | 可选 | 对应场景 | 各 1 份文档 |
| 组件文档/视觉/性能/测试用例 | 可选 | 复杂 UI/高风险 | 作为 `DESIGN_SYSTEM`/`QUALITY` 扩展 |
| 模板演进/审计 | 模板专用 | 母模板 | 派生项目不生成 |

### 8.4 核心文档规模

| 项目 | 核心常驻 | 扩展（典型） | 活跃文档合计 |
|---|---:|---:|---:|
| Light | 7–8 | 0–2（UI/DB 可选） | 7–9 |
| Standard | 8–9 | 5–7（PRODUCT/ARCHITECTURE/QUALITY/DATA_API/DESIGN/MODULES） | 13–15 |
| Full | 8–9 | 10–16（拆分产品/架构/设计/质量/领域） | 20–25 |

---

## 9. Light / Standard / Full 的具体差异

### 9.1 对比表

| 维度 | Light | Standard | Full |
|---|---|---|---|
| 典型项目 | 个人工具、小桌面、简单自动化 | Web 应用、内部管理系统、常规业务软件 | 复杂 ERP、企业系统、多模块 AI/RAG、桌面+服务端 |
| 默认阶段 | 6 个检查点（Frame+Define、Decide、Plan、Build、Verify、Deliver） | 8 阶段 | 8 阶段 + 16 步附录逐项 |
| 可合并 | Frame+Define；Decide+Plan；Learn 可选 | Plan 可与 Decide 部分合并 | 不合并关键阶段 |
| 必须文档 | 核心 7–8 份；产品/架构 Brief 在 `PROJECT.md` | 核心 + PRODUCT/ARCHITECTURE/QUALITY；按能力加 DATA_API/DESIGN/MODULES | Standard 全部 + 拆分文档 + 领域/威胁模型/部署 |
| 可选文档 | ADR、DESIGN_SYSTEM、DATA_API、TRACKING | ADR、TRACKING、DEPLOYMENT、THREAT_MODEL | 组件文档、专项质量、多 Agent |
| 质量检查 | 运行/构建、lint、核心单元、手动路径、密钥、链接 | + typecheck、集成、关键 E2E、依赖扫描、CI | + 契约、迁移、视觉/无障碍、性能、安全评审 |
| G1/G2/G3 | G1+G2 合并；G3 单独 | 三个独立 | 三个独立 + CR |
| OpenSpec | 不强制 | 行为变更推荐 | 行为变更强制/推荐 |
| CI | 可选 | 推荐 | 必需 |
| 多 Agent | 可选 | 可选 | 可选/按团队 |
| 活跃文档 | 7–9 | 13–15 | 20–25 |
| 升级信号 | 多模块/多角色/需要部署/复杂 UI | 多应用/多租户/复杂集成 | 企业级/合规/高可用 |

### 9.2 质量检查矩阵

| 检查 | Light | Standard | Full |
|---|---|---|---|
| 运行/构建 | 必需 | 必需 | 必需 |
| lint/format | 如已配置 | 必需 | 必需 |
| typecheck | 按栈 | 必需 | 必需 |
| 单元测试 | 核心逻辑 | 必需 | 必需 |
| 集成测试 | 按需 | 有 DB/外部服务时必需 | 必需 |
| 契约测试 | 不做 | 共享契约必需 | 必需 |
| E2E | 手动快乐路径 | 关键旅程 | 全关键旅程 |
| 迁移测试 | 有 DB 时基本 | 有 DB 时必需 | 必需 + 演练 |
| 安全 | 密钥/依赖扫描 | + 权限/输入审查 | + 威胁模型/评审 |
| UI 视觉/无障碍 | 有 UI 时基本 | 有 UI 时必需 | 必需 + 回归 |
| 性能 | 不做 | 关键路径 | 按 NFR/压测 |
| 文档检查 | 必需 | 必需 | 必需 |
| CI | 可选 | 推荐 | 必需 |

### 9.3 何时升级档位

- Light → Standard：出现多模块、多角色/权限、API/DB、需要部署、UI 复杂到需要设计系统、团队协作。
- Standard → Full：多应用/多服务、多租户、强合规、复杂迁移、桌面+服务端、RAG/Agent、企业级可用性。
- 升级时：重跑 G1（范围/档位）、G2（架构/UI）、补必要文档；不要求补全部历史文档，但必须记录差异和风险。

---

## 10. 精简前后对比

### 10.1 数量对比

| 指标 | 现有模板（阶段 A 前） | 阶段 A 原目标 | 精简目标 |
|---|---:|---:|---:|
| 现有文件 | 86 | 86 + 新增 | 86 + 新增 |
| 新增文档 | — | 45–55 | 18–24（含 5 模板） |
| Markdown 总量 | 73 | 可能 120+ | 约 90–100 |
| 核心常驻文档 | 14 根 + 23 docs | ~50 新增 | 8–10 |
| 规则文件 | 1（AGENTS） | 8 + 索引 | 4 + AGENTS 核心 |
| 规则数量 | ~40 条散落 | ~80 | ~45–50 |
| 默认流程 | 7 步初始化 | 16 阶段 | 8 阶段 + 16 步附录 |
| 产品文档 | 2 | 6 | 1（+ 复杂项目拆分） |
| 架构文档 | 4 | 10 | 2–3 |
| UI 文档 | 0 | 9 | 1（+ 可选组件文档） |
| 质量文档 | 3 | 7–9 | 1–2 |
| 用户脚本 | 2 | 3 + manifest | 2 + manifest |
| 冒烟测试 | 0 | 独立脚本 | `tests/template/smoke.mjs` |
| 分类概念 | L0–L3 | L0–L3 + 三档 + T1/T2/T3 + 领域开关 + Maintenance | L0–L3 + 三档 + capability flags |
| 活跃文档（Light） | 不适用 | 15–20（估算） | 7–9 |
| 活跃文档（Standard） | 不适用 | 30+（估算） | 13–15 |
| 活跃文档（Full） | 不适用 | 40+（估算） | 20–25 |

> 数量为估算，目的是展示量级差异，不是精确 KPI。文件数量不是唯一目标；关键是每个文件都有明确触发和消费者。

### 10.2 复杂度对比

| 维度 | 原目标 | 精简后 | 改善 |
|---|---|---|---|
| 入口 | AGENTS + 8 规则 + 索引 + 工具文档 | AGENTS + 4 规则 | 少一层跳转 |
| 文档发现 | 多目录、多文件 | `docs/README` 一张激活表 | 更容易找到 |
| 流程理解 | 16 阶段 × 8 字段 | 8 阶段 + 附录 | 小项目 5 分钟理解 |
| 分类学习 | 5 套概念 | 2 个字段（profile/capabilities） | 降低认知负担 |
| 规则加载 | 8 文件 | 4 文件按能力 | 减少无关规则 |
| 质量执行 | 8 文档 | 1 份 QUALITY + 状态表 | 减少填表 |
| UI 设计 | 9 文档 | 1 份 DESIGN_SYSTEM | 减少空模板 |
| 状态同步 | STATE + GATES + HANDOFF | STATE 一处 | 消除重复权威 |
| 脚本维护 | 3 脚本 + 文档生成 | 2 脚本 + 测试 | 降低维护面 |
| 模板自身维护 | 高 | 中 | 模板更像模板，不像产品 |

### 10.3 精简不会损失的能力

- 需求/PRD/可行性：保留在 `PRODUCT.md` 或 `PROJECT.md` Brief。
- 技术选型/架构/DB/API：保留在 `ARCHITECTURE.md`/`DATA_API.md`。
- UI 设计系统/组件复用：保留在 `DESIGN_SYSTEM.md`，组件文档可选。
- 模块文档/验收：保留在 `MODULES.md` + 模块文档（多模块时）。
- 质量门禁/测试/交付：保留在 `QUALITY.md` + `PROJECT_STATE` 证据。
- 人工冻结/CR：保留，Light 合并 G1/G2。
- 跨工具交接：保留在 `PROJECT_STATE`，多 Agent 可拆 HANDOFF。
- 模板升级安全：保留 manifest + 检查模式。
- 规则可追溯：保留规则 ID/级别/触发/检查，只是文件更少。

---

## 11. 对原 D1–D12 决策的调整建议

| 决策 | 原建议 | 调整建议 | 原因 |
|---|---|---|---|
| D1 | 16 阶段 + 三档 + G1/G2/G3 | **8 阶段 + 16 步附录；Light 合并 G1/G2；Standard/Full 三独立门禁** | 保留完整能力，但降低默认认知负担 |
| D2 | `.ai/STATUS.md` → `PROJECT_STATE.md`，保留 HANDOFF | **PROJECT_STATE 合并 GATES/HANDOFF；`.ai/HANDOFF` 仅在多 Agent 时启用** | 消除三份状态/审批/交接文件的同步成本 |
| D3 | 派生项目默认清空模板 specs | **保留**；OpenSpec 改为可选扩展，Light 不强制 | 减少小项目规格负担 |
| D4 | 移除空模块，profile 生成源码布局 | **移除空模块，但不由脚本生成布局；按需创建** | 避免 profile 组合和空目录回潮 |
| D5 | 合并重复文档 | **保留并扩大合并范围**：产品/架构/设计/质量/检查清单都合并 | 单一权威，减少文档数量 |
| D6 | UI 设计系统 + Tokens + 组件注册表 | **可选**：1 份 `DESIGN_SYSTEM.md`；tokens 可选；组件注册表仅共享组件 | 无 UI 项目不被拖累 |
| D7 | manifest + smoke + `--ci/--strict` | **保留 manifest 与检查模式；smoke 移到 `tests/`** | 减一个用户脚本，保留可测试性 |
| D8 | 删除/归档空模块占位和重复文档 | **保留**；先迁移/指针，再删除 | 去除噪音，但不动未确认文件 |
| D9 | smoke + Light WALKTHROUGH | **保留**；示例只在母模板/文档，不提交虚假业务 | 证明可用，不污染项目 |
| D10 | 中文正文、英文 ID/路径 | **保留** | 可读性/链接兼容 |
| D11 | 不加根 `package.json` | **保留**；Node 22+ 说明 | 保持技术中立 |
| D12 | 模板文档不在派生项目保留 | **保留** | 项目文档纯净 |
| **新增 D13** | — | **取消 T1/T2/T3，改为 profile + capabilities flags** | 减少一套分类法 |
| **新增 D14** | — | **不写文档生成脚本；AI 按 `docs/_templates/` 按需生成** | 避免组合爆炸和空模板 |
| **新增 D15** | — | **规则 8 文件 → 4 扩展文件；核心规则进 AGENTS** | 规则少而明确 |
| **新增 D16** | — | **用户脚本 2 个；冒烟测试放 `tests/`；manifest 保留** | 脚本少而可靠 |

**对原 D1–D12 的总体结论**：D2–D5、D8–D12 基本保留；D1 改为 8 阶段；D6 改为可选/单文档；D7 改 smoke 位置。新增 D13–D16 完成“分类、文档生成、规则、脚本”的减负。

---

## 12. 推荐的最终实施顺序

> 这是精简版的实施顺序，替换原计划 B1–B6 的重型批次。仍然分阶段、可回退、不自动 push。

### S0：确认与基线（0.5 天）

- 确认本评估报告和 D1–D16 调整。
- 建立 Git 基线/备份；不删除任何现有文件。
- 确认 Light/Standard/Full 的默认边界。

### S1：核心骨架（1–2 天）

- 重写 `AGENTS.md`：12 条核心规则 + 4 个扩展规则索引 + 工具入口。
- 扩展 `PROJECT.md`：profile + capabilities + 产品/架构 Brief 字段。
- 新增 `PROJECT_STATE.md`：阶段/门禁/任务/质量/最近交接。
- 新增 `docs/WORKFLOW.md`：8 阶段 + 16 步附录 + G1/G2/G3 + CR + DoR/DoD。
- 新增 `docs/README.md`：激活矩阵 + 阅读路径。
- 精简 `README.md`；合并 `.ai`/GATES 说明。
- 新建 `docs/_templates/` 目录（模板内容在 S3 完成）。

**验收**：核心文档 8–10 份；Light 能在 10 分钟内理解流程；AGENTS 可在 5 分钟内读完。

### S2：脚本加固（1 天）

- 重写 `init-project.mjs`：填事实/状态、清理模板文件、安全重复执行；不生成文档。
- 重写 `check-template.mjs`：核心 + enabled 扩展；错误默认非零；`--ci/--strict`；不默认 OpenSpec。
- 新增 `tests/template/smoke.mjs`：Light/Standard 临时派生；测试退出码。
- 精简 `template-manifest.json`。
- 更新 CI 使用 `--ci` + smoke。

**验收**：失效链接/假密钥/缺失核心文件/重复 init 均能正确阻断；零第三方依赖。

### S3：扩展模板与规则（1–2 天）

- 完成 `docs/_templates/PRODUCT.md`、`ARCHITECTURE.md`、`DESIGN_SYSTEM.md`、`QUALITY.md`、`MODULE.md` 5 份模板。
- 新增 4 个规则文件：`frontend-ui.md`、`backend-data.md`、`testing-quality.md`、`security.md`。
- 新增 `docs/PRODUCT.md`、`ARCHITECTURE.md`、`DATA_API.md`、`QUALITY.md` 的按需模板说明（不默认生成）。
- 设计系统只保留 1 份规范 + 可选 tokens；组件注册表作为章节。

**验收**：有 UI/DB/API 的项目能按触发条件生成对应文档；没有这些能力的项目不被要求。

### S4：迁移与合并（1 天）

- 把现有产品/架构/设计/质量文档内容迁移到新权威文件。
- 旧文件改为短指针或归档；不直接删除未经确认的文件。
- 删除/归档 17 个空模块占位和 4 个分组 README（需确认）。
- 更新 `docs/upgrading-template.md`：manifest 分层同步，不再整体覆盖 `docs/architecture/`。
- 更新 `VERSION`/`CHANGELOG` 为 `2.0.0`，写清迁移。

**验收**：链接 0 失效；单一权威；旧链接可用；无未确认删除。

### S5：验证与交付（1 天）

- 跑 `check-template --template --ci`、`--project --ci`、`--strict`。
- 跑 `tests/template/smoke.mjs` 的 Light/Standard。
- 走一遍 Light 最小 walkthrough（Brief → 代码 → 验证 → 交付）。
- 走一遍 Standard 的 G1/G2/G3 记录。
- 输出 `docs/TEMPLATE_ACCEPTANCE.md`（阶段 C，模板专用）。
- 未验证项（Trae/工具入口）如实标注。

**验收**：Light 7–9 份活跃文档可跑通；Standard 13–15 份；Full 20–25 份；脚本错误退出正确；无文档爆炸。

### S6：观察与迭代（持续）

- 在 1–2 个真实项目试用，记录“哪些文档没被打开/哪些规则没触发”。
- 只有被真实使用证明有价值的文档/规则，才进入模板。
- 下一版本再考虑增加；不预先补齐“未来可能需要”的文档。

---

## 13. 最终原则与停止条件

### 13.1 最终原则

1. **小项目不被大型工程规范拖累**：Light 只需 7–9 份活跃文档、6 个检查点、2 个门禁记录。
2. **大项目不因精简缺能力**：Full 仍可逐项执行 16 步、拆分文档、启用高级质量。
3. **核心规则少而明确**：AGENTS 12 条；扩展规则按能力加载。
4. **专项规则按需加载**：4 个扩展文件，不启用不加载。
5. **文档按需生成**：5 份模板 + 激活矩阵；初始化不生成可选文档。
6. **自动化脚本少而可靠**：2 个用户脚本 + 1 个测试；零依赖；错误默认阻断。
7. **项目状态跨工具交接**：`PROJECT_STATE.md` 一处；多 Agent 可拆 HANDOFF。
8. **模板本身不成为复杂软件项目**：不维护 50 份空文档、不做文档生成器、不做自动审批。

### 13.2 停止条件

本次任务到此停止：

- 只新增 `docs/TEMPLATE_SIMPLIFICATION_REVIEW.md`；
- 不修改、不删除、不移动任何现有文件；
- 不执行原重构计划；
- 等待用户审阅并确认是否按精简方案调整 D1–D16。

**如果确认精简方案，下一步才是更新原 `TEMPLATE_ARCHITECTURE.md` / `TEMPLATE_REFACTOR_PLAN.md`，然后进入实施。**
