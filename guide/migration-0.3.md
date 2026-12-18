# 0.3 世代迁移指南（0.2.2-rc.3 → 0.3.0-rc.4）

> **基线**：DSH `dsh-v0.3.0-rc.4`（commit `22a53e17…`，2026-12-18）；Cordis wrapper `4.2.1`（上游 `4.0.0-rc.12`，本地 B/U/P 见 `vendor/README.md`）；Node `^24.22.3 || >=26.13.1`。
>
> **这份文件覆盖什么**：本库此前只综合到 `0.2.2-rc.3` 的 K 走廊。这里补上 `0.2.2-rc.3` 到 `0.3.0-rc.4` 之间已经落地的变更：13 条从旧 `unreleased` 晋升的 U 记录，以及按影响挑出的 33 条 P 记录（`0.3.0-rc.4` 无新 guide，不新增 P 记录）。**官方镜像里的 283 条升级指南都在**，只是没有全部写成结构化 seam；`seams --coverage` 会列出未建账的条目。
>
> **口径**：`target` 是变更**落地**的版本，不是指南目录名；官方指南目录名是"变更被写下的版本"，实际落地可能跨过多个 release。U3、U5 的 target 用 vendor / package tree 的首次出现日期校正过，其余按首个包含该指南的 release tag 校准。

## 0. 先跑三个命令

```sh
# 1) 我这一版有什么、后面还要注意什么
dsh-plugin-dev seams --since <你的宿主版本>

# 2) 哪些官方指南还没被写成结构化 seam（不是"不存在"）
dsh-plugin-dev seams --coverage --target 0.3.0-rc.4

# 3) 在一个插件仓库里扫已落地移除 API 的可疑 token（只读、咨询式）
dsh-plugin-dev compat --cwd <plugin-dir> --target 0.3.0-rc.4
```

`seams --since` 和 `seams --coverage` 在查询版本高于索引覆盖（`dsh-v0.3.0-rc.4`）时返回 **exit 3 / `state: unknown`**。`compat` 不把"没搜到"当成"兼容"：无法静态判定的记录和没有结构化记录的指南都会在报告里单列。

## 1. 0.3.0-rc.3 / 0.3.0-rc.4 这一版本身

- **0.3.0-rc.4 无新 guide**：rc.3→rc.4 的净变化是 release bump 加上 `bash` 工具运行期 `description` 可选（模型 schema 仍必填，`tool-pwsh` 不变；`ui-tool` 的 shell 卡片在记录到 cwd 时把缺省 description 识别为一次性 bash）；Cordis 仍为 `4.2.1`。
- **Computer Use 默认开启**：macOS / Windows 的 `ui-cua` 默认 `enabled: true`；不需要它的 profile 要在 patch 里显式关掉（P29）。
- **Computer Use 自带 `computer-use` skill**：`offerSkill` 默认 `true`，同层同名 skill 的优先级随之变化；要保留旧行为设 `offerSkill: false`（P30）。
- **Chat preset 工具面收窄**：内置 chat preset 只提供 `web_search` / `web_fetch`，并去掉 `Current working directory` 行；profile 若替换了 `preset-chat.config.plugins` 要自己同步（P31）。
- **Cordis wrapper 4.2.1**：相对 4.2.0 是版本号推进，Cordis 源码与 loader 源码在本窗口内没有变化；上游基线仍是 `4.0.0-rc.12`。不要把上游 rc.13+ 的 `ctx.use` / components / spec 文档直接用于 DSH，见 [cordis-in-dsh.md](cordis-in-dsh.md)。
- 官方发布的 0.3.0-rc.3 说明还包含 CUA 投屏虚拟指针、Chat 模式多余工具、Windows CUA 按键释放等修复；这些修复本身不改变第三方插件 API。同一版本还新增了 user-questions 阻塞超时（`ask({timeoutMs})`、`watchTimeout`/`holdTimeout`、`ASK_TIMED_OUT`/`BAD_TIMEOUT`）、CUA 审批默认 30 秒超时与 `cua-first-use` 提示、`plugins.item.control` / `app-cast.overlay` slot 与 `ctx.appCastOverlays` 服务；这些是增量 API，现有插件无需迁移，但文档与检测数据需要知情。

## 2. U 与 P 走廊（已落地的最高影响记录）

U1–U13 是原先写在 `v0.2.2-rc.2` 目录下的 13 条指南，它们在 `0.2.3-alpha.1` 之后陆续落地；P1–P33 是 `0.2.2-rc.3` 到 `0.3.0-rc.3` 窗口里挑出的结构化记录（`0.3.0-rc.4` 无新 guide，不新增 P 记录）。完整条目、`removed`、`replacement`、`targets` 和 `needles` 在 `data/seams/index.json`；`seams <id>` 可逐条查。

| ID | 落地版本 | 变更 | 静态可扫 | 官方原文 |
|---|---|---|---|---|
| P1 | 0.2.3-alpha.1 | One Cordis inspection tool replaces the list/query pair | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.3/cordis-inspect-tool/guide.md) |
| P2 | 0.2.3-alpha.1 | The working_directory tool and subagent cwd are removed | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.3/working-directory-tool-removed/guide.md) |
| P3 | 0.2.3-alpha.1 | Settings → Built-in plugins section and settings.plugins.tab slot are removed | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.3/settings-section-plugins-page/guide.md) |
| P4 | 0.2.3-alpha.1 | The base profile bundle gains an upstream-skills row that stays pending when the skill row is disabled | 否 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.3/upstream-skills-base-row/guide.md) |
| P5 | 0.2.3-alpha.1 | Loader validates entry options and Include parses YAML 1.2 | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.3/cordis-loader-entry-validation/guide.md) |
| P6 | 0.2.3-alpha.1 | System sections and custom integrations require accumulating section updates | 否 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.5/system-prompt-integrations/guide.md) |
| P7 | 0.2.3-alpha.1 | Node PTC runs the scoped REPL by default | 否 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.5/ptc-default-scoped-repl/guide.md) |
| P8 | 0.2.3-alpha.1 | `ctx.sessionQuery.inspectSession` is removed | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.5/session-query-inspect-session-removed/guide.md) |
| P9 | 0.2.3-alpha.1 | One bundled `office` skill replaces the Office format skills | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.5/office-single-skill/guide.md) |
| U1 | 0.2.3-alpha.1 | Client module metadata | 否 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.2/client-module-metadata/guide.md) |
| U10 | 0.2.3-alpha.1 | Python PTC removal | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.2/python-ptc-removal/guide.md) |
| U11 | 0.2.3-alpha.1 | Session status moves to `@deepseek-ai/dsh-client-ui-session-status` | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.2/session-status-package/guide.md) |
| U12 | 0.2.3-alpha.1 | Shared search filter replaces rankByName and searchMode | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.2/shared-search-filter/guide.md) |
| U13 | 0.2.3-alpha.1 | Shell and read_image failures use consolidated error codes | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.2/shell-fs-tool-error-codes/guide.md) |
| U2 | 0.2.3-alpha.1 | Token Provider and route admission migration | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.2/connection-page-peer/guide.md) |
| U4 | 0.2.3-alpha.1 | CUA gives Agents without a preset `cua_run_code` | 否 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.2/cua-agents-without-preset/guide.md) |
| U6 | 0.2.3-alpha.1 | macOS CUA isolates unavailable AX branches | 否 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.2/cua-partial-observations/guide.md) |
| U7 | 0.2.3-alpha.1 | DeepSeek image upload timeout | 否 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.2/deepseek-files-timeout/guide.md) |
| U8 | 0.2.3-alpha.1 | Experimental plugin failures carry error codes | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.2/experimental-tool-error-codes/guide.md) |
| U9 | 0.2.3-alpha.1 | Update removed package subpath imports | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.2/package-export-cleanup/guide.md) |
| U3 | 0.2.3-alpha.2 | `ctx[Context.root]` replaces `ctx.root`, and service intercept metadata is renamed | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.2/cordis-root-and-intercept-metadata/guide.md) |
| P10 | 0.2.3-alpha.3 | Tool executors become root tool registries | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.3-alpha.2/tool-registry-roots/guide.md) |
| P11 | 0.2.3-alpha.3 | Three Client packages become immediately dynamic plugin packages | 否 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.3-alpha.2/client-packages-dynamic-plugins/guide.md) |
| P12 | 0.2.3-alpha.3 | Client plugins run on React 19 | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.3-alpha.2/react-19-client-runtime/guide.md) |
| P13 | 0.2.3-alpha.3 | Bundle plugin rows load their bundle package | 否 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.3-alpha.2/bundle-row-package-selection/guide.md) |
| P14 | 0.2.3-alpha.3 | Resuming a Session from a custom headless profile needs the agent preset registry | 否 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.3-alpha.2/headless-session-preset/guide.md) |
| P15 | 0.2.3-alpha.3 | dsh-tool-office becomes dsh-tool-document with document_* tools | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.3-alpha.2/office-tools-renamed-document/guide.md) |
| P16 | 0.2.3-alpha.4 | ctx.emit() isolates listener errors | 否 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.3-alpha.3/cordis-emit-error-isolation/guide.md) |
| P17 | 0.2.3-alpha.4 | A removed listener no longer runs in an active dispatch | 否 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.3-alpha.3/cordis-listener-removal-snapshot/guide.md) |
| P18 | 0.2.3-alpha.4 | Mount @deepseek-ai/dsh-session-store to provide ctx.sessions | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.3-alpha.3/session-store-package/guide.md) |
| P19 | 0.2.3-alpha.4 | Agent sessions are created, opened and forked through Session data | 否 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.3-alpha.3/session-data-package/guide.md) |
| P20 | 0.3.0-alpha.1 | Session state is registered and read through ctx.sessionData | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.3-alpha.4/session-state-map/guide.md) |
| P21 | 0.3.0-alpha.1 | getProjectionsFromCache replaces cachedPredecessorTitle on the projection cache | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.3-alpha.4/projection-cache-cached-snapshot-options/guide.md) |
| P22 | 0.3.0-alpha.1 | Tool execution environment renamed to execution host | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.3-alpha.4/exec-host-rename/guide.md) |
| P23 | 0.3.0-alpha.1 | Agent creation and launcher identities move to ctx.agents | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.3-alpha.4/agent-creation-registry/guide.md) |
| P24 | 0.3.0-alpha.1 | Local subagent providers declare continuable | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.3-alpha.4/subagent-continuable-provider/guide.md) |
| P25 | 0.3.0-alpha.1 | Current working directory moves to @deepseek-ai/dsh-working-directory-context | 否 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.3-alpha.4/working-directory-context-plugin/guide.md) |
| P26 | 0.3.0-alpha.1 | Declarative agent config is removed from dsh-agent-loop | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.3-alpha.4/declarative-agent-config/guide.md) |
| P32 | 0.3.0-alpha.1 | Session panel activity registrations use sessionPanelActivities | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.3-alpha.4/session-panel-activities-api/guide.md) |
| P33 | 0.3.0-alpha.1 | Projection change feeds publish per driven event | 否 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.3-alpha.4/session-projection-publication/guide.md) |
| P27 | 0.3.0-rc.1 | @deepseek-ai/dsh-client-ui-rewind removed | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.3.0-alpha.1/client-ui-rewind-removed/guide.md) |
| P28 | 0.3.0-rc.2 | Computer use is a built-in plugin setting | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.3.0-rc.1/cua-bundle-retired/guide.md) |
| U5 | 0.3.0-rc.2 | macOS Computer Use provider name | 是 | [guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.2/cua-macos-provider/guide.md) |
| P29 | 0.3.0-rc.3 | Computer use is on by default | 否 | [guide](../references/official-docs/docs/upgrade-guide/v0.3.0-rc.2/cua-default-enabled/guide.md) |
| P30 | 0.3.0-rc.3 | Computer Use offers the computer-use skill by default | 否 | [guide](../references/official-docs/docs/upgrade-guide/v0.3.0-rc.2/computer-use-skill/guide.md) |
| P31 | 0.3.0-rc.3 | Chat mode tools and working directory context | 否 | [guide](../references/official-docs/docs/upgrade-guide/v0.3.0-rc.2/chat-tools/guide.md) |

**未建账的指南**：当前 283 条指南中 115 条有结构化 seam 记录、168 条没有；`0.2.2-rc.3` 之后写下的 122 条里 33 条有记录。未建账不等于不存在——它们仍在官方镜像与 `data/upgrade-guides.json` 中，`seams --coverage` 会逐条列出。需要精确的变更说明时先读官方 `guide.md`，再决定是否加入 seam 索引。

## 3. 按主题找入口

- **Cordis 内核（fork、补丁、上游漂移、emit/listener 语义）**：[cordis-in-dsh.md](cordis-in-dsh.md)。
- **插件该挂到哪个扩展点**：[surface-atlas.md](surface-atlas.md) 把工具、服务、事件、preset、Session data、UI、skills、MCP、CUA、exec-host 等 0.3.0 能力面映射到官方文档。
- **工具注册表 / PTC 根**：P10（`tool-registry-roots`）；`docs/subsystems/tools.md`。
- **Session data / state map / projections**：P18–P21、P33；`docs/subsystems/session.md`、`docs/subsystems/session-projection.md`。
- **Web UI / Client 插件**：P11、P12、P32；`docs/subsystems/slots.md`、`docs/subsystems/client-modules.md`、`docs/subsystems/web-client.md`。
- **CUA / Computer Use**：P28–P30、U5；`docs/subsystems/computer-use.md`、`docs/user/guide/computer-use.md`。
- **组合 / profile / 执行宿主**：P13、P14、P22、P25、P26；`docs/subsystems/exec-host.md`、`docs/user/develop/basic/publish.md`。
- **0.2.1 线及以前**：仍读 [migration-0.2.md](migration-0.2.md)；它的 §13（L1–L19）和 §14（K1–K46）对 0.3.0 宿主仍适用。

## 4. 验证顺序

1. `pnpm run typecheck`：先让编译器把移除的导出、改名的方法、旧类型暴露出来。
2. 对组合类改动跑 `dsh --profile <name> --dump-config`，确认没有 `patch: entry <id> not found`，并核对新行名（例如 `tool-document`、`tool-registry-native`）。
3. 用 `dsh-plugin-dev compat --cwd <plugin> --target <host>` 复核静态可判的 token；报告中的 `unscannable` 和 `advisory` 需要人工阅读对应官方指南。
4. 用 `dsh-plugin-dev verify` 的默认宿主（0.3.0-rc.4）做装/启/卸冒烟；兼容旧线时传 `--base` / `--headless` 与匹配的 `dsh --dsh <bin>`。

## 5. 诚实边界

- 结构化 seam 覆盖是**影响优先**，不是全部 283 条指南的全文摘要；`seams --coverage` 是这份覆盖的权威读数。
- `compat` 的 `needles` 是源码 token 搜索，不是语义分析：命中要人工判断，未命中不能当作通过。运行时行为类记录以 `detectable: false` 标出原因，必须读官方指南或实际启动宿主验证。
- 镜像钉的是 `dsh-v0.3.0-rc.4` tag，不追 master；master 上尚未发布的指南不会进入这份快照。
