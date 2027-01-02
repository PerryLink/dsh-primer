# dsh-primer 截图与动图分镜脚本（Screenshot Storyboard）

本文档用于规范 `dsh-primer` 在 DSH Desktop 市场与多语言 README 中的视觉素材补拍或复拍标准（既有 `docs/assets/` 素材全部保留）。

## 既有素材盘点（保留）

- `docs/assets/dsh-primer-hero-{zh,en}-{light,dark}.webp`：中英文深浅色 Hero 横幅图（由 `scripts/gen-readme-assets.py` 程序化生成）。
- `docs/assets/dsh-primer-flow-v5-{light,dark}.svg`：认知层（技能）+ 机械层（CLI）双通道结构图。
- `docs/assets/dsh-primer-demo.gif`：终端输出示意动图。

## 补拍 / 更新分镜（1440×900，浅色主题，全量脱敏）

| 镜头 | 目标文件（建议） | 画面内容 | 脱敏与验收要点 |
| :--- | :--- | :--- | :--- |
| 镜头 1：插件详情与只读权限页 | `docs/assets/dsh-primer-plugins-card.png` | DSH Web UI Plugins → Installed 展示 `dsh-primer`、`filesystem:read` 权限与技能挂载状态 | 无本机路径、无个人令牌 |
| 镜头 2：CLI `seams` 与 `compat` 终端实拍 | `docs/assets/dsh-primer-cli-seams.png` | 终端运行 `dsh-plugin-dev seams L3` 与 `dsh-plugin-dev compat --target 0.4.1-alpha.1` 的真实输出 | 仅使用示例目录 `./hello-plugin`，隐藏用户名与主机名 |
| 镜头 3：双通道工作原理图 | `docs/assets/dsh-primer-flow-v5-light.svg`（已就绪） | 按需加载 `SKILL.md` / `guide/` / `references/` 与 5 个 CLI 子命令协同工作流 | 浅色底高对比、无文字裁切 |
