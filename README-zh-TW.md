<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-hero-zh-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-hero-zh-light.webp" width="100%" alt="dsh-primer：先問版本，再寫外掛——知識庫以 agent 技能按需載入，工作階段目錄只常駐 name + description，觸發後讀 SKILL.md，引用時再取 guide/ 與 references/；另附 dsh-plugin-dev new / check / verify / seams / compat CLI">
</picture>

# dsh-primer

目前版本 `0.6.4`。

**先問清楚版本再動手——讓 agent 按目標宿主寫外掛，而不是背舊 API。**

面向 DeepSeek Harness 的外掛開發知識庫：官方文件逐字鏡像、版本相容矩陣、遷移 seam 與實戰踩坑，裝成一項按需載入的 agent 技能；外加 `dsh-plugin-dev new / check / verify / seams / compat` 鷹架與檢查 CLI。

最近一次核驗：DeepSeek Harness `dsh-v0.4.0-rc.1`（2026-12-29，內建 `@deepseek-ai/cordis@4.3.0`；離線官方文件鏡像快照為 `dsh-v0.3.0-rc.4`）。

[安裝](#三步上手) · [設定](#設定) · [FAQ](#faq) · [简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-%E2%89%A50.2.1%20%3C0.4.0-4B67B4?style=flat-square&labelColor=2B3245)](#相容性)
[![npm](https://img.shields.io/npm/v/dsh-primer?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-primer)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-primer/verify.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-primer/actions/workflows/verify.yml)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9-339933?style=flat-square&labelColor=2B3245)](#相容性)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-primer?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-primer/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-primer?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-primer)
[![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-primer?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-primer?ref=badge)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/PerryLink/dsh-primer/badge)](https://securityscorecards.dev/viewer/?uri=github.com/PerryLink/dsh-primer)
[![DSH Market](https://img.shields.io/badge/DSH_Market-listed-4B67B4?style=flat-square&labelColor=2B3245)](https://dsh.market/)

```sh
dsh plugin --profile <name> add dsh-primer
```

</div>

<sub>社群外掛，與 DeepSeek 官方無關。唯一倉庫：<https://github.com/PerryLink/dsh-primer>。</sub>

## 它是什麼

![dsh-primer 終端機輸出示意渲染](https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-demo.gif)

*示意動圖（Illustrative mockup）：由本倉庫真實命令輸出渲染的示意幀，不是真實截圖。*

`dsh-primer` 把 DSH 外掛開發所需的東西打成一個可安裝 bundle：一部分是知識庫，註冊成 `dsh-primer` agent 技能（每個工作階段的技能目錄裡可見，按需把工作流步驟、官方文件與社群深讀載入進上下文）；另一部分是零執行階段依賴的 `dsh-plugin-dev` CLI，在知識庫之上提供五個機械子命令（new / check / verify / seams / compat）。

社群維護，**非** DeepSeek 官方產品。DeepSeek Harness 處於開發者預覽期並持續發布破壞性變更；有疑問時以 `references/official-docs/` 裡的官方文件為準。

為什麼不能只讀官方文件？因為官方文件是寫給「已經知道該翻哪一頁」的人的，而 DSH 的發布節奏是每 1.7–2.8 天一個 prerelease，且帶破壞性變更。本外掛補的正是最耗時間的三處缺口：

| 缺口 | 本外掛補什麼 |
|---|---|
| **「我到底在對著哪一版開發？」** | [版本矩陣](guide/version-matrix.md) + [全版本演進經驗與教訓](guide/version-lessons.md)：五個都自稱「最新」的值、子套件 `latest` 凍結陷阱、六個時代的破壞性斷層與靜默失效模式，以及 `engines.dsh` 區間怎麼選。**不存在穩定版**。 |
| **「這一版破壞了什麼？」** | [migration-0.2.md](guide/migration-0.2.md)（0.1.6 → 0.2.2-rc.3）、[migration-0.3.md](guide/migration-0.3.md)（0.2.2-rc.3 → 0.3.0-rc.4 的 U/P 走廊）與 [migration-0.4.md](guide/migration-0.4.md)（0.3.0-rc.5 → 0.4.0-rc.1，含 Cordis 4.3.0、`MessageSourceMap` 遷移與移除 API 清單）。 |
| **「我的外掛真的對嗎？」** | [零依賴 CLI](SKILL.md)（本套件內建 `dsh-plugin-dev new / check / verify / seams / compat`，注意與獨立外掛套件 `dsh-plugin-dev` 區分）+ [官方文件逐字離線鏡像](references/official-docs/)，讓 agent 能引確切頁面而不是靠猜。 |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-flow-v5-light.svg" width="100%" alt="dsh-primer 雙通道結構：同一個唯讀 bundle 分成認知層（技能註冊 → 目錄常駐 1 條 → 按需取頁）與機械層（new / check / verify / seams / compat），兩條通道匯成同一個結論">
</picture>

## 三步上手

1. **安裝**（三選一）：

   ```sh
   # npm 通道（已發布版本，首選）
   dsh plugin --profile web add dsh-primer
   # git 通道（最新 main）：dist/ 未入庫，pnpm 需先 allowlist 本套件的 prepare 建置
   dsh plugin --profile web add github:PerryLink/dsh-primer#<sha>
   # tarball 通道：本倉庫 pnpm pack 後
   dsh plugin --profile web add ./dsh-primer-<version>.tgz
   ```

2. **重啟並確認列已掛載**：

   ```sh
   dsh --profile web --dump-config | grep -A3 'id: dsh-primer'
   ```

   ```text
   - id: dsh-primer
     name: dsh-primer
   ```

   工作階段技能目錄裡應出現 `dsh-primer`，技能正文是套件內 `SKILL.md`，相對引用經目錄型 `resourceBase` 解析到 `guide/` 與 `references/`。

3. **60 秒自證**（或直接對 agent 說「用 dsh-primer 技能幫我做一個 … 外掛」）：

   ```sh
   npx dsh-primer new hello-plugin                  # 鷹架產生一個 TS 外掛倉庫
   cd hello-plugin && npx dsh-primer check --json   # 16 項靜態檢查
   npx dsh-primer verify                            # 打包 + 乾淨 profile 冒煙
   ```

**解除安裝**：`dsh plugin --profile web remove dsh-primer`（或從 profile patch 刪掉該列）。技能註冊是 Cordis effect，解除安裝即撤銷，不留殘留。

> 首次安裝請走 npm 通道。git 通道拉的是原始碼而 `dist/` 未入庫，pnpm 必須跑本套件的 `prepare` 建置，因此要先把該套件加進 profile 的 `allowBuilds`——這是 git 安裝的已知門檻，不是缺陷，但作為第一次體驗很差。

<details>
<summary>從 DSH Desktop 市場安裝</summary>

所有 PerryLink 外掛均可在 DSH Desktop 內建市場中瀏覽：**市場 → 來源 → 新增來源 → 貼上** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 選取**。安裝仍需通過市場的 npm 身分校驗與你的確認。1024 商店通道：先 `npm i -g dsh1024`，再 `dsh1024 plugin --profile web add dsh-primer`。

</details>

## 核心能力

`dsh-primer` 是 DSH 外掛開發知識庫加 CLI 工具鏈，打包為一個可安裝 bundle。知識庫註冊為 `dsh-primer` agent 技能（在每個工作階段目錄可見，按需載入工作流步驟、官方文件與社群深讀）；`dsh-plugin-dev` CLI 在其之上提供五個機械子命令（new / check / verify / seams / compat）。

- **外掛契約與紅線** —— effect/disposer、waterfall 必呼叫 `next()`、宿主自有工作階段事件、模型可見 ⟺ 已記錄、Schemastery 設定、UI 與效能規則。
- **官方文件逐字鏡像** —— `references/official-docs/`：官方倉庫文件（英 + 中）逐字副本，在最近核驗快照處與上游逐位元組一致，含從不進文件站的頁面。
- **版本適配矩陣與全版本教訓** —— [guide/version-matrix.md](guide/version-matrix.md) 與 [guide/version-lessons.md](guide/version-lessons.md)：幾個「最新」的區別、子套件 `latest` 凍結陷阱、0.0.1 → 0.4.0-rc.1 六代破壞性斷層與靜默失效模式、`engines.dsh` 區間與多元組寫法、工作階段格式 V0→V4 譜系。
- **分代遷移指南** —— [guide/migration-0.2.md](guide/migration-0.2.md)（0.1.6 → 0.2.2-rc.3）、[guide/migration-0.3.md](guide/migration-0.3.md)（0.2.2-rc.3 → 0.3.0-rc.4）與 [guide/migration-0.4.md](guide/migration-0.4.md)（0.3.0-rc.5 → 0.4.0-rc.1）。
- **Cordis 入門、核心版本與官方技能原文** —— Cordis 的五個概念、DSH 核心（0.4.0-rc.1 內建 `@deepseek-ai/cordis@4.3.0`，上游 `4.0.0-rc.16`；切勿使用公網 npm `cordis`）；官方 `dsh-doc` / `dsh-upgrade-plugin` 原文已入鏡像，[references/official-plugin-dev-skill.md](references/official-plugin-dev-skill.md) 做定位，[guide/cordis-in-dsh.md](guide/cordis-in-dsh.md) 記錄核心事實。
- **來源可核驗的 bug 索引** —— [guide/unfixed-issues.md](guide/unfixed-issues.md)：22 條未修 + 11 條新驗證條目，每條帶 `path:line`、規避法與修復提交，另有「設計取捨 vs 真 bug」對照表與明確的「無法重現」小節。
- **30+ 個實戰踩坑** —— 附根因 + 修法（cordis 雙副本、tsconfig 三件套、多幀 zstd 工作階段、Windows junction、過期 npm `latest`、`file:` 安裝載入副本、即時 patch 寫入…）。
- **社群深讀** —— 歸檔 114 個社群倉庫（15 個深讀），每條事實都鏈回出處的完整來源索引。
- **CLI 工具鏈** —— `dsh-plugin-dev new / check / verify / seams / compat`：鷹架、靜態檢查（含展示中繼資料與多 patch 清單）、打包驗證、版本/覆蓋查詢與移除 API 掃描；每個檢查項都鏈回它強制執行的技能章節。
- **家族工具鏈路由與鏡像範圍決策** —— [guide/family-toolchain.md](guide/family-toolchain.md) 說明哪個工具負責哪個問題、`dsh-plugin-doctor` 33 項檢查全表與本庫 16 項檢查的交叉對照；[references/mirror-scope-decision.md](references/mirror-scope-decision.md) 記錄為什麼「刪掉零引用內容以省 80% 體積」經複測不成立。
- **採用分級（非官方）** —— [guide/standards.md](guide/standards.md)：DSH-ENTRY / DSH-FLOW / DSH-BOOST 三層模型、「採用深度 × 證據狀態」兩軸表、每層**不**聲稱什麼，以及升級路徑。GB / GB-T / GB-Z 僅為類比，認證 A–D 與三層正交。

### 表面

| 表面 | 類型 | 說明 |
|---|---|---|
| `dsh-primer` | skill | 經 `ctx.skills` 註冊；按需載入 `SKILL.md` + `./guide/` + `./references/` |
| `dsh-plugin-dev` | bin（CLI） | `new` / `check` / `verify` / `seams` / `compat` 子命令；不是 DSH 外掛列 |

## 知識庫地圖

| 路徑 | 是什麼 |
|---|---|
| `SKILL.md` | `dsh-primer` agent 技能：紅線 + 按任務類型的開發路徑 |
| `package.json` · `cordis.patch.yml` · `index.js` · `locale/` · `icon.svg` | 可安裝 DSH bundle：`dsh.bundle.patch` 清單、註冊技能的入口，以及 Plugin Manager 讀取的展示中繼資料 |
| `guide/plugin-dev-guide.md` | 完整開發指南（10 章） |
| `guide/version-matrix.md` | 版本適配矩陣：幾個「最新」的區別、子套件 `latest` 凍結、各代破壞性變更斷層、peer 區間選擇、工作階段格式譜系、0.2.1/0.2.2 線的 L/K 走廊與 0.3.0 的 U/P 走廊 |
| `guide/migration-0.2.md` | 0.2 世代破壞性變更遷移指南（§0–§12 覆蓋到 `0.2.1-alpha.1`，§13 覆蓋 `0.2.1-alpha.2` 的 19 個 seam，§14 覆蓋 rc.3 套件內 0.2.2 線的 46 個 seam（`K1`–`K46`）） |
| `guide/migration-0.3.md` · `guide/cordis-in-dsh.md` · `guide/surface-atlas.md` | 0.3.0 線 U/P 遷移、Cordis 核心事實與擴充面地圖 |
| `guide/unfixed-issues.md` | 來源可核驗的 bug 索引 + 已修清單 + 設計 vs bug 對照表 |
| `guide/quick-reference.md` | 一頁速查表（5 語言） |
| `guide/links.md` | 精選 URL 索引：官方開發文件（站點 ↔ 本地副本）+ 社群文件連結 + 僅倉庫內頁面 |
| `guide/when-to-retire-a-plugin.md` | 外掛退役與凍結：判據與一次組合稽核的實測數據（中英雙語） |
| `guide/choosing-a-plugin.md` | 外掛選型：每個能力面該用哪個，含實測數字與核驗警示（中英雙語） |
| `guide/family-toolchain.md` | 家族工具鏈路由：問題 → 所有者 → 可引用產物；`dsh-plugin-doctor` 33 項檢查全表，與本庫 16 項檢查交叉對照 |
| `guide/standards.md` | 採用分級（非官方）：DSH-ENTRY / DSH-FLOW / DSH-BOOST 三層與兩軸表（中英雙語） |
| `references/official-docs/` | 官方倉庫文件逐字副本（英 + 中），新鮮度戳見 `SNAPSHOT.md` |
| `references/official-plugin-dev-skill.md` | 官方內建技能原文的位置與差異說明（原文在 `references/official-docs/packages/preset/agent-preset/skills/**`） |
| `references/mirror-scope-decision.md` | 鏡像範圍決策記錄：為什麼不按「零引用」裁剪（附可複跑的測量腳本） |
| `references/*.md` | 調研報告：倉庫文件、網站、Cordis、論文、社群生態、114 倉庫歸檔（15 個深讀） |
| `scripts/` | 冪等下載腳本 + 完整性檢查器 + 話題快照產生器 + 本 README 的配圖產生腳本 |
| `bin/` · `src/cli/` · `dist/` | `dsh-plugin-dev` CLI：鷹架、檢查器、驗證器（TypeScript，tsdown 打包） |
| `templates/` | TS + JS 鷹架骨架：契約模板、Config、tests、`cordis.patch.yml`、locale 中繼資料、圖示、多語 README |
| `downloads/` | 原始快照 —— 由 `scripts/` 產生、不入庫 |
| `data/` | `facts.json`（自述數字的唯一出處）、`seams/index.json`（可查詢的 seam 索引）、`upgrade-guides.json`（283 條官方指南清單）、`standards.json` |

## CLI 工具鏈

bundle 附帶零執行階段依賴的 `dsh-plugin-dev` CLI（`bin/` → tsdown 打包的 `dist/dsh-plugin-dev.js`）。每個檢查項都引用它強制執行的技能章節，agent 可以繼續人工稽核。

```sh
dsh-plugin-dev new <name> [--lang ts|js] [--dir <path>] [--force] [--git]
dsh-plugin-dev check [--cwd <dir>] [--json] [--strict]
dsh-plugin-dev verify [--cwd <dir>] [--dsh <bin>] [--pnpm <bin>]
dsh-plugin-dev seams <query> | --since <version> | --coverage   # versioned seam lookup / coverage
dsh-plugin-dev compat [--cwd <dir>] [--target <version>] [--json] [--strict]
```

| 子命令 | 作用 |
|---|---|
| `new <name>` | 鷹架產生 TS 或 JS 外掛倉庫：`src/index.ts` 契約模板、Schemastery Config、tests、tsdown/vitest、註解齊全的 `cordis.patch.yml`、多語 README。冪等；無 `--force` 時拒絕覆寫非空目錄。 |
| `check` | 靜態檢查：`cordis.patch.yml` 合法性、`package.json` 中繼資料（`dsh.bundle.patch` 指向、peer 依賴、engines、files 白名單）、多語 README 一致性、工程紅線模式。輸出 CI 可消費的 JSON。 |
| `verify` | `pnpm pack` 後裝入乾淨 mkdtemp `DSH_HOME` profile 做安裝/啟動/解除安裝冒煙（對齊 `verify:self-contained`）。失敗給出日誌尾部與建議。 |
| `seams` | 查詢 seam 索引：按 id/詞查 API，`--since` 列出目標版本之後的結構化變更，`--coverage` 列出尚未結構化的官方指南；高於覆蓋時退出 3。 |
| `compat` | 用已落地 seam 掃描外掛裡的舊 API token，並單列不可搜/執行階段/未建帳三類缺口；諮詢式，`--strict` 才因命中失敗。 |

### 上游路線圖

`dsh-plugin-dev` 是官方外掛開發 CLI（規劃項 C12）的上游候選：鷹架/檢查器/驗證器是機械層，`SKILL.md` + `guide/` 仍是認知層。

## 範例

以下為外掛真實入口；安裝後呼叫一個即可。

### 詳細範例

**命令**

```sh
dsh-plugin-dev seams L3
```

**輸出**

```text
1 seam(s):

L3  webRuntime service replaced by webStartup
    kind        service-renamed
    lands in    0.2.1-alpha.2
    confidence  documented
    official    docs/upgrade-guide/v0.2.1-alpha.1/web-listener-trust-config/guide.md
    removed     service webRuntime; row web-runtime; ctx.webRuntime.lanAddresses; wildcard --host
    instead     webStartup (row web-startup), concrete host literals
    detectable  yes — inspect: src/**/*.ts, cordis.patch.yml
```

*Observed from `src/cli/commands/seams.ts:54; data/seams/index.json:66`*

### 失敗分支

**輸入**

```text
node bin/dsh-plugin-dev.js seams no-such-seam-xyz
```

**輸出**

```text
no seam or capability matches "no-such-seam-xyz". This is an absence of evidence in the knowledge base, not evidence that the API is absent from your target host — check references/official-docs/ before concluding either way.
```

*Observed from `src/cli/lib/seams.ts:122-130; src/cli/commands/seams.ts:87-92; tests/seams.test.ts:88-90`*

### 簡短範例

`dsh-plugin-dev check --json` · `dsh-plugin-dev seams L3`

## 設定

技能 bundle 不暴露任何 Schemastery `Config` —— 它把知識庫註冊為 agent 技能，沒有可調鍵；`cordis.patch.yml` 只 `insert` 自己那一列。可調項都在 `dsh-plugin-dev` CLI 上，從 flag 與 `DSH_PLUGIN_DEV_*` 環境變數讀取。

| 鍵 | Flag | 環境變數 | 預設值 |
|---|---|---|---|
| `DSH_PLUGIN_DEV_TEMPLATES` | — | `DSH_PLUGIN_DEV_TEMPLATES` | `<package>/templates` |
| `--dsh` | `--dsh` | `DSH_PLUGIN_DEV_DSH` | `dsh` |
| `--pnpm` | `--pnpm` | `DSH_PLUGIN_DEV_PNPM` | `pnpm` |
| `--timeout` | `--timeout` | `DSH_PLUGIN_DEV_TIMEOUT` | `300000` ms |
| `--smoke-timeout` | `--smoke-timeout` | `DSH_PLUGIN_DEV_SMOKE_TIMEOUT` | `120000` ms |

要停用：從 profile patch 刪掉該列，或執行 `dsh plugin --profile web remove dsh-primer`。

<details>
<summary>完整補丁檔案（cordis.patch.yml，9 列）</summary>

```yaml
# dsh-primer bundle layer: register the packaged knowledge base as an agent skill.
# This file is the `dsh.bundle.patch` layer (see package.json#dsh.bundle.patch).
# Layer semantics: a YAML array of row verbs; `insert` adds plugin rows to the
# composed config. Later layers override a row by `id` (whole-config replacement).
- insert:
    # `id`: stable row identifier used by later layers to override this row.
    - id: dsh-primer
      # `name`: the module the loader imports; resolves to this package's entry (package.json#main → index.js).
      name: dsh-primer
```

</details>

## FAQ

<details>
<summary>知識庫會不會把過期文件當成最新？</summary>

不會靜默過期。官方文件鏡像的源提交、源 tag、同步時間與頁數都釘在 `references/official-docs/SNAPSHOT.md`；`.github/workflows/docs-drift.yml` 每週把上游**最新 release tag** 與鏡像釘住的 tag/提交比對，一旦漂移就開 issue 並列出改動的檔案，重新整理動作留給人跑 `scripts/sync-official-docs.ps1 -Ref <tag>`。`data/facts.json` 是自述數字的唯一出處，`check:facts` 會攔住與它不一致的表述。

</details>

<details>
<summary>裝進 profile 會改我的設定或別的外掛嗎？</summary>

不會。bundle patch 只 `insert` 自己那一列（`id: dsh-primer`），從不覆寫內建列的 `config`；外掛在 `apply()` 裡只經 `ctx.skills` 註冊一個技能，註冊包在 `ctx.effect()` 裡，停止或熱重載即撤銷。它不註冊工具、命令、用戶端 slot 或 `webServer` 前綴，也不監聽 `agent/pre-step` 這類順序敏感事件。

</details>

<details>
<summary>它會聯網或呼叫模型嗎？</summary>

不會。執行階段唯讀自己打包的 `guide/` 與 `references/`，無網路請求、無寫入、無模型呼叫；`package.json#dshWorkshop.permissions` 只聲明 `filesystem:read`。需要聯網的只有你自己去跑 `scripts/download-*.ps1` 產生 `downloads/` 裡的原始快照。

</details>

<details>
<summary>多語 README 與知識庫數字怎麼保證不漂？</summary>

五道門禁在 CI 裡跑：`check:readmes` 對齊多語章節結構與設定鍵，`check:parity` 比較逐節塊數，`check:facts` 校驗自述數字與 `data/facts.json` 一致，`check:guides` 保證升級指南清單與鏡像一致，`check:ps1-bom` 保證 PowerShell 腳本保留 UTF-8 BOM；`scripts/verify-kit.ps1` 另做關鍵路徑與相對連結掃描。

</details>

## 安全邊界

- **唯讀知識庫。** bundle 只讀取自身檔案；絕不寫入、絕不聯網、絕不呼叫模型。
- **官方文件是逐字副本。** `references/official-docs/` 從不在本倉庫修改；問題回饋給上游，且只經 `scripts/sync-official-docs.ps1` 重新同步。
- **分發邊界。** 打包的第三方內容保留其上游授權；見 [NOTICE.md](NOTICE.md)（如 `downloads/` 僅本地、`awesome-dsh-plugins` 不得再分發）。

## 權限與資料

- **權限**：`package.json#dshWorkshop.permissions` 只聲明 `filesystem:read`；外掛在 `apply()` 時讀取套件內 `SKILL.md`，技能正文的相對引用經目錄型 `resourceBase` 解析到套件內 `guide/` 與 `references/`。
- **資料**：唯讀——不寫 workspace、不寫 profile 之外的位置；不裝遙測，也不向 PerryLink 傳送任何資料。宿主自己的工作階段/日誌保留策略由宿主控制。

## 已知限制

- **官方文件是快照。** 鏡像釘發布 tag（目前 `dsh-v0.3.0-rc.4` / `22a53e17`），上游發新版時用 `node scripts/sync-official-docs.mjs --ref <tag>`（跨平台）或 `pwsh -File scripts/sync-official-docs.ps1 -Ref <tag>`（Windows）重新同步；`node scripts/check-docs-drift.mjs` 判斷是否有更新的 release tag。新鮮度戳與提交號引用 `references/official-docs/SNAPSHOT.md`。
- **`downloads/` 由腳本產生、不入庫。** 原始快照（社群倉庫歸檔、Discussions、文章）使用前需用 `scripts/download-*.ps1` 產生。
- **`awesome-dsh-plugins` 內容僅本地。** 其上游聲明內部使用約束，故不隨倉庫再分發。

## 與其他 DSH 外掛的互操作性

本外掛**不干擾**其他外掛：

- **唯一依賴是 `skills` 服務。** 只經 `ctx.skills` 註冊一個技能，不 import 宿主實作，也不提供任何服務鍵。
- **無工具/命令衝突。** 不註冊任何工具或命令，因此不佔用任何裸名。
- **無 slot 與 HTTP 路由衝突。** 不註冊用戶端 slot key，也不註冊任何 `webServer` 前綴。
- **無 patch 層衝突。** 組合套件 patch 只 `insert` 自己那一列，從不覆寫內建列的 `config`。
- **無共享事件監聽。** 不監聽順序敏感事件，因此不存在 waterfall 鏈條被短路的問題。
- **註冊即 effect。** `ctx.effect(() => ctx.skills.register(...))`，停止或熱重載即撤銷貢獻。

## 相容性

| 維度 | 狀態 |
|---|---|
| Harness | `engines.dsh` = `>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`。目前宿主線：npm `latest` = `0.3.0-rc.4`、`next` = `0.3.0-rc.4`、`alpha` = `0.3.0-alpha.1`，最新 tag = `dsh-v0.3.0-rc.4`；**不存在穩定版**——55 個 npm 版本與 50 個 GitHub Release 全是 prerelease。官方文件鏡像釘在發布 tag `dsh-v0.3.0-rc.4`（`22a53e17…`，2026-12-18 同步，1047 篇 md / 521 對中英雙語）。 |
| Node | `^24.22.3 || >=26.13.1` |
| 平台 | 任何 DSH 可執行處（純 ESM bundle；無原生程式碼、無網路） |
| 模型 | 任意（不呼叫模型：技能正文由宿主注入上下文） |

## 發布管道

所有管道都從本倉庫或 npm 解析，因此**推一個 tag 就能到所有管道**：

| 管道 | 真源 | 更新方式 |
|---|---|---|
| npm（`dsh-primer`） | 本倉庫的 `package.json` | `v*` tag 觸發 `.github/workflows/release.yml`：`verify-kit` 門禁 → 校驗 CHANGELOG 有該版本段 → `npm publish --provenance`（版本已存在則跳過） |
| GitHub Release | 同一個 tag | 同一 workflow 冪等建立 |
| 展示徽章（npm 版本、dshfind、OpenSSF、DSH Market） | 即時查詢 | 無需發布——每次渲染都讀 npm/registry |
| DSH Desktop Market / dsh1024 | npm | 市場裝的就是 npm 套件，發布即可安裝，無需逐版本投稿 |

## 生態與品質

- [npm 套件頁](https://www.npmjs.com/package/dsh-primer)（已發布版本與下載量）
- [dshfind 外掛頁](https://dshfind.com/plugins/PerryLink/dsh-primer)（安裝量與排名）
- [OpenSSF Scorecard 報告](https://securityscorecards.dev/viewer/?uri=github.com/PerryLink/dsh-primer)（由 [.github/workflows/scorecard.yml](.github/workflows/scorecard.yml) 驅動）
- [dsh-plugin-doctor 驗證報告](https://github.com/PerryLink/dsh-plugin-doctor#verified-徽章)（家族檢查清單與本庫 16 項檢查交叉對照見 [guide/family-toolchain.md](guide/family-toolchain.md)）
- [DSH Market](https://dsh.market/)（已上架）
- **1024 商店通道**：先 `npm i -g dsh1024`，再 `dsh1024 plugin --profile web add dsh-primer`（計入 [deepseek1024.com](https://deepseek1024.com) 安裝排行）
- [文件站](https://perrylink.github.io/dsh-primer/)：每章獨立成頁，另有機讀的 [llms.txt](https://perrylink.github.io/dsh-primer/llms.txt)

## 保持知識庫新鮮

```sh
pwsh -File scripts/sync-official-docs.ps1                     # 從本地 checkout 取逐字文件副本
pwsh -File scripts/download-sources.ps1                       # 官方站點/文件、Cordis、論文
pwsh -File scripts/download-community-repos.ps1               # 社群倉庫（codeload tarballs）
pwsh -File scripts/download-community-articles.ps1            # zh/en/HN 社群文章
pwsh -File scripts/archive-discussions.ps1                    # 官方 Discussions（需 $env:GH_TOKEN）
pwsh -File scripts/gen-topic-snapshot.ps1 -OutDir <dir>       # dsh-plugin 話題普查
pwsh -File scripts/verify-kit.ps1 -Checkout <checkout>        # 關鍵路徑 + 連結掃描 + 文件漂移
```

## 開發

技能 bundle（`index.js`）是純 ESM、無建置步驟；`dsh-plugin-dev` CLI 是 TypeScript，經 tsdown 建置。門禁：

```sh
pnpm install --frozen-lockfile
pnpm run typecheck && pnpm run typecheck:ci
pnpm test
pnpm run build
pnpm run verify:artifacts        # 自檢 + seam 覆蓋 + llms 重現 + 鷹架冒煙（無網路）
pnpm run verify:self-contained   # 打包 + 乾淨 profile 安裝/啟動/解除安裝冒煙
pnpm run check:readmes           # 多語 README 章節結構與設定鍵一致
pnpm run check:guides            # 升級指南清單與鏡像一致
pnpm run check:parity            # 多語 README 逐節塊數一致
pnpm run check:facts             # 自述數字與 data/facts.json 一致
pnpm run build:llms             # 從 25 個來源重建 llms-full.txt
pnpm run check:llms             # 驗證 llms-full.txt 可重現
pnpm run check:ps1-bom           # PowerShell 腳本保留 UTF-8 BOM
pnpm pack
pwsh -File scripts/verify-kit.ps1   # 關鍵路徑 + 連結掃描（加 -Checkout <checkout> 做文件漂移）
```

配圖由 [`scripts/gen-readme-assets.py`](scripts/gen-readme-assets.py) 程式化產生（Pillow 畫 hero 與示意終端機動圖、手寫 SVG 畫結構圖），可重複執行、冪等覆寫 `docs/assets/dsh-primer-hero-{zh,en}-{light,dark}.webp`、`docs/assets/dsh-primer-flow-v5-{light,dark}.svg` 與 `docs/assets/dsh-primer-demo.gif`。

Topics：`dsh`, `deepseek-harness`, `dsh-plugin`, `cordis`, `agent-skill`, `plugin-development`, `knowledge-base`, `cli`, `scaffold`, `checker`

## 家族與致謝

本專案是 [PerryLink](https://github.com/PerryLink) 維護的 DeepSeek Harness 外掛家族成員（全部 Apache-2.0）。如果這個外掛幫到了你，**給個 star**——它不解鎖任何功能，但會讓下一個人更容易找到它。

- [@PerryLink](https://github.com/PerryLink) —— 建立者與維護者：知識庫內容、可安裝 bundle 改造、生態提交與社群工程。
- [@Yisa-yi](https://github.com/Yisa-yi) —— **產品經理**。全流程參與設計：確定以「可安裝 bundle + 按需註冊 agent skill」的形態交付、10 章開發指南的資訊架構、「每條事實必須連結出處」的紀律，以及把認知層（`SKILL.md` + `guide/`）與機械層（`dsh-plugin-dev new / check / verify / seams / compat`）分開的分層設計；也定了 `guide/unfixed-issues.md` 的證據標準與 `guide/when-to-retire-a-plugin.md` 的凍結/退役判據。
- 日常維護由 DeepSeek Harness agents 輔助（它們無 GitHub 帳號，為透明起見列於此，不作貢獻者）。

<details>
<summary>展開全部外掛</summary>

| 外掛 | 狀態 |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 已凍結 — 見倉庫 README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 已退役 — 見倉庫 README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 已凍結 — 見倉庫 README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 已凍結 — 見倉庫 README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 已凍結 — 見倉庫 README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 已凍結 — 見倉庫 README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 已凍結 — 見倉庫 README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 已凍結 — 見倉庫 README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 已凍結 — 見倉庫 README |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 已凍結 — 見倉庫 README |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 已凍結 — 見倉庫 README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 已凍結 — 見倉庫 README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 已退役 — 見倉庫 README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 已退役 — 見倉庫 README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>

## License

[LICENSE](LICENSE)（Apache License 2.0）© 2026 dsh-primer contributors —— 自有文本（`SKILL.md`、`guide/`、`references/`、`scripts/`、本 README）按 Apache-2.0；打包的第三方內容見 [NOTICE.md](NOTICE.md)。

<p align="center"><sub>Apache-2.0 · 社群外掛，與 DeepSeek 無關。</sub></p>

## 工具鏈與上游（事實，2026-12）

- 本倉聚焦版本檔案、跨版本遷移與官方文件鏡像（`seams` / `compat`）；日常的外掛檢查、指南與產生器分別在 `dsh-standards`、`dsh-plugin-guide`、`dsh-plugin-start`。
- 上游：`dsh-plugin-hub` main 已合入版本感知的 npm 中繼資料校驗（[`4f3a560`](https://github.com/dshplugin/dsh-plugin-hub/commit/4f3a560)，2026-11-09）；範圍僅安裝側 npm 中繼資料，不執行 ENTRY，也不構成背書。
