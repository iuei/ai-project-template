## 1. 协作规则入口

- [x] 1.1 在 `AGENTS.md` 中增加按需读取与维护轻量多 Agent 协作记录的规则，并明确复用既有项目事实、架构、OpenSpec 和 ADR。

## 2. 项目内协作记录

- [x] 2.1 创建 `.ai/README.md`，说明协作文件职责、读取顺序、更新边界和并发编辑注意事项。
- [x] 2.2 创建 `.ai/STATUS.md` 与 `.ai/HANDOFF.md`，以当前模板真实状态初始化简洁、可维护的项目状态与交接记录。
- [x] 2.3 创建 `.ai/skills/README.md`，提供可选项目共享 Skill 的位置和格式无关的使用约定。

## 3. 验证

- [x] 3.1 执行 OpenSpec 状态/校验、Markdown 结构与关键交叉引用检查，并确认不新增重复的架构或决策记录。
- [x] 3.2 检查 Git diff，确认变更仅限协作治理文档；如实报告 build/typecheck、lint/format、test、功能验证及 API/数据/权限/跨平台影响的适用性。
