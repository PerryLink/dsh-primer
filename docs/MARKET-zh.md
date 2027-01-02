# DSH 插件开发知识库与 CLI（dsh-primer）

先问清楚目标宿主版本再动手：将 DeepSeek Harness 官方文档逐字镜像、跨版本兼容矩阵、迁移 seam 与实战踩坑打包为按需加载的 Agent 技能，并附带零运行时依赖的 `dsh-plugin-dev` CLI。

## 核心能力

- **按需加载的插件开发技能（`dsh-primer`）**：会话目录仅常驻技能名称与简介，触发后按需读取 `SKILL.md`、`guide/` 与 `references/official-docs/`（1047 篇中英双语官方文档镜像）。
- **跨版本兼容与迁移档案**：覆盖 0.1.x → 0.2.x → 0.3.x → `0.4.0-rc.1` / `0.4.1-alpha.1` 的破坏性断层（含 PTC 默认 Agent Mode、Cordis 4.3.0 与 Node `^24.22.3 || >=26.13.1`）、L/K 与 U/P 走廊以及 30+ 实战踩坑。
- **零依赖 CLI（`dsh-plugin-dev`）**：提供 `new`（脚手架）、`check`（16 项静态检查）、`verify`（打包与干净 profile 冒烟）、`seams`（版本 seam 查询）与 `compat`（旧 API 扫描）。

## 快速上手

```sh
dsh plugin --profile web add dsh-primer
```

CLI 60 秒自证：

```sh
npx dsh-primer new hello-plugin
cd hello-plugin && npx dsh-primer check --json
npx dsh-primer verify
```

## 安全边界与兼容性

- **权限与隐私**：仅声明 `filesystem:read`（读取包内 `SKILL.md`、`guide/` 与 `references/`）；运行时零网络、零写盘、零模型调用、零遥测。
- **生态分工**：本仓聚焦版本档案、跨版本迁移与官方文档镜像；日常检查、指南与新脚手架分别在 `dsh-standards`、`dsh-plugin-guide`、`dsh-plugin-start`。
- **兼容性**：DSH `>=0.3.0-rc.4 <0.5.0-0 || >=0.4.0-alpha.1 <0.5.0-0`（已核验 `0.4.1-alpha.1`）· Node `^24.22.3 || >=26.13.1` · Apache-2.0。
