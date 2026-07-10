# AI Project Template

面向 AI 协作开发的通用项目模板，适合 ERP、桌面软件、企业知识库以及它们的组合形态。

模板提供工程边界、项目上下文、责任田、OpenSpec 规格流程、安全基线和文档骨架；不预设虚构业务，不附带示例 Spec，也不绑定 Electron、Tauri、React、Vue、Node.js、Python、Rust 或具体数据库。

## 模板解决什么问题

AI 可以快速修改大量代码，但如果缺少稳定上下文和责任边界，容易出现范围扩散、重复实现、跨模块误改、数据语义漂移和文档失真。

本模板通过四层约束控制这些风险：

1. **项目事实**：`PROJECT.md` 记录目标、技术栈、运行形态和真实约束。
2. **AI 规则**：`AGENTS.md` 规定读取顺序、修改边界、危险操作和验证要求。
3. **责任田**：`docs/responsibility/` 明确业务、代码、数据、运行和治理所有权。
4. **规格流程**：`openspec/` 管理真实需求、设计、任务和长期产品契约。

## 核心原则

- 人决定方向、边界和验收，AI 负责受约束地分析、实现和验证。
- 每项任务只有一个主责任田，跨田影响必须显式列出。
- 新能力、核心流程、API、数据库和权限变化先进入 OpenSpec change。
- 领域逻辑独立于 UI、数据库驱动、桌面壳和第三方供应商 SDK。
- 权限、数据所有权、审计、迁移和恢复不是后补项。
- 责任田和规格随真实业务生长，不使用演示模块填充空白。
- 未完成构建、lint、测试和影响检查，不视为交付完成。

## 目录结构

```text
.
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
├─ scripts/                      经审查的工程脚本
├─ tests/                        跨模块集成、端到端和验收测试
├─ docs/                         项目长期知识
├─ openspec/                     项目规格和变更
├─ PROJECT.md                    项目事实
├─ AGENTS.md                     AI 开发约束
├─ SECURITY.md                   安全基线
└─ CONTRIBUTING.md               贡献与验收规则
```

目录是默认边界建议，不是强制技术选型。真实项目启动时应删除不需要的空模块，不要保留没有消费者的占位包。

## 文档导航

| 文档 | 用途 |
|---|---|
| [PROJECT.md](PROJECT.md) | 填写项目目标、技术栈、领域、外部系统和非功能要求 |
| [AGENTS.md](AGENTS.md) | AI 开始任务前必须遵守的全局规则 |
| [项目文档导航](docs/README.md) | 架构、产品、数据、桌面、知识库和安全文档入口 |
| [责任田体系](docs/responsibility/README.md) | 责任田定义、所有权、角色、粒度和生命周期 |
| [责任田地图](docs/responsibility/responsibility-map.md) | 全部责任田及共享区、无人区的唯一登记索引 |
| [责任田模板](docs/responsibility/area-template.md) | 创建真实责任田时使用 |
| [跨田协作规则](docs/responsibility/collaboration-rules.md) | 跨边界变更、共享区、冲突和紧急接管 |
| [OpenSpec 配置](openspec/config.yaml) | 项目规格、设计和任务规则 |
| [完成定义](docs/checklists/definition-of-done.md) | 功能完成前的统一验收标准 |
| [发布准备](docs/checklists/release-readiness.md) | 发布、迁移、安全和运行检查 |

## 启动真实项目

### 快速概览

```text
1. 创建独立仓库并确认许可证
2. 填写 PROJECT.md
3. 删除无关空目录
4. 初始化技术栈和质量门禁
5. 完成核心架构决策
6. 建立第一块责任田
7. 创建第一个真实 OpenSpec change
8. 验证并提交项目基线
```

每一步都应有明确产出并满足进入下一步的条件。不要跳过项目事实、责任边界和质量门禁直接生成业务代码。

### 1. 创建独立仓库并确认许可证

- 从母模板生成独立仓库，不在母模板中开发具体业务。
- 设置新项目自己的 `origin`、默认分支和分支保护，避免向模板或上游仓库推送。
- 确认项目名称、可见性、许可证和版权主体。
- 检查工作区不包含其他项目的业务代码、Specs、责任田和敏感数据。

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

### 6. 建立第一块责任田

只有真实能力出现后才创建责任田：

1. 从 `docs/responsibility/area-template.md` 创建 `docs/responsibility/areas/<area-id>.md`。
2. 明确主责 Owner、备份 Owner、使命、非目标和五类所有权。
3. 在责任田地图中登记状态、边界和文档入口。
4. 跨田能力同时确认相关 Owner、公共契约和执行顺序。

AI 可以创建责任田草案，但不能成为 Owner、审批人或风险承担者。

完成条件：第一块真实责任田已登记，主责、非目标、边界、依赖和验证方式清晰。

### 7. 创建第一个真实 OpenSpec change

`openspec/specs/` 当前为空，不包含示例 Spec。安装 OpenSpec CLI：

```bash
npm install -g @fission-ai/openspec@latest
```

如需运行 `openspec init` 或 `openspec update`，先检查其计划写入内容，避免覆盖本模板已有的 `AGENTS.md` 和 `openspec/config.yaml`。

新能力应从真实需求创建 change，再逐步形成 proposal、specs、design 和 tasks；不要先写演示规格等待未来套用。

完成条件：需求、责任田影响、完成标准和实施任务已经审查，尚未确认的关键问题没有被 AI 擅自假设。

### 8. 验证并提交项目基线

在开始第一个业务功能实现前完成：

- 执行 build/typecheck、lint/format 和当前测试；
- 验证本地启动、关键配置和依赖服务；
- 检查目录边界、环境变量、密钥和敏感数据；
- 对照 `docs/checklists/definition-of-done.md` 完成初始化验收；
- 检查 Git diff，确认没有模板上游残留和无关生成物；
- 经人工确认后提交项目初始化基线，并按团队规则设置版本标记。

完成条件：默认分支处于可构建、可测试、可回退状态，后续业务需求可以按责任田和 OpenSpec 流程独立迭代。

## AI 开发流程

每项任务遵循同一条链路：

```text
读取 PROJECT.md 与 AGENTS.md
  -> 从责任田地图识别主责任田和受影响田
  -> 读取责任田、相关规格和 active change
  -> 确认边界、不能动的部分和完成标准
  -> 小步实现并独立验证
  -> 检查数据、权限、契约、运行和跨平台影响
  -> 必要时同步责任田、规格和长期文档
```

责任田只记录所有权、边界、契约、数据、依赖、运行和关键风险的事实变化；普通代码修改由 Git 和 OpenSpec change 追踪。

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

## 当前状态

- 技术栈：尚未选择。
- 真实业务模块：尚未定义。
- Active 责任田：无。
- 示例 Spec：无。
- build/lint/test：尚未配置，当前不适用。

完成技术选型后，应立即更新本节、`PROJECT.md` 和对应开发文档。

## License

见 [LICENSE](LICENSE)。项目正式建立后，应确认许可证和版权主体是否符合实际归属。
