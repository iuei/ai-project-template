## 1. Agent 规则入口

- [ ] 1.1 新增 `CLAUDE.md`，只导入 `AGENTS.md`，并验证未复制项目规则正文。

## 2. 项目共享 Skill

- [ ] 2.1 将 `.ai/skills/README.md` 迁移到 `.agents/skills/README.md`，同步 `AGENTS.md` 与 `.ai/README.md` 的路径和职责说明。
- [ ] 2.2 调整 `.gitignore`，仅允许 `.agents/skills/` 进入版本控制，并验证其他 `.agents/` 本地状态仍被忽略。

## 3. 状态与安全约束

- [ ] 3.1 更新 `README.md` 的目录导航、当前状态来源和固定 OpenSpec 版本说明。
- [ ] 3.2 更新 `.ai/STATUS.md` 与 `.ai/HANDOFF.md`，明确稳定事实、短期状态及分支、提交、工作区和 change 基线。
- [ ] 3.3 在 `AGENTS.md` 与 `SECURITY.md` 补充环境级安装授权和 production-ready 门禁。

## 4. 验证

- [ ] 4.1 执行 OpenSpec 严格校验、Markdown 结构和内部链接检查，并验证 `CLAUDE.md` 导入与 Git ignore 行为。
- [ ] 4.2 检查最终 Git diff，确认只包含已确认的协作、安全与 OpenSpec 文档；如实报告 build/typecheck、lint/format、test、功能验证和 API/数据/权限/跨平台影响。
