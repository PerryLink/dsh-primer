# DSH 全版本演进经验、特点与教训（0.0.1 → 0.4.0-rc.1）

> **基线**：DeepSeek Harness `0.4.0-rc.1`（tag `dsh-v0.4.0-rc.1`，commit `a27af8b`，2026-12-26），内置 `@deepseek-ai/cordis@4.3.0`，宿主 Node `^24.22.3 || >=26.13.1`（统计截至 2026-12-29）。
>
> **用途**：官方文档按单版记录 API 变化；本文按六个时代提炼跨版本的特点、静默失效模式和 280+ 插件迁移中反复踩过的坑。机器可读版本在 `dsh-standards/spec/version-lessons.json`。

## 1. 六个时代的演进特征与教训

### Era 1：`0.0.1` → `0.1.5`（奠基期与冻结陷阱）
- **核心特征**：全部为 prerelease，没有传统意义的稳定版；持久化格式经历 V0 → V2 → V3（V1 从未发布），且 `docs/persistence-changes/` 在 `0.1.5-rc.2` 之后冻结。
- **典型教训**：
  1. **子包 `latest` 永久冻结**：`@deepseek-ai/dsh-base`、`dsh-session`、`dsh-tools` 等子包的 npm `latest` 停在 `0.0.1-rc.1` 或首次发布版本。绝不能裸装或依赖 `"latest"`。
  2. **`0.1.5-rc.3` 时间倒挂**：该版本在 `0.1.6-alpha.2` 之后发布且没有 GitHub Release，任何按发布时间排序推断新旧版本的脚本都会误判，必须严格按 semver 比较。

### Era 2：`0.1.6` → `0.1.7`（热插拔与门禁诞生期）
- **核心特征**：`0.1.6-alpha.2` 引入 `dsh-hmr`、`dsh-plugin-manager`、`ui-plugin-manager` 实现热插拔；`0.1.7-alpha.1` 将 `SESSION_FORMAT_VERSION` 升至 V4；`0.1.7-rc.1` 引入首批 `peerDependencies` 版本门禁。
- **典型教训**：
  1. **热插拔不等于有门禁**：`0.1.6-alpha.2` 有插件管理器但没有版本预检，不能混为一谈。
  2. **热卸载必须释放资源**：`ctx.effect` 未返回清理函数会导致 HMR 重载后残留监听器和定时器。

### Era 3：`0.2.0` → `0.2.2`（门禁切主与高频小步破坏期）
- **核心特征**：`0.2.1-alpha.4` 确立 `engines.dsh` 为运行时唯一优先门禁（有 `engines.dsh` 时直接忽略 `@deepseek-ai/dsh*` 的 `peerDependencies`）；`0.2.2-alpha.2` 起宿主放弃 Node 22，要求 `>=24.9.0`；`0.2.1`–`0.2.2` 累计超过 65 条破坏性变更（L 走廊 + K 走廊）。
- **典型教训**：
  1. **`includePrerelease: true` 上界陷阱**：`<0.3.0` 会放行 `0.3.0-rc.*`，必须写成 `<0.3.0-0`（同理跨 0.4 必须用 `<0.4.0-0` 或 `<0.5.0-0`）。
  2. **多段 `||` 联合区间不是冗余**：标准 npm semver 不会跨 `[major,minor,patch]` 匹配 prerelease，因此 `>=0.3.0-rc.4 <0.5.0-0 || >=0.4.0-alpha.1 <0.5.0-0` 这类双元组写法是刻意为兼容标准 semver 与宿主门禁而设计的，不要当作冗余清理掉。
  3. **多帧 zstd 会话日志**：`session.jsonl.zstd` 每次写入追加一个 zstd frame，单次 `zstdDecompressSync` 只会解出第一帧，必须按魔数 `28 B5 2F FD` 拆分。
  4. **升级指南目录名 ≠ 落地版本**：官方 `docs/upgrade-guide/v<X>/` 的 `X` 是写下变更的版本，实际落地常在后续 release。

### Era 4：`0.2.3-alpha.1` → `0.2.3-alpha.4`（内核与架构大换血）
- **核心特征**：整个 0.x 历史中破坏面最大的一段，也是 `0.3.0` 与 `0.4.0` 的技术底座：
  - Cordis 4.2 化：`ctx.root` 改为 `ctx[Context.root]`、`Service.config` 改为 `[Service.metadata]`、`ctx.emit()` 隔离监听者错误（单个监听者抛错不再阻断后续监听者，旧的 LEV-4 阻断断言失效）。
  - 工具与代理重构：`ToolExecutor` → `ToolRegistry`（`setExecutor` → `ctx.tools.setRoot()`）；`ctx.agentLoop.createAgent` → `ctx.agents.create()`；`dsh-tool-office` → `dsh-tool-document`。
  - 前端重构：Client 运行时升至 React 19，三个核心 UI 包改为动态插件。
  - Node 引擎下限提至 `^24.22.3 || >=26.13.1`。
- **典型教训**：
  1. **静态通过 ≠ 运行通过**：`0.2.3` 期间大量变更属于运行时行为变更（如 `config.agents` 被静默忽略、`ctx.emit()` 不再短路、Loader 校验严格化），仅靠 TypeScript 编译和 manifest 静态检查完全看不出来。

### Era 5：`0.3.0-alpha.1` → `0.3.0-rc.5`（收口、默认值变化与行为漂移）
- **核心特征**：`exec-host` 全面替代旧 `environment` 包名；`dsh-cua-bundle` 退役，Computer Use 变为内置默认开启能力且默认注入 `computer-use` skill；Chat preset 收窄为仅保留 `web_search` / `web_fetch`；`0.3.0-rc.4` / `rc.5` 分别回移了 `bash` / `pwsh` 的可选运行期 `description` 并修复了前端终端卡片超时的退出码误报。
- **典型教训**：
  1. **默认开启的同名冲突**：`ui-cua` 默认开启且 `offerSkill: true`，会与同名用户/自定义 skill 冲突；自定义 `preset-chat.config.plugins` 不会自动继承上游收窄。
  2. **不要把可选字段当必填**：解析或渲染 `bash`/`pwsh` 调用卡片时，不能假设运行期 `description` 永远存在。

### Era 6：`0.4.0-alpha.1` → `0.4.0-rc.1`（Cordis 4.3.0 与深度清理）
- **核心特征**：升级内置 `@deepseek-ai/cordis@4.3.0`（上游对应 `4.0.0-rc.16`）；`pi-ai 1.11.0` 移除 57 个模型并下调 30 个能力上限；系统提示词支持热重载（`includeHarnessIdentity` / `includeRuntimeContext` / `toolOrder`）；冒号分隔服务键（PR #9865）与 `ctx.get` 门禁；`Fiber.signal` / `task()`；`MessageSourceMap` 迁至 `@deepseek-ai/dsh-llm/types`；彻底移除 `AgentLoop.create`、`session/page`、`ChatSnapshot.legacy` 与旧 workflow/Ralph 工具；新增 `sessionSearch` 与 `environment/change`（66 个已知事件，`SESSION_FORMAT_VERSION` 保持 4）；TypeScript 7.1 成为默认。
- **典型教训**：
  1. **绝不能装公网 `cordis`**：npm 公开 `cordis` 停在 `4.0.0-rc.16`，缺少 DSH 内置 `@deepseek-ai/cordis@4.3.0` 的 `ctx.reflect.provide` 等方法，装错会直接报 `TypeError`。
  2. **双模块声明保跨代编译**：需要扩展 `MessageSourceMap` 的插件应同时声明 `@deepseek-ai/dsh-llm` 和 `@deepseek-ai/dsh-llm/types`，保证 0.3.x 与 0.4.0-rc.1 都能过 TypeScript 编译。

## 2. 十个反复踩中的工程与发版陷阱

| # | 陷阱 | 表现 | 正确做法 |
|---|---|---|---|
| 1 | **`README.<lang>.md` 劫持 npm 首页** | `@npmcli/package-json` 用 `{README,README.*}` glob 抓取 README，点号命名会覆盖英文/主 `README.md` | 多语言 README 统一用连字符 `README-<lang>.md` |
| 2 | **`pnpm/action-setup` 与 `packageManager` 冲突** | CI 同时在 workflow 写 `version:` 且 `package.json` 有 `packageManager: "pnpm@..."` 时报 `ERR_PNPM_MULTIPLE_VERSIONS` | 保留 `packageManager`，删掉 workflow 中的 `version:` |
| 3 | **OIDC Trusted Publishing 配 `registry-url` 报 404** | 使用 GitHub OIDC (`id-token: write`) 时，`actions/setup-node` 若配 `registry-url` 且无 `NODE_AUTH_TOKEN`，`npm publish` 会遇到 E404 | OIDC 发布工作流不要给 `setup-node` 设 `registry-url` |
| 4 | **把 `@deepseek-ai/dsh-*` 放进 `dependencies`** | 导致插件自带一份重复的 DSH/Cordis 实例，服务注入静默失效 | 一律放 `peerDependencies` + `devDependencies` |
| 5 | **`engines.dsh` 写 `workspace:` 或无上界** | `workspace:` 在 `engines.dsh` 中直接被门禁判不兼容；无上界跨代会在运行期崩溃 | 用显式闭区间，如 `>=0.3.0-rc.4 <0.5.0-0` |
| 6 | **跨代迁移只看编译、不测运行** | `config.agents` 静默忽略、`ctx.emit()` 错误不阻断、skill 同名覆盖、`dsh web` 下 `apply()` 抛错无日志 sink 等故障均能躲过 `typecheck` + 单测 | 每次宿主升级都做静态扫描 + 真实宿主启动验证（优先 headless 抓错），未跑实测一律标 `not-run` |
| 7 | **Cordis Loader `await()` 假绿** | 异步挂载只等 Loader 返回而不核查目标行状态，被门禁 `disabled` 或依赖缺失的插件仍可能让启动脚本返回 0 | 启动后用 `dsh --dump-config` / `cordis_inspect` 验证目标行真实处于 active 状态 |
| 8 | **`fiber.config` 与 `effectiveConfig` 混淆** | 直接读原始 `fiber.config` 会错过宿主合并后的默认值或 volatile 热更新配置 | 始终通过 `apply(ctx, config)` 入参与 `loader/volatile-update` 订阅读取生效配置 |
| 9 | **pnpm 11 配置迁移遗漏** | `package.json#pnpm.onlyBuiltDependencies` 与 `.npmrc` 中 `minimum-release-age` 在 pnpm 11 行为漂移 | 统一迁移到 `pnpm-workspace.yaml`（`onlyBuiltDependencies` / `minimumReleaseAge`），且不保留双 lockfile |
| 10 | **`zod` 身份分裂** | 插件自带不兼容主版本的 `zod` 或与宿主 schema 实例分裂导致校验异常 | 配置 schema 严格用 Schemastery，工具参数遵循 DSH `defineTool` 参数方言，避免跨边界透传不同 `zod` 实例 |
