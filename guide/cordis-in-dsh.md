# Cordis 在 DSH 里（0.3.0-rc.4）

> 这一页只回答一件事：**写 DSH 插件时，你以为自己在用的 Cordis，到底是哪一个版本、有哪些本地行为、哪些上游文档不能照抄。**

## 1. 版本事实

| 维度 | DSH 0.3.0-rc.4 里的值 | 说明 |
|---|---|---|
| `@deepseek-ai/cordis`（wrapper） | **4.2.1** | DSH 发布版本号，不是上游 core 版本 |
| 上游 `cordiverse/cordis` core | **`4.0.0-rc.12`**（commit `01b396240ce47cf2779c40af9bc445bb748fe112`） | `vendor/README.md` 的 manifest 行 |
| 上游 npm `cordis` 最新 | `4.0.0-rc.15`；`next` = `4.0.0-beta.5`（2026-12-18 查询） | **DSH 没有跟上这一线** |
| 本地修改 | **B1–B8 · U1–U4 · P1–P18** | 权威清单：[vendor/README.md](../references/official-docs/vendor/README.md) |
| 宿主 Node | `^24.22.3 \|\| >=26.13.1` | 0.2.3-alpha.1 起 |

`vendor/cordis/package.json` 从 4.2.0 到 4.2.1 只是发布版本推进；在 0.3.0-rc.3 与 0.3.0-rc.4 里 vendor 源码相对 0.3.0-rc.2 没有变化（18 个 package.json 的版本号除外）。所以 0.3.0 线的内核行为变化来自更早的 checkpoint，而不是 rc.3 / rc.4 本身。

## 2. 可以直接用的内核 API

DSH 仍是 Cordis **rc.12** 形态：`ctx.plugin()`、`ctx.inject()`、`ctx.effect()`、`ctx.on()`、`ctx.get()`，`Service` 子类，`ctx.isolate()` / `ctx.intercept()`，以及 loader/include/group 的 `cordis.yml` 行。官方参考直接读镜像里由 vendored 源码生成的页面：

- 五个概念：`../references/official-docs/docs/cordis-primer.md`
- API：`../references/official-docs/docs/cordis-api/{context,events,fiber,registry,service,inherited}.md`
- 教程：`../references/official-docs/docs/cordis-tutorial/01…07`

DSH 自己加的 `Volatile<T>` / `.volatile()` 与 `loader/volatile-update` 是 **fork 行为**，上游 rc.12 文档里没有，见 `vendor/README.md` 的 P8 与 `docs/subsystems/settings.md`。

## 3. 0.2.2 → 0.3.0 里影响插件作者的内核变化

| 变化 | 落地 | 证据 / 入口 |
|---|---|---|
| `ctx.root` → `ctx[Context.root]`；`Service.config` → `Service.metadata`；`resolveConfig()` → `resolveIntercept()`；`Config.merge` → `mergeIntercept()` | 0.2.3-alpha.2 | seam `U3`；[upgrade-guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.2/cordis-root-and-intercept-metadata/guide.md) |
| `ctx.emit()` 跑完所有 listener，同步异常合并为 `AggregateError`；返回的 Promise 拒绝被记录而不是逃逸 | 0.2.3-alpha.4 | seam `P16`；[upgrade-guide](../references/official-docs/docs/upgrade-guide/v0.2.3-alpha.3/cordis-emit-error-isolation/guide.md) |
| 已移除的 listener 在同一次 dispatch 中不再运行；`waterfall` 链继续到下一个 listener | 0.2.3-alpha.4 | seam `P17`；[upgrade-guide](../references/official-docs/docs/upgrade-guide/v0.2.3-alpha.3/cordis-listener-removal-snapshot/guide.md) |
| Loader 校验 entry options；Include 的 YAML 改为 YAML 1.2 core schema；`applyEntryPatches()` 返回 `{ data, index }` | 0.2.3-alpha.1 | seam `P5`；[upgrade-guide](../references/official-docs/docs/upgrade-guide/v0.2.2-rc.3/cordis-loader-entry-validation/guide.md) |
| `ctx.sessionData` 持有 State Map；`evaluateState`、checkpoint 方法、cache 读取门面被替换 | 0.3.0-alpha.1 | seam `P20`；[upgrade-guide](../references/official-docs/docs/upgrade-guide/v0.2.3-alpha.4/session-state-map/guide.md) |
| 注入（inject）metadata 的优先级、`ctx.isolate(name)` 不再回退到父层 `ctx.intercept()` 的值 | 0.2.3-alpha.2 | 同在 `U3` 的 guide |

> 这些是**插件运行时语义**，不是"上游 Cordis 的新功能"；记录在 `data/seams/index.json`，可以用 `dsh-plugin-dev seams U3` / `seams --since <你的版本>` 查。

## 4. 上游文档的漂移：哪些不能照抄

上游从 `cordiverse/cordis` **v4.0.0-rc.13** 起做了大改：

- `ctx.plugin()` 改名 `ctx.use()`（旧名保留为 deprecated alias）；"plugin" 改称 "component"；官方包去掉 `plugin-` 前缀。
- rc.14：`std:*` 服务命名空间、`@cordisjs/fs` 服务、server/http/timer/env 等迁移。
- rc.15：配置加载重构（`@cordisjs/spec`、group/include 组件化）、`defineComponent()`、`ctx.bail()` / `ctx.serial()` 的短路语义、`FiberState.UPDATING` 等。

**DSH 0.3.0-rc.4 没有这些 API。** 判断一个 API 在 DSH 里是否存在，顺序是：

1. `dsh-plugin-dev seams <名字>`（有记录时）；
2. `../references/official-docs/docs/cordis-api/`（由 vendored 源码生成）；
3. `dsh-plugin-dev seams --coverage` 看官方 upgrade-guide 是否漏账；
4. 实际运行时的 `cordis_inspect`。

`cordis.io` 当前站点/上游仓库描述的是上游最新线；把它当 DSH 参考会写出不存在的 `ctx.use`、`std:fs` 等 API。DSH 的 `@deepseek-ai/cordis` npm 4.2.1 也**不是**上游 core 4.2.1（上游没有这个版本号）；这是 DSH 的发布版本号。

## 5. 本地补丁该读哪几条

`vendor/README.md` 是逐条清单（每条带 retire 条件）。插件作者最常撞到的是：

- **P2 fiber 生命周期加固**：effect 的 setup/清理、异步卸载、`UNLOADING` 期注册拒绝；
- **P7 配置访问**：`Fiber.config`、`internal/config`、`internal/commit`、`internal/update` 的分层；
- **P8 volatile 配置**：`Volatile<T>`、`loader/volatile-update`、Schemastery `.volatile()`；
- **P9 / P10 / P11 loader**：模块身份、生命周期、允许含 `:` 的生成 id；
- **P4 HMR**：配置文件监听与热重载的归属；
- **P14–P18 HTTP / fetch-file**：multipart、WebSocket、超时、取消。

这些补丁在 DSH 里是**行为契约**，不是"上游 rc.12 本来就有的东西"。写插件时若用到对应服务，读 `vendor/README.md` 的 P 条目，而不是只看上游 Cordis 文档。

## 6. 核对命令

```sh
# 当前宿主线对应的镜像与上游 pin
sed -n '/Source ref/,/File counts/p' references/official-docs/SNAPSHOT.md
sed -n '/## Manifest/,/## Local modifications/p' references/official-docs/vendor/README.md

# 内核变更的 seam 记录
dsh-plugin-dev seams U3
dsh-plugin-dev seams --since 0.2.2-rc.5 | grep -E 'P5|P16|P17|U3'

# 运行时：本会话里可用的确切 API
# cordis_inspect({ query: { platform: 'host', provider: 'Runtime', method: 'getVersion' } })
```

镜像只逐字保存 `vendor/README.md`（以及生成的 `docs/cordis-api`），不保存 `vendor/*/src`。需要读源码时使用 DSH checkout 的对应 tag；不要把 upstream git 仓库的 HEAD 当成本宿主。
