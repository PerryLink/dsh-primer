---
name: dsh-primer
description: Use when developing, reviewing, packaging, debugging, migrating, or answering questions about DeepSeek Harness (DSH) plugins and the DSH-vendored Cordis kernel — the plugin-based agent harness. Applies the official plugin-development constraints, the pinned official-docs mirror, version compatibility and upgrade seams, and measured pitfalls.
---

# DeepSeek Harness 插件开发（dsh-primer）

依据官方资料开发与升级 DeepSeek Harness 插件。本技能是**工作流、约束与版本路由**；事实细节一律引用知识库原文，不凭记忆编造。所有"必须/不得"条款来自官方仓库 `AGENTS.md`、`docs/` 与文档站，冲突时以官方原文为准。

**本库的差异点是版本时间线**：它保存一份按发布 tag 钉住的官方文档镜像、可查询的 seam 账本（`L`/`K`/`U`/`P` 走廊）与跨版本迁移叙事。当前版本的脚手架和机械检查在家族兄弟工具里也有一份；遇到"该找哪个工具"先读 `guide/family-toolchain.md`，不要把本库当成唯一入口。

## 知识库位置（按顺序找，用第一个存在的）

本技能与知识库随同一目录分发（本 SKILL.md 所在目录即知识库根），路径均为相对路径；单独复制本文件而不带 `guide/`、`references/` 时按回退路径找。以 `dsh-primer` 插件（bundle）安装时，技能 resourceBase 即包目录，下文的 `./guide/`、`./references/` 相对路径由 DSH 的 `skill` 工具按此目录解析：

1. **本文件同目录**（= 插件包目录 `dsh-primer`，或 `scripts/install-skill.ps1` 安装的独立技能目录）：`./guide/`（综合指南+速查表+版本路由）、`./references/`（调研报告与官方文档全文副本 `references/official-docs/docs/`；官方内置技能逐字副本在 `references/official-docs/packages/preset/agent-preset/skills/`）、`./downloads/`（原始下载物，可选，需按 §知识库维护 的脚本生成）
2. 官方仓库 checkout：`D:\deepseek-harness\`（示例路径，按本机实际安装位置调整；`docs/`、`vendor/cordis/`、`packages/`、`examples/`）
3. 线上：https://github.com/deepseek-ai/deepseek-harness 、 https://deepseek-harness.github.io/deepseek-harness/develop/basic/ 、 https://github.com/cordiverse/cordis

下文相对路径默认相对上述第 1 条（本技能文件所在目录）。

## 开发前置（第一步必做）

0. **先认版本**：跑 `dsh --version`，然后按下表决定读什么。**不要跳过这一步**——本库 `guide/` 里有些文档只对某一代宿主生效。
   | 你的 `dsh --version` | 含义 | 读什么 |
   |---|---|---|
   | `< 0.1.7-alpha.1` | 旧基线 | 本世代破坏性变更**全部适用** → `guide/migration-0.2.md` §0–§12 逐条改 |
   | `0.1.7-alpha.1` – `0.2.1-alpha.1` | 中间线 | 会话格式 V4 已生效；§13 的 19 条**不适用** |
   | `0.2.1-alpha.2` – `0.2.2-alpha.2` | 0.2.1 尾线 | §13 的 19 条**适用**；§14 的 K 线（`K1`–`K46`）尚未全部落地 |
   | `0.2.2-alpha.3` – `0.2.2-rc.1` | 0.2.2 线中段 | `K1`–`K22` 已落地（alpha.3）、`K23`–`K27` 已落地（rc.1）；`K28`–`K46` 尚未 |
   | `0.2.2-rc.2` – `0.3.0-rc.5` | K / U / P 线落地 | §13 + §14 全部 46 条（`K1`–`K46`）与 `guide/migration-0.3.md` 适用；`0.3.0-rc.4`/`rc.5` 另回移 `bash`/`pwsh` 可选 description |
   | **`0.4.0-rc.1`（当前上游基线，`a27af8b`）** | **当前线** | 内置 `@deepseek-ai/cordis@4.3.0`；必读 `guide/migration-0.4.md` 与 `guide/version-lessons.md`（离线官方文档镜像仍钉 `dsh-v0.3.0-rc.4`，0.4 增量以 `migration-0.4.md` 为准） |
   **几个"最新"不是同一个东西**：截至 2026-12-29，最新上游基线为 `dsh-v0.4.0-rc.1`（`a27af8b`，2026-12-26 发布），内置 `@deepseek-ai/cordis@4.3.0`（上游 `4.0.0-rc.16`），宿主 Node `^24.22.3 || >=26.13.1`；**不存在稳定版**（全部为 prerelease）。完整谱系、子包 `latest` 冻结陷阱与 `engines.dsh` 区间选择见 `guide/version-matrix.md`；全六代特点、静默失效模式与工程教训总账见 `guide/version-lessons.md`；内核差异见 `guide/cordis-in-dsh.md`。
   **历史快照口径（2026-12-18，离线镜像与 seam 索引仍以此为准）**：npm `latest`=`next`=`0.3.0-rc.4`、`alpha`=`0.3.0-alpha.1`，最新 tag `dsh-v0.3.0-rc.4`，共 55 个 npm 版本与 50 个 GitHub Release。
1. 若未读过 Cordis 概念：读 `references/official-docs/docs/cordis-primer.md`（5 个概念，5 分钟）；需要动手跟练时跑 `references/official-docs/docs/cordis-tutorial/` 01-07（无 API key 可跑）。**在本 DSH 里写插件前再读 `guide/cordis-in-dsh.md`**：`0.4.0-rc.1` 宿主 vendor 的是 `@deepseek-ai/cordis@4.3.0`（上游 core `4.0.0-rc.16`）加本地补丁，**绝不可**直接安装公网 npm `cordis`。
2. 打开 `guide/quick-reference.md`（契约速查）+ `guide/plugin-dev-guide.md`（完整路径）。官方/社区文档 URL 对照见 `guide/links.md`。排查官方运行时行为/未修复 bug 时查 `guide/unfixed-issues.md`（master 基线源码核实的问题清单 + 已修复提交号 + 设计行为对照 + 本世代新核实的 T1–T11）。决定一个插件**该不该继续维护**（官方已进内核 / 第三方采用度显著更高）时查 `guide/when-to-retire-a-plugin.md`（判据 + 实测倍数表）；判断某个能力面谁领先时查 `guide/choosing-a-plugin.md`。
2b. **要判断"该改哪一行 / 该找哪个工具"时**，读 `guide/family-toolchain.md`（家族工具链路由：问题→所有者→可引用产物；`dsh-plugin-doctor` 33 项检查全表与裁定语义；本库 16 项检查与 doctor 的交叉对照）。发布流水线（多插件组合的持续可安装/可发布/可升级）见 `guide/release-engineering.md`。
2c. **要回答"这个插件算哪一级 / 怎么升级"时**，读 `guide/standards.md`（DSH-ENTRY / DSH-FLOW / DSH-BOOST：每层回答什么、需要什么证据、不声称什么、怎么自检；"采用深度 × 证据状态"两轴；ENTRY → FLOW → BOOST 的升级路径）。中文稿 `guide/standards.zh-CN.md`。**三层非官方、非认证**，A–D 认证等级与三层正交；`static` 不是 `runtime`，`runtime` 不是 UI 已渲染，`not-measured` 不是通过。
3. 确认目标扩展点：读 `references/official-docs/docs/architecture.md` 的「Where new behavior goes」表与 `references/official-docs/docs/cookbook/extension-cookbook.md` 的 feature→mechanism 表——**新行为必须挂到已文档化扩展点，不得改 agent-loop**；**用最弱的够用机制**（restrict < guard < waterfall 改写 < system-prompt/assemble）。0.3.0 的新服务面（CUA、exec-host、session data、connectors、IM、document 等）先过 `guide/surface-atlas.md`。
4. 要写 UI / 要让 agent 自己装插件时，先读镜像里的官方 `dsh-doc` 原文（`references/official-docs/packages/preset/agent-preset/skills/dsh-doc/SKILL.md`），再看 `references/official-plugin-dev-skill.md`（定位与差异说明）。

## 必须遵守的插件契约（官方红线，逐条核对）

- 插件 = 模块导出 `name` + `apply(ctx, config)`（+可选 `inject: string[]`）；依赖的服务在 `apply` 前就绪；依赖服务消失会自动卸载、恢复后自动重载。
- **注册即 effect**：一切贡献走 `ctx.effect()` / `ctx.on()` / 服务 `register()`（返回 disposer）；绝不手动 removeListener/clearInterval 式收尾。注册在别的 ctx 上（如 `agent.ctx`）的，**两个拥有者都要留 disposer**。
- **waterfall 监听器必须调用 `next()`**；不调=故意短路（拦截语义）。改写 `agent/pre-step` 决策要**展开**（`{ ...decision, messages }`），否则 `startsRequestSeries` 之类字段会丢。`emit/waterfall/parallel/serial/bail` 语义见速查表。
- **扩展点用"最弱的够用机制"**：`ctx.tools.restrict()`（只移除）< `ctx.tools.guard()`（只拒绝）< waterfall 改写（依赖顺序）< `system-prompt/assemble`（整段替换）。机制越强，越要替其他插件保留贡献。结果只看 `tools/result`；只有要变换结果才用 `tools/post-execute`。
- **模型可见 ⟺ 已记录**：进入模型请求的一切必须能从会话日志重建；新增模型可见输入必须新增 `SessionEventMap` 会话事件（**由宿主侧新增**，见下一条）。
- **绝不要用新的 `type` 追加会话事件**：读方只在事件带信封 `ignorable: true` 时接受未知类型，而运行时 `Session.append()` 写不了该标记——写了会让**整个会话打不开**。插件状态从既有事件推导，或放进 inspection 找到的 storage 服务。
- **`agent.inject()` 的 `source` 不再接受 `{ kind: 'plugin', plugin: '<name>' }`**（会话格式 V4 在消息准入处拒绝）：先 `declare module '@deepseek-ai/dsh-llm/types' { interface MessageSourceMap { '<your-kind>': { kind: '<your-kind>' } } }`（DSH 0.4.0-rc.1 起合并目标迁至 `@deepseek-ai/dsh-llm/types`；如需兼容 0.3.x 可同时保留 `@deepseek-ai/dsh-llm` 声明）再用；`inject` 不唤醒（要唤醒用 `followup()` / `steer()`）。
- **DSH 0.4.0-rc.1 宿主契约升级**：异步后台任务优先用 Cordis Fiber 新增的 `ctx.fiber.signal` 与 `ctx.fiber.task()` 在卸载/HMR 时中止并等待完成；创建 Agent 改用 `ctx.agents.create`（取代 `AgentLoop.create`）；`ctx.on/once` 仅接受 `EventOptions` 对象；关联服务键用冒号 `:` 分隔；模型请求结束事件改用 `agent/request-finish`。
- 类型安全事件/服务用 declaration merging（`declare module '@deepseek-ai/cordis'`）；事件文档标注 `@mode`。
- 配置用 Schemastery `Schema<Config>`（禁止普通对象）；非法配置加载期响亮失败；**不得硬编码可调参数**（判断：cordis.yml 能否改）。要暴露给用户的实时字段用 `Volatile<T>` + `loader/volatile-update`（表单命名空间 = profile 条目 id；settings 已在 0.2 世代重写）。
- 工具走 `defineTool`：`execute` 只返回 `output.schema` 声明的规范 JSON 值；尊重 `exec.signal`；人类可读内容放 `output.render`；UI 卡片 presenter 是**纯函数**（禁 I/O/时钟/随机）。工具 `parameters` 是 **DSH 自己的方言，不是 JSON Schema**；可选钩子 `projectContent()`、`ToolSchema.deferLoading`、`ask.displayReason`。
- **可选服务用 `ctx.get(name)`**；`ctx.<service>` 只对你自己 `inject` 里声明过的服务合法（写未声明的 `ctx` 属性会抛错并可能静默杀掉整个插件的激活）。
- 可替换能力按三层接缝设计：Service Definition / Provider / Consumer；不提前拆。
- 打包：bundle 清单 `"dsh":{"bundle":{"patch":"..."}}`（`patch` **可为有序数组**，每个文件的相对路径按各自目录解析）；覆盖按 `id` 整行替换 config（上游删行后 override **静默失效**，升级后跑 `--dump-config` 查 `patch: entry not found`）；`!!js`（双感叹号）；git 安装需要 `prepare` 脚本与用户侧 `allowBuilds`，发布 npm/tarball 免构建许可。
- **交付必须补展示元数据**：`locale/*.json` 的 `meta.title`/`meta.description` + 导出的 `./icon`（≤256 KiB、realpath 后必须在包内）；子路径插件**不读** `package.json`。
- **共享实例的 dsh 包只放 peerDependencies + devDependencies**，绝不放 dependencies（profile 内副本会静默遮蔽运行时版本，核心服务注册失败）。⚠️ **兼容性门禁在安装/启动时强制**（早期版本写成"DSH 不校验 peer"，**已更正**）：**清单里有 `engines.dsh` 时，它单独决定结果并忽略 `@deepseek-ai/dsh*` peers**；只有**没有** `engines.dsh` 时才回退到 peer 范围。判定用 `includePrerelease: true`，所以下界要带预发布（`>=0.2.2-0 <0.3.0`）；`workspace:` 在 `engines.dsh` 里不合法；声明了 `engines.dsh` 就必须让它覆盖全部支持版本。范围只能表达"能不能装"，**表达不了某个 API 在不在**——仍要配运行时探测。区间选择见 `guide/version-matrix.md` §4，官方语义见 `references/official-docs/docs/upgrade-guide/v0.2.1-alpha.3/plugin-engines-dsh/guide.md`。
- **UI 插件**：只渲染 slot 里的 React 组件（禁止 iframe 托管页面）；样式只用 `--dsw-alias-*` 主题 token；不 `require` 任何 Harness Client 包（抛错组件会把整个 slot 搞白）；`dsh.client.inject` **必须是静态数组**；不在组件外写 DOM、不往 `document.body` 追加。
- **性能**：per-session 状态放 `ctx.sessionProjections`（纯同步 apply、忽略即同引用、纯 JSON + `stateVersion`）；等持久事件（`turn/end`/`assistant/message`/`tool/result`），实时 token 读 `agent/assistant-stream`；**不轮询 `agent/status`**。
- **禁止**：在会话运行期间改 profile 的 `cordis.patch.yml`（HMR 会重载，实测丢光 preset 工具、杀掉在途 turn、最坏永久废掉 `sessionController`）；手写 profile 的 `package.json`；在 profile 目录里跑 pnpm。

## 按任务类型的开发路径

（以下路径均在 `references/official-docs/` 下，为官方文档全文副本）

- **新工具**：`docs/user/develop/basic/tool.md`（教程）→ `docs/cookbook/adding-a-tool.md`（完整契约：参数校验、规范值、后台任务 `ctx.jobs`、策略钩子、Code Mode、UI 卡片、`MessageSourceMap` 归属）→ 参考实现 `packages/shell/tool-bash`（本地 checkout）。
- **新服务/能力**：`docs/user/develop/framework/service.md` + `docs/user/develop/practice/`（三层拆分完整代码）。
- **拦截/策略/hook**：`docs/cookbook/extension-cookbook.md`（permission-gate 范例）+ `docs/user/develop/framework/events.md` + `docs/cordis-api/events.md`（签名与 mode）。官方在 0.2.2 后删掉了 `docs/event-producer-consumer.md`，别再去旧链接找矩阵；`ctx.emit()` 的聚合错误与 listener 移除语义见 P16/P17。
- **新 LLM 提供商**：`docs/user/develop/practice/llm-adapter.md`（StreamChunk 协议）。
- **UI 插件（Web）**：先读官方镜像 `dsh-doc` 的 `ui-plugin.md` 与模板 `templates/decoration/`，再看 `docs/subsystems/slots.md`、`sidebar-right.md`、`client-modules.md`、`client-resources.md`、`web-client.md`、**`docs/ui-radius.md`**（注意 `ui-radius` 在 `docs/` 顶层，**不在** `docs/subsystems/` 下）；Chat 行业务节点用 `ctx.uiConversation.events.register()` + `conversation.chat.node` slot。0.3.0 的 Client 包动态化、React 19、sessionPanelActivities 见 P11/P12/P32；别再按 0.2 世代的静态链接心智写。
- **插件配置表单**：`docs/subsystems/settings.md`（已改名 "Plugin Configuration Forms"）+ `docs/cookbook/adding-a-settings-card.md`（已重写）。0.3.0 起 Settings → Built-in plugins 与 `settings.plugins.tab` 已移除（P3）：设置页走 `settings.section`，或挂到 Plugins page 的 slot（如 `plugins.bundle.config`）。
- **斜杠命令**：`docs/subsystems/commands.md`——命令是**面向人**的入口，与工具（面向模型）是两套注册面；只加工具而想让用户能敲 `/x` 时要另注册命令。
- **权限 / 审批 / 沙箱**：`docs/subsystems/approval.md`（审批流与 `ask` 决策）+ `docs/subsystems/permission-presets.md`（预设档位）+ `docs/subsystems/sandbox.md`（进程约束及其已知边界：Windows ACL 部分强制）。需要拦截工具调用时读 `docs/cookbook/extension-cookbook.md` 的 permission-gate 范例。
- **上下文 / 压缩 / 性能**：`docs/subsystems/compaction.md`（压缩缝与阈值语义）+ `docs/subsystems/spill.md`（溢出存储：只负责存储，无保留策略、无检索 API）；`ctx` 自身的 API 面见 `docs/cordis-api/context.md`（**没有** subsystems 版的 context 页）。per-session 派生状态仍用 `ctx.sessionProjections`，但 0.3.0 的 `ctx.sessionData` / state map / cache 读取变化见 P18–P21、P33。
- **打包/发布**：`docs/user/develop/basic/publish.md`（bundle/profile、层顺序、多 patch 数组、peer 解析、git 安装坑）。
- **升级/迁移**：先跑 `seams --since <你的版本>` 与 `seams --coverage`；版本矩阵见 `guide/version-matrix.md`，跨代特点与踩坑总账见 `guide/version-lessons.md`；0.2.1/0.2.2 线见 `guide/migration-0.2.md`（§13 L1–L19、§14 K1–K46）；`0.2.2-rc.3` → `0.3.0-rc.4` 见 `guide/migration-0.3.md`（U1–U13、P1–P33）；`0.3.0-rc.5` → `0.4.0-rc.1` 见 `guide/migration-0.4.md`。官方 `dsh-upgrade-plugin` 技能在镜像里，`docs/upgrade-guide/**` 是原文，`docs/persistence-changes/**` 与 `docs/session-format-status.md` 是持久化权威。注意：本库离线镜像与 `seams` 索引覆盖到 `dsh-v0.3.0-rc.4`，查询更高版本时返回第三态 `unknown`（请结合 `migration-0.4.md` 与 `dsh-codemod` `legF` 扫描）。
- **查服务/事件精确签名**：**优先用会话内 `cordis_inspect`**——不带 `query` 返回 provider 目录，带 `query: { platform, provider, method, input }` 查具体方法；`cordis_inspect_list` / `cordis_inspect_query` 已在 0.2.3-alpha.1 被替代。其次 `docs/subsystems/*.md` 的生成式 API 区 + `docs/cordis-api/*`；**不要自造第二份静态清单**。站点 URL ↔ 本地副本对照见 `guide/links.md`，社区链接完整清单见 `references/community-ecosystem.md`。
- **官方自带插件开发技能（先读原文）**：镜像里现在有两个 skill——`dsh-doc`（`references/official-docs/packages/preset/agent-preset/skills/dsh-doc/**`，17 份 references + 2 套模板）与 `dsh-upgrade-plugin`（`.../dsh-upgrade-plugin/SKILL.md`）。`references/official-plugin-dev-skill.md` 只做定位与差异说明；原文优先级高于摘要。
- **0.3.0 新服务面**：先读 `guide/surface-atlas.md`（总路由）。CUA `docs/subsystems/computer-use.md`；exec-host `docs/subsystems/exec-host.md`；session data `docs/subsystems/session.md` + `session-projection.md`；account/connector `docs/subsystems/account.md` + 官方 `packages.md`；IM `docs/subsystems/im.md`；deliverables `docs/subsystems/deliverables.md`；document/office-kit `docs/subsystems/office-kit.md`；MCP `docs/subsystems/mcp.md`；preset 组合看官方 `compositions.md`。0.3.0-rc.4 的 CUA 默认、`computer-use` skill、Chat 工具面见 P28–P31。
- **参考社区实现与实测坑**：`references/community-ecosystem.md`、`references/community-repo-deep-dive.md`（首批 15 个开发仓库深读）、`downloads/community-repos/`（**114 个仓库完整源码副本**，需先跑 `scripts/download-community-repos.ps1` 生成）。社区已确认的机制变化（repository-plugin 0811 移除、bundle vs 纯 cordis 双通道）与实测坑清单在 `guide/plugin-dev-guide.md` §7，源码级问题索引在 `guide/unfixed-issues.md`（含本世代新核实的 T1–T11）。官方 Discussions 全量归档（**2026-10-06 刷新**，含 #1629 官方插件脚手架 RFC）与 npm 全家桶元数据分别在 `downloads/github/harness/discussions/` 与 `downloads/npm/`；中英文社区文章 HTML 快照在 `downloads/web/community-articles/`。

## 验证（交付前）

- 加载验证：**免审批**用 `cordis_inspect` 确认新行真的挂上（无 `query` 看 provider 目录，带 `query` 查行或 Config）；同时跑 `dsh --profile <name> --dump-config` 看有没有 `patch: entry <id> not found`。别再调用已被替代的 `cordis_inspect_list` / `cordis_inspect_query`。
- 版本兼容：用 `node "<resourceBase>/bin/dsh-plugin-dev.js" compat --cwd <plugin> --target <host>` 扫已落地移除 API 的可疑 token；报告里的 `unscannable` / `advisory` 要对照官方指南人工判断，**没搜到不是通过**。`seams --since` / `seams --coverage` 返回 `unknown` 时同样不能当成"没有"。
- **读安装结果**：`plugin_manager` 的 `application` 与 `warnings` 决定改动是否生效——不是日志、进程列表或页面 boot payload。`failed` 要诊断，`overridden` 表示更高优先层胜出，`restart-required` 表示**尚未生效**；**替换**已安装包需要重启才能载入新的 JS 模块代。
- 行为验证：Web UI 或 `dsh --profile headless "…"` 实测；工具返回/模型可见文本即行为，改动必须重测。**安装成功 ≠ 用户看得见**：展示元数据（标题/描述/图标）按官方 `dsh-doc` 的 `plugin-details.md` / `artwork.md` 清单核对，无浏览器控制时如实报告"渲染未验证"。
- 仓库内改动额外走：类型检查、目标包测试、keyless snapshot（模型/产品可见行为必须有组装后转录快照）、双语文档成对、Agent Note（非平凡变更同 PR）。
- 独立插件包：`pnpm pack` 后试装到干净 profile 验证（含 `lib/` 构建产物）；本库的 `dsh-plugin-dev verify` 默认钉 `0.3.0-rc.4`，CI compat 矩阵同时跑 `0.2.2-rc.5` 与 `0.3.0-rc.4`（`verify` 可用 `--base` / `--headless` 与匹配的 `--dsh` 覆盖）。
- **排障提示**：宿主插件 `apply()` 抛错在 `dsh web` 下**可能完全不可见**（无日志 sink），只表现为工具/监听器静默缺失（见 `guide/unfixed-issues.md` T3）；遇到"装了但没反应"先换 headless 或有日志的 profile 复现。

## 知识库维护（需要时）

- 同步官方文档副本：`node ./scripts/sync-official-docs.mjs [--checkout <deepseek-harness checkout>] [--ref <tag|sha>]`（跨平台；Windows 也可用 `pwsh -File ./scripts/sync-official-docs.ps1 -Ref <tag>`）——用 `--ref` 钉**发布 tag**（当前 = `dsh-v0.3.0-rc.4` / `22a53e17…`，1047 篇 md / 521 对中英；范围含 `packages/preset/agent-preset/skills/**`），不钉 master HEAD；只同步 git 已跟踪文件（未跟踪草稿与未推送提交不会进来），并刷新 `references/official-docs/SNAPSHOT.md`；README 的"最后核验"日期与提交号引用 SNAPSHOT.md，不要手改。同步后跑 `node ./scripts/gen-upgrade-guides.mjs` 刷新升级指南清单，`pnpm run check:guides` 防止清单漂移。新鲜度校验（无 checkout）：`node ./scripts/check-docs-drift.mjs`（比较最新 release tag 与 SNAPSHOT 的 Source ref；**不要**用旧的 branch-tip 探针，tag 钉住时它必然报 drift）。有 checkout 时用 `pwsh -File ./scripts/verify-kit.ps1 -Checkout <checkout>` 做逐文件哈希对比。
- 刷新线上资料：`pwsh -File ./scripts/download-sources.ps1`；刷新社区仓库：`pwsh -File ./scripts/download-community-repos.ps1`；刷新社区文章快照：`pwsh -File ./scripts/download-community-articles.ps1`（三个脚本幂等，产出进 `./downloads/`）。刷新官方 Discussions 归档：`$env:GH_TOKEN=<token>; pwsh -File ./scripts/archive-discussions.ps1`（list.json + 精选线程评论，防缩水保护；**2026-10-06 期：list=5000、精选 1648**）。**注意 REST 分页天花板**：`/discussions` 列表最多翻到 5000 条，而仓库实际 total_count≈8850（GraphQL 口径）——需要更全的历史时按 GraphQL `UPDATED_AT DESC` 补抓。话题清单计数重核：`pwsh -File ./scripts/gen-topic-snapshot.ps1 -OutDir <dir> -MaxPages 10`。
- **维护节奏建议**：DSH 仍是高频 prerelease（0.3.0-rc.1 → rc.3 在数天内连续发布），所以"最后核验"日期要跟 tag 走；每次官方发版后按 `references/official-docs/docs/upgrade-guide/**`（**无 index、无入链**，必须主动看）+ `docs/persistence-changes/**` + GitHub Releases 说明三处增量更新：同步镜像 → `gen-upgrade-guides` → 补 U/P seam（没把握的写 `detectable:false` 并写原因）→ 更新 `guide/migration-0.3.md` / `guide/version-matrix.md` / `guide/unfixed-issues.md`。`data/upgrade-guides.json` 是全部指南的唯一清单，`seams --coverage` 是未建账的唯一读取口。
- 安装/刷新 agent 技能副本：`pwsh -File ./scripts/install-skill.ps1 -Target <skill目录>`（跳过 downloads/ 与 .github/，逐字节校验）。
- 冲突裁决：与官方文档冲突时以 `references/official-docs/`（官方仓库原文）为准；官方文档与**代码**冲突时以代码/产物为准并**明确标注分歧**（本轮已发现一例：`session-format-status.md` 的发布记录落后于代码与 npm）。

## CLI 工具链（dsh-plugin-dev）

本仓库随 bundle 附带零依赖 CLI `dsh-plugin-dev`，把机械检查自动化（知识库仍是认知层，CLI 是机械层）。

> ⚠️ **调用方式**：`dsh-plugin-dev` **通常不在 PATH 上**（bundle 安装只登记技能，不安装二进制）。
> 用本 SKILL.md 所在目录下的入口调用：`node "<resourceBase>/bin/dsh-plugin-dev.js" <子命令>`。
> bundle 安装的包已带 `dist/`；从源码副本用则先跑一次 `pnpm run build`。
> 只有全局 `npm i -g dsh-primer` 之后才可以直接敲 `dsh-plugin-dev`。

- `new <name>`：参数化脚手架，生成 TS 或 JS 插件仓库骨架（`src/index.ts` 契约模板、Schemastery Config、tests、tsdown/vitest、注释齐全的 `cordis.patch.yml`、五语 README），模板与 `references/official-docs` 同步更新。标志：`--lang <ts|js>`、`--dir <path>`、`--force`、`--git`。
- `check [--json] [--strict] [--cwd <dir>]`：静态检查（`cordis.patch.yml` 合法性、`package.json` 元数据（`dsh.bundle.patch` 指向/peer 依赖/engines/files 白名单）、五语 README 一致性、工程红线模式），输出 CI 可消费的结构化 JSON；每个检查项在输出里引用本知识库对应章节（skill 联动），agent 可继续人工审计。**这 16 项是同族 `dsh-plugin-doctor` 33 项的子集**（逐项对照见 `guide/family-toolchain.md` §3）；发布前建议两个都跑。
- `verify [--cwd <dir>] [--base <spec>] [--headless <spec>] [--dsh <bin>] [--profile <name>]`：`pnpm pack` 后装入干净临时 `DSH_HOME` profile 做安装+启动+卸载冒烟（对齐官方 verify:self-contained）；默认钉 `0.3.0-rc.4`，可用 `--base` / `--headless` 与匹配的 `--dsh` 验证旧线；失败给出日志尾部与建议。
- `seams <query>` / `seams --since <version>` / `seams --coverage [--target <version>]`：**回答"这个 API 在我目标宿主里存不存在"**，而不是让你去翻 1047 页镜像。`query` 可以是 seam id（`L3` / `K12` / `U3` / `P10`）、能力 id（`A20`）、版本号或任意词。`--since 0.2.0-rc.2` 列出**在该版本之后落地**的所有结构化变更，并标出哪些**静态检查看不到**；`--coverage` 把官方指南清单与 seam 记录对照，列出未建账项。查询版本高于索引覆盖（`dsh-v0.3.0-rc.4`）时返回 **exit 3 / unknown**。
  - **第三态是强制的**：知识库没有依据时**退出码 3 并明确说"这是知识库没有依据，不等于该 API 不存在"**——绝不把"不知道"渲染成"没有"。
- 数据源 `data/seams/index.json`：19 条 `L` 走廊 seam（0.2.1 线）+ 7 条机制 seam + **46 条 `K` seam（0.2.2 线，rc.3 包内）** + **13 条 `U`（旧 unreleased，已补落地 target）** + **33 条 `P`（0.2.2-rc.3 → 0.3.0-rc.4 的高影响变更）** + 22 个能力区；`data/upgrade-guides.json` 是 283 条官方指南的完整清单。当前 118 条 seam 中有 42 条标 `detectable: false` 并写明原因（数据丢失、运行时状态、部署相关行为），任何消费者都不得把它们算作通过。
- `compat [--cwd <dir>] [--target <version>] [--json] [--strict]`：用已落地的 seam 记录扫描插件仓库里的旧 API token，并单列 `unscannable`（没有可搜 token）/ `advisory`（运行时才能判定）/ `guideCoverage`（未建账指南）；只读、咨询式，`--strict` 才会因命中退出 1，版本高于覆盖仍退出 3。

五个子命令（`new` / `check` / `verify` / `seams` / `compat`）均可逆/幂等；网络/子进程尊重超时与 AbortSignal；只清理自己 mkdtemp 的目录。CLI 零运行时依赖，构建产物经 tsdown 打包为单文件 `dist/dsh-plugin-dev.js`。

## 边界

- 本技能是"指引 + 约束 + 版本账本"；机械检查由 `dsh-plugin-dev check` / `compat` 承担，精确 API 以生成式参考与 `cordis_inspect` 为准。本库不替代官方 `dsh-doc` 的当前版本创作流程，也不替代家族里的生成器/检查器。
- 本库的官方镜像包含 `docs/`、根文件、`packages/AGENTS.md`/`README.md`、官方两个 preset skill、`vendor/README.md` 与 `website-docs.ts`；它不保存 `vendor/*/src` 或包源码，读源码请到 DSH checkout 的对应 tag。
- 不得修改知识库外的 harness 仓库文件，除非用户明确要求；vendor/ 与 `.agents/notes/archived/` 只读。
- 引用 `downloads/` 内容前先确认其存在（该目录不入 git，需按上文脚本生成）；`awesome-dsh-plugins` 的归档仅供本地参考，**不得随仓库再分发**（其上游声明内部使用约束，见 NOTICE.md）。
