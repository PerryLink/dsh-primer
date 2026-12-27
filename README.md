# dsh-primer

> **[LEGACY / 已退役入口]**：新建 DSH 插件脚手架已迁移至 `dsh-plugin-start`，质量与合规检查已统一至 `dsh-standards`，三层指南在 `dsh-plugin-guide`。本包保留作为历史版本兼容矩阵与迁移 seam 参考，不再作为新项目首选入口。

面向 DeepSeek Harness 的插件开发知识库：官方文档逐字镜像、版本兼容矩阵、迁移 seam 与实战踩坑，装成一项按需加载的 agent 技能；外加 `dsh-plugin-dev new / check / verify / seams / compat` 脚手架与检查 CLI。

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-primer?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-primer) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-primer/verify.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-primer/actions/workflows/verify.yml) [![Node](https://img.shields.io/badge/node-%3E%3D24.9-339933?style=flat-square&labelColor=2B3245)](#兼容性) [![DSH Market](https://img.shields.io/badge/DSH_Market-listed-4B67B4?style=flat-square&labelColor=2B3245)](https://dsh.market/)

[简体中文](README.md) · [English](README-en.md) · [配置说明](docs/configuration.md) · [插件家族](docs/family.md)

<!-- automd:compat -->
**兼容性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · 许可证 `Apache-2.0` · 最近核验 `dsh-v0.4.0-rc.1`（2026-12-24）
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**4,598**（2026-11-01 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-01:2026-12-21/dsh-primer)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->


### 装完后第一句试试

> 使用 dsh-primer 对当前工作区执行一次快速检查并输出结构化摘要。

## 简介

`dsh-primer` 让 agent 在动笔写 DeepSeek Harness 插件前先确认目标宿主版本，再按对应版本的真实 API 开展开发。它把官方文档镜像、跨版本兼容矩阵、迁移 seam 与源码核实的问题索引打包为一项按需加载的 agent 技能，同时附带零运行时依赖的脚手架与静态检查 CLI。

社区插件，与 DeepSeek 官方无关。唯一仓库：[PerryLink/dsh-primer](https://github.com/PerryLink/dsh-primer)。

## 快速上手

1. 将插件安装到目标 DeepSeek Harness profile：

```sh
dsh plugin --profile <name> add dsh-primer
```

2. 重启对应 profile，让宿主加载 `cordis.patch.yml` 并注册 `dsh-primer` 技能。
3. 在会话中要求 agent 开发或升级 DSH 插件，或直接在终端使用随包 CLI：

```sh
npx dsh-primer compat
npx dsh-primer check .
```


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **按需加载的 agent 技能**：会话技能目录仅常驻技能名称与简介，触发后再加载 `SKILL.md` 及 `guide/`、`references/` 目录，避免闲置占用上下文。
- **官方文档与版本账本**：内置官方文档与 preset skill 逐字镜像、版本兼容矩阵及跨版本迁移 seam 账本。
- **零依赖开发 CLI**：同时暴露 `dsh-primer` 与 `dsh-plugin-dev` 入口，覆盖 `new`、`check`、`verify`、`seams`、`compat` 五个动作。
- **自包含产物校验**：提供 `verify` 子命令核查构建产物与发包清单，确保离线安装可用。

## 工作原理

![dsh-primer 架构与按需加载流程](docs/assets/dsh-primer-flow-v5-light.svg)

宿主启动时通过 `cordis.patch.yml` 注册 `dsh-primer` 服务，仅向会话目录暴露简短元数据；当 agent 识别到插件开发、迁移或排错意图时，调用 `ctx.skills.get('dsh-primer')` 读取 `SKILL.md` 并按需查阅本地 `guide/` 与 `references/official-docs/`。CLI 入口直接读取同一份随包知识库数据，不依赖任何外部运行时包。

## 命令、工具与界面

| 入口 | 类型 | 说明 |
|---|---|---|
| `dsh-primer` | Agent 技能 | 通过 `ctx.skills.get('dsh-primer')` 按需加载的插件开发知识库技能 |
| `dsh-primer new <dir>` | CLI | 按目标宿主版本生成插件骨架 |
| `dsh-primer check [dir]` | CLI | 对插件仓库运行静态规范与兼容性检查 |
| `dsh-primer verify [dir]` | CLI | 校验打包产物与自包含性 |
| `dsh-primer seams` / `compat` | CLI | 查询跨版本迁移 seam 与兼容矩阵 |

## 配置

`dsh-primer` 不需要任何必填或可选的 profile 配置项，安装后即可在会话与 CLI 中使用。完整的子命令参数与生命周期说明见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **声明权限**：仅 `filesystem:read`，用于读取包内随附的 `SKILL.md`、`guide/`、`references/` 与 `data/` 文件。
- **网络与副作用**：技能读取与 CLI 检查默认在本地离线完成，不向第三方服务上报代码或配置。
- **命令名共存**：本包同时注册了 `dsh-plugin-dev` 可执行名；若同时全局安装统一分发器 `dsh-plugin-dev`（其命令为 `dsh-dev`），两者互不冲突。
- **版本时效性**：知识库内容按最近一次核验版本（`dsh-v0.4.0-rc.1`）维护，若宿主发布破坏性更新需同步升级本包。

## 兼容性

| 维度 | 要求 |
|---|---|
| DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25 || >=26.13.1` |
| 集成协议 | `harness-profile`（`cordis.patch.yml`） |
| 生命周期 | `activation: restart-profile` · `dispose: supported` |

## 扩展与进阶

- **升级指南生成**：仓库内置 `pnpm run gen:guides` 与 `pnpm run check:guides`，可按版本账本生成并校验跨版本升级文档。
- **漂移检测**：使用 `pnpm run check:facts`、`pnpm run check:drift` 与 `pnpm run check:llms` 可在 CI 中核验官方文档镜像与索引的一致性。
- **源码参考**：包内直接随附 `SKILL.md`、`guide/`、`references/` 与 `templates/`，可供自定义企业内部插件脚手架复用。

## FAQ

**安装 `dsh-primer` 会显著增加日常对话的 token 消耗吗？**
不会。会话初始化时技能目录仅携带 `name` 与 `description`，正文与参考文档只在技能被触发时按需加载。

**`dsh-primer` 和 `dsh-plugin-dev`（`dsh-dev`）有什么区别？**
`dsh-primer` 侧重为 agent 提供按需加载的知识库技能与内置基础检查；`dsh-plugin-dev`（命令 `dsh-dev`）是面向人类开发者与 CI 的统一命令分发器。

**离线环境可以使用吗？**
可以。所有官方文档镜像、seam 账本与模板均随 npm 包分发，运行 `compat`、`seams`、`check` 无需联网。

## 生态与互操作

`dsh-primer` 是 PerryLink 插件开发工具链的知识库底座，常与 [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev)（统一开发 CLI）、[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)（共享 seam 与审批门工具库）、[dsh-clinic](https://github.com/PerryLink/dsh-clinic)（运行态体检）配合使用。完整家族目录见 [docs/family.md](docs/family.md)。

## 开发与许可证

```sh
pnpm install
pnpm run build
pnpm run check
pnpm run check:readmes
```

基于 [Apache-2.0](LICENSE) 许可证开源。问题反馈请提交至 [GitHub Issues](https://github.com/PerryLink/dsh-primer/issues)。

<!-- automd:footer -->
由 [PerryLink](https://github.com/PerryLink) 维护 · [dsh-primer](https://github.com/PerryLink/dsh-primer)
<!-- /automd:footer -->
