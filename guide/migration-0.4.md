# 0.4 世代迁移指南（0.3.0-rc.4/5 → 0.4.0-rc.1）

> **基线**：DSH `dsh-v0.4.0-rc.1`（commit `a27af8b`，2026-12-26）；内置 `@deepseek-ai/cordis@4.3.0`（上游基线 `4.0.0-rc.16`）；宿主 Node `^24.22.3 || >=26.13.1`（插件兼容区间可保持 `>=24.9.0 <25 || >=26.13.1`）。
>
> **前序迁移**：如果你还在 `0.2.x`，请先完成 [migration-0.2.md](migration-0.2.md) 与 [migration-0.3.md](migration-0.3.md)。跨时代经验与静默陷阱见 [version-lessons.md](version-lessons.md)。

## 0. 先查范围与扫描

```sh
# 1) 确认本机宿主版本
dsh --version

# 2) 用 dsh-standards 扫 0.4 废弃/移除 API 与版本准入
npx dsh-standards migrate <plugin-dir>
npx dsh-standards compat <plugin-dir> --target-host 0.4.0-rc.1

# 3) 用 dsh-codemod 扫 0.3 -> 0.4 升级缝隙（只读）
npx dsh-codemod --from 0.3.0-rc.5 --to 0.4.0-rc.1 <plugin-dir>
```

## 1. `0.3.0-rc.5` 补丁变更（2026-12-23）

在跨入 0.4 前，0.3 线最后一次回补带来两项行为修正：
- `pwsh` 工具回移运行期可选 `description`（与 `0.3.0-rc.4` 的 `bash` 对齐，模型 schema 仍要求 `description`）。
- 修复 Web 终端卡片在前台命令超时转入后台时误显示退出码 `0` 的问题。消费终端状态的插件不要再把超时转后台当作退出码 `0`。

## 2. `0.4.0-alpha.1` → `0.4.0-rc.1` 核心破坏性变更

| 变更项 | 破坏了什么 | 迁移做法 |
|---|---|---|
| **内置 `@deepseek-ai/cordis@4.3.0`** | 宿主自带 4.3.0；公网 npm `cordis` 停在 `4.0.0-rc.16` 且缺 `ctx.reflect.provide` | `peerDependencies` / `devDependencies` 一律使用 `@deepseek-ai/cordis`，切勿安装公网 `cordis` |
| **`MessageSourceMap` 迁至子路径** | `MessageSourceMap` 类型从 `@deepseek-ai/dsh-llm` 移至 `@deepseek-ai/dsh-llm/types` | 需同时兼容 0.3 与 0.4 的插件，对两个模块路径做双 `declare module` 声明 |
| **`AgentLoop.create()` 移除** | 旧工厂方法彻底删除 | 改用 `ctx.agents.create()` / `ctx.agents.resume()` |
| **`session/page` RPC 移除** | 旧分页 RPC 删除 | 改用当前会话列表/搜索接口（如 `sessionSearch`） |
| **`ChatSnapshot.legacy` 移除** | 旧版快照结构删除 | 迁移至新版 `ChatSnapshot` 结构 |
| **Workflow / Ralph 工具移除** | 内置 workflow 与 Ralph 相关工具移除 | 移除对这些内置工具名的硬编码依赖或改由独立插件提供 |
| **`pi-ai 1.11.0` 模型目录收缩** | 移除 57 个旧模型并下调 30 个模型能力上限 | 不要在测试或默认配置里硬编码已移除的模型 ID，对能力上限做动态读取 |
| **冒号服务键与 `ctx.get` 门禁** | PR #9865 支持冒号命名空间服务键，并强化 `ctx.get` 门禁 | 可选或后挂载服务统一用 `ctx.inject(['svc'], ...)`，避免在未声明依赖时直接假定 `ctx.get` 非空 |

## 3. 新增与增强能力面（推荐顺手适配）

1. **`Fiber.signal` 与 `task()`**：长耗时工具或网络请求将 `ctx.fiber?.signal` 与调用方 signal 通过 `AbortSignal.any(...)` 合并，确保插件卸载或会话中断时立即取消，无泄漏。
2. **系统提示词热重载**：新增 `includeHarnessIdentity`、`includeRuntimeContext`、`toolOrder` 配置项；若插件拼装或劫持系统提示词，避免覆盖宿主热重载段。
3. **`sessionSearch` 与 `environment/change`**：支持会话检索服务；`SESSION_FORMAT_VERSION` 保持 `4`，已知事件增至 66 个（含 `environment/change`）。
4. **TypeScript 7.1 默认**：工具链默认切至 TS 7.1，注意严格类型检查与 `moduleResolution` 一致性。

## 4. `engines.dsh` 与 `engines.node` 写法建议

- **`engines.dsh`**：
  - 同时支持 0.3 后期与 0.4 线：`>=0.3.0-rc.4 <0.5.0-0`（如需满足标准 npm semver 严格 prerelease 元组匹配，可写 `>=0.3.0-rc.4 <0.5.0-0 || >=0.4.0-alpha.1 <0.5.0-0`）。
  - 仅支持 0.4 线：`>=0.4.0-rc.1 <0.5.0-0`。
  - 上界务必带 `-0`（`<0.5.0-0`），避免被 `includePrerelease: true` 误放行到 `0.5.0-alpha.*`。
- **`engines.node`**：宿主最低要求 `^24.22.3 || >=26.13.1`；纯插件包可保持宽兼容区间 `>=24.9.0 <25 || >=26.13.1`（注意补齐 `|| >=26.13.1` 避免拦住 Node 26）。

## 5. 上线前核对清单

- [ ] `engines.dsh` 已覆盖 `0.4.0-rc.1` 且上界闭合（`<0.5.0-0`），无 `workspace:`。
- [ ] `dependencies` 中不包含任何 `@deepseek-ai/dsh*` 或 `@deepseek-ai/cordis`（全在 `peerDependencies`/`devDependencies`），且无公网 `cordis`。
- [ ] 已排查 `AgentLoop.create`、`session/page`、`ChatSnapshot.legacy`、`MessageSourceMap` 根导入。
- [ ] 长耗时操作已接入 `ctx.fiber?.signal`，可选服务已改用 `ctx.inject`。
- [ ] 在真实 `0.4.0-rc.1` 宿主完成启动冒烟测试（未执行实测的文档与支持矩阵明确标注 `not-run`）。
