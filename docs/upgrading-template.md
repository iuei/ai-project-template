# 同步模板更新

派生项目在 `PROJECT.md` 中记录所用模板版本（见根目录 `VERSION`），并按本流程定期吸收模板治理层的改进。原则：**同步规则和骨架，不合并业务与项目事实**。

## 一次性配置

派生项目保留一个只读的上游远程：

```bash
git remote add template <模板仓库地址>
git fetch template
```

## 升级步骤

1. **记录当前状态**：确认工作区干净；为升级前状态打一个本地标签或分支（如 `pre-template-upgrade`）。
2. **查看差异**：对比本地 `VERSION` 与 `template/main` 的 `VERSION`、`CHANGELOG.md`。
3. **只吸收治理层**：
   ```bash
   git checkout template/main -- \
     AGENTS.md CLAUDE.md SECURITY.md CONTRIBUTING.md \
     docs/architecture docs/security docs/checklists docs/development \
     openspec/config.yaml \
     .ai/README.md \
     scripts/init-project.mjs scripts/check-template.mjs \
     .github/workflows/template-quality.yml \
     VERSION CHANGELOG.md docs/upgrading-template.md
   ```
4. **人工审查**：检查 diff，确认没有覆盖项目自己的决定。
5. **按需迁移新规则**：若模板新增了必须遵守的约束，同步更新派生项目的 `PROJECT.md`、`docs/architecture/module-boundaries.md` 和 OpenSpec change。
6. **验证**：运行 `node scripts/check-template.mjs` 和项目自身的 build/typecheck/lint/test；更新 `PROJECT.md` 中的模板版本记录。
7. **提交**：使用中文提交信息，例如 `维护: 同步模板 1.0.0 治理规则`。

## 不要合并的内容

- `PROJECT.md`、`docs/product/`、`docs/architecture/module-boundaries.md` 中的“项目决定”：这些是派生项目的事实。
- `openspec/specs/` 和 `openspec/changes/`：派生项目自己的规格与变更。
- `.ai/STATUS.md`、`.ai/HANDOFF.md`：派生项目自己的状态与交接。
- `apps/`、`services/`、`packages/`、`infra/`：业务与技术栈实现。
- 模板自身归档的 change（`openspec/changes/archive/2026-*`）：仅在需要了解模板演进时阅读。

## 冲突处理

| 冲突位置 | 处理方式 |
| --- | --- |
| `AGENTS.md`、`SECURITY.md` 等规则 | 以模板新规则为基线，保留派生项目更严格的补充 |
| `docs/` 骨架 | 保留派生项目已填写的真实内容，只补充模板新增章节 |
| `scripts/init-project.mjs`、`scripts/check-template.mjs` | 直接采用模板版本；项目定制写入独立脚本 |
| `.github/workflows/` | 保留项目 CI；模板检查作为独立 job 合并 |

## 回滚

升级前打标签或建分支；升级失败时：

```bash
git reset --hard pre-template-upgrade
```

不要用 `git push --force` 改写共享历史。升级后发现问题，优先新增修复提交，必要时按团队流程回滚。

## 版本兼容

- 模板主版本升级（如 1.x → 2.x）可能包含目录或规则的不兼容调整，先阅读 `CHANGELOG.md` 再升级。
- 模板不承诺自动合并；任何同步都需要人工审查 diff。
