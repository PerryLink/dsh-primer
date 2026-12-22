# Configuration / 配置说明

`dsh-primer` 通过 `cordis.patch.yml` 向 DeepSeek Harness 注册按需加载的 agent 技能 `dsh-primer`，**没有必填或可选的 profile 配置项**。

## 1. Profile 挂载项

安装命令：

```sh
dsh plugin --profile <name> add dsh-primer
```

安装后宿主仅在会话技能目录中常驻 `name` 与 `description`，实际正文（`SKILL.md`）与参考目录（`guide/`、`references/official-docs/`）在技能触发后按需读取。

## 2. CLI 子命令与参数

`dsh-primer` 同时提供两个可执行入口（`dsh-primer` 与 `dsh-plugin-dev`，指向同一零依赖二进制 `./bin/dsh-plugin-dev.js`）：

| 子命令 | 用途 |
|---|---|
| `new <dir>` | 按目标 DSH 版本生成插件骨架 |
| `check [dir]` | 对插件仓库执行静态规范与兼容性检查 |
| `verify [dir]` | 校验打包产物与自包含性（`verify:self-contained`） |
| `seams` | 输出跨版本迁移 seam 账本 |
| `compat` | 查询目标 DSH 版本的 API 与兼容矩阵 |

## 3. 权限与生命周期

- **权限声明**：`filesystem:read`（仅读取包内 `SKILL.md`、`guide/`、`references/` 与 `data/`）
- **激活方式**：`restart-profile`
- **卸载支持**：`dispose: supported`
