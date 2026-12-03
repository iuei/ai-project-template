# AI Project Template 审计报告

> 审计对象：`iuei/ai-project-template`，快照 `6b2af40`（main，2026-11-28），模板版本 `1.0.0`
> 审计日期：2026-12-03
> 审计方式：逐文件阅读全部 86 个文件；运行 `scripts/check-template.mjs`；在临时副本中实测 `scripts/init-project.mjs` 的初始化、裁剪、重复执行和 `--drop-template-specs` 行为；核对 Claude Code、Codex、Trae、DeepSeek Harness 的规则入口能力。
> 审计边界：本报告只做审计与设计，不修改任何原有文件。未安装 OpenSpec CLI，未在真实业务项目中长期运行，未对 Trae IDE 做运行时验证。

---

## 0. 结论摘要

**现有模板是一个质量不错的“AI 治理内核”，但还不是一套完整的“AI 软件工程标准模板”。**

它已经解决了“AI 改代码时范围扩散、缺少模块边界、缺少规格流程”的一部分问题，具体包括：

- L0–L3 风险分级与按影响加载上下文；
- OpenSpec change 流程；
- 主模块 / 受影响模块 / 公共边界的轻量治理；
- ADR、安全基线、完成定义、发布检查；
- `.ai/` 状态与交接；
- 模板初始化、链接/密钥检查脚本；
- 版本号、CHANGELOG 和升级指南。

但它没有解决你列出的多数“开发前”和“交付前”问题：

- 没有产品需求文档（PRD）、功能清单、业务流程、页面规划；
- 没有模块级开发文档、模块任务和验收记录；
- 没有 UI Design System、Design Tokens、组件规范、组件注册表和复用流程；
- 没有技术选型机制；
- 没有 16 阶段开发流程和 G1/G2/G3 人工审批点；
- 没有可执行的质量门禁、测试计划、测试用例、缺陷和技术债记录；
- 没有规则编号、强制程度、触发条件和检查方式；
- 没有完整的工具适配说明和模板迭代/提升机制；
- 没有示例项目或模板冒烟测试。

同时存在若干会直接造成“规则失真”或“数据丢失”的缺陷：

1. `check-template.mjs` 默认模式在发现失效链接、疑似密钥时仍以退出码 0 结束，而模板 CI 正是使用默认模式，导致 CI 形同虚设。
2. `init-project.mjs` 重复执行会无条件覆盖 `.ai/STATUS.md` 和 `.ai/HANDOFF.md`，已实测会丢失用户编辑。
3. `docs/upgrading-template.md` 的同步命令会整体覆盖 `docs/architecture/`，但同一文件又要求“不要合并 module-boundaries 中的项目决定”，两条规则直接冲突，可能覆盖项目架构决策。
4. `docs/upgrading-template.md` 要求在 `PROJECT.md` 记录模板版本，但 `PROJECT.md` 没有该字段，`init-project.mjs` 也不会写入。
5. `check-template.mjs` 检查的模板状态字符串已经过时，永远不会触发“派生项目仍使用模板状态”的警告。
6. `README.md` 说 `openspec/specs/` 初始为空，但仓库实际有 3 个模板治理规格；`新项目创建流程.md` 还把“示例 Spec 数量为 0”列为验收项。
7. `init-project.mjs` 只裁剪 `apps/`、`services/`、`packages/`，完全忽略 `infra/database`、`infra/migrations`、`infra/deployment`；裁剪后 `README.md` 的目录树也不会更新。
8. 模板宣称技术中立，但 `AGENTS.md` 和 `docs/architecture/module-boundaries.md` 预设了 `packages/domain`、`packages/contracts`、`packages/data-access` 的分层 monorepo 架构；一个小型 CLI 或单体 Web 应用会被迫继承不属于它的架构约束。

**建议：保留现有治理内核，按“规则与流程 → 产品与架构 → 模块与 UI → 质量与工具 → 验证与交付”的顺序重构，目标版本定为 `2.0.0`。**

---

## 1. 审计范围与方法

### 1.1 实际阅读范围

本次审计没有按文件名推断用途，所有判断都基于文件内容。覆盖范围包括：

- 根目录全部文档、配置和脚本；
- `docs/` 下全部 23 个文件；
- `openspec/` 配置、3 个长期规格和 3 个归档 change；
- `.ai/`、`.agents/`、`.github/`；
- `apps/`、`services/`、`packages/`、`infra/`、`tests/` 的全部占位 README；
- `scripts/init-project.mjs` 与 `scripts/check-template.mjs` 的完整实现。

### 1.2 实际执行的验证

| 验证 | 结果 |
|---|---|
| 统计文件与行数 | 86 个文件；73 个 Markdown；约 2,218 行 Markdown |
| `node --check` 两个脚本 | 语法通过 |
| `node scripts/check-template.mjs --skip-openspec` | 20 个链接；59 处占位符；0 错误、1 警告；退出码 0 |
| 临时副本执行 `init-project.mjs --yes` | 能填写项目名、目标、用户；能裁剪模块；会重置 `.ai` |
| 重复执行 `init-project.mjs` | 会覆盖 `.ai/STATUS.md` 和 `.ai/HANDOFF.md`，用户新增内容丢失 |
| 在临时副本加入失效链接和假密钥后运行默认检查 | 报告 2 个错误，但退出码仍为 0 |
| 在临时副本运行 `--strict` | 因 59 处占位符报错，退出码 1 |
| `--drop-template-specs` | 能删除 3 个模板规格；不产生悬空 Markdown 链接 |
| `--keep apps/web` | 只保留 `apps/web` 和 `packages/domain`（指定项）；`infra/*` 未处理；README 目录树未更新 |
| 现有 CI 逻辑核对 | CI 使用默认检查模式，未使用 `--strict` 或“仅错误失败”模式 |

### 1.3 未执行/未验证

- 未安装 OpenSpec CLI，因此未实际执行 `openspec validate`；该检查由模板 CI 通过 `npx` 执行。
- 未在真实派生项目中运行数周，不能验证长期文档漂移。
- 未对 Trae IDE 做运行时规则加载验证；仅核对其官方文档对 `AGENTS.md` 和 `.trae/rules/` 的说明。
- 未测试 Claude Code、Codex 的实际规则加载行为；仅确认本机 CLI 存在及公开文档能力。

---

## 2. 当前模板实际能力

### 2.1 能力盘点

| 能力 | 现有实现 | 成熟度 | 判断 |
|---|---|---|---|
| 项目事实 | `PROJECT.md` | 中 | 有目标、运行形态、技术栈、模块表、非功能要求，但都是“待填写”，缺少 MVP、成功指标、明确非目标的结构化字段 |
| AI 总规则 | `AGENTS.md` | 中 | 有 L0–L3、上下文路由、模块边界、安全、验证、Git；但混入大量专项细节，没有规则编号和触发索引 |
| 工具入口 | `CLAUDE.md` 导入 `AGENTS.md` | 中 | Claude Code 入口正确；Codex、Trae、DSH 没有适配说明和验证记录 |
| 风险分级 | `AGENTS.md` L0–L3 | 强 | 设计合理，是现有模板最有价值的资产之一 |
| 规格流程 | `openspec/` + `openspec/config.yaml` | 中 | 有 change 结构、长期规格和严格校验；但没有和项目阶段、人工审批点衔接 |
| 模块边界 | `docs/architecture/module-boundaries.md` | 中 | 有默认依赖方向和项目表；但没有模块级文档、模块清单和验收记录 |
| 架构文档 | `docs/architecture/` 4 个文件 | 弱 | 只有原则和占位，没有技术选型、数据库设计、API 契约、部署架构模板 |
| 产品文档 | `docs/product/` 2 个文件 | 弱 | 只有领域模型和角色权限的填写说明；没有 PRD、功能清单、业务流程、页面规划 |
| UI/UX | `AGENTS.md` 4 条 + `packages/ui` 3 行 | 很弱 | 没有设计原则、Tokens、布局、组件、交互、无障碍、视觉验收 |
| 组件复用 | `AGENTS.md` “不复制已有能力” | 很弱 | 没有组件注册表、发现流程、复用评估、组件文档和组件测试 |
| 安全 | `SECURITY.md` + `docs/security/` | 中 | 有安全基线、威胁模型模板；`SECURITY.md` 与 `security-baseline.md` 内容重叠 |
| 质量 | `docs/checklists/` + `docs/development/testing.md` | 弱 | 有原则和清单；没有测试计划、测试用例、缺陷、技术债、代码审查、CI 门禁、证据格式 |
| 状态与交接 | `.ai/STATUS.md`、`.ai/HANDOFF.md` | 中 | 轻量、跨工具可读；状态字段偏少，没有门禁状态、冻结决策和质量命令状态 |
| 初始化 | `scripts/init-project.mjs` | 中 | 无依赖、可交互/非交互、可裁剪；但重复执行有数据丢失风险，裁剪范围不完整，README 不更新 |
| 检查 | `scripts/check-template.mjs` | 弱 | 能查链接、占位符、密钥、OpenSpec；但默认模式错误不失败、检查项过窄、模板状态检查失效 |
| CI | `.github/workflows/template-quality.yml` | 弱 | 只验证模板自身；使用默认检查模式，错误不阻断 |
| 版本与升级 | `VERSION`、`CHANGELOG.md`、`docs/upgrading-template.md` | 中 | 有 SemVer 意识；升级命令会覆盖项目决策，且 `PROJECT.md` 没有版本字段 |
| 领域专项 | ERP、桌面、知识库/Agent 规则 | 中 | 规则方向正确，但缺少对应模板和验收工具；RAG/Agent 评测没有落地 |
| 模板迭代 | `CHANGELOG.md` + 升级指南 | 弱 | 没有改进建议入口、跨项目价值评估、用户确认和废弃策略 |

### 2.2 现有模板真正解决的问题

- **范围扩散**：主模块 / 受影响模块 / 公共边界的要求，能迫使 AI 在修改前说明影响范围。
- **流程重量与风险不匹配**：L0–L3 分级避免所有任务都走全量流程。
- **规格缺失**：OpenSpec 为行为变更提供了 proposal / design / tasks / spec 的载体。
- **架构失忆**：ADR 和模块边界文档为重要决策留下位置。
- **跨工具接手**：`AGENTS.md` + `CLAUDE.md` + `.ai/` 已经形成最小可用的跨工具上下文。
- **模板自身可维护**：版本、变更记录、升级指南和检查脚本已经具备雏形。

### 2.3 现有模板没有解决的问题

对应你列的 12 个问题：

| 你的问题 | 现有模板状态 | 缺口 |
|---|---|---|
| 1. 想到功能就直接开发，缺少需求分析 | 只有 `PROJECT.md` 和 OpenSpec change | 没有 PRD、需求分析阶段、G1 需求冻结 |
| 2. 缺少统一开发流程 | 有 L0–L3 任务分级 | 没有项目级 16 阶段流程和阶段完成条件 |
| 3. AI 忘记规则 | `AGENTS.md` 是入口 | 没有规则编号、触发索引、任务卡和检查机制 |
| 4. AI 擅自调整方案 | 有 ADR 和 OpenSpec | 没有“冻结”状态、变更请求和重新审批 |
| 5. 缺少统一文档体系 | 有 docs 目录 | 产品、模块、UI、质量文档缺失；权威位置有重复 |
| 6. UI 风格不统一 | 只有 4 条原则 | 没有设计系统、Tokens、布局和交互规范 |
| 7. 组件重复开发 | 只有“不复制已有能力” | 没有组件注册表、检索、复用评估和组件文档 |
| 8. 前后端/数据库职责不清 | 有模块边界原则 | 没有前后端职责文档、数据库设计、API 契约模板 |
| 9. 缺少模块文档和验收 | 有模块边界表 | 没有模块文档、模块任务、验收记录 |
| 10. 缺少系统测试和质量检查 | 有测试原则和 DoD | 没有测试计划、用例、缺陷、CI、证据和门禁 |
| 11. 经验无法沉淀 | 有 CHANGELOG/升级指南 | 没有复盘、改进建议、跨项目价值评估和提升审批 |
| 12. 换工具后无法接手 | 有 `AGENTS.md`/`.ai/` | 没有工具适配矩阵、状态字段和模块级上下文 |

---

## 3. 结构盘点

### 3.1 目录与文件

| 区域 | 文件数 | 说明 |
|---|---:|---|
| 根目录 | 14 | `AGENTS.md`、`PROJECT.md`、`README.md`、`CLAUDE.md`、`SECURITY.md`、`CONTRIBUTING.md`、`CHANGELOG.md`、`VERSION`、许可证、编辑器/环境配置、`新项目创建流程.md` |
| `docs/` | 23（审计时；阶段 A 新增 3 份后为 26） | 架构 4、产品 2、数据 2、开发 3、检查清单 2、决策 2、桌面 2、知识库 2、安全 2、`README`、升级指南 |
| `openspec/` | 19 | 1 个配置、3 个长期规格、3 个归档 change（含 spec/design/proposal/tasks） |
| `apps/` + `services/` + `packages/` + `infra/` + `tests/` | 22 | 17 个空模块占位 README + 4 个分组 README + `tests/README.md` |
| `scripts/` | 3 | 初始化、检查、脚本说明 |
| `.ai/` | 3 | 协作入口、状态、交接 |
| `.agents/` | 1 | 项目共享 Skill 占位 |
| `.github/` | 1 | 模板质量 CI |

### 3.2 现有文档的真实角色

- `README.md`：模板介绍 + 快速开始 + 目录树 + 启动真实项目 7 步 + 日常流程 + 领域专项 + 安全 + Git + 升级。它同时承担了“人类入口”“初始化手册”“流程说明”三种角色，导致 285 行且与 `新项目创建流程.md` 大幅重复。
- `新项目创建流程.md`：人类初始化手册，337 行，7 步流程和检查清单；与 README 的 7 步内容高度重叠，但又声明“不属于 AI 必读上下文”。
- `AGENTS.md`：AI 总规则 + 架构约束 + ERP/桌面/知识库专项 + 验证要求 + Git。143 行，信息密度高，但没有分层和规则编号。
- `PROJECT.md`：项目事实表；字段是“待填写”，没有模板版本、流程档位、MVP、成功指标、页面/功能清单。
- `docs/`：长期知识骨架；多数文件只有 5–20 行的填写说明，属于“占位模板”，不是可执行规范。
- `openspec/`：模板自身的治理规格和 change 归档；对派生项目来说，默认继承会造成“项目规格”和“模板规格”混淆。
- `.ai/`：跨工具短期状态；设计方向正确，但字段不足以承载门禁、冻结决策和质量命令状态。

### 3.3 现有规则的分布

| 规则主题 | 主要位置 | 重复/分散情况 |
|---|---|---|
| 任务分级、上下文、验证、Git | `AGENTS.md` | README、CONTRIBUTING、DoD 有重复表述 |
| 架构边界 | `AGENTS.md`、`docs/architecture/module-boundaries.md`、`docs/architecture/dependency-rules.md` | 三处表述，详略不一 |
| 安全 | `SECURITY.md`、`docs/security/security-baseline.md`、`docs/security/threat-model.md` | 前两者明显重叠 |
| 初始化流程 | `README.md`、`新项目创建流程.md` | 两套 7 步流程 |
| 测试/验收 | `docs/development/testing.md`、`docs/checklists/definition-of-done.md`、`docs/checklists/release-readiness.md` | 原则、清单、发布检查交叉 |
| 领域专项 | `AGENTS.md`、`README.md`、`docs/desktop/`、`docs/knowledge/` | AGENTS 与 README 重复 |
| 模板升级 | `docs/upgrading-template.md`、`CHANGELOG.md` | 升级命令与“不要合并”清单冲突 |

---

## 4. 问题与冲突

### 4.1 P0：会直接阻碍目标达成的问题

#### P0-1 没有项目级需求与 PRD，AI 仍然可以从“想法”直接跳到实现

**证据**

- `PROJECT.md:5-11` 只有项目名称、产品目标、当前阶段、目标用户、明确非目标，没有用户故事、功能需求、验收标准、优先级、成功指标。
- `README.md:143-154` 的启动步骤是“填写 PROJECT.md”，没有要求先写 PRD 或做需求分析。
- `AGENTS.md:11` 的 L2 要求“建立或更新 OpenSpec”，但 OpenSpec 是 change 级规格，不能替代项目级 PRD。
- `AGENTS.md:40-45` 只规定“何时建 change”，没有规定“需求如何被确认、冻结和验收”。

**影响**

- AI 可以在没有完整需求基线的情况下开始第一个 change。
- 没有 G1 需求冻结，后续范围变更无法判断是“实现偏差”还是“需求变更”。
- 测试和验收缺少“需求 → 用例 → 验收”的追溯链。

**建议**

- 新增 `docs/product/prd.md`，包含目标、用户、MVP、非目标、功能需求（FR-xxx）、非功能需求（NFR-xxx）、验收标准、依赖、开放问题。
- 新增 `docs/DEVELOPMENT_WORKFLOW.md`，把“需求分析 → PRD → 可行性 → G1 需求冻结”设为强制阶段。
- 在 `AGENTS.md` 中规定：G1 未通过，不得进入技术选型和实现。

#### P0-2 没有模块级开发文档、任务和验收记录

**证据**

- `AGENTS.md:25` 要求“修改已建能力：读取目标模块附近的说明”，但仓库没有 `docs/modules/`，也没有任何真实模块说明；`packages/*/README.md` 只有 3 行职责描述。
- `AGENTS.md:53-56` 只要求识别主模块和受影响模块，没有要求维护模块文档。
- `docs/architecture/module-boundaries.md:22-26` 只有一张“待真实项目确认”的模块表。
- 没有模块任务、开发进度、验收记录的载体；OpenSpec change 只覆盖单次变更。

**影响**

- 新 AI 只能靠聊天记录和代码猜测模块行为。
- 模块验收没有固定标准，容易“代码写完就算完成”。
- 模块级复用和影响分析缺少事实基础。

**建议**

- 新增 `docs/modules/README.md`（模块清单 + 生命周期 + 文档规则）和 `docs/modules/_TEMPLATE.md`（模块开发文档模板）。
- 每个重要模块一个 `docs/modules/MOD-xxx-<name>.md`，至少包含模块目标、业务范围、角色、页面布局、功能、流程、数据结构、API 依赖、组件依赖、权限、异常、测试要求、验收标准。
- 模块任务和进度以 OpenSpec tasks + `PROJECT_STATE.md` 为准；模块文档只记录稳定事实和验收记录，避免变成第二个任务数据库。

#### P0-3 没有 UI Design System 和组件资产机制

**证据**

- `AGENTS.md:97-102` 只有 4 条 UI 原则：先识别现有组件、颜色/字体/间距一致、通用规则沉淀到 token、验收检查键盘/焦点/对比度。
- `packages/ui/README.md` 只有 3 行：“设计 token、基础组件和可访问性交互。具体框架和组件库确认后初始化。”
- 仓库没有设计原则、Design Tokens、布局规范、按钮/输入/表格/弹窗/导航/状态反馈规范、交互规范、无障碍规范、视觉验收规范。
- 没有组件注册表、组件文档模板、组件测试要求、组件复用流程。

**影响**

- 前端 UI 仍然依赖 AI 的临时审美，风格无法统一。
- 组件重复开发无法被发现和阻止。
- “UI 优先通过设计表达、禁止无意义文案”没有可执行标准。
- 视觉验收没有证据，无法判断“看起来差不多”是否通过。

**建议**

- 新增 `docs/design/`：原则、Tokens、布局、组件、交互、无障碍、视觉验收。
- 新增 `design/tokens.json` 和 `design/tokens.css`，作为跨框架的 token 源和参考实现；不绑定 Vue/React。
- 新增 `docs/design/components.md` 组件注册表和 `docs/design/components/_TEMPLATE.md` 组件文档模板。
- 在 `AGENTS.md` 和组件规则中规定“先搜索注册表，再决定复用/扩展/新建”。

#### P0-4 没有可执行的质量门禁，只有原则和清单

**证据**

- `docs/checklists/definition-of-done.md` 是 19 行 checklist；没有命令、证据格式、责任人、阻断条件。
- `docs/development/testing.md` 只描述测试分层和执行范围，没有测试计划、测试用例、缺陷记录、技术债、代码审查、CI 门禁。
- `.github/workflows/template-quality.yml` 只检查模板自身的 OpenSpec、链接和密钥；不检查派生项目的 build/lint/test。
- `scripts/check-template.mjs` 不检查质量命令是否配置、是否有执行证据。

**影响**

- “完成”仍然可以由 AI 口头声明。
- 测试可以被跳过或删除，无法形成可审计证据。
- 不同项目的质量门槛不一致，无法横向比较。

**建议**

- 新增 `docs/quality/`：质量门禁、测试计划、测试用例（可选）、缺陷、技术债、代码审查、CI、交付记录。
- 在 `docs/quality/quality-gates.md` 定义 Light/Standard/Full 三档的必需检查、命令槽位和证据格式。
- 在 `PROJECT_STATE.md` 记录“质量命令 + 最近执行 + 结果 + 证据”，G3 前必须完整。
- 检查脚本在 G3 前验证必需门禁已填写、未被标为“尚未配置”；仍然不能替代真实执行，但能让跳过变得可见。

#### P0-5 没有 16 阶段开发流程和 G1/G2/G3 人工审批点

**证据**

- `AGENTS.md:7-14` 只有 L0–L3 任务分级和“L2/L3 获得一次确认”，没有项目生命周期阶段。
- `README.md:120-219` 是 7 步初始化流程，不是“需求 → 设计 → 开发 → 测试 → 交付 → 复盘”的完整流程。
- `新项目创建流程.md:288-303` 的日常循环仍然以“任务”为单位，没有阶段门禁。
- 没有冻结记录、变更请求、审批人、审批证据的载体。

**影响**

- AI 可以在需求未冻结时选技术栈，在架构未冻结时写业务代码。
- 已经确认的方案被 AI 擅自调整时，没有“冻结”这一事实可供对照。
- 交付验收没有正式的 G3 记录。

**建议**

- 新增 `docs/DEVELOPMENT_WORKFLOW.md`：16 个阶段，每阶段写目标、输入、操作、AI 职责、人工职责、输出、验收标准、完成条件。
- 新增 `docs/project/GATES.md`：G1 需求冻结、G2 技术架构与 UI 设计冻结、G3 最终交付验收；记录审批人、日期、范围、工件、证据和冻结后变更。
- 新增 `PROJECT_STATE.md`：当前阶段、门禁状态、冻结决策、进行中任务、阻塞、下一步、质量命令状态。
- 在 `AGENTS.md` 中规定：G1/G2 未通过不得写业务代码；冻结后变更必须走 CR 并重新审批。

#### P0-6 规则体系不可维护、不可触发、不可检查

**证据**

- `AGENTS.md` 143 行同时包含总原则、任务分级、上下文、协作、OpenSpec、模块边界、架构边界、ERP、桌面、知识库、数据/API、UI、实现原则、验证、执行环境、危险操作、Git。
- 没有规则编号、强制程度、适用范围、触发时机、检查方式。
- 没有 `RULES-INDEX`，AI 无法按任务类型准确加载专项规则。
- 规则散落在 README、CONTRIBUTING、DoD、testing、security 等多个文件，存在重复和轻微不一致。

**影响**

- AI 容易只读 `AGENTS.md` 的一部分，漏掉专项要求。
- 规则更新时无法判断哪些文档需要同步。
- 无法用脚本检查重复规则、失效引用和缺失触发条件。

**建议**

- `AGENTS.md` 只保留：最高原则、任务分级与流程档位、门禁、任务卡、修改边界、文档同步、验证、危险操作、专项规则索引、工具适配、冲突处理。
- 新增 `docs/rules/`：`RULES-INDEX.md` + 前端、后端、数据库、UI/UX、组件、测试、安全、文档 8 个专项规则文件。
- 每条规则使用 `PREFIX-NNN` 编号，标注 `MUST / SHOULD / MAY`、适用范围、触发时机、检查方式。
- 用检查脚本校验规则 ID 唯一、索引引用存在、专项规则文件存在。

#### P0-7 初始化/检查/升级脚本存在数据丢失和误通过风险

**证据与实测**

1. **默认检查错误不失败**：`scripts/check-template.mjs:144` 只在 `--strict` 且存在错误时返回非零。实测在临时副本加入失效链接和假密钥后，默认模式输出 2 个错误，但退出码为 0。`.github/workflows/template-quality.yml:21` 使用的正是默认模式，因此 CI 不会阻断失效链接和密钥。
2. **重复初始化覆盖状态**：`scripts/init-project.mjs:206-210` 的 `resetAi()` 每次执行都无条件重写 `.ai/STATUS.md` 和 `.ai/HANDOFF.md`。实测在状态文件中加入标记后再次运行，标记消失。
3. **裁剪范围不完整**：`scripts/init-project.mjs:110-119` 只扫描 `apps/`、`services/`、`packages/`，`infra/database`、`infra/migrations`、`infra/deployment` 永远不会被裁剪，也不能通过 `--keep` 选择。
4. **README 目录树不更新**：实测 `--keep apps/web` 后，`README.md` 仍然列出 `services/`、`packages/` 等已删除模块。
5. **模板状态检查失效**：`scripts/check-template.mjs:101` 检查字符串“模板基线阶段”，但 `.ai/STATUS.md:7` 实际是“模板 1.0.0 基座化完成”，警告永远不会触发。
6. **严格模式误判规范用语**：占位符正则包含“尚未配置”，而 `AGENTS.md:120` 本身就有“尚未配置”这一规范用语；`--strict` 会把规则正文当成未完成占位符。
7. **升级命令覆盖项目决策**：`docs/upgrading-template.md:20-27` 使用 `git checkout template/main -- docs/architecture ...` 整体覆盖，但同文件 `:34-41` 又要求不要合并 `module-boundaries.md` 中的项目决定。

**影响**

- 派生项目可能在“检查通过”的假象下带着失效链接或密钥提交。
- 重复初始化可能丢失项目状态和交接记录。
- 升级可能覆盖项目自己的架构决策。
- 严格模式无法作为可信的完成门禁。

**建议**

- `check-template.mjs` 增加 `--profile template|project` 和 `--ci`：
  - `--ci`：错误（链接、密钥、缺失必需文件、规则 ID 冲突）失败，占位符不阻断模板自身 CI。
  - `--strict`：错误 + 未处理占位符都失败，用于派生项目 G2/G3。
- `init-project.mjs` 改为幂等/安全：
  - 已存在 `PROJECT_STATE.md` 或 `.ai/HANDOFF.md` 时默认拒绝覆盖，需 `--force` 或 `--reset-state`。
  - 裁剪范围包含 `infra/*`，或改为 profile 生成而不是“先建后删”。
  - 不再维护 README 中的完整目录树，改为链接到 `PROJECT.md` 和模块清单。
- 升级指南改为基于 `template-manifest.json` 的“替换 / 合并 / 项目自有”三类策略，禁止整体覆盖 `docs/architecture/`。

### 4.2 P1：会显著影响可用性和一致性的问题

#### P1-1 技术中立与预设 monorepo 架构冲突

**证据**

- `README.md:7`、`:58` 宣称不绑定框架、不提供固定技术栈、技术中立。
- `AGENTS.md:59-66` 规定 `packages/domain`、`packages/contracts`、`packages/data-access` 的职责和依赖方向。
- `docs/architecture/module-boundaries.md:3-8` 给出 `apps/services -> application orchestration -> domain/contracts` 的默认依赖方向。
- `README.md:60-100` 的目录树预设 `apps/web`、`apps/desktop`、`apps/admin`、`services/api`、`services/worker`、`services/ai`、8 个 packages。
- `README.md:56` 明确说 CLI/自动化工具适配度“一般或较低”。

**影响**

- 一个 100 行的自动化脚本或单体 Web 应用，会被要求理解并继承分层 monorepo 架构。
- 与“禁止不必要的复杂化”和“按项目规模选择流程”的目标冲突。
- 技术选型尚未发生时，架构已经被预设，限制了真正的技术中立。

**建议**

- 把 `packages/domain/contracts/data-access` 从“强制架构”改为“可选架构模式”，在 `docs/architecture/tech-stack.md` 和 ADR 中按项目选择。
- 提供项目档位：Light（单应用/CLI）、Standard（单应用 + API/DB）、Full（多应用/多服务/桌面/RAG）。
- 源码目录不预先创建 17 个空模块；由 `init-project --profile` 生成需要的骨架，或由架构阶段决定。
- 保留“领域逻辑不依赖 UI/数据库/供应商 SDK”作为可选原则，不把它写成所有项目的强制目录结构。

#### P1-2 文档重复、权威位置不清

**证据**

- `README.md:120-219` 与 `新项目创建流程.md:9-337` 都是 7 步初始化流程，内容大幅重叠。
- `SECURITY.md` 与 `docs/security/security-baseline.md` 都定义安全基线，前者 33 行、后者 11 行，内容交叉。
- `AGENTS.md:68-88` 与 `README.md:236-254` 都重复 ERP/桌面/知识库专项约束。
- `docs/development/testing.md`、`docs/checklists/definition-of-done.md`、`docs/checklists/release-readiness.md` 在验证范围上交叉。
- `docs/README.md:5-16` 只是目录列表，没有说明“哪个文件是权威、哪个是摘要、哪个是模板”。

**影响**

- 规则修改时需要同步多处，容易出现“改了 A 没改 B”。
- AI 不知道该信哪一份，可能选择更宽松的版本。
- 文档数量增加，但可维护性下降。

**建议**

- 建立权威位置表（见目标架构），每个事实只保留一个权威来源，其他位置只链接。
- 合并 `README` 与 `新项目创建流程` 的流程正文到 `docs/DEVELOPMENT_WORKFLOW.md`；README 只保留快速开始和导航；`新项目创建流程.md` 改为简短指针或归档。
- 合并 `SECURITY.md` 与 `security-baseline.md`：`SECURITY.md` 作为安全政策/报告入口，`docs/rules/security.md` 作为工程规则，`docs/security/threat-model.md` 作为项目威胁模型。
- 测试/发布内容归入 `docs/quality/`，检查清单只引用门禁，不重复定义。

#### P1-3 升级指南与项目事实字段不一致

**证据**

- `docs/upgrading-template.md:3` 要求在 `PROJECT.md` 记录所用模板版本。
- `PROJECT.md` 没有“模板版本”字段；`scripts/init-project.mjs` 也不写入。
- `scripts/init-project.mjs:169` 生成的状态文件却要求“在 PROJECT.md 中记录所用模板版本”。

**影响**

- 派生项目无法从 `PROJECT.md` 判断基座版本。
- 升级时无法确定兼容范围。
- 文档给出的操作无法执行。

**建议**

- 在 `PROJECT.md` 增加：模板版本、流程档位、模板来源、初始化日期。
- `init-project.mjs` 自动写入模板版本和档位。
- 检查脚本验证字段存在且与 `VERSION` 一致。

#### P1-4 工具适配不完整，缺少可验证的入口矩阵

**证据**

- 只有 `CLAUDE.md` 一个桥接文件；Codex、Trae、DSH 没有适配说明、验证步骤或限制说明。
- `AGENTS.md:32-38` 提到 Claude Code、Codex、DeepSeek Harness，但没有说明各工具如何发现规则、哪些文件会被自动加载。
- `.gitignore:18-29` 忽略 `.claude/`、`.codex/`、`.cursor/`、`.trae/`、`.dsh/` 等目录；如果未来需要工具专属规则文件，默认不会被提交。
- 没有说明“统一规则源”和“工具专属配置”的边界。

**影响**

- 换工具后，AI 可能只读到工具默认规则，读不到项目专项规则。
- 无法判断某个工具是否真的加载了 `AGENTS.md`。
- 容易为每个工具复制一份规则，造成漂移。

**建议**

- 新增 `docs/ai-tools/TOOL_ADAPTERS.md`：Claude Code、Codex、Trae、DeepSeek Harness、通用工具的入口、机制、验证方法、限制。
- 明确 `AGENTS.md` 是唯一规则正文；`CLAUDE.md` 只做导入；其他工具优先读取 `AGENTS.md`。
- 记录已验证/未验证状态；不声称未测试的工具行为。
- 工具专属配置（模型、权限、MCP）不进入规则正文，放在各自忽略目录或本地配置。

#### P1-5 模板迭代/提升机制不完整

**证据**

- `VERSION`、`CHANGELOG.md`、`docs/upgrading-template.md` 已经存在。
- 但没有“项目复盘 → 改进建议 → 通用性/稳定性/复用价值评估 → 用户确认 → 进入模板”的流程。
- 没有提升标准，也没有“禁止把单个项目特殊需求直接提升为全局规则”的明确规则。
- `CHANGELOG.md` 只有 1.0.0 条目，没有影响/迁移说明模板。

**影响**

- 模板可能被单个项目的特殊需求污染。
- 好的经验无法稳定沉淀。
- 升级时缺少兼容性和迁移依据。

**建议**

- 新增 `docs/template/EVOLUTION.md`：改进建议模板、提升标准、审批流程、版本规则、废弃策略、发布检查。
- `CHANGELOG.md` 每条包含：类型、影响、迁移、验证。
- `template-manifest.json` 记录受管文件与合并策略，升级指南据此执行。
- 复盘阶段（第 16 阶段）强制产出“是否值得进入模板”的判断；用户确认后才提升。

#### P1-6 小项目过重、大项目能力不足，没有项目档位

**证据**

- 模板默认创建 17 个空模块目录（3 个应用 + 3 个服务 + 8 个共享包 + 3 个基础设施占位）。
- 所有项目都继承同一套文档骨架和 OpenSpec 规则。
- `README.md:56` 明确说 CLI/自动化、移动端、数据工程适配度低。
- 没有“轻量档/标准档/完整档”的裁剪规则。

**影响**

- 小项目被大量空目录和占位文档拖累，AI 容易在无关文件上消耗上下文。
- 大项目（多应用、RAG、桌面）缺少专项模板和门禁，仍然要自行补。
- 与“不要为了文档完整而创建没有实际用途的文档”冲突。

**建议**

- 定义 Light / Standard / Full 三档，配套 T1/T2/T3 文档层级。
- `init-project --profile` 生成对应骨架；未选模块和未选文档不创建。
- 阶段产物矩阵按档位裁剪，但 G1/G2/G3 和关键安全门禁不因档位降低。

#### P1-7 技术选型只有 ADR 入口，没有评估模板和候选对比机制

**证据**

- `docs/decisions/README.md` 说明重大技术选择应新建 ADR，`README.md:177-190` 也要求“重大技术选择使用 ADR”。
- 但 `PROJECT.md:22-32` 只有“待选择”的技术栈字段；没有技术选型模板、候选矩阵、成本/部署/维护对比、替代方案要求。
- `docs/architecture/` 没有 `tech-stack.md`；README 第 4 步只要求“初始化技术栈和质量门禁”，没有规定如何比较和记录选择依据。

**影响**

- AI 可能凭偏好选择框架，而不是根据需求、团队能力、维护成本和部署约束。
- 用户难以比较“推荐方案/替代方案”，也无法判断技术冻结的依据。
- 换技术/升级时缺少决策背景。

**建议**

- 新增 `docs/architecture/tech-stack.md`：评估维度、候选、矩阵、推荐/替代、成本、部署复杂度、维护成本、风险、ADR 链接。
- 在 G2 前要求技术选型 ADR 状态为 `accepted`/`frozen`；未经确认不得锁定。
- 在 `AGENTS.md` 中规定：技术栈变更属于 CR，需重新 G2。

#### P1-8 前后端/数据库职责只有原则，没有职责边界文档

**证据**

- `AGENTS.md:59-66` 只规定 `packages/domain`、`packages/contracts`、`packages/data-access` 的依赖方向；没有说明前端、后端、数据库各自负责什么、状态归谁、校验在哪一层、权限在哪一层执行。
- `docs/architecture/module-boundaries.md:3-16` 只有默认依赖方向和通用规则，没有前端/后端/数据库职责表。
- `docs/architecture/` 没有 API 契约模板；`packages/contracts/README.md` 只有 3 行职责说明。
- `docs/product/roles-and-permissions.md:16` 明确“前端菜单和按钮隐藏不构成权限控制”，但没有说明前端/后端/数据层的权限执行分工。

**影响**

- AI 可能把业务规则写在前端、把权限只做在 UI、或让数据库承担领域逻辑。
- 前后端对状态、校验、错误、权限的职责不一致，导致重复实现和漏洞。
- 模块边界文档无法回答“这个逻辑应该放哪一层”。

**建议**

- 新增 `docs/architecture/frontend-backend.md`：前端/后端/数据库职责、状态所有权、数据流、校验分层、权限执行点、错误处理、API 边界、缓存/离线策略。
- 在 `docs/architecture/api-contracts.md` 中明确契约是前后端唯一接口。
- 在模块模板中增加“前端职责/后端职责/数据职责”小节。
- 在 `AGENTS.md` 中引用该文档，避免重复长文。

### 4.3 P2：体验、一致性和可维护性问题

| 编号 | 问题 | 证据 | 建议 |
|---|---|---|---|
| P2-1 | README 过长且承担多种角色 | `README.md` 285 行，含介绍、目录、7 步初始化、日常流程、领域专项、安全、Git、升级 | 缩减为 100 行左右的人类入口，流程细节移到 workflow |
| P2-2 | 中文/英文混用 | `openspec/config.yaml` 为英文；文档正文为中文 | 规则和文档正文统一中文；代码、ID、路径用英文 |
| P2-3 | 命名风格不统一 | 根目录中文文件名 `新项目创建流程.md`，其他为英文 | 迁移为英文路径，保留中文标题；旧文件做指针或归档 |
| P2-4 | 拼写/术语错误 | `CONTRIBUTING.md:7` “跨田契约”应为“跨模块契约” | 修正并统一术语 |
| P2-5 | 缺少示例和冒烟测试 | 没有 `tests/` 脚本测试；CI 不运行初始化 | 新增 `scripts/smoke-template.mjs`，在临时目录生成派生项目并验证 |
| P2-6 | 没有可观测性/性能/AI 评测规范 | `PROJECT.md` 有非功能要求，但没有对应设计文档和验收 | 在 deployment/test plan 中增加可观测性、性能预算、AI/RAG 评测 |
| P2-7 | 空模块 README 都是 3 行 | 17 个占位文件，信息量低 | 由 profile 生成，或合并为一份 `docs/architecture/source-layout.md` |
| P2-8 | `docs/README.md` 没有阅读路径 | 只有目录列表 | 增加“新 AI / 新成员 / 产品 / 开发 / 发布”的阅读路径 |

### 4.4 规则冲突矩阵

| 编号 | 冲突 A | 冲突 B | 冲突内容 | 影响 | 处理建议 |
|---|---|---|---|---|---|
| C1 | `README.md:7,58,100` 技术中立 | `AGENTS.md:59-66`、`module-boundaries.md:3-8` 预设分层 monorepo | 一边说不绑定技术栈/架构，一边规定 packages/domain/contracts/data-access | 小项目被过度架构化；技术选型失去自由度 | 改为可选架构模式 + 项目档位 |
| C2 | `README.md:194` 模板治理规格可保留/清理 | `新项目创建流程.md:211` 说 `openspec/specs/` 初始为空；`:335` 要求示例 Spec 为 0 | 派生项目实际继承 3 个模板规格 | 新项目不知道是否该删；验收项自相矛盾 | 明确“模板仓库有治理规格；派生项目默认清空/归档” |
| C3 | `docs/upgrading-template.md:20-27` 整体 checkout `docs/architecture` | `docs/upgrading-template.md:34-41` 不要合并 module-boundaries 的项目决定 | 升级命令会覆盖项目架构决策 | 升级可能丢失项目事实 | 改为 manifest 分层同步，禁止整体覆盖 |
| C4 | `docs/upgrading-template.md:3` 要求在 PROJECT.md 记录模板版本 | `PROJECT.md` 无该字段；`init-project` 不写入 | 文档要求无法执行 | 升级无法判断基座版本 | 增加字段并自动写入 |
| C5 | `AGENTS.md:120` 使用“尚未配置”规范用语 | `check-template.mjs:67` 把“尚未配置”当占位符 | `--strict` 永远误报 | 严格门禁不可信 | 占位符只检查项目文档/模板标记，不检查规则正文 |
| C6 | `AGENTS.md:141-142` commit 前必须确认 | 用户全局规则允许本地 commit 自动执行 | 模板比全局更严格 | 用户每次 commit 被额外打断 | 改为“未经授权时确认；用户已授权自动本地 commit 时按授权执行；push 仍必须确认” |
| C7 | `README.md:7` 不附带示例 Spec | `openspec/specs/` 实际有 3 个治理规格 | “示例”定义不清 | 读者误解模板状态 | 区分“业务示例”和“模板治理规格” |
| C8 | `.gitignore:18-29` 忽略 `.trae/`、`.claude/` 等 | 未来可能需要工具专属规则文件 | 工具规则文件默认不能提交 | 工具适配只能依赖 AGENTS.md | 优先 AGENTS.md；确需工具文件时加窄例外并验证 |
| C9 | `README.md` 目录树列出全部模块 | `init-project` 裁剪模块后不更新 README | 初始化后文档与实际结构不一致 | 新 AI 读到错误目录 | README 不维护完整目录树，改链接模块清单 |
| C10 | `README.md:197` 推荐固定 `openspec@1.6.0` | `check-template.mjs:120` 调用全局 `openspec` | 版本可能不一致 | 本地校验与 CI 结果不同 | 检查脚本显式使用固定版本或校验版本 |
| C11 | `AGENTS.md:34` 说 `.ai/` 是状态权威之一 | `README.md:281` 说状态以 `.ai/STATUS.md` 为准 | 状态权威位置重复 | 可能维护两份状态 | 迁移为单一 `PROJECT_STATE.md`，`.ai/` 只留交接 |
| C12 | `AGENTS.md:14` L2/L3 一次确认 | 目标要求 G1/G2/G3 三个人工审批点 | 确认粒度不足 | 需求/架构/交付无法分别冻结 | 在任务分级之上增加阶段门禁 |

---

## 5. 缺失能力矩阵

按你提出的 A–G 能力清单核对：

| 能力组 | 现有 | 缺失 | 目标载体 |
|---|---|---|---|
| A. AI 规则管理 | `AGENTS.md`、`CLAUDE.md`、`.agents/skills` | 规则编号/级别/范围/触发/检查、专项规则索引、工具适配矩阵 | `AGENTS.md` + `docs/rules/` + `docs/ai-tools/` |
| B. 项目资料管理 | `PROJECT.md`、`docs/product/domain-model.md`、`roles-and-permissions.md` | PRD、功能清单、业务流程、页面规划、成功指标 | `docs/product/` |
| C. 技术架构管理 | `docs/architecture/` 4 个原则文件 | 技术选型、前后端职责、数据库设计、API 契约、部署架构、技术决策模板增强 | `docs/architecture/` + `docs/decisions/` |
| D. 模块开发管理 | 模块边界表 | 模块清单、模块文档、模块任务、进度、验收记录 | `docs/modules/` + OpenSpec + `PROJECT_STATE.md` |
| E. UI Design System | 4 条 UI 原则 | 视觉规范、Tokens、布局、组件、交互、无障碍、视觉验收、组件资产 | `docs/design/` + `design/` + `packages/ui` |
| F. 工程质量管理 | 测试原则、DoD、发布清单 | 测试计划、测试用例、缺陷、技术债、代码审查、CI、交付记录 | `docs/quality/` |
| G. 项目状态管理 | `.ai/STATUS.md`、`.ai/HANDOFF.md` | 当前阶段、门禁状态、冻结决策、质量命令状态、下一步 | `PROJECT_STATE.md` + `docs/project/GATES.md` + `.ai/HANDOFF.md` |
| 流程 | L0–L3 任务分级 | 16 阶段、G1–G3、冻结/CR、档位 | `docs/DEVELOPMENT_WORKFLOW.md` |
| 迭代 | VERSION/CHANGELOG/升级指南 | 改进建议、提升标准、审批、废弃、兼容性 | `docs/template/EVOLUTION.md` + manifest |
| 验证 | 链接/密钥/占位符检查 | 必需文件、规则 ID、门禁、工具入口、冒烟测试 | `scripts/check-template.mjs` + `scripts/smoke-template.mjs` |

---

## 6. 可以保留的内容

以下资产有实际价值，不建议推翻：

1. **L0–L3 风险分级**：按行为风险、影响半径、不可逆性分级，文件数量不作为单独升级条件。这是现有模板最成熟的设计，应保留并嵌入 16 阶段流程。
2. **OpenSpec change 流程**：proposal / design / tasks / spec 的结构适合中大型变更；应保留为“变更级规格”，与 PRD、模块文档分工。
3. **主模块 / 受影响模块 / 公共边界**：比责任田、Owner、守门人更轻，适合中小项目；应保留并扩展为模块清单。
4. **ADR**：重要技术决策可追溯；应保留并增加 `frozen` 状态、决策类别、可逆性、影响模块。
5. **安全基线**：SECURITY.md 的方向正确；应保留内容，消除重复，补充工程规则。
6. **`.ai/` 交接**：跨工具短期状态和交接是有效设计；应保留 HANDOFF，迁移 STATUS。
7. **初始化/检查脚本**：无第三方依赖、可交互、可裁剪，方向正确；应加固而不是重写。
8. **版本/CHANGELOG/升级指南**：已有 SemVer 和升级意识；应保留并完善。
9. **领域专项**：ERP、桌面、知识库/AI 的边界规则方向正确；应保留并配套模板与验收。
10. **模板质量 CI**：已有最小 CI；应扩展为模板结构、规则、冒烟测试门禁。
11. **`.editorconfig`、`.gitattributes`、`.gitignore`、`.env.example`**：基础工程卫生良好；按新结构调整即可。
12. **`docs/checklists`、`docs/decisions`、`docs/data`、`docs/development`**：职责合理，保留并重组，不重复造。
13. **README 的“模板解决什么问题”和“启动真实项目”思路**：内容有价值，但应压缩、去重、迁移到 workflow。
14. **`新项目创建流程.md` 的检查清单**：可以作为 DoR/DoD 和 workflow 的素材，不必保留全文。

---

## 7. 建议调整的内容

| 现有内容 | 调整建议 | 原因 |
|---|---|---|
| `AGENTS.md` | 拆为“总入口 + 专项规则索引”；保留原则、分级、门禁、验证、危险操作 | 降低单文件复杂度，支持按任务加载 |
| `README.md` | 缩减为人类快速开始 + 导航；移出 7 步流程和领域细节 | 避免与 workflow 重复 |
| `新项目创建流程.md` | 合并进 `docs/DEVELOPMENT_WORKFLOW.md`；保留短指针或归档 | 单一流程来源 |
| `PROJECT.md` | 增加模板版本、流程档位、MVP、成功指标、页面/功能摘要 | 支撑升级、档位和 G1 |
| `.ai/STATUS.md` | 迁移为根目录 `PROJECT_STATE.md`；`.ai/` 只保留 HANDOFF 和说明 | 根目录更易被发现；承载门禁和质量状态 |
| `.ai/HANDOFF.md` | 增加分支、提交、门禁、质量证据、下一步 | 跨工具接手需要可验证基线 |
| `SECURITY.md` / `security-baseline.md` | 合并重复内容；SECURITY 作为政策入口，rules/security 作为工程规则 | 单一权威 |
| `docs/development/testing.md` / `release.md` | 测试归入 `docs/quality/test-plan.md`，发布归入 `docs/quality/delivery.md` | 质量职责集中 |
| `docs/checklists/*` | DoR/DoD 引用质量门禁，不重复定义 | 避免多处标准漂移 |
| `docs/upgrading-template.md` | 改为 manifest 分层同步；禁止整体覆盖项目决策 | 防止升级数据丢失 |
| `scripts/init-project.mjs` | 幂等/安全、profile 生成、包含 infra、写入版本/档位 | 修复数据丢失和裁剪不完整 |
| `scripts/check-template.mjs` | 增加 profile/ci/strict、必需文件、规则 ID、门禁、版本校验 | 让检查真正可阻断 |
| `.github/workflows/template-quality.yml` | 使用 `--ci` 模式，增加 smoke test 和模板结构检查 | 防止 CI 误通过 |
| `openspec/config.yaml` | 增加项目状态、门禁、PRD、模块、设计、质量规则 | 与新流程一致 |
| `docs/architecture/module-boundaries.md` | 从“强制分层”改为“可选架构模式 + 项目决定” | 技术中立 |
| `docs/README.md` | 改为权威位置表和阅读路径 | 让 AI/人快速定位 |
| 17 个空模块 README | 改为 profile 生成，或合并为源码布局说明 | 降低小项目噪音 |
| `README.md` 目录树 | 不再列出全部模块，链接 `PROJECT.md`/模块清单 | 避免初始化后过期 |

---

## 8. 建议新增的内容

### 8.1 流程与状态

- `docs/DEVELOPMENT_WORKFLOW.md`：16 阶段、Light/Standard/Full 档位、G1/G2/G3、每阶段目标/输入/操作/AI/人工/输出/验收/完成条件。
- `PROJECT_STATE.md`：当前阶段、门禁、冻结决策、任务、阻塞、下一步、质量命令状态。
- `docs/project/GATES.md`：G1/G2/G3 审批记录、冻结范围、工件版本、冻结后 CR。
- `docs/checklists/definition-of-ready.md`：任务进入开发前的就绪检查。

### 8.2 规则

- `docs/rules/RULES-INDEX.md`：规则总索引（ID、级别、范围、触发、检查、文件）。
- `docs/rules/frontend.md`、`backend.md`、`database.md`、`ui-ux.md`、`components.md`、`testing.md`、`security.md`、`documentation.md`。
- `docs/ai-tools/TOOL_ADAPTERS.md`：Claude Code / Codex / Trae / DeepSeek Harness / 通用工具入口矩阵与验证方法。

### 8.3 产品与架构

- `docs/product/prd.md`：PRD 模板（目标、用户、MVP、非目标、FR/NFR、验收、依赖、开放问题）。
- `docs/product/features.md`：功能清单（ID、优先级、模块、状态、验收）。
- `docs/product/flows.md`：业务流程（角色、触发、主流程、异常、权限）。
- `docs/product/pages.md`：页面规划（页面 ID、路由、角色、布局、组件、状态）。
- `docs/architecture/tech-stack.md`：技术选型矩阵（推荐、替代、优缺点、维护成本、部署复杂度、决策依据）。
- `docs/architecture/database-design.md`：实体、关系、约束、索引、租户、时间/金额、迁移策略。
- `docs/architecture/api-contracts.md`：API 约定、端点、错误、认证、版本、幂等、分页。
- `docs/architecture/deployment.md`：运行拓扑、环境、配置、可观测性、备份、回滚。
- `docs/decisions/ADR-000-template.md` 增强：`frozen` 状态、决策类别、可逆性、影响模块、复审日期。

### 8.4 模块

- `docs/modules/README.md`：模块清单、生命周期、文档规则、验收规则。
- `docs/modules/_TEMPLATE.md`：模块开发文档模板（覆盖你列的 13 项 + 状态/验收/变更记录）。

### 8.5 UI Design System

- `docs/design/README.md`：设计系统分层与使用方式。
- `docs/design/principles.md`：通用设计原则（层级、一致性、反馈、克制、无障碍）。
- `docs/design/tokens.md`：Design Tokens 规范（颜色、字体、间距、圆角、阴影、动效、断点、z-index）。
- `docs/design/layout.md`：应用壳、页面模板、栅格、响应式、密度。
- `docs/design/components.md`：组件注册表（名称、路径、职责、props、events、场景、示例、限制、测试状态）。
- `docs/design/interactions.md`：状态、表单、表格、弹窗、导航、反馈、键盘。
- `docs/design/accessibility.md`：WCAG 2.2 AA、焦点、对比度、标签、减少动效。
- `docs/design/visual-acceptance.md`：视觉验收清单和证据要求。
- `docs/design/components/_TEMPLATE.md`：单组件文档模板。
- `design/tokens.json`、`design/tokens.css`：跨框架 token 源和参考实现。

### 8.6 质量

- `docs/quality/quality-gates.md`：Light/Standard/Full 门禁矩阵、命令槽位、证据格式。
- `docs/quality/test-plan.md`：测试范围、层级、环境、数据、自动化、进入/退出标准、AI/RAG 评测。
- `docs/quality/test-cases.md`：测试用例模板（ID、需求、前置、步骤、预期、类型、自动化、状态）。
- `docs/quality/defects.md`：缺陷记录。
- `docs/quality/tech-debt.md`：技术债记录。
- `docs/quality/code-review.md`：代码审查清单和阻断条件。
- `docs/quality/ci.md`：CI 阶段、必需检查、分支保护、产物。
- `docs/quality/delivery.md`：交付记录、迁移、回滚、发布后验证。

### 8.7 模板迭代与验证

- `docs/template/EVOLUTION.md`：改进建议、提升标准、审批、版本、废弃、兼容。
- `template-manifest.json`：受管文件、合并策略、项目自有文件。
- `scripts/smoke-template.mjs`：派生项目冒烟测试（Light/Standard）。
- `docs/examples/WALKTHROUGH.md`：一份 Light 档的填写示例（可选，严格标注为示例）。
- `docs/TEMPLATE_ACCEPTANCE.md`：阶段 C 验收报告（实施后生成）。

---

## 9. 优化优先级与实施顺序

### 9.1 优先级

| 优先级 | 内容 | 理由 |
|---|---|---|
| P0 | 流程与门禁、PRD、模块文档、UI 设计系统、组件注册表、质量门禁、规则 ID 化、脚本数据丢失/CI 误通过修复 | 直接决定模板是否能成为“可执行标准” |
| P1 | 技术选型机制、工具适配矩阵、模板迭代机制、文档去重、项目档位、冒烟测试 | 决定模板能否长期维护和跨项目复用 |
| P2 | README 精简、命名/语言统一、空模块清理、示例、可观测性/性能/AI 评测补充 | 体验和完整性优化 |

### 9.2 建议实施顺序

1. **B0 基线**：建立 Git 基线/备份，确认不删除任何现有文件；记录当前快照。
2. **B1 规则与流程**：`AGENTS.md` 重构、`docs/rules/`、`docs/DEVELOPMENT_WORKFLOW.md`、`GATES.md`、`PROJECT_STATE.md`、`PROJECT.md`、工具适配。
3. **B2 产品与架构**：PRD、功能、流程、页面、技术选型、系统架构、数据库、API、部署、ADR。
4. **B3 模块与 UI**：模块清单/模板、设计系统、Tokens、组件注册表。
5. **B4 质量**：质量门禁、测试计划/用例、缺陷/技术债、代码审查、CI、交付。
6. **B5 工具与升级**：脚本 v2、manifest、CI、版本/CHANGELOG/升级指南、模板迭代。
7. **B6 验证**：链接/重复/规则 ID/门禁检查、smoke 派生项目、工具入口验证、验收报告。

---

## 10. 审计结论

**现有模板值得保留，但不应该继续在 1.0.0 上做增量补丁。**

它已经具备一套好的“治理内核”：风险分级、OpenSpec、模块边界、ADR、安全、状态/交接、版本化。这些是很多模板没有的资产。

但它缺少的是“工程执行系统”：

- 没有需求基线，所以 AI 仍然可以先写代码；
- 没有模块事实，所以 AI 仍然只能靠聊天记录理解项目；
- 没有设计系统，所以 UI 仍然靠临时发挥；
- 没有组件资产，所以重复开发无法避免；
- 没有质量门禁，所以“完成”仍然可以口头声明；
- 没有阶段审批，所以已确认方案仍然可以被悄悄改掉；
- 没有工具适配和模板迭代，所以换工具和长期维护仍然不可控。

**因此，建议将目标版本定为 `2.0.0`，保留现有治理内核，按“规则与流程 → 产品与架构 → 模块与 UI → 质量与工具 → 验证与交付”的顺序重构，而不是简单增加 Markdown 数量。**

阶段 A 的下一步是：阅读 `docs/TEMPLATE_ARCHITECTURE.md` 的目标架构和 `docs/TEMPLATE_REFACTOR_PLAN.md` 的文件变更清单，确认关键决策后进入阶段 B。
