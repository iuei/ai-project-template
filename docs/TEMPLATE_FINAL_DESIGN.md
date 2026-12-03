# AI Project Template 最终架构定稿

> 版本：`2.0-final-draft`
> 状态：**待人工批准；批准前不实施、不修改任何现有文件**
> 依据：`TEMPLATE_AUDIT.md`、`TEMPLATE_ARCHITECTURE.md`、`TEMPLATE_REFACTOR_PLAN.md`、`TEMPLATE_SIMPLIFICATION_REVIEW.md`、当前 `AGENTS.md` 与模板目录/脚本
> 生效规则：**批准后，本文件是唯一执行依据**；`TEMPLATE_ARCHITECTURE.md`、`TEMPLATE_REFACTOR_PLAN.md` 归档为历史，不再作为实施依据；`TEMPLATE_AUDIT.md`、`TEMPLATE_SIMPLIFICATION_REVIEW.md` 作为决策依据保留。

---

## 定稿摘要

最终模板采用 **Core + Extensions + Optional**：

- **Core 文件（母模板）**：7 份说明文档 + 6 份按需模板 + 7 项配置/桥接 + 2 个工具脚本，共 22 个文件；另加 12 个模板维护文件（不在派生项目保留）。
- **Extensions**：产品、架构、数据/API、设计、质量、模块、4 个规则文件，按能力启用；
- **Optional**：OpenSpec、CI/CD、多 Agent、桌面、RAG/AI、威胁模型、组件文档、高级质量；
- **三档**：Light / Standard / Full；默认 **8 阶段**，16 步作为 Full 附录；
- **门禁**：G1/G2/G3 保留；Light 合并 G1/G2，Standard/Full 独立；
- **状态**：`PROJECT_STATE.md` 是阶段、门禁、任务、质量、交接的唯一权威；
- **技术中立**：核心不预设任何框架、语言、数据库或云服务；
- **模板自身维护**：只存在于母模板的 `docs/template/`，不进入派生项目。

---

## 1. 最终架构原则

1. **核心少而明确**：所有项目都需要的内容才进 Core；能用扩展表达的，不放进 Core。
2. **按需加载**：规则、文档、质量门禁由 `profile` + `capabilities` 决定，不预防性读取全部内容。
3. **按需生成**：初始化只生成 Core；Products/Architecture/Design/Quality 等文档由 AI 在触发条件成立时从 5 份文档模板 + ADR 模板生成。
4. **单一权威**：同一事实只保留一个权威文件；其他位置只链接。
5. **门禁保留、形式简化**：G1/G2/G3 是人的决策点，不能取消；Light 可以合并，但不能跳过。
6. **技术中立**：核心规则/模板/脚本不出现默认技术栈；技术选择在项目中通过 ADR 确认。
7. **脚本只做确定性工作**：初始化、检查；不生成文档、不搭建架构、不自动审批。
8. **模板维护与项目事实分离**：模板审计、演进、升级指南不进入派生项目的日常文档。
9. **验证以证据为准**：未执行、未配置、不适用必须如实标注；不得伪造通过。
10. **不覆盖用户文件**：初始化/升级默认保护已有内容；删除/覆盖必须显式确认。

### 1.1 技术中立性约束

- Core 的规则/流程/模板/脚本不出现 Vue、React、Python、FastAPI、Node.js、PostgreSQL、Docker 等默认技术栈。
- `PROJECT.md` 的技术栈字段保持“待选择”；`ARCHITECTURE.md` 模板只给评估维度、候选示例和决策记录格式，示例必须标注“非默认”。
- 初始化脚本只用 Node.js 运行模板工具，不代表项目技术栈；不在根目录加 `package.json`。
- UI/DB/API/桌面/RAG 文档是可选扩展，不因模板存在而要求项目使用对应技术。
- 技术栈冻结由 G2 + ADR 确认；变更走 CR。

---

## 2. 最终目录结构

### 2.1 母模板仓库

```text
.
├─ AGENTS.md                     # Core：12 条核心规则 + 扩展索引 + 工具入口
├─ CLAUDE.md                     # Core：只导入 AGENTS.md
├─ README.md                     # Core：人类快速开始
├─ PROJECT.md                    # Core：项目事实 + profile + capabilities
├─ PROJECT_STATE.md              # Core：阶段/门禁/任务/质量/最近交接
├─ SECURITY.md                   # Core：最小安全政策
├─ LICENSE
├─ .editorconfig
├─ .gitattributes
├─ .gitignore
├─ .env.example
├─ template-manifest.json        # 受管文件 replace/merge/never + 版本
│
├─ docs/
│  ├─ README.md                  # Core：文档激活矩阵 + 阅读路径
│  ├─ WORKFLOW.md                # Core：8 阶段 + 16 步附录 + G1/G2/G3 + CR + DoR/DoD
│  ├─ decisions/
│  │  └─ ADR-000-template.md     # Core：ADR 模板
│  ├─ _templates/                # Core：5 份按需文档模板（不是活跃文档；另有 ADR 模板）
│  │  ├─ PRODUCT.md
│  │  ├─ ARCHITECTURE.md
│  │  ├─ DESIGN_SYSTEM.md
│  │  ├─ QUALITY.md
│  │  └─ MODULE.md
│  └─ template/                  # 模板自身维护（派生项目不保留）
│     ├─ README.md               # 1 页：模板是什么/怎么维护
│     ├─ DECISIONS.md            # 1–2 页：最终决策记录
│     ├─ UPGRADING.md            # 派生项目安全升级指南
│     └─ history/                # 审计/旧架构/旧计划/精简评估，只读历史
│
├─ scripts/
│  ├─ init-project.mjs           # Core：初始化（不生成可选文档）
│  └─ check-template.mjs         # Core：结构/链接/规则/门禁检查
├─ tests/
│  └─ template/
│     └─ smoke.mjs               # 模板开发者测试；派生项目不保留
├─ .github/
│  └─ workflows/
│     └─ template-quality.yml    # 模板自身 CI；派生项目不继承
├─ VERSION                       # 模板版本
└─ CHANGELOG.md                  # 模板变更记录
```

**不存在**：

- `apps/`、`services/`、`packages/`、`infra/` 的固定空目录；
- `openspec/` 的默认目录（Optional）；
- `.ai/` 的默认目录（Optional，交接并入 `PROJECT_STATE.md`）；
- 任何“待填写”的空业务文档。

### 2.2 派生项目初始化后

```text
.
├─ AGENTS.md
├─ CLAUDE.md
├─ README.md
├─ PROJECT.md                    # 已填项目名/模板版本/profile/capabilities
├─ PROJECT_STATE.md              # 初始状态
├─ SECURITY.md
├─ LICENSE
├─ .editorconfig
├─ .gitattributes
├─ .gitignore
├─ .env.example
├─ template-manifest.json        # 保留，用于检查/升级
├─ docs/
│  ├─ README.md
│  ├─ WORKFLOW.md
│  ├─ decisions/ADR-000-template.md
│  └─ _templates/                # 5 份模板 + ADR 模板保留，按需生成
└─ scripts/
   └─ check-template.mjs         # 保留；init 脚本在成功后移除
```

**默认不生成**：

- `docs/PRODUCT.md`、`ARCHITECTURE.md`、`DATA_API.md`、`DESIGN_SYSTEM.md`、`QUALITY.md`；
- `docs/MODULES.md`、模块文档、`docs/DEPLOYMENT.md`、`THREAT_MODEL.md`；
- `docs/DESKTOP.md`、`docs/KNOWLEDGE.md`；
- `openspec/`、`.ai/`、`.agents/`、`.github/workflows/`、`apps/services/packages/infra`；
- `tests/template/`、`docs/template/`、`TEMPLATE_*`、模板 `VERSION`/`CHANGELOG`。

这些由 `PROJECT.md` 的 `capabilities` 触发，由 AI 在需要时从 `docs/_templates/` 生成。

### 2.3 现有文件处置

| 现有文件/目录 | 处置 | 目标 |
|---|---|---|
| `AGENTS.md` | 重写 | Core 12 条 + 扩展索引 + 工具入口 |
| `README.md` + `新项目创建流程.md` | 合并 | `README.md` 快速开始；流程进 `docs/WORKFLOW.md`；旧文件指针 |
| `PROJECT.md` | 扩展 | 模板版本/profile/capabilities/产品/架构 Brief |
| `.ai/STATUS.md` | 迁移 | `PROJECT_STATE.md`；旧文件指针一个版本 |
| `.ai/HANDOFF.md` | 默认合并 | `PROJECT_STATE.md` 的“最近交接”；多 Agent 时可选独立 |
| `.ai/README.md` | 合并 | `docs/README.md`/`AGENTS.md` |
| `SECURITY.md` + `docs/security/security-baseline.md` | 合并 | `SECURITY.md` 政策 + `docs/rules/security.md` 规则；旧基线指针 |
| `docs/product/*` | 合并/指针 | `docs/_templates/PRODUCT.md`；复杂项目可拆 `DOMAIN.md`/`ROLES.md` |
| `docs/architecture/*` | 合并/指针 | `docs/_templates/ARCHITECTURE.md`；DB/API 归 `DATA_API.md`；旧文件指针 |
| `docs/data/*` | 合并/指针 | `ARCHITECTURE.md` 数据章节或 `DATA_API.md` |
| `docs/development/testing.md` | 合并 | `docs/QUALITY.md` 测试章节；旧文件指针 |
| `docs/development/release.md` | 合并 | `docs/QUALITY.md` 交付章节；旧文件指针 |
| `docs/checklists/*` | 合并 | `docs/WORKFLOW.md` 的 DoR/DoD/发布检查 |
| `docs/decisions/README.md` | 合并 | `docs/README.md` 的 ADR 索引；保留 ADR 模板 |
| `docs/desktop/*` | 合并 | 可选 `docs/DESKTOP.md`（桌面项目） |
| `docs/knowledge/*` | 合并 | 可选 `docs/KNOWLEDGE.md`（RAG/AI 项目） |
| `docs/security/threat-model.md` | 按需 | 可选 `docs/THREAT_MODEL.md` |
| `docs/TEMPLATE_AUDIT.md`、`TEMPLATE_ARCHITECTURE.md`、`TEMPLATE_REFACTOR_PLAN.md`、`TEMPLATE_SIMPLIFICATION_REVIEW.md` | 归档 | `docs/template/history/`；派生项目不生成 |
| `docs/TEMPLATE_FINAL_DESIGN.md` | 批准后转为决策记录/历史 | 当前是唯一执行依据；实施后归档到 `docs/template/history/` 或合并进 `DECISIONS.md` |
| `docs/upgrading-template.md` | 移动 | `docs/template/UPGRADING.md`；简化为 50 行以内 |
| `apps/services/packages/infra` 空 README | 删除候选 | 需确认；由项目按实际架构创建 |
| `openspec/` | Optional | 默认不进入派生项目；`--with openspec` 才启用 |
| `scripts/init-project.mjs` | 重写 | 只做初始化事实/状态/清理模板文件 |
| `scripts/check-template.mjs` | 重写 | Core + enabled extensions 检查 |
| `scripts/README.md` | 合并 | 根 `README.md` 或脚本头注释 |
| `VERSION` / `CHANGELOG.md` | 模板专用 | 派生项目不保留；模板版本写入 `PROJECT.md` |

**原则**：先迁移内容并验证，再改指针，最后经确认删除；不直接删除未经确认的文件。

### 2.4 文件分类与 Core 计数

不再把“文档数量”和“总文件数量”混在一起。分类如下：

| 类别 | 文件 | 数量 | 派生项目是否保留 |
|---|---|---|---:|---|
| A. 核心说明文档 | `AGENTS.md`、`README.md`、`PROJECT.md`、`PROJECT_STATE.md`、`SECURITY.md`、`docs/README.md`、`docs/WORKFLOW.md` | 7 | 保留 |
| B. 核心配置/桥接 | `CLAUDE.md`、`template-manifest.json`、`.editorconfig`、`.gitattributes`、`.gitignore`、`.env.example`、`LICENSE` | 7 | 保留 |
| C. 工具脚本 | `scripts/init-project.mjs`、`scripts/check-template.mjs` | 2 | 母模板 2；派生项目 1（init 后移除） |
| D. 按需文档模板 | `docs/_templates/PRODUCT.md`、`ARCHITECTURE.md`、`DESIGN_SYSTEM.md`、`QUALITY.md`、`MODULE.md`、`docs/decisions/ADR-000-template.md` | 6 | 保留（不激活） |
| E. 可选扩展文件 | `docs/PRODUCT.md`、`ARCHITECTURE.md`、`DATA_API.md`、`DESIGN_SYSTEM.md`、`QUALITY.md`、`TRACKING.md`、`MODULES.md`、`DEPLOYMENT.md`、`DESKTOP.md`、`KNOWLEDGE.md`、`THREAT_MODEL.md`、`docs/rules/*`、`CONTRIBUTING.md`、`design/tokens.*`、`openspec/` 等 | 0（默认） | 按 `capabilities` 生成 |
| F. 模板维护文件 | `docs/template/README.md`、`DECISIONS.md`、`UPGRADING.md`、`history/*`（4 份历史 + 实施后归档的定稿 1 份）、`VERSION`、`CHANGELOG.md`、`tests/template/smoke.mjs`、`.github/workflows/template-quality.yml` | 12 | 不保留 |

**计数结论**：

- **Core 文件 = 22**（A 7 + B 7 + C 2 + D 6）；不是“9 份文档”。
- **派生项目基线文件 = 21**（母模板 22 减去 `init-project.mjs`）。
- **模板维护文件 = 12**（3 个 `docs/template/` 说明 + 5 份 history（4 历史 + 定稿归档）+ VERSION/CHANGELOG + smoke + 模板 CI），不进入派生项目。
- **活跃文档**只统计 A + 已生成的 E；D 是模板，不计入活跃文档；B/C/F 不是文档。

---

## 3. 核心规则清单

### 3.1 `AGENTS.md` 的 12 条核心规则

`AGENTS.md` 目标 100–130 行，只保留所有任务都适用的规则：

| ID | 规则 | 检查方式 |
|---|---|---|
| GOV-01 | 修改任务开始读 `AGENTS.md`、`PROJECT.md`、`PROJECT_STATE.md`；L0 只读必要上下文；L2/L3 或进入新阶段/门禁时再读 `docs/WORKFLOW.md`；修改前输出任务卡 | 任务卡“已读” |
| GOV-02 | 按 L0–L3 分级；文件数量不作为升级依据 | 任务卡 |
| GOV-03 | G1/G2 未通过，不写业务代码；原型必须隔离并标注 | `PROJECT_STATE` 门禁状态 |
| GOV-04 | 冻结后的范围/技术/架构/UI/数据/API 变更必须 CR + 人工确认 | 门禁记录/CR |
| GOV-05 | 新增组件/服务/工具前，先查现有实现/注册表；优先复用 | 任务卡 + PR |
| GOV-06 | 同一事实只保留一个权威文件；其他位置只链接 | 文档审查 + 检查脚本 |
| GOV-07 | 不为了“完整”增加无消费者的文档、规则、脚本；按 profile/capabilities 裁剪 | 模板评审 |
| GOV-08 | 每个修改识别一个主模块/受影响模块/公共边界；不做无关修改 | 任务卡 |
| GOV-09 | 代码/配置/接口/UI 变化必须判断文档影响；更新或写“不适用 + 原因” | 变更清单/PR |
| GOV-10 | 验证必须真实执行并记录范围/结果；未配置/未执行不得标为通过 | 验证证据 |
| GOV-11 | 删除/迁移/权限/批量/第三方切换必须人工确认；不得自动执行 | 确认记录 |
| GOV-12 | 规则冲突时停止并报告；`AGENTS.md` 是唯一入口，`CLAUDE.md` 只导入 | 冲突记录 |

**简单任务不读全套**：L0 只读必要上下文，不建任务卡、不读 WORKFLOW；L1 只读 AGENTS/PROJECT/STATE + 目标模块，不默认读扩展规则；只有 L2/L3、跨模块、新阶段或门禁相关任务才加载 WORKFLOW、扩展规则和规格。扩展规则按任务类型加载，禁止预防性全量读取。

**文档同步矩阵**（GOV-09 的配套，不单独建规则文件）：

| 变更 | 检查/更新 |
|---|---|
| 需求/范围 | `PROJECT.md` 的 Product Brief；`docs/PRODUCT.md`（如已生成） |
| 技术/架构 | `PROJECT.md` 技术栈摘要；`docs/ARCHITECTURE.md`/ADR（如已生成） |
| 数据库/API | `docs/DATA_API.md`（如已生成） |
| UI/组件 | `docs/DESIGN_SYSTEM.md`（如已生成） |
| 质量/发布 | `docs/QUALITY.md`/`PROJECT_STATE.md` |
| 模块职责 | `PROJECT.md` 模块表；`docs/MODULES.md`（如已生成） |
| 规则/流程 | `AGENTS.md`/`docs/WORKFLOW.md`/`CHANGELOG` |

### 3.2 扩展规则文件

| 文件 | 前缀 | 加载条件 | 规则数 |
|---|---|---|---:|
| `docs/rules/frontend-ui.md` | FE / UI / CMP | 有前端/UI/组件任务 | 10–12 |
| `docs/rules/backend-data.md` | BE / DB / API | 有后端/数据库/API | 10–12 |
| `docs/rules/testing-quality.md` | TEST | 测试/验收/质量任务 | 8 |
| `docs/rules/security.md` | SEC | 认证/敏感数据/桌面/AI/多租户 | 8 |

- 不再单独建 `RULES-INDEX.md`：AGENTS 内有一张“扩展规则索引”；
- 不再单独建 `TOOL_ADAPTERS.md`：AGENTS 内有一张工具入口表；
- 不再单独建 `documentation.md`：文档规则就是 GOV-06/GOV-09；
- 合并文件不合并 ID：`FE/UI/CMP/BE/DB/TEST/SEC` 前缀保留，索引按文件分组。

### 3.3 旧 AGENTS 内容去向

| 旧内容 | 去向 |
|---|---|
| L0–L3、上下文路由 | GOV-01/GOV-02 |
| OpenSpec 触发 | Optional 扩展；`docs/WORKFLOW.md` 说明触发 |
| 多 Agent 协作 | `PROJECT_STATE.md` 交接章节；多 Agent 可选 `.ai/HANDOFF.md` |
| 模块边界 | `docs/ARCHITECTURE.md`/`docs/MODULES.md`；AGENTS 只要求“变更时读取” |
| `packages/domain/contracts/data-access` 强制架构 | 移出全局；作为 `ARCHITECTURE.md` 的可选模式 |
| ERP/桌面/知识库细节 | 对应扩展/可选文档；不默认加载 |
| 数据/API/UI 细节 | `backend-data.md`、`frontend-ui.md`、`DESIGN_SYSTEM.md` |
| 验证/执行环境/危险操作/Git | 保留在 AGENTS 核心规则 |
| “commit 前必须确认” | 改为“本地 commit 按用户授权；push/PR/强推必须确认” |

### 3.4 不同工具规则冲突处理

- `AGENTS.md` 是唯一规则正文；`CLAUDE.md` 只包含 `@AGENTS.md`。
- Codex、Trae、DeepSeek Harness 读取项目根 `AGENTS.md`；不维护工具专属规则副本。
- 工具专属配置（模型/权限/MCP/IDE）放本地忽略目录，不进入规则。
- 冲突优先级：**用户当前明确指令 > 已冻结项目决策 > AGENTS > 扩展规则 > 工具默认**。
- 发现工具全局规则与项目规则冲突：按项目规则执行并报告，不静默覆盖。
- 不夸大未验证工具行为；未验证的适配标注“待验证”。

---

## 4. Extensions 和 Optional 清单

### 4.1 Extensions（按能力启用）

| 扩展 | 触发条件 | 生成/保留文件 | 说明 |
|---|---|---|---|
| 产品 | Standard/Full；或有正式需求 | `docs/PRODUCT.md` | PRD/功能/流程/页面/角色/领域摘要；Light 写在 `PROJECT.md` |
| 架构 | Standard/Full；或有技术选型 | `docs/ARCHITECTURE.md` | 技术选型/系统/前后端/模块/数据/依赖；不含 DB/API 细节 |
| 数据/API | 有 DB 或 API | `docs/DATA_API.md` | 数据库设计 + API 契约；可引用 OpenAPI |
| 设计系统 | 有 UI | `docs/DESIGN_SYSTEM.md`；可选 `design/tokens.*` | 原则/tokens/布局/组件/交互/无障碍/视觉验收 |
| 质量 | Standard/Full；或有交付 | `docs/QUALITY.md` | 门禁/测试/审查/CI/交付/回滚 |
| 缺陷/债 | 有持续缺陷或技术债 | `docs/TRACKING.md` | BUG/DEBT 表；小项目并入 `PROJECT_STATE` |
| 模块 | 多模块/独立契约 | `docs/MODULES.md` + 必要模块文档 | 单模块只写 `PROJECT.md` 模块表 |
| 部署 | 有部署/发布 | `docs/DEPLOYMENT.md` | 环境/拓扑/可观测性/备份/回滚 |
| 前端规则 | 前端/UI 任务 | `docs/rules/frontend-ui.md` | FE/UI/CMP |
| 后端规则 | 后端/DB/API 任务 | `docs/rules/backend-data.md` | BE/DB/API |
| 测试规则 | 测试/验收 | `docs/rules/testing-quality.md` | TEST |
| 安全规则 | 安全敏感 | `docs/rules/security.md` | SEC |
| 团队协作 | 多人/评审 | `CONTRIBUTING.md` | 评审/提交/分支；个人项目可无 |

### 4.2 Optional（按场景启用）

| 能力 | 启用条件 | 说明 |
|---|---|---|
| OpenSpec | 行为变更/复杂项目 | Light 不强制；Standard/Full 推荐；`--with openspec` 才生成 |
| CI/CD | 团队/发布 | 由项目技术栈决定；模板不提供通用构建脚本 |
| 多 Agent | 多人/多工具接手 | 默认用 `PROJECT_STATE` 交接；需要时加 `.ai/HANDOFF.md` |
| 桌面 | Windows/桌面软件 | 1 份 `docs/DESKTOP.md` |
| RAG/AI | 知识库/Agent | 1 份 `docs/KNOWLEDGE.md` |
| 威胁模型 | 认证/多租户/敏感数据 | 1 份 `docs/THREAT_MODEL.md` |
| 组件文档 | 共享基础/复合组件 | 单组件文档；注册表在 `DESIGN_SYSTEM.md` |
| 视觉回归/性能/安全专项 | 高风险/复杂 UI | 作为 `QUALITY.md` 的扩展检查 |
| 测试用例 | 复杂验收/人工测试 | `docs/QUALITY.md` 的用例章节或独立文件 |
| 技术栈模板 | 已确认技术栈 | 示例/命令；不进入 Core |
| 模板元数据 | 维护/升级 | `docs/template/` 只在母模板或显式保留 |

### 4.3 默认/可选判定

默认启用：Core 22 个文件（A 7 + B 7 + C 2 + D 6）；派生项目基线 21 个文件；Light 的产品/架构 Brief 在 `PROJECT.md`；最小安全政策。

按需启用：PRODUCT、ARCHITECTURE、DATA_API、DESIGN_SYSTEM、QUALITY、TRACKING、MODULES、DEPLOYMENT、4 个规则文件、OpenSpec、CI、多 Agent、桌面/RAG/威胁模型、组件文档。

不进入派生项目：`docs/template/`、`TEMPLATE_*`、模板 `VERSION/CHANGELOG`、模板 CI、模板 smoke、模板审计/历史。

### 4.4 Extensions 启用/升级/关闭流程

任何能力启用都必须走同一条链，禁止 AI 直接“先生成文档再说”。

| 步骤 | 动作 | 责任 | 输出/证据 |
|---|---|---|---|
| 1 能力识别 | 从需求/profile/架构变化识别需要的能力；映射到 `capabilities` | AI 提议，人确认 | 能力清单 + 触发原因 |
| 2 影响分析 | 分析需要新增/修改的文档、规则、质量命令、依赖、权限、迁移 | AI | 影响清单（文件/规则/门禁） |
| 3 人工确认 | 属于 G1/G2 范围的，更新门禁记录；非门禁范围由负责人确认 | 人 | `PROJECT_STATE`/`CR` 记录 |
| 4 文档生成 | 按第 6.5 节的固定映射从模板生成；不自行发明拆分 | AI | 文档 + 来源模板/章节 |
| 5 规则加载 | 只加载对应扩展规则；写入 AGENTS 索引/能力表 | AI | 规则文件 + 加载条件 |
| 6 检查验证 | 更新 `PROJECT.md` flags、`PROJECT_STATE`、`docs/README`；运行检查 | AI/人 | `check-template --project` 通过 |
| 7 记录 | 更新 CHANGELOG/决策记录；必要时 ADR | AI 起草，人确认 | 变更记录 |

**后期增加能力**：

- 只改 `PROJECT.md` 的 `capabilities` 和对应文档/规则；不重新初始化，不覆盖已有文件。
- 影响 G1/G2 的（如新增 UI/多租户/DB）先走 CR/门禁，再生成文档。
- 新文档必须来自第 6.5 节映射；没有映射就停止询问，不猜。

**升级 profile**：

- Light→Standard/Full：重跑 G1（范围/档位），补 `PRODUCT`/`ARCHITECTURE`/`QUALITY` 等必需文档；不要求补全所有历史文档，但记录差异/风险。
- Standard→Full：按 6.5 拆分产品/架构/设计/质量；补威胁模型/部署等；重跑 G2 的受影响部分。
- profile 升级不改模板文件；只改项目事实/状态和文档。

**关闭能力**：

- 将 flag 置为关闭；停止加载对应规则/文档；`check` 不再要求该文档。
- 已生成文档标记 `deprecated` 或归档，不直接删除；删除需用户确认。
- 若关闭影响 G2 范围，记录 CR；不静默降级。

---

## 5. Light / Standard / Full 差异表

### 5.1 8 阶段与 16 步附录

| 8 阶段 | 目标 | 16 步映射 | 门禁 |
|---|---|---|---|
| 1 Frame | 初始化/目标/约束/profile | 1 | — |
| 2 Define | 需求/PRD/可行性 | 2–4 | G1 |
| 3 Decide | 技术/架构/UI/DB/API/模块 | 5–10 | G2 |
| 4 Plan | 任务拆解/基础工程 | 11–12 | — |
| 5 Build | 模块开发/测试/文档 | 13 | — |
| 6 Verify | 测试/验收/缺陷 | 14 | — |
| 7 Deliver | 发布/迁移/回滚/交接 | 15 | G3 |
| 8 Learn | 复盘/技术债/改进 | 16 | — |

Full 在 `docs/WORKFLOW.md` 附录逐项检查 16 步；Standard 用 8 阶段；Light 合并阶段但保留门禁记录。

### 5.2 三档差异

| 维度 | Light | Standard | Full |
|---|---|---|---|
| 典型项目 | 个人工具、小桌面、简单自动化 | Web 应用、内部管理系统、常规业务软件 | 复杂 ERP、企业系统、多模块 AI/RAG、桌面+服务端 |
| 必须阶段 | Frame+Define（合并 Brief）→ Decide → Plan → Build → Verify → Deliver；Learn 可选 | 8 阶段；Plan 可与 Decide 部分合并 | 8 阶段 + 16 步附录逐项；不合并关键阶段 |
| 必须文档 | Core 7–9；产品/架构 Brief 在 `PROJECT.md`；质量检查在 `WORKFLOW.md` | Core + `PRODUCT.md`、`ARCHITECTURE.md`、`QUALITY.md`；按能力加 `DATA_API.md`/`DESIGN_SYSTEM.md`/`MODULES.md` | Standard 全部 + 拆分产品/架构/设计/质量 + `THREAT_MODEL.md`/`DEPLOYMENT.md` + 模块文档 |
| 必须验证 | 运行/构建、lint/format（如已配置）、核心单元、手动快乐路径、密钥扫描、链接检查 | + typecheck、集成测试、关键 E2E、依赖/密钥扫描、文档检查；CI 推荐 | + 契约、迁移/回滚、UI 视觉/无障碍、性能（按 NFR）、安全评审；CI 必需 |
| 人工门禁 | **G1+G2 合并为“范围与设计冻结”**；G3 交付验收单独 | G1、G2、G3 独立 | G1、G2、G3 独立 + CR 记录 |
| 可选扩展 | ADR、DESIGN_SYSTEM、DATA_API、TRACKING | OpenSpec、TRACKING、DEPLOYMENT、THREAT_MODEL | 组件文档、专项质量、多 Agent、完整 OpenSpec |
| 活跃文档 | 7–9 | 13–15 | 20–25 |
| 升级信号 | 多模块/多角色/API/DB/部署/复杂 UI | 多应用/多租户/复杂集成 | 企业级/合规/高可用/强迁移 |

### 5.3 门禁与验证规则

- **G1 需求冻结**：范围、MVP、非目标、FR/NFR、验收标准、profile。
- **G2 技术/设计冻结**：技术栈、架构、模块、数据所有权、DB/API、UI 设计/页面/组件、质量策略。
- **G3 交付验收**：质量证据、迁移/回滚、发布/运行、文档同步、已知风险。
- **Light**：G1+G2 一次人工确认，记录两个 scope；G3 单独。不是“取消门禁”。
- **Standard/Full**：三个独立门禁；AI 只准备材料，`passed` 必须由人确认。
- **冻结后变更**：CR + 影响/替代/迁移/回滚 + 人工确认；AI 不得先改代码再解释。
- **验证**：按影响范围逐级扩大；共享契约/配置/迁移/发布/影响不明时升级；未执行/未配置/不适用如实标注。
- **不伪造**：删除测试、降低阈值、跳过用例不算通过。

---

## 6. 文档生成策略

### 6.1 `PROJECT.md` 的能力标记

```yaml
profile: light | standard | full
capabilities:
  - ui
  - api
  - db
  - desktop
  - rag
  - ai
  - multi_tenant
  - team
  - openspec
  - ci
```

`init-project` 只写这些字段和项目事实；不生成可选文档。

### 6.2 触发表

| 触发 | 生成 | 模板 |
|---|---|---|
| 所有项目 | `PROJECT.md`、`PROJECT_STATE.md`、`docs/README.md`、`docs/WORKFLOW.md` | 内置 |
| Light 产品/架构 | 在 `PROJECT.md` 写 Product Brief / Architecture Brief | 内置章节 |
| Standard/Full 产品 | `docs/PRODUCT.md` | `_templates/PRODUCT.md` |
| Standard/Full 架构 | `docs/ARCHITECTURE.md` | `_templates/ARCHITECTURE.md` |
| DB/API | `docs/DATA_API.md` | `_templates/ARCHITECTURE.md` 的数据/API 章节 |
| UI | `docs/DESIGN_SYSTEM.md`；需要 token 时加 `design/tokens.*` | `_templates/DESIGN_SYSTEM.md` |
| 质量/交付 | `docs/QUALITY.md` | `_templates/QUALITY.md` |
| 缺陷/债 | `docs/TRACKING.md` | `_templates/QUALITY.md` 的跟踪章节 |
| 多模块 | `docs/MODULES.md` + 必要模块文档 | `_templates/MODULE.md` |
| 部署 | `docs/DEPLOYMENT.md` | `_templates/ARCHITECTURE.md` 的部署章节 |
| 桌面 | `docs/DESKTOP.md` | `_templates/ARCHITECTURE.md` 的桌面章节 |
| RAG/AI | `docs/KNOWLEDGE.md` | `_templates/ARCHITECTURE.md` 的知识库章节 |
| 安全敏感 | `docs/THREAT_MODEL.md` | `_templates/QUALITY.md` 的安全章节 |
| 多 Agent | `.ai/HANDOFF.md` 或 `PROJECT_STATE` 交接章节 | 内置 |
| OpenSpec | `openspec/` | OpenSpec CLI |
| 团队/发布 | `CONTRIBUTING.md`、CI 配置 | 项目实际栈 |

### 6.3 合并规则

- `PRODUCT.md` 可合并：PRD、功能清单、业务流程、页面规划、角色/领域摘要；复杂项目再拆 `DOMAIN.md`/`ROLES.md`。
- `ARCHITECTURE.md` 可合并：技术选型、系统边界、前后端职责、模块边界、数据所有权、依赖规则；DB/API 细节进 `DATA_API.md`。
- `DESIGN_SYSTEM.md` 可合并：原则、tokens、布局、组件注册表、交互、无障碍、视觉验收；单组件文档可选。
- `QUALITY.md` 可合并：质量门禁、测试计划、代码审查、CI、交付/回滚；缺陷/债日志可独立 `TRACKING.md`。
- `WORKFLOW.md` 可合并：8 阶段、16 步附录、G1/G2/G3、CR、DoR/DoD、发布检查。
- 合并后必须保留章节标题和 ID（FR/MOD/CMP/TEST 等），不能变成无结构长文。

### 6.4 生成约束

- 不初始化生成可选文档；
- 不在文档中保留长期“待填写”；未确定写“待确认 + 负责人”或“不适用 + 原因”；
- 不重复权威：`PRODUCT.md` 生成后，`PROJECT.md` 只保留摘要/链接；
- `docs/README.md` 是唯一“生成入口”；AI 不凭记忆创建文档；
- `check-template --project` 只要求已启用能力对应的文档。

### 6.5 文档生成来源与章节要求

固定映射如下；AI 不得自行发明拆分关系、不得创建未列出的文档。若模板缺少所需章节，停止并询问，不猜测。

| 目标文档 | 来源模板/章节 | 必须章节 | 可选章节/拆分 |
|---|---|---|---|
| `docs/PRODUCT.md` | `_templates/PRODUCT.md` | 目标/用户/MVP/非目标、FR/NFR、验收标准、功能清单、业务流程、页面规划、角色/领域摘要 | 复杂领域拆 `DOMAIN.md`；复杂权限拆 `ROLES.md` |
| `docs/ARCHITECTURE.md` | `_templates/ARCHITECTURE.md` | 技术选型/ADR、系统边界、前后端职责、模块边界、数据所有权、依赖规则 | Full 可拆 `TECH_STACK.md`；DB/API 细节进 `DATA_API.md` |
| `docs/DATA_API.md` | `_templates/ARCHITECTURE.md` 的“数据设计/API 契约”章节 | 实体/关系/约束/索引、租户/时间/金额、迁移/回滚、API 端点/错误/认证/版本 | 可用 OpenAPI 文件作为 API 契约附件 |
| `docs/DESIGN_SYSTEM.md` | `_templates/DESIGN_SYSTEM.md` | 设计原则、tokens、布局/响应式、组件注册表、交互/状态、无障碍、视觉验收 | 需要时生成 `design/tokens.json/css`；单组件文档可选 |
| `docs/QUALITY.md` | `_templates/QUALITY.md` | 质量门禁/命令、测试计划、代码审查、CI、交付/回滚、证据格式 | 缺陷/债拆 `TRACKING.md`；复杂验收拆测试用例 |
| `docs/MODULES.md` | `_templates/MODULE.md` 的“模块索引”章节 | 模块清单/ID/职责/路径/契约/数据/依赖/负责人/验收 | 独立模块拆 `docs/modules/MOD-xxx.md` |
| `docs/DEPLOYMENT.md` | `_templates/ARCHITECTURE.md` 的“部署/运行”章节 | 环境/拓扑/配置、可观测性、备份、迁移顺序、回滚 | 云平台/桌面分发细节按项目补充 |
| `docs/DESKTOP.md` | `_templates/ARCHITECTURE.md` 的“桌面”章节 | 主进程/壳层/UI/业务分层、本地数据、权限、签名、自动更新、跨平台 | 安装包/崩溃报告按项目补充 |
| `docs/KNOWLEDGE.md` | `_templates/ARCHITECTURE.md` 的“知识库/AI”章节 | 摄取/解析/分块/索引/检索/引用/权限过滤/评测 | 模型供应商/评测集按项目补充 |
| `docs/THREAT_MODEL.md` | `_templates/QUALITY.md` 的“安全/威胁模型”章节 | 资产、信任边界、威胁、控制、剩余风险、负责人、验证 | 合规/隐私影响按项目补充 |

**拆分规则**：

- 只有表中“可选拆分”允许拆；拆出的文件必须从同一来源生成，保留父文档链接。
- 不允许把 `PRODUCT.md` 拆成 6 份默认文档，也不允许把 `DESIGN_SYSTEM.md` 拆成 9 份；Full 只在确有复杂度时拆。
- `TRACKING.md`、`CONTRIBUTING.md`、组件文档、测试用例属于 Optional/按需，不默认生成。
- Light 不生成上述文档；Product/Architecture Brief 写在 `PROJECT.md`，质量检查在 `WORKFLOW.md`。

---

## 7. 初始化与检查机制

### 7.1 `init-project.mjs` 职责

**核心原则**：默认 dry-run；只有显式确认计划才写入；删除/移动必须展示清单并取得授权；未知/用户修改文件不自动处理；失败可恢复，不允许半初始化。

**只做**：

1. 校验当前目录是模板副本（`AGENTS.md`/`PROJECT.md`/`VERSION`/manifest）。
2. 生成“初始化计划”（不写文件）：创建/修改/移动/删除/未知/冲突逐项列出。
3. 在 `--apply --confirm-plan <planHash>` 后执行：备份、写入 `PROJECT.md`/`PROJECT_STATE.md`、处理模板专用文件（`docs/template/`、`TEMPLATE_*`、模板 specs、模板 CI/smoke、`scripts/init-project.mjs`、`tests/template/`）、可选 `git init`。
4. 记录 journal；失败时按 journal 恢复；不自动 commit/push。

**默认 dry-run**：

```bash
# 默认：只输出计划，退出码 0，不写任何文件
node scripts/init-project.mjs --name my-app --profile standard --with api,db,ui

# 执行：必须带计划哈希确认
node scripts/init-project.mjs --name my-app --profile standard --with api,db,ui \
  --apply --confirm-plan <dry-run 输出的 planHash>
```

计划必须逐项展示：

| 动作 | 路径 | 原因 | 当前状态 |
|---|---|---|---|
| CREATE | `PROJECT_STATE.md` | 初始化状态 | 不存在 |
| MODIFY | `PROJECT.md` | 写入名称/版本/profile/flags | 模板占位 |
| DELETE | `docs/template/` | 模板维护文件 | 模板受管 |
| MOVE | `docs/upgrading-template.md` → `docs/template/UPGRADING.md` | 归档维护文档 | 模板受管 |
| UNKNOWN | `docs/notes.md` | 非模板文件 | 保持不动 |
| CONFLICT | `PROJECT.md` | 用户已修改，hash 不匹配 | 中止，需人工处理 |

**安全规则**：

- **默认 dry-run**：没有 `--apply` 不写任何文件；`--apply` 必须同时提供与当前计划一致的 `--confirm-plan <planHash>`，否则退出码 2。
- **删除/移动授权**：只处理 manifest `templateOnly` 白名单中的路径；计划明确列出动作/路径/原因；没有确认哈希不执行。
- **未知文件**：`UNKNOWN` 只报告，不删除、不移动、不覆盖；若目标路径冲突则中止。未知文件不自动“清理”。
- **用户文件保护**：`PROJECT.md`、`PROJECT_STATE.md`、业务文件、用户新增文件默认不改；受管文件 hash 不匹配标记 `CONFLICT` 并中止。
- **`--force` 边界**：只允许“已初始化后重新生成状态/清理模板文件”时绕过“已初始化”检查；仍必须 dry-run + confirm-plan；**不得覆盖用户编辑过的文件、不得删除未知文件、不得绕过 hash 冲突**。
- **失败恢复**：执行前备份到 `.template-init/backup/<timestamp>/`，计划/journal 写入 `.template-init/`；新文件先写 stage 再原子替换；任一步失败按 journal 恢复，退出码 4；恢复失败退出码 5 并保留备份路径。
- **回滚**：支持 `--rollback <journal>` 从备份恢复最近一次初始化；不自动回滚用户自己的后续修改。
- **不做**：不生成可选文档、不预建源码目录、不选技术栈、不装依赖、不初始化数据库、不自动 commit/push。

**参数**：

`--name`、`--profile`、`--with`、`--apply`、`--confirm-plan`、`--plan-out`、`--dry-run`、`--force`、`--git-init`、`--keep-template-meta`、`--rollback`、`--help`。

- `--with`：`ui, api, db, desktop, rag, ai, multi_tenant, team, openspec, ci`。
- `--plan-out <file>`：可选保存计划，便于审查/CI。
- `--keep-template-meta`：可选保留 `docs/template/UPGRADING.md`；默认移除，不把模板维护强加给项目。

**退出码**：

| 码 | 含义 |
|---|---|
| 0 | dry-run 计划输出成功，或 apply 成功 |
| 1 | 不是模板/缺少关键文件 |
| 2 | 参数错误/计划哈希不匹配/未确认 |
| 3 | 冲突：已初始化、用户文件被修改、未知路径冲突 |
| 4 | 执行失败，已按 journal 回滚 |
| 5 | 执行失败且回滚失败（保留备份路径） |

### 7.2 `check-template.mjs` 职责

**模式**：

```bash
node scripts/check-template.mjs --template --ci
node scripts/check-template.mjs --project --ci
node scripts/check-template.mjs --project --strict
node scripts/check-template.mjs --json
```

**检查**：

- Core 文件存在：`AGENTS.md`、`PROJECT.md`、`PROJECT_STATE.md`、`docs/README.md`、`docs/WORKFLOW.md`、`SECURITY.md`。
- `CLAUDE.md` 只导入 `AGENTS.md`。
- 本地 Markdown 链接有效。
- 疑似密钥模式。
- 规则 ID 唯一；AGENTS 索引引用的扩展文件存在。
- `PROJECT.md` 有模板版本/profile；profile 合法。
- 已启用能力对应文档存在（ui→DESIGN_SYSTEM，api/db→DATA_API，standard/full→PRODUCT/ARCHITECTURE/QUALITY，多模块→MODULES）。
- `PROJECT_STATE.md` 有阶段/门禁/质量命令字段。
- `--strict`：未处理占位符也报错；`--ci`：只错误失败，占位符不阻断模板自身。
- OpenSpec：默认不调用；`--openspec` 时用固定版本校验，缺失则警告不阻断。

**不做**：

- 不运行 build/lint/test（项目命令由项目执行）；
- 不自动修复、不安装依赖、不访问网络；
- 不判断文档语义正确性，只检查结构和证据字段。

**退出码**：有错误始终非零；仅警告/占位符时，`--strict` 非零，否则零。

### 7.3 自动化测试

`tests/template/smoke.mjs`（Node 内置，无依赖）：

| 测试 | 期望 |
|---|---|
| `init` 默认（无 `--apply`） | 只输出计划，退出码 0，不写文件 |
| `init --dry-run` | 同上，显式 dry-run |
| `init --apply` 无 `--confirm-plan` | 退出码 2，不写文件 |
| `init --apply --confirm-plan` 哈希不匹配 | 退出码 2，不写文件 |
| `init` 已有 `PROJECT_STATE.md` | 退出码 3，不覆盖 |
| `init` 用户修改 `PROJECT.md` | `CONFLICT`，退出码 3，不覆盖 |
| `init` 未知文件 | `UNKNOWN`，保持不动；路径冲突则中止 |
| `--force` + 用户修改文件 | 仍中止，不绕过保护 |
| 注入写入失败 | 按 journal 回滚，退出码 4；回滚失败退出码 5 |
| `--rollback <journal>` | 恢复备份，用户后续修改不自动覆盖 |
| `init` 后 | `PROJECT.md` 含版本/profile/flags；无模板 meta |
| Light/Standard 派生 | 无可选文档；Core 文件存在 |
| `check` 失效链接/假密钥/缺 Core | 非零 |
| `check --ci` 占位符 | 零（模板自身） |
| `check --strict` 占位符 | 非零 |
| `check --project` 缺 enabled 文档 | 非零 |
| `check` 缺质量命令表/证据字段 | 非零（结构检查） |
| 重复 init | 不覆盖，退出码 3 |

CI：`check-template --template --ci` + `smoke.mjs` + 可选固定版本 OpenSpec。

### 7.4 脚本边界

- 零第三方依赖；Node 22+ 仅用于模板工具，不代表项目技术栈。
- 不在根加 `package.json`。
- 不提供“文档生成脚本”“模块裁剪脚本”“profile 骨架脚本”。
- 不在脚本中自动审批门禁、自动提交/推送、自动安装依赖。

### 7.5 项目质量验证机制

`PROJECT_STATE.md` 是质量命令与结果的**唯一权威**；`docs/QUALITY.md` 只定义“有哪些门禁、命令槽位、证据格式”，不保存当前状态。

#### 声明

`PROJECT_STATE.md` 中维护质量命令表：

| 门禁 | 命令 | 必需 | 证据路径/链接 | 负责人 |
|---|---|---|---|---|
| format | `待项目填写` | 是/否 | `docs/quality/evidence/<date>/format.txt` | 待填写 |
| lint | ... | ... | ... | ... |
| typecheck/build | ... | ... | ... | ... |
| unit | ... | ... | ... | ... |
| integration | ... | ... | ... | ... |
| e2e | ... | ... | ... | ... |
| security | ... | ... | ... | ... |
| docs | `node scripts/check-template.mjs --project --ci` | 是 | 命令输出 | 待填写 |

- 命令必须是项目根可执行的精确命令；不能用“跑一下测试”这类模糊描述。
- 未配置写“尚未配置”；不适用写“不适用 + 原因 + 确认人”。
- `check-template` 只验证字段/路径存在，不运行项目命令、不判断结果真实性。

#### 执行

1. 在项目根执行声明的精确命令。
2. 记录：命令、范围（模块/全仓）、时间、commit/工作区状态、退出码、结果摘要。
3. 证据保存到 `docs/quality/evidence/<date>/` 或 CI 产物链接；不得包含密钥/生产数据。
4. 结果写入 `PROJECT_STATE.md` 的质量表；证据用相对路径/URL 引用。

#### 失败处理

- 失败即停止，不继续声明完成；记录失败门禁、错误摘要、修复计划。
- 修复后重跑同一命令；不得删除测试、降低阈值、跳过用例来“通过”。
- 必需门禁失败/未配置：阻塞 G2/G3；不适用必须有确认人。
- 非必需门禁失败：记录风险，由负责人决定是否接受；不得静默忽略。

#### 证据与审计

- 证据格式：命令输出文本、CI URL、测试报告、截图/录屏（UI）。
- 证据引用写入 `PROJECT_STATE.md`；`QUALITY.md` 只链接到 `PROJECT_STATE`，不维护第二份状态。
- G3 验收时检查：必需门禁有“已执行 + 通过 + 证据”；未执行项有“不适用/未配置 + 原因 + 确认人”。
- 任何“已验证”声明必须有对应证据；AI 不能只凭代码阅读声称通过。

---

## 8. 实施批次和依赖关系

> 本设计批准后才执行。每批开始前建立备份/标签；每批结束做验证；不跨批混改。

| 批次 | 依赖 | 修改文件 | 原因 | 预期结果 | 风险 | 验证 | 回滚 |
|---|---|---|---|---|---|---|---|
| B0 批准/基线 | — | 无文件修改；备份/标签 | 冻结本设计 | 可回退基线 | 无 | 备份存在 | 恢复备份 |
| B1 Core | B0 | `AGENTS.md`、`CLAUDE.md`、`README.md`、`PROJECT.md`、`PROJECT_STATE.md`、`SECURITY.md`、`docs/README.md`、`docs/WORKFLOW.md`、`docs/decisions/ADR-000-template.md`、`docs/_templates/*` | 建立最小可用核心 | Light 可启动 | 规则丢失/流程不一致 | 链接检查；Light 手动走查；核心规则 12 条 | 恢复本批文件 |
| B2 模板元数据 | B1 | `docs/template/README.md`、`DECISIONS.md`、`UPGRADING.md`、`history/*`；移动 `TEMPLATE_AUDIT`/`TEMPLATE_ARCHITECTURE`/`TEMPLATE_REFACTOR_PLAN`/`TEMPLATE_SIMPLIFICATION_REVIEW`、`docs/upgrading-template.md`；`TEMPLATE_FINAL_DESIGN.md` 暂留根目录，B6 再归档 | 把模板维护与项目文档分离 | 日常文档不再含长审计 | 历史链接失效 | 链接检查；派生项目无 meta | 恢复旧路径 |
| B3 脚本 | B1/B2 | `scripts/init-project.mjs`、`check-template.mjs`、`template-manifest.json`、`tests/template/smoke.mjs`、`.github/workflows/template-quality.yml` | 修复误通过/覆盖风险；落地 dry-run/confirm-plan/备份回滚；明确边界 | init/check 可测试；未知文件不动 | 初始化数据丢失/误报 | 第 7.3 测试矩阵 + 注入失败回滚 | 恢复脚本/manifest |
| B4 Extensions | B1 | `docs/rules/frontend-ui.md`、`backend-data.md`、`testing-quality.md`、`security.md` | 按需规则 | 有 UI/DB/API 才加载 | 规则重复/触发不清 | 规则 ID/触发检查；抽样任务 | 删除新增扩展/恢复 AGENTS |
| B5 合并/清理 | B1–B4 | 现有 `docs/product/*`、`docs/architecture/*`、`docs/data/*`、`docs/development/testing|release`、`docs/checklists/*`、`docs/security/security-baseline.md`、`.ai/*`、空模块 README、`openspec/*` | 单一权威；去空目录 | 旧链接可用，内容合并 | 内容丢失/链接断裂 | 链接检查；旧链接抽查；人工 diff | 恢复文件/指针 |
| B6 验证/验收 | B1–B5 | `docs/TEMPLATE_ACCEPTANCE.md`（模板专用）；将 `TEMPLATE_FINAL_DESIGN.md` 归档/合并进 `docs/template/DECISIONS.md` | 逐项验收；完成定稿归档 | 可交付的 2.0 | 验证不充分 | Light/Standard/Full 走查；工具入口；CI | 回退相应批次 |

**依赖说明**：

- B1 是 B2–B4 的基础；B2 先于 B3，因为脚本要引用新的 `docs/template/` 路径。
- B3 先于 B5，避免清理旧文件后检查脚本无法验证。
- B5 最后合并旧文档，降低“边改边断链”的风险。
- B6 不新增功能，只验证。

---

## 9. 风险与回滚策略

| 风险 | 影响 | 缓解 | 回滚 |
|---|---|---|---|
| 核心规则丢失 | AI 行为退化 | 旧 AGENTS → 12 条映射表；逐条 diff | 恢复旧 AGENTS/扩展 |
| 文档内容丢失 | 决策/历史不可追溯 | 先迁移/指针，再删除；`docs/template/history` | 恢复文件/旧指针 |
| 初始化覆盖用户文件 | 数据丢失 | 默认 dry-run；计划哈希确认；未知文件不动；用户修改文件冲突即中止；`--force` 不绕过；备份/journal 回滚 | 从备份/journal 恢复 |
| 半初始化/回滚失败 | 仓库处于中间状态 | 先校验后写；stage + 原子替换；失败按 journal 恢复；备份保留 | 用备份/journal 手工恢复；退出码 5 提示路径 |
| 检查误通过 | 失效链接/密钥进入仓库 | 错误默认非零；测试矩阵；CI `--ci` | 修复检查逻辑/补测试 |
| 检查误报 | 阻塞正常项目 | 只检查 Core+enabled；占位符仅 strict | 调整能力标记/规则 |
| 质量验证伪造 | 交付质量不可信 | `PROJECT_STATE` 质量表；必需门禁未配置/失败阻塞 G3；不得删测试/降阈值 | 重新执行并补证据 |
| 过度精简 | Full 项目缺能力 | Full 保留 16 步/拆分文档/完整门禁；按需升级 | 启用扩展/补充文档 |
| 技术栈偏见 | 违背技术中立 | Core 不写框架；模板只给评估维度；示例标注“非默认” | 移除偏见内容 |
| 工具规则冲突 | 不同 AI 行为不一致 | AGENTS 单源；CLAUDE 只导入；冲突优先级 | 修正工具入口/报告 |
| 模板维护污染 | 派生项目被模板文档拖累 | `docs/template/` 不进入派生；init 移除 | 重新初始化/删除模板 meta |
| 旧文档与新文档并存 | 双权威 | 旧文件改指针；检查重复权威；人工审查 | 恢复单一权威/删除指针 |

**回滚规则**：

- 每批前打标签/备份；失败只回退当前批，不跨批。
- 不删除未经确认的文件；删除前保留指针/归档。
- 不使用 `git push --force`、不改写共享历史。
- 迁移失败时优先恢复指针，而不是继续改新文档。

---

## 10. 与原始模板相比的精简结果

### 10.1 母模板维护文件

| 类别 | 文件 | 数量 |
|---|---|---:|
| 核心说明文档 | AGENTS、README、PROJECT、PROJECT_STATE、SECURITY、docs/README、docs/WORKFLOW | 7 |
| 核心配置/桥接 | CLAUDE、template-manifest、.editorconfig、.gitattributes、.gitignore、.env.example、LICENSE | 7 |
| 工具脚本 | init-project、check-template | 2 |
| 按需文档模板 | PRODUCT、ARCHITECTURE、DESIGN_SYSTEM、QUALITY、MODULE、ADR 模板 | 6 |
| **Core 合计** | — | **22** |
| 模板维护 | docs/template（README/DECISIONS/UPGRADING=3）、history（4 份 + 定稿归档 1=5）、VERSION/CHANGELOG=2、tests/template/smoke=1、模板 CI=1 | 12 |
| 可选扩展 | 默认 0；按 `capabilities` 生成 | 0 |
| **母模板目标** | Core 22 + 维护 12 | **34** |

**说明**：模板维护文件 12 个只存在于母模板；派生项目不保留。历史长文只在 `history/`，不计入日常阅读/活跃文档。

### 10.2 派生项目活跃文件

| 类别 | 文件 | 数量 |
|---|---|---:|
| 核心说明文档 | AGENTS、README、PROJECT、PROJECT_STATE、SECURITY、docs/README、docs/WORKFLOW | 7 |
| 按需模板 | `docs/_templates/*` 5 + ADR 模板 | 6 |
| 核心配置/桥接 | CLAUDE、template-manifest、.editorconfig、.gitattributes、.gitignore、.env.example、LICENSE | 7 |
| 工具脚本 | check-template（init 后移除） | 1 |
| **基线合计** | — | **21** |
| Light 可选文档 | 0–2（如 UI/DB） | 21–23 文件；活跃文档 7–9 |
| Standard 可选文档 | 6–8（PRODUCT/ARCHITECTURE/QUALITY + DATA_API/DESIGN/MODULES/TRACKING 等） | 27–29 文件；活跃文档 13–15 |
| Full 可选文档 | 13–18（拆分产品/架构/质量 + 领域文档） | 34–39 文件；活跃文档 20–25 |

**说明**：活跃文档只算核心说明文档 + 已生成的可选文档；模板/配置/脚本不计入“文档数量”。

### 10.3 三个可验证指标

| 指标 | 目标 | 测量方法 | 失败条件 |
|---|---|---|---|
| Light 初始化成本 | ≤10 分钟；3 条命令（dry-run/apply/check）；0 份可选文档；基线 21 文件 | 记录开始/结束时间、命令、生成文件数、人工确认次数 | 生成可选文档；>10 分钟；需要超过 2 次人工决策 |
| 新 AI 理解项目所需上下文 | L0 ≤2 文件/150 行；L1 ≤3 文件/300 行；L2/L3 ≤6 文件/800 行 | 任务卡记录已读文件；`wc -l` 统计 | L1 读全量文档；L2 读无关扩展；上下文无边界 |
| Standard 扩展能力完整性 | 启用 ui+api+db 后：PRODUCT/ARCHITECTURE/DATA_API/DESIGN_SYSTEM/QUALITY 齐全；3 个规则文件按需存在；检查通过；章节 0 缺失 | 能力清单 → 文档/规则/质量矩阵逐项核对；`check-template --project` | 缺任一必需文档/章节；规则未加载；检查失败 |

### 10.4 与原始模板总体对比

| 指标 | 现有模板 | 阶段 A 原目标 | 最终设计 |
|---|---:|---:|---:|
| 母模板目标文件 | 86 | 86 + 45–55 新文档 | 34（Core 22 + 维护 12） |
| Markdown（母模板，清理后） | 73 | 120+ | 约 21–30（含指针） |
| Core 说明文档 | 14 根 + 23 docs | 约 50 新增 | 7 |
| 按需文档模板 | 分散 | 分散 | 6 |
| 规则文件 | 1（AGENTS） | 8 + 索引 | 4 + AGENTS 核心 |
| 规则数量 | 约 40 条散落 | 约 80 | 约 45–50 |
| 默认流程 | 7 步初始化 | 16 阶段 | 8 阶段 + 16 步附录 |
| 产品文档 | 2 | 6 | 1（+ 可选拆分） |
| 架构文档 | 4 | 10 | 2（ARCHITECTURE + DATA_API）+ 可选 DEPLOYMENT |
| UI 文档 | 0 | 9 | 1（+ 可选 tokens/组件） |
| 质量文档 | 3 | 7–9 | 1（+ 可选 TRACKING） |
| 用户脚本 | 2 | 3 + manifest | 2（派生 1） |
| 冒烟测试 | 0 | 独立脚本 | `tests/template/smoke.mjs` |
| 空模块占位 | 17 个模块 + 4 分组 | 保留/裁剪 | 0（按需创建） |
| 模板维护文件 | 0 | 4 份长文常驻 | 12 个维护文件，派生项目不保留 |
| 活跃文档（Light） | 不适用 | 15–20（估算） | 7–9 |
| 活跃文档（Standard） | 不适用 | 30+（估算） | 13–15 |
| 活跃文档（Full） | 不适用 | 40+（估算） | 20–25 |

> 现有四份 `TEMPLATE_*` 共约 3,706 行；最终只保留 1 页 `docs/template/DECISIONS.md` 作为日常决策入口，其他长文归档到 `docs/template/history/`，派生项目不生成。

### 10.5 保留的能力

- L0–L3 风险分级；
- G1/G2/G3 人工门禁（Light 合并 G1/G2）；
- 项目事实/状态/交接；
- OpenSpec 可选规格；
- 模块/架构/数据/API 文档（按需）；
- UI 设计系统/组件复用（按需）；
- 质量门禁/测试/交付证据；
- 安全基线/威胁模型（按需）；
- 技术中立；
- 模板升级安全（manifest）；
- 跨工具单一规则入口。

### 10.6 不再默认存在

- 17 个空模块目录；
- 50 份左右的可选文档空模板；
- 8 个专项规则文件 + 索引；
- 16 阶段默认长流程；
- T1/T2/T3 三套文档层级；
- 三份状态/门禁/交接文件；
- 模板审计/架构/计划/精简报告常驻派生项目；
- 文档生成脚本、模块裁剪脚本、profile 骨架脚本；
- 默认 OpenSpec/CI/多 Agent/桌面/RAG 文档。

---

## 批准条件

本设计需要人工确认后才能进入 B1：

- [ ] 接受 Core 22 文件（7 说明文档 + 6 模板 + 7 配置/桥接 + 2 脚本）；
- [ ] 接受 12 条核心规则 + 4 个扩展规则文件；
- [ ] 接受 8 阶段 + 16 步附录；
- [ ] 接受 Light 合并 G1/G2、Standard/Full 独立；
- [ ] 接受 `PROJECT_STATE.md` 合并门禁/交接/质量状态；
- [ ] 接受默认 dry-run、计划确认、备份/journal 回滚、`--force` 不绕过用户文件保护；
- [ ] 接受模板元文档归档到 `docs/template/`，不进入派生项目；
- [ ] 接受删除空模块/合并旧文档需逐项确认；
- [ ] 确认后按 B0–B6 分批实施，不自动 push。

**批准前不修改任何现有文件；本文件只是定稿设计。**
