# official-docs（官方文档逐字副本）

> 本目录是 [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) 官方文档的**逐字副本**：不要在这里编辑，上游有问题反馈给上游仓库。
> 本 README 是 dsh-plugin-guide 自有的说明文件，不是上游内容。

| 内容 | 位置 | 来源（仓库内路径） |
|---|---|---|
| 官方 `docs/` 全文（1039 篇 md，含 517 个 `.zh.md` 双语对） | [`docs/`](docs/) | `docs/` |
| 仓库根开发红线 | [`AGENTS.md`](AGENTS.md) | `AGENTS.md` |
| CLAUDE 入口（上游为 symlink，此处为其目标文本） | [`CLAUDE.md`](CLAUDE.md) | `CLAUDE.md` → `AGENTS.md` |
| 基准测试说明 | [`BENCHMARK.md`](BENCHMARK.md) | `BENCHMARK.md` |
| 贡献指引（中英 + i18n 元数据） | [`CONTRIBUTING.md`](CONTRIBUTING.md) · [`CONTRIBUTING.zh.md`](CONTRIBUTING.zh.md) · [`CONTRIBUTING.i18n.yaml`](CONTRIBUTING.i18n.yaml) | `CONTRIBUTING.*` |
| 上游中文 README 与 i18n 元数据 | [`README-zh.md`](README-zh.md) · [`README.i18n.yaml`](README.i18n.yaml) | `README-zh.md` · `README.i18n.yaml` |
| 三方声明 | [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) | `THIRD_PARTY_NOTICES.md` |
| 许可证 | [`LICENSE`](LICENSE) | `LICENSE` |
| packages 组红线 | [`packages/AGENTS.md`](packages/AGENTS.md) | `packages/AGENTS.md` |
| examples 红线 | （alpha.3 上游已移除 `examples/AGENTS.md`，本快照不再收录） | 原 `examples/AGENTS.md` |
| 包分组总览 | [`packages/README.md`](packages/README.md) | `packages/README.md` |
| Cordis vendoring 清单与同步流程 | [`vendor/README.md`](vendor/README.md) | `vendor/README.md` |
| 文档站投影清单 | [`website-docs.ts`](website-docs.ts) | `website/docs.ts` |
| 副本快照（源 ref/提交/时间，README 新鲜度印章的权威） | [`SNAPSHOT.md`](SNAPSHOT.md) | 由 `scripts/sync-official-docs.mjs`（或 `.ps1`）生成 |

> 上游英文 `README.md` 不进入本目录（与本 KB 索引同名冲突）；其线上快照在 `downloads/github/harness/README.md`。

## 同步与校验

```sh
# 同步（默认取 checkout 的 origin/master；用 --ref 钉一个发布 tag 得到可复现快照；未跟踪/未推送内容不会进来）
node scripts/sync-official-docs.mjs [--checkout <deepseek-harness-checkout>] [--ref <tag|sha>]
# Windows 上等价：pwsh -File scripts/sync-official-docs.ps1 [-Checkout <checkout>] [-Ref <tag|sha>]

# 漂移校验（有 checkout 时逐文件哈希对比）
pwsh -File scripts/verify-kit.ps1 -Checkout <checkout>

# 新鲜度校验（无 checkout；比较"最新 release tag"与 SNAPSHOT 的 Source ref）
node scripts/check-docs-drift.mjs
```

同步范围只包含 git 已跟踪文件；checkout 里的本地草稿（未跟踪）与未推送提交的改动不会进入本目录。同步后 README 里的"最后核验"日期与提交号请引用 `SNAPSHOT.md`。

**当前快照钉的是发布 tag，不是 master HEAD**：`references/official-docs` 对齐 `dsh-v0.3.0-rc.1`（`bb6cdc38…`，1039 篇 md / 517 对中英，2026-12-13 同步），用 `--ref dsh-v0.3.0-rc.1` 可复现。rc.3 之后发布的升级指南（`docs/upgrade-guide/v0.2.2-rc.2/**` 的 13 条、`v0.2.2-rc.3`–`v0.2.2-rc.5`、`v0.2.3-*`、`v0.3.0-alpha.1`）**已在本快照内**，但它们不算进 rc.3 的 46 条。
