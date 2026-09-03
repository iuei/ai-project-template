# 项目共享 Skill（可选）

此目录为项目特有、可由多个 Coding Agent 复用的 Skill 预留。当前没有内置 Skill，也不要求新增。

如需新增，每个 Skill 使用独立子目录，并至少提供 `SKILL.md`，说明适用场景、输入输出、前置条件、验证方式、维护者或来源，以及是否依赖某个 Agent 的专有能力。支持 `.agents/skills/` 的 Agent 可以自动发现；其他 Agent 仍可阅读说明并手动使用。

本目录不替代 Claude Code、Codex 或 DeepSeek Harness 的全局 Skill 配置。不要在此存放密钥、用户数据、生成缓存或只能由本机环境解释的状态文件。
