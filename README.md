# AI Project Template

> 模板版本：[VERSION](VERSION)（当前 `1.0.0`）· 变更记录：[CHANGELOG.md](CHANGELOG.md) · 升级指南：[docs/upgrading-template.md](docs/upgrading-template.md)

面向中小型项目的 AI 协作开发模板，为不同技术栈和产品形态提供统一的项目上下文、模块边界、规格流程与质量约束。

模板适用于 Web 应用、桌面软件、企业管理系统、知识库以及它们的组合形态；提供工程边界、OpenSpec 规格流程、安全基线和文档骨架，不预设虚构业务，不附带示例 Spec，也不绑定 Electron、Tauri、React、Vue、Node.js、Python、Rust 或具体数据库。

## 快速开始（推荐）

```bash
# 1. 复制为独立项目（不要复制 .git）
rsync -a --exclude .git <模板路径>/ <新项目路径>/
cd <新项目路径>

# 2. 初始化：填写项目名、选择保留模块、重置协作状态
node scripts/init-project.mjs

# 3. 检查链接、模板残留与敏感信息（清理完占位后再用 --strict 作为门禁）
node scripts/check-template.mjs
```

初始化脚本只做安全、可逆的整理；技术栈、架构和质量门禁仍需按 [新项目创建流程.md](新项目创建流程.md) 人工确认。

## 模板解决什么问题

AI 可以快速修改大量代码，但如果缺少稳定上下文和责任边界，容易出现范围扩散、重复实现、跨模块误改、数据语义漂移和文档失真。

本模板通过四层约束控制这些风险：

1. **项目事实**：`PROJECT.md` 记录目标、技术栈、运行形态和真实约束。
2. **AI 规则**：`AGENTS.md` 规定任务分级、按需上下文、修改边界、危险操作和分层验证。
3. **模块边界**：`PROJECT.md` 与 `docs/architecture/module-boundaries.md` 记录模块职责、公共契约、权威数据和依赖方向。
4. **规格流程**：`openspec/` 管理真实需求、设计、任务和长期产品契约。

## 核心原则

- 人决定方向、边界和验收，AI 负责受约束地分析、实现和验证。
- 每项修改只有一个主模块，受影响模块和公共边界必须显式列出。
- 流程按 L0–L3 风险分级，文件数量不单独决定流程重量。
- 新增/变更可观察行为、核心流程、API、数据库和权限变化先进入 OpenSpec change；局部非行为修正不强制。
- 领域逻辑独立于 UI、数据库驱动、桌面壳和第三方供应商 SDK。
- 权限、数据所有权、审计、迁移和恢复不是后补项。
- 模块边界和规格随真实业务生长，不使用演示模块填充空白。
- 未完成受影响范围必需的构建、lint、测试和影响检查，不视为交付完成；高风险或影响不明时升级到消费者或全仓验证。

## 适用场景

| 场景 | 适配度 | 说明 |
| --- | --- | --- |
| Web 后台 / 管理台 / SaaS | 高 | 目录、权限、审计、验收和规格流程齐全 |
| 企业管理系统 / ERP | 高 | 金额、权限、迁移和审计约束现成 |
| 知识库 / RAG | 高 | 摄取、索引、检索、引用边界已定义 |
| AI Agent 应用 | 较高 | 含 Prompt 注入防护与来源引用；模型评测需自建 |
| 桌面应用 | 较高 | 含桌面分层与更新约束；无脚手架 |
| 移动端 / CLI / 数据工程 / 超大型 monorepo | 一般或较低 | 缺少对应专项约束与发布模板，需要自行补充 |

技术中立意味着模板不提供可运行脚手架；每次派生都必须完成技术栈与质量门禁初始化。

## 目录结构

```text
.
├─ .agents/skills/               可选的项目共享 Skill
├─ .ai/                          当前状态与最近任务交接
├─ .github/                      模板质量 CI 与协作文档
├─ apps/                         可独立运行的 Web、桌面端和管理端
│  ├─ web/
│  ├─ desktop/
│  └─ admin/
├─ services/                     API、异步任务和 AI 服务
│  ├─ api/
│  ├─ worker/
│  └─ ai/
├─ packages/                     跨应用共享的稳定模块
│  ├─ domain/                    领域模型与业务规则
│  ├─ contracts/                 API、事件和数据契约
│  ├─ data-access/               数据库、缓存和存储适配
│  ├─ ui/                        设计 token 与公共组件
│  ├─ auth/                      身份、权限和数据范围
│  ├─ audit/                     审计契约
│  ├─ knowledge/                 摄取、索引、检索和引用
│  └─ config/                    配置 schema 与校验
├─ infra/                        数据库、迁移和部署资产
├─ scripts/                      工程脚本（init-project.mjs / check-template.mjs）
├─ tests/                        跨模块集成、端到端和验收测试
├─ docs/                         项目长期知识
├─ openspec/                     项目规格和变更
├─ PROJECT.md                    项目事实
├─ AGENTS.md                     AI 开发约束
├─ CLAUDE.md                     Claude Code 规则桥接入口
├─ SECURITY.md                   安全基线
├─ CONTRIBUTING.md               贡献与验收规则
├─ VERSION                       模板版本
├─ CHANGELOG.md                  模板变更记录
├─ docs/upgrading-template.md    模板升级指南
└─ 新项目创建流程.md             人工初始化手册
```

目录是默认边界建议，不是强制技术选型。真实项目启动时应删除不需要的空模块，不要保留没有消费者的占位包。

## 文档导航

| 文档 | 用途 |
|---|---|
| [PROJECT.md](PROJECT.md) | 填写项目目标、技术栈、领域、外部系统和非功能要求 |
| [AGENTS.md](AGENTS.md) | AI 开始任务前必须遵守的全局规则 |
| [Claude Code 入口](CLAUDE.md) | 导入 `AGENTS.md`，不维护第二份规则正文 |
| [多 Agent 协作入口](.ai/README.md) | 当前状态、最近交接和项目共享 Skill 导航 |
| [项目文档导航](docs/README.md) | 架构、产品、数据、桌面、知识库和安全文档入口 |
| [模块边界](docs/architecture/module-boundaries.md) | 真实模块职责、公共入口、权威数据和依赖方向 |
| [OpenSpec 配置](openspec/config.yaml) | 项目规格、设计和任务规则 |
| [完成定义](docs/checklists/definition-of-done.md) | 功能完成前的统一验收标准 |
| [发布准备](docs/checklists/release-readiness.md) | 发布、迁移、安全和运行检查 |

## 启动真实项目

> 推荐先运行 `node scripts/init-project.mjs` 完成项目名、空模块和协作状态的自动整理，再按下面步骤处理需要人工决策的部分（技术栈、架构、首个 change）。

### 快速概览

```text
1. 创建独立仓库并确认许可证
2. 填写 PROJECT.md
3. 删除无关空目录
4. 初始化技术栈和质量门禁
5. 完成核心架构决策
6. 创建第一个真实 OpenSpec change
7. 验证并提交项目基线
```

每一步都应有明确产出并满足进入下一步的条件。不要跳过项目事实、模块边界和质量门禁直接生成业务代码。

### 1. 创建独立仓库并确认许可证

- 从母模板生成独立仓库，不在母模板中开发具体业务。
- 设置新项目自己的 `origin`、默认分支和分支保护，避免向模板或上游仓库推送。
- 确认项目名称、可见性、许可证和版权主体。
- 检查工作区不包含其他项目的业务代码、Specs、模块边界文档和敏感数据。

完成条件：新项目拥有独立远程和明确许可证，初始内容只包含通用模板。

### 2. 填写 PROJECT.md

填写 `PROJECT.md`：

- 项目目标、MVP 和明确非目标；
- Web、桌面、服务端和离线运行形态；
- 技术栈、数据库、AI 模型和部署方式；
- 真实领域模块、外部系统及非功能要求。

没有确认的信息继续标记为“待确认”，不要让 AI 自行补全。

完成条件：MVP、非目标、运行形态、核心技术约束和非功能要求已经人工确认。

### 3. 删除无关空目录

根据真实架构删除不需要的空目录。例如纯桌面应用不一定需要 `apps/web`，没有独立 AI 服务时也不应强行保留 `services/ai`。

完成条件：保留的每个应用、服务和共享包都有明确用途和预期消费者。

### 4. 初始化技术栈和质量门禁

技术栈确认后新增对应配置，例如：

- 包管理和工作区；
- 运行时版本；
- build/typecheck；
- lint/format；
- 单元、集成和端到端测试；
- CI、发布和依赖安全检查。

不要继续使用本模板不存在的构建命令，也不要声称未配置的检查已经通过。

完成条件：项目可启动，build/typecheck、lint/format、test 和 CI 都有真实可执行入口。

### 5. 完成核心架构决策

至少确认并更新：

- `docs/architecture/system-context.md`：用户、系统边界和外部依赖；
- `docs/architecture/module-boundaries.md`：模块职责和允许依赖；
- `docs/architecture/data-ownership.md`：权威数据、读写者和生命周期；
- `docs/product/domain-model.md`：真实领域术语和不变量；
- `docs/product/roles-and-permissions.md`：身份、角色、资源和数据范围；
- `docs/security/threat-model.md`：资产、信任边界和关键威胁。

重大技术选择使用 `docs/decisions/ADR-000-template.md` 创建真实 ADR。

完成条件：AI 和开发者能够从文档判断模块、数据、权限和信任边界，而不是依赖口头约定。

### 6. 创建第一个真实 OpenSpec change

`openspec/specs/` 保存模板治理能力的长期规格（多 Agent 协作、兼容性与风险分级）；派生项目可保留，或运行 `node scripts/init-project.mjs --drop-template-specs` 清理。使用本模板已验证的 OpenSpec CLI 版本，任选一种方式：

```bash
npx @fission-ai/openspec@1.6.0 validate --all --strict   # 推荐：不全局安装
npm install --save-dev @fission-ai/openspec@1.6.0         # Node 项目
npm install -g @fission-ai/openspec@1.6.0                 # 仅在明确需要时
```

如需运行 `openspec init` 或 `openspec update`，先检查其计划写入内容，避免覆盖本模板已有的 `AGENTS.md` 和 `openspec/config.yaml`。

新能力应从真实需求创建 change，再逐步形成 proposal、specs、design 和 tasks；不要先写演示规格等待未来套用。

完成条件：需求、模块影响、完成标准和实施任务已经审查，尚未确认的关键问题没有被 AI 擅自假设。

### 7. 验证并提交项目基线

在开始第一个业务功能实现前完成：

- 执行 build/typecheck、lint/format 和当前测试；
- 验证本地启动、关键配置和依赖服务；
- 检查目录边界、环境变量、密钥和敏感数据；
- 对照 `docs/checklists/definition-of-done.md` 完成初始化验收；
- 检查 Git diff，确认没有模板上游残留和无关生成物；
- 经人工确认后提交项目初始化基线，并按团队规则设置版本标记。

完成条件：默认分支处于可构建、可测试、可回退状态，后续业务需求可以按模块边界和 OpenSpec 流程独立迭代。

## AI 开发流程

任务先分级，再选择必要链路：

```text
首次读取 PROJECT.md 和 AGENTS.md
  -> 按风险、影响半径和不可逆性分类
  -> L0：只读必要证据并回答
  -> L1：读目标模块/局部说明 -> 最小修改 -> 定向验证
  -> L2：确认需求 -> 主模块与 OpenSpec -> 实现 -> 模块/集成验证
  -> L3：确认跨模块、契约和恢复方案 -> OpenSpec -> 实现 -> 消费者/全仓验证
```

同一任务链内复用已读且未变更的上下文。只有模块职责、契约、权威数据或依赖方向变化时更新长期文档；普通代码修改由 Git 和适用时的 OpenSpec change 追踪。

## 领域专项约束

### ERP

- 状态流转、金额、库存、结算和审计规则必须可追溯、可测试。
- 权限需要明确租户、组织、角色、资源和数据范围。
- 关键写操作必须考虑幂等、并发、迁移和恢复。

### 桌面软件

- 桌面壳、UI、领域逻辑和本地存储保持分层。
- 文件、权限、IPC、签名、自动更新和本地数据迁移需要独立设计。
- 路径和安装行为覆盖项目声明支持的操作系统。

### 知识库与 AI

- 摄取、解析、分块、索引、检索和生成保持可替换边界。
- 检索结果必须执行与原始数据一致的权限过滤。
- AI 输出保留来源引用，并将外部文档和模型输出视为不可信输入。

## 安全与数据

- 不提交真实密钥、Token、证书、生产数据或受限知识原文。
- `.env.example` 只列变量名和非敏感默认值。
- 数据库变化需要迁移、兼容窗口、回滚或恢复及验证计划。
- 破坏性操作、权限变化、批量数据修改和第三方服务切换必须提前确认。
- 详细规则见 [SECURITY.md](SECURITY.md) 和 [数据迁移政策](docs/data/migration-policy.md)。

## Git 与仓库初始化

从模板创建真实项目后，应设置自己的远程仓库和分支保护，避免误向模板或上游仓库推送。AI 不得自动 push、force push、重写共享历史或提交未经确认的 commit。

建议在以下节点建立可回退基线：

- 技术栈和空骨架初始化完成；
- 全局布局、基础组件和基础设施完成；
- 每个可独立验收的能力完成；
- 数据迁移或大型重构开始前。

## 模板升级

派生项目通过 `template` 远程同步治理层更新，不合并业务代码和项目事实。完整流程、文件清单与冲突策略见 [docs/upgrading-template.md](docs/upgrading-template.md)。

## 当前状态

当前进度、任务和阻塞统一记录在 [`.ai/STATUS.md`](.ai/STATUS.md)；稳定的项目目标、技术栈、模块边界和非功能要求以 [`PROJECT.md`](PROJECT.md) 为准。

## License

见 [LICENSE](LICENSE)。项目正式建立后，应确认许可证和版权主体是否符合实际归属。
