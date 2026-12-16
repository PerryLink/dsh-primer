# DSH 0.3.0 扩展面地图（surface atlas）

> **用途**：先找到扩展点，再读对应官方页。这里不重复官方契约；API 是否存在用 `seams`，指南是否漏账用 `seams --coverage`。
>
> **基线**：`dsh-v0.3.0-rc.3`。官方镜像里的路径都相对 `references/official-docs/`；本页的链接写成 `../references/official-docs/...`。

## 1. Host / Agent 主干

| 我要扩展… | 先读 | 本库结构化记录 |
|---|---|---|
| 模型可见工具、工具策略、Code Mode | `docs/subsystems/tools.md`、`docs/subsystems/ptc-runtime.md`、`docs/user/develop/basic/tool.md`、`docs/cookbook/adding-a-tool.md` | P10（ToolRegistry root）、P15（office → document） |
| 服务 / 能力接缝（Definition · Provider · Consumer） | `docs/user/develop/framework/service.md`、`docs/cordis-api/service.md`、`docs/architecture.md` | 见 `guide/plugin-dev-guide.md` §5–§6 |
| 事件、拦截、策略 hook | `docs/cordis-api/events.md`、`docs/user/develop/framework/events.md`、`docs/cookbook/extension-cookbook.md` | P16、P17 |
| 创建 Agent / 应用入口 / launcher 身份 | `docs/subsystems/subagent.md`、`docs/subsystems/agent-team.md`、官方技能 `compositions.md` | P23、P24、P26 |
| Agent preset / 组合 | 官方技能 `packages/preset/agent-preset/skills/dsh-doc/references/compositions.md` 与 `composition-reference.md`；`docs/subsystems/core.md` | P13、P14、P26 |
| 会话数据、状态映射、projection | `docs/subsystems/session.md`、`docs/subsystems/session-projection.md`、`docs/subsystems/session-query.md` | P18–P21、P33 |
| 系统提示分段 | `docs/subsystems/system-prompt.md` | P6 |
| Skill 与 skill 目录 | `docs/subsystems/skills.md`；官方 `dsh-doc` / `dsh-upgrade-plugin` | P9；见 `guide/migration-0.2.md` K35 |
| 斜杠命令（面向人） | `docs/subsystems/commands.md` | — |
| 后台任务、调度、目标 | `docs/subsystems/jobs.md`、`docs/subsystems/schedule.md`、`docs/subsystems/goal.md` | — |
| 模型路由 / LLM adapter | `docs/user/develop/practice/llm-adapter.md`、`docs/subsystems/llm-streaming.md` | — |
| Webhook / 外部触发 | `docs/subsystems/webhook.md` | — |
| 审批、权限预设、沙箱 | `docs/subsystems/approval.md`、`docs/subsystems/permission-presets.md`、`docs/subsystems/sandbox.md` | — |
| 执行宿主 / SSH | `docs/subsystems/exec-host.md`、`docs/subsystems/ssh.md` | P22（environment → exec-host） |
| 插件管理、运行时 inspection、动态 Cordis | 官方技能 `plugin-development.md`、`docs/user/develop/practice/dynamic-cordis.md`、`docs/subsystems/extensions.md` | — |
| 能力作用域（agent-scope / isolate） | `docs/subsystems/scope.md` | 见 `guide/plugin-dev-guide.md` §5 |

## 2. Web Client / UI

| 我要扩展… | 先读 | 本库结构化记录 |
|---|---|---|
| Slot、React 组件、UI 页面 | `docs/subsystems/slots.md`、`docs/subsystems/web-client.md`、官方技能 `ui-plugin.md`、模板 `templates/decoration/` | P11、P12 |
| 动态 Client 包（`dsh.client`、`./client`、`immediately`） | `docs/subsystems/client-modules.md` | P11 |
| Client 资源 / 主题 / 响应式 | `docs/subsystems/client-resources.md`、`docs/subsystems/web.md` | P12（React 19） |
| Conversation / Chat 行 / Session 面板 | `docs/subsystems/conversation.md`、`docs/subsystems/slots.md` | P32（sessionPanelActivities） |
| 设置表单 / Plugin Configuration Forms | `docs/subsystems/settings.md`、`docs/cookbook/adding-a-settings-card.md` | P3（旧 settings.plugins.tab 移除） |

## 3. 组合、打包、安装

| 我要做… | 先读 | 本库结构化记录 |
|---|---|---|
| bundle / profile / 多层 patch | `docs/user/develop/basic/publish.md`、`docs/user/develop/basic/config.md` | P5（Loader validation）、P13 |
| MCP server | `docs/subsystems/mcp.md`、官方技能 `mcp-bundle.md`、模板 `templates/mcp/` | — |
| 市场/展示元数据/图标 | 官方技能 `plugin-details.md`、`artwork.md` | — |
| 安装失败 / 版本升级 | 官方技能 `upgrading.md`、`../references/official-docs/packages/preset/agent-preset/skills/dsh-upgrade-plugin/SKILL.md` | `guide/migration-0.3.md`、`guide/version-matrix.md` |

## 4. 0.3.0 新增的应用面

| 面 | 官方入口 | 备注 |
|---|---|---|
| Account / DeepSeek 登录 | `docs/subsystems/account.md` | 账号与 API key 的接缝；凭据在 `docs/subsystems/credentials.md` |
| Connector / 第三方应用 | 官方技能 `packages.md` 的包表；`docs/subsystems/account.md`、`docs/subsystems/im.md` | connector 包 README 在宿主 checkout，不在本镜像 |
| Computer Use / CUA | `docs/subsystems/computer-use.md`、`docs/user/guide/computer-use.md` | P28–P30、U5；0.3.0-rc.3 默认开启 |
| IM 渠道 | `docs/subsystems/im.md` | — |
| Read aloud / voice | `docs/subsystems/read-aloud.md`、`docs/subsystems/voice-input.md` | — |
| Shared texture / 帧转发 | `docs/subsystems/shared-texture.md` | — |
| Deliverables / 工作区变更 | `docs/subsystems/deliverables.md` | — |
| Document / Office Kit | `docs/subsystems/office-kit.md` | P15（`document_*` 工具） |

## 5. 官方内置技能与运行时 inspection

镜像逐字保存了两个官方 skill，优先读原文而不是摘要：

- `../references/official-docs/packages/preset/agent-preset/skills/dsh-doc/SKILL.md`
  - 参考：`host-plugin`、`ui-plugin`、`mcp-bundle`、`practices`、`user-actions`、`tool-design`、`verification`、`compositions`、`composition-reference`、`configuration`、`dsh-version`、`locate-docs`、`plugin-development`、`plugin-details`、`packages`、`upgrading`、`artwork`。
- `../references/official-docs/packages/preset/agent-preset/skills/dsh-upgrade-plugin/SKILL.md`
  - 专门处理"升级后插件被拒绝加载"、版本区间与 release delta。

运行时先跑 `cordis_inspect`（单工具，旧 `cordis_inspect_list` / `cordis_inspect_query` 自 0.2.3-alpha.1 起被替代）；当前版本查询用 `query: { platform: 'host', provider: 'Runtime', method: 'getVersion' }`。精确 API 以 `docs/cordis-api/*` 与 `cordis_inspect` 为准。

## 6. 这份地图不包含什么

- 官方镜像里所有页面仍在 `references/official-docs/docs/`；本页只给路由。
- 283 条升级指南里，115 条有结构化 seam、168 条没有。`dsh-plugin-dev seams --coverage --target 0.3.0-rc.3` 列出未建账项；`dsh-plugin-dev compat --target 0.3.0-rc.3` 扫源码里的可疑移除 token。
- 0.3.0-rc.3 的 vendor 内核事实单独放在 [cordis-in-dsh.md](cordis-in-dsh.md)。
