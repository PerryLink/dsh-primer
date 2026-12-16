# 官方内置插件开发技能：位置与差异

> **本文件现在只做定位。** 官方技能原文已逐字进入镜像：
>
> - `./official-docs/packages/preset/agent-preset/skills/dsh-doc/**`
> - `./official-docs/packages/preset/agent-preset/skills/dsh-upgrade-plugin/SKILL.md`
>
> 涉及约束时读原文，不要读本页的转述；本页只记录"两个技能怎么分工"以及历史上容易找错的名字。

## 1. 两个技能

| 技能 | 何时用 | 入口 |
|---|---|---|
| `dsh-doc` | 查当前版本事实、写/装/改插件、接 MCP、做 UI、改 preset、看配置和验证 | `dsh-doc/SKILL.md` |
| `dsh-upgrade-plugin` | 升级 DSH 后已安装插件 / profile 被拒绝加载，或要检查插件对当前宿主的兼容性 | `dsh-upgrade-plugin/SKILL.md` |

`dsh-doc` 的参考索引（17 份）在 `dsh-doc/references/`，包含 `plugin-development`、`locate-docs`、`host-plugin`、`plugin-details`、`configuration`、`ui-plugin`、`mcp-bundle`、`practices`、`user-actions`、`verification`、`artwork`、`compositions`、`upgrading`、`composition-reference`、`packages`、`tool-design`、`dsh-version`。可直接复制的模板在 `dsh-doc/templates/{decoration,mcp}/`。

## 2. 官方流程里仍然生效的硬规则

以下规则来自原文，只做路标：

- **写 bundle 的工作区路径**：在工作区写包，再用 `plugin_manager` 的 `install_bundle` 安装（`target` 传包的绝对目录）。
- **不要手写 profile 的 `package.json` / `cordis.patch.yml`，不要在 profile 目录里跑 pnpm。**
- 查 API 优先用 `cordis_inspect`：不传 `query` 列 provider 目录，传 `query: { platform, provider, method, input }` 查一个方法（旧 `cordis_inspect_list` / `cordis_inspect_query` 自 0.2.3-alpha.1 起被替代）。
- 安装结果看 `application` 与 `warnings`：`applied` 才算生效，`restart-required` 是尚未生效，`overridden` 是更高优先层胜出。
- 读取运行中版本用 `cordis_inspect` 的 `Runtime.getVersion`，不要看 profile 里的 lockfile 或另一个安装副本。
- `engines.dsh` 存在时单独决定安装/启动兼容性，并忽略 `@deepseek-ai/dsh*` peer 范围；缺失时才回退 peers。
- 当前版本约束与迁移见 `dsh-doc/references/upgrading.md` 与 `dsh-version.md`；不要用本库的旧摘要替代。

## 3. 容易找错的历史名字

- 0.2.2-rc.1 之前，Creator mode 有四个技能：`cordis-plugin-development`、`editing-cordis-compositions`、`cordis-composition-reference`、`agent-experience`。
- 0.2.2-rc.1 起合并为单个 `dsh-doc`；**`skills/cordis-plugin-development/` 已不存在**，别再按旧路径找。
- 0.2.3-alpha.4 起新增 `dsh-upgrade-plugin`；当前镜像同时有这两个和 17 份 reference、2 套模板（`dsh-doc` 共 44 个文件）。
- 本库的镜像在 0.3.0-rc.3 基线里同步了这两个技能的原文；如果它们与宿主里安装的技能不一致，以宿主当前版本的 `cordis_inspect` / `locate-docs` 结果为准。

## 4. 本库自己的边界

- `references/official-docs/` 只保存官方原文（含这两个技能），不修改；请用 `scripts/sync-official-docs.mjs --ref <tag>` 更新。
- 本库的插件契约、版本账本、迁移叙事在 `guide/` 与 `data/`；不要把它们和官方技能原文混成一个来源。
- 版本兼容的跨版本判定（哪些 API 在某版不存在）用 `dsh-plugin-dev seams` / `compat`；官方技能负责"当前运行版本下怎么查/怎么改"。
