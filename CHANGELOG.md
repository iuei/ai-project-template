# 模板变更记录

本文件记录 AI Project Template 自身的版本变化，供派生项目追溯基座版本。格式参考 Keep a Changelog，版本遵循语义化版本。

## 1.0.0 - 2026-11-28

### 新增

- `VERSION`：模板版本标识。
- `scripts/init-project.mjs`：无依赖的项目初始化脚本，支持交互与 `--yes` 非交互模式。
- `scripts/check-template.mjs`：模板/派生项目质量检查，覆盖 Markdown 链接、占位符、模板残留和敏感信息。
- `.github/workflows/template-quality.yml`：模板自身的最小 CI 门禁。
- `docs/upgrading-template.md`：派生项目同步模板更新的流程与冲突策略。

### 变更

- 归档 3 个已完成的模板自身 OpenSpec change，并将能力沉淀到 `openspec/specs/`。
- 明确 `openspec/specs/` 保存模板治理能力的长期规格；派生项目可选择保留或清理。
- 修正 `LICENSE` 版权主体为模板所有者。

### 移除

- 删除无意义的 `.DS_Store` 和三个空 `.gitkeep`。
