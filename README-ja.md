<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-hero-en-light.webp" width="100%" alt="dsh-primer：まずバージョンを確認してからプラグインを書く——ナレッジベースをエージェントスキルとしてオンデマンド読み込み（セッション一覧には name + description のみ常駐し、起動時に SKILL.md、参照時に guide/ と references/ を取得）；さらに dsh-plugin-dev new / check / verify / seams / compat CLI を同梱">
</picture>

# dsh-primer

現在のバージョン `0.6.4`。

**まずバージョンを確認してから手を動かす——古い API の記憶ではなく、対象ホストに合わせてエージェントにプラグインを書かせるために。**

DeepSeek Harness 向けプラグイン開発ナレッジベース：公式ドキュメントの逐語ミラー、バージョン互換マトリクス、移行 seam、実践上の落とし穴をオンデマンド読み込みのエージェントスキルとしてパッケージ化。さらに `dsh-plugin-dev new / check / verify / seams / compat` のスキャフォールド＆検証 CLI を同梱します。

最終検証：DeepSeek Harness `dsh-v0.4.0-rc.1`（2026-12-29、内蔵 `@deepseek-ai/cordis@4.3.0`；オフライン公式ドキュメントミラーのスナップショットは `dsh-v0.3.0-rc.4` に固定）。

[インストール](#3ステップで始める) · [設定](#設定) · [FAQ](#faq) · [简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-%E2%89%A50.2.1%20%3C0.4.0-4B67B4?style=flat-square&labelColor=2B3245)](#互換性)
[![npm](https://img.shields.io/npm/v/dsh-primer?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-primer)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-primer/verify.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-primer/actions/workflows/verify.yml)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9-339933?style=flat-square&labelColor=2B3245)](#互換性)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-primer?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-primer/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-primer?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-primer)
[![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-primer?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-primer?ref=badge)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/PerryLink/dsh-primer/badge)](https://securityscorecards.dev/viewer/?uri=github.com/PerryLink/dsh-primer)
[![DSH Market](https://img.shields.io/badge/DSH_Market-listed-4B67B4?style=flat-square&labelColor=2B3245)](https://dsh.market/)

```sh
dsh plugin --profile <name> add dsh-primer
```

</div>

<sub>コミュニティ製プラグインであり、DeepSeek 公式とは無関係です。唯一のリポジトリ：<https://github.com/PerryLink/dsh-primer>。</sub>

## 概要

![dsh-primer 端末出力のイメージレンダリング](https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-demo.gif)

*イメージアニメーション（Illustrative mockup）：本リポジトリの実際のコマンド出力からレンダリングしたフレームであり、実機スクリーンショットではありません。*

`dsh-primer` は DSH プラグイン開発に必要なものを 1 つのインストール可能バンドルにまとめています。片方はナレッジベースで、`dsh-primer` エージェントスキルとして登録され（各セッションのスキル一覧に表示され、ワークフロー手順・公式ドキュメント・コミュニティ深掘り記事をオンデマンドでコンテキストに読み込みます）、もう片方はランタイム依存ゼロの `dsh-plugin-dev` CLI で、ナレッジベースの上に 5 つの機械的サブコマンド（`new` / `check` / `verify` / `seams` / `compat`）を提供します。

コミュニティによって保守されており、DeepSeek 公式製品では**ありません**。DeepSeek Harness は開発者プレビュー段階にあり破壊的変更が継続的にリリースされるため、迷った場合は `references/official-docs/` の公式ドキュメントを正としてください。

なぜ公式ドキュメントを読むだけでは足りないのか？公式ドキュメントは「どのページを開くべきか既に知っている人」向けに書かれており、DSH は破壊的変更を伴う prerelease を 1.7–2.8 日ごとに公開しているためです。本プラグインは最も時間を奪う 3 つのギャップを埋めます：

| ギャップ | 本プラグインが補うもの |
|---|---|
| **「自分は一体どのバージョン向けに開発しているのか？」** | [バージョンマトリクス](guide/version-matrix.md) + [全バージョンの進化と教訓](guide/version-lessons.md)：「最新」を名乗る 5 つの値、サブパッケージの `latest` 凍結の罠、6 世代の破壊的断層とサイレント障害パターン、`engines.dsh` の範囲選定。**安定版は存在しません**。 |
| **「このバージョンで何が壊れたのか？」** | [migration-0.2.md](guide/migration-0.2.md)（0.1.6 → 0.2.2-rc.3）、[migration-0.3.md](guide/migration-0.3.md)（0.2.2-rc.3 → 0.3.0-rc.4 の U/P 回廊）、[migration-0.4.md](guide/migration-0.4.md)（0.3.0-rc.5 → 0.4.0-rc.1、Cordis 4.3.0・`MessageSourceMap` 移行・削除 API 一覧を含む）。 |
| **「自分のプラグインは本当に正しいのか？」** | [依存ゼロの CLI](SKILL.md)（本パッケージ内蔵の `dsh-plugin-dev new / check / verify / seams / compat`。独立プラグインパッケージ `dsh-plugin-dev` とは別物）+ [公式ドキュメント逐語オフラインミラー](references/official-docs/)により、エージェントが推測ではなく正確なページを引用できます。 |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-flow-v5-light.svg" width="100%" alt="dsh-primer デュアルチャネル構成：同一の読み取り専用バンドルを認知層（スキル登録 → 一覧常駐 1 行 → オンデマンド取得）と機械層（new / check / verify / seams / compat）に分離し、両チャネルが同じ結論へ収束する">
</picture>

## 3ステップで始める

1. **インストール**（3 つから選択）：

   ```sh
   # npm チャネル（公開済みバージョン、推奨）
   dsh plugin --profile web add dsh-primer
   # git チャネル（最新 main）：dist/ はリポジトリ未収録のため、pnpm で本パッケージの prepare ビルドを allowlist する必要あり
   dsh plugin --profile web add github:PerryLink/dsh-primer#<sha>
   # tarball チャネル：本リポジトリで pnpm pack 実行後
   dsh plugin --profile web add ./dsh-primer-<version>.tgz
   ```

2. **再起動して行がマウントされたことを確認**：

   ```sh
   dsh --profile web --dump-config | grep -A3 'id: dsh-primer'
   ```

   ```text
   - id: dsh-primer
     name: dsh-primer
   ```

   セッションのスキル一覧に `dsh-primer` が表示されます。スキル本文はパッケージ内の `SKILL.md` で、相対参照はディレクトリ型 `resourceBase` を通じて `guide/` と `references/` に解決されます。

3. **60 秒の自己検証**（またはエージェントに直接「dsh-primer スキルを使って … プラグインを作って」と指示）：

   ```sh
   npx dsh-primer new hello-plugin                  # TS プラグインリポジトリをスキャフォールド生成
   cd hello-plugin && npx dsh-primer check --json   # 16 項目の静的チェック
   npx dsh-primer verify                            # パック + クリーンなプロファイルでスモークテスト
   ```

**アンインストール**：`dsh plugin --profile web remove dsh-primer`（またはプロファイル patch から該当行を削除）。スキル登録は Cordis effect のため、アンインストールと同時に痕跡なく解除されます。

> 初回インストールは npm チャネルを使ってください。git チャネルはソースを取得し `dist/` が未収録のため pnpm が `prepare` ビルドを実行する必要があり、事前にプロファイルの `allowBuilds` へ追加する手順が求められます——これは git インストール特有の既知のハードルでありバグではありませんが、初回体験としては不向きです。

<details>
<summary>DSH Desktop マーケットプレイスからインストール</summary>

すべての PerryLink プラグインは DSH Desktop 内蔵マーケットプレイスで閲覧できます：**Marketplace → Sources → Add Source → 貼り付け** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 選択**。インストール時には引き続きマーケットプレイスの npm 本人確認とあなたの承認が必要です。1024 ストア経路：先に `npm i -g dsh1024`、続いて `dsh1024 plugin --profile web add dsh-primer`。

</details>

## コア機能

`dsh-primer` は DSH プラグイン開発ナレッジベースと CLI ツールチェーンを 1 つのインストール可能バンドルにまとめたものです。ナレッジベースは `dsh-primer` エージェントスキルとして登録され（各セッション一覧から参照可能、ワークフロー手順・公式ドキュメント・コミュニティ深掘りをオンデマンド読み込み）、その上で `dsh-plugin-dev` CLI が 5 つの機械的サブコマンド（`new` / `check` / `verify` / `seams` / `compat`）を提供します。

- **プラグイン契約とレッドライン** —— effect/disposer、waterfall での `next()` 呼び出し必須、ホスト所有のセッションイベント、モデル可視 ⟺ 記録済み、Schemastery 設定、UI およびパフォーマンス規則。
- **公式ドキュメント逐語ミラー** —— `references/official-docs/`：公式リポジトリドキュメント（英＋中）の逐語コピー。最終検証スナップショット時点でアップストリームとバイト単位で一致し、ドキュメントサイトには掲載されないページも含みます。
- **バージョン適合マトリクスと全バージョンの教訓** —— [guide/version-matrix.md](guide/version-matrix.md) と [guide/version-lessons.md](guide/version-lessons.md)：複数の「最新」の違い、サブパッケージ `latest` 凍結の罠、0.0.1 → 0.4.0-rc.1 の 6 世代の破壊的断層とサイレント障害パターン、`engines.dsh` 範囲とマルチタプル記法、セッション形式 V0→V4 の系譜。
- **世代別移行ガイド** —— [guide/migration-0.2.md](guide/migration-0.2.md)（0.1.6 → 0.2.2-rc.3）、[guide/migration-0.3.md](guide/migration-0.3.md)（0.2.2-rc.3 → 0.3.0-rc.4）、[guide/migration-0.4.md](guide/migration-0.4.md)（0.3.0-rc.5 → 0.4.0-rc.1）。
- **Cordis 入門・カーネルバージョン・公式スキル原文** —— Cordis の 5 概念、DSH カーネル（0.4.0-rc.1 は `@deepseek-ai/cordis@4.3.0` を内蔵、アップストリーム `4.0.0-rc.16`；公開 npm の `cordis` は絶対に使わないこと）；公式 `dsh-doc` / `dsh-upgrade-plugin` 原文もミラー済みで、[references/official-plugin-dev-skill.md](references/official-plugin-dev-skill.md) が場所を示し、[guide/cordis-in-dsh.md](guide/cordis-in-dsh.md) がカーネル事実を記録します。
- **出典検証可能なバグ索引** —— [guide/unfixed-issues.md](guide/unfixed-issues.md)：未修正 22 件 + 新規検証 11 件。すべてに `path:line`・回避策・修正コミットを付記し、「設計トレードオフ vs 真のバグ」対照表と明示的な「再現不可」節を備えます。
- **30+ の実践的な落とし穴** —— 根本原因と修正法付き（cordis 二重ロード、tsconfig 三点セット、マルチフレーム zstd セッション、Windows junction、古い npm `latest`、`file:` インストール時のコピー読み込み、リアルタイム patch 書き込み…）。
- **コミュニティ深掘り** —— コミュニティリポジトリ 114 件をアーカイブ（うち 15 件を深掘り）、すべての事実を出典へリンクした完全索引。
- **CLI ツールチェーン** —— `dsh-plugin-dev new / check / verify / seams / compat`：スキャフォールド、静的チェック（表示メタデータとマルチ patch マニフェストを含む）、パック検証、バージョン／カバレッジ照会、削除 API スキャン。各チェック項目はそれが強制するスキル章へリンクします。
- **ファミリーツールチェーンのルーティングとミラー範囲決定** —— [guide/family-toolchain.md](guide/family-toolchain.md) でどのツールがどの問題を担うかを説明し、`dsh-plugin-doctor` の 33 チェック全表と本リポジトリの 16 チェックを相互対照。[references/mirror-scope-decision.md](references/mirror-scope-decision.md) は「参照ゼロの内容を削って 80% 省容量化する」案が再計測で成り立たなかった理由を記録しています。
- **採用段階（非公式）** —— [guide/standards.md](guide/standards.md)：DSH-ENTRY / DSH-FLOW / DSH-BOOST の 3 層モデル、「採用深度 × 根拠ステータス」の 2 軸表、各層が主張**しない**こと、およびアップグレード経路。GB / GB-T / GB-Z はあくまで類比であり、認証 A–D は 3 層と直交します。

### サーフェス

| サーフェス | 種別 | 説明 |
|---|---|---|
| `dsh-primer` | skill | `ctx.skills` 経由で登録；`SKILL.md` + `./guide/` + `./references/` をオンデマンド読み込み |
| `dsh-plugin-dev` | bin（CLI） | `new` / `check` / `verify` / `seams` / `compat` サブコマンド；DSH プラグイン行ではない |

## ナレッジベース構成

| パス | 内容 |
|---|---|
| `SKILL.md` | `dsh-primer` エージェントスキル：レッドライン + タスク種別ごとの開発パス |
| `package.json` · `cordis.patch.yml` · `index.js` · `locale/` · `icon.svg` | インストール可能な DSH バンドル：`dsh.bundle.patch` マニフェスト、スキル登録エントリ、Plugin Manager が読む表示メタデータ |
| `guide/plugin-dev-guide.md` | 完全開発ガイド（全 10 章） |
| `guide/version-matrix.md` | バージョン適合マトリクス：複数の「最新」の違い、サブパッケージ `latest` 凍結、世代ごとの破壊的断層、peer 範囲選定、セッション形式系譜、0.2.1/0.2.2 系の L/K 回廊と 0.3.0 系の U/P 回廊 |
| `guide/migration-0.2.md` | 0.2 世代の破壊的変更移行ガイド（§0–§12 は `0.2.1-alpha.1` まで、§13 は `0.2.1-alpha.2` の 19 seam、§14 は rc.3 パッケージ内 0.2.2 系の 46 seam（`K1`–`K46`）を網羅） |
| `guide/migration-0.3.md` · `guide/cordis-in-dsh.md` · `guide/surface-atlas.md` | 0.3.0 系 U/P 移行、Cordis カーネル事実、拡張サーフェス地図 |
| `guide/unfixed-issues.md` | 出典検証可能なバグ索引 + 修正済み一覧 + 設計 vs バグ対照表 |
| `guide/quick-reference.md` | 1 ページ早見表（5 言語） |
| `guide/links.md` | 厳選 URL 索引：公式開発ドキュメント（サイト ↔ ローカルコピー）+ コミュニティドキュメント + リポジトリ限定ページ |
| `guide/when-to-retire-a-plugin.md` | プラグインの退役と凍結：判断基準とポートフォリオ監査の実測データ（中英バイリンガル） |
| `guide/choosing-a-plugin.md` | プラグイン選定：各機能面でどれを選ぶべきか、実測値と検証上の注意点付き（中英バイリンガル） |
| `guide/family-toolchain.md` | ファミリーツールチェーンのルーティング：問題 → 担当 → 引用可能成果物；`dsh-plugin-doctor` 33 チェック全表と本リポジトリ 16 チェックの相互対照 |
| `guide/standards.md` | 採用段階（非公式）：DSH-ENTRY / DSH-FLOW / DSH-BOOST の 3 層と 2 軸表（中英バイリンガル） |
| `references/official-docs/` | 公式リポジトリドキュメント逐語コピー（英＋中）、鮮度スタンプは `SNAPSHOT.md` |
| `references/official-plugin-dev-skill.md` | 公式内蔵スキル原文の場所と差分説明（原文は `references/official-docs/packages/preset/agent-preset/skills/**`） |
| `references/mirror-scope-decision.md` | ミラー範囲の決定記録：「参照ゼロ」で削らない理由（再実行可能な計測スクリプト付き） |
| `references/*.md` | 調査レポート：リポジトリドキュメント、サイト、Cordis、論文、コミュニティ生態、114 リポジトリのアーカイブ（15 件深掘り） |
| `scripts/` | 冪等なダウンロードスクリプト + 整合性チェッカー + トピックスナップショット生成器 + 本 README の図版生成スクリプト |
| `bin/` · `src/cli/` · `dist/` | `dsh-plugin-dev` CLI：スキャフォールド、チェッカー、ベリファイア（TypeScript、tsdown バンドル） |
| `templates/` | TS + JS スキャフォールド雛形：契約テンプレート、Config、テスト、`cordis.patch.yml`、locale メタデータ、アイコン、5 言語 README |
| `downloads/` | 生スナップショット —— `scripts/` で生成、リポジトリには未収録 |
| `data/` | `facts.json`（自称数値の単一ソース）、`seams/index.json`（検索可能な seam 索引）、`upgrade-guides.json`（公式ガイド 283 件の一覧）、`standards.json` |

## CLI ツールチェーン

バンドルにはランタイム依存ゼロの `dsh-plugin-dev` CLI（`bin/` → tsdown でビルドされた `dist/dsh-plugin-dev.js`）が付属します。各チェック項目はそれが強制するスキル章を参照しているため、エージェントがそのまま手動監査を続けられます。

```sh
dsh-plugin-dev new <name> [--lang ts|js] [--dir <path>] [--force] [--git]
dsh-plugin-dev check [--cwd <dir>] [--json] [--strict]
dsh-plugin-dev verify [--cwd <dir>] [--dsh <bin>] [--pnpm <bin>]
dsh-plugin-dev seams <query> | --since <version> | --coverage   # versioned seam lookup / coverage
dsh-plugin-dev compat [--cwd <dir>] [--target <version>] [--json] [--strict]
```

| サブコマンド | 役割 |
|---|---|
| `new <name>` | TS または JS プラグインリポジトリをスキャフォールド生成：`src/index.ts` 契約テンプレート、Schemastery Config、テスト、tsdown/vitest、コメント完備の `cordis.patch.yml`、5 言語 README。冪等で、`--force` なしでは非空ディレクトリを上書きしません。 |
| `check` | 静的チェック：`cordis.patch.yml` の妥当性、`package.json` メタデータ（`dsh.bundle.patch` 参照、peer 依存、engines、`files` ホワイトリスト）、5 言語 README の一貫性、レッドラインパターン。CI で処理しやすい JSON を出力します。 |
| `verify` | `pnpm pack` 後にクリーンな mkdtemp `DSH_HOME` プロファイルへ導入し、インストール／起動／アンインストールのスモークテストを実行（`verify:self-contained` と同等）。失敗時はログ末尾と対処案を提示します。 |
| `seams` | seam 索引の照会：id／語句で API を検索、`--since` で指定バージョン以降の構造化変更を列挙、`--coverage` で未構造化の公式ガイドを表示；カバレッジ超過時は終了コード 3。 |
| `compat` | 登録済み seam でプラグイン内の旧 API トークンをスキャンし、検索不可／ランタイム／未台帳化の 3 種類のギャップを別掲。助言モードが既定で、`--strict` 指定時のみ検出で失敗します。 |

### アップストリームロードマップ

`dsh-plugin-dev` は公式プラグイン開発 CLI（計画項目 C12）のアップストリーム候補です。スキャフォールド／チェッカー／ベリファイアが機械層、`SKILL.md` + `guide/` が引き続き認知層を担います。

## 使用例

以下はプラグインの実際のエントリポイントです。インストール後に 1 つ呼び出すだけで試せます。

### 詳細な例

**コマンド**

```sh
dsh-plugin-dev seams L3
```

**出力**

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

### 失敗時の出力

**入力**

```text
node bin/dsh-plugin-dev.js seams no-such-seam-xyz
```

**出力**

```text
no seam or capability matches "no-such-seam-xyz". This is an absence of evidence in the knowledge base, not evidence that the API is absent from your target host — check references/official-docs/ before concluding either way.
```

*Observed from `src/cli/lib/seams.ts:122-130; src/cli/commands/seams.ts:87-92; tests/seams.test.ts:88-90`*

### 短い例

`dsh-plugin-dev check --json` · `dsh-plugin-dev seams L3`

## 設定

スキルバンドル自体は Schemastery の `Config` を公開しません——ナレッジベースをエージェントスキルとして登録するだけで調整キーはなく、`cordis.patch.yml` は自身の行を `insert` するだけです。調整可能な項目はすべて `dsh-plugin-dev` CLI 側にあり、フラグおよび `DSH_PLUGIN_DEV_*` 環境変数から読み込まれます。

| キー | Flag | 環境変数 | デフォルト |
|---|---|---|---|
| `DSH_PLUGIN_DEV_TEMPLATES` | — | `DSH_PLUGIN_DEV_TEMPLATES` | `<package>/templates` |
| `--dsh` | `--dsh` | `DSH_PLUGIN_DEV_DSH` | `dsh` |
| `--pnpm` | `--pnpm` | `DSH_PLUGIN_DEV_PNPM` | `pnpm` |
| `--timeout` | `--timeout` | `DSH_PLUGIN_DEV_TIMEOUT` | `300000` ms |
| `--smoke-timeout` | `--smoke-timeout` | `DSH_PLUGIN_DEV_SMOKE_TIMEOUT` | `120000` ms |

無効化するには：プロファイル patch から該当行を削除するか、`dsh plugin --profile web remove dsh-primer` を実行してください。

<details>
<summary>完全なパッチファイル（cordis.patch.yml、9 行）</summary>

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
<summary>ナレッジベースが古いドキュメントを最新として扱うことはありませんか？</summary>

サイレントに古くなることはありません。公式ドキュメントミラーの元コミット、元タグ、同期時刻、ページ数はすべて `references/official-docs/SNAPSHOT.md` に固定されており、`.github/workflows/docs-drift.yml` が毎週アップストリームの**最新 release タグ**とミラー固定タグ／コミットを比較し、差分があれば変更ファイル一覧付きの issue を起票します。更新作業自体は人が `scripts/sync-official-docs.ps1 -Ref <tag>` を実行して行います。`data/facts.json` が自称数値の単一ソースで、`check:facts` が不一致をブロックします。

</details>

<details>
<summary>プロファイルに導入すると既存設定や他プラグインが書き換わりますか？</summary>

いいえ。バンドルの patch は自身の行（`id: dsh-primer`）を `insert` するだけで、組み込み行の `config` を上書きすることは一切ありません。プラグインは `apply()` 内で `ctx.skills` 経由のスキルを 1 つ登録するのみで、`ctx.effect()` に包まれているため停止やホットリロードで即座に解除されます。ツール・コマンド・クライアント slot・`webServer` プレフィックスは一切登録せず、`agent/pre-step` のような順序依存イベントも購読しません。

</details>

<details>
<summary>ネットワーク通信やモデル呼び出しを行いますか？</summary>

いいえ。実行時は同梱された `guide/` と `references/` を読み取るのみで、ネットワーク通信・書き込み・モデル呼び出しは一切行いません。`package.json#dshWorkshop.permissions` も `filesystem:read` のみを宣言しています。通信が必要になるのは、ご自身で `scripts/download-*.ps1` を実行して `downloads/` に生スナップショットを生成するときだけです。

</details>

<details>
<summary>多言語 README とナレッジベース内の数値はどうやって整合を保っていますか？</summary>

CI で 5 つのゲートが動いています：`check:readmes` が各言語 README の章構造と設定キーを照合、`check:parity` が節ごとのブロック数を比較、`check:facts` が自称数値と `data/facts.json` の一致を検証、`check:guides` がアップグレードガイド一覧とミラーの一致を保証、`check:ps1-bom` が PowerShell スクリプトの UTF-8 BOM 維持を検査します。さらに `scripts/verify-kit.ps1` が重要パスと相対リンクをスキャンします。

</details>

## セキュリティ境界

- **読み取り専用ナレッジベース。** バンドルは自身のファイルのみを読み取り、書き込み・ネットワーク通信・モデル呼び出しを一切行いません。
- **公式ドキュメントは逐語コピー。** `references/official-docs/` は本リポジトリ内で編集せず、問題はアップストリームへ報告し、`scripts/sync-official-docs.ps1` 経由でのみ再同期します。
- **再配布の境界。** 同梱されるサードパーティ製コンテンツは元のアップストリームライセンスを維持します。詳細は [NOTICE.md](NOTICE.md) を参照してください（例：`downloads/` はローカル限定、`awesome-dsh-plugins` は再配布不可）。

## 権限とデータ

- **権限**：`package.json#dshWorkshop.permissions` は `filesystem:read` のみを宣言。プラグインは `apply()` 時にパッケージ内の `SKILL.md` を読み込み、スキル本文内の相対参照はディレクトリ型 `resourceBase` を通じてパッケージ内の `guide/` と `references/` に解決されます。
- **データ**：読み取り専用——ワークスペースやプロファイル外への書き込みは一切なく、テレメトリも PerryLink へのデータ送信もありません。ホスト自身のセッション／ログ保持ポリシーはホスト側で制御されます。

## 既知の制限

- **公式ドキュメントはスナップショットです。** ミラーはリリース・タグに固定されています（現在は `dsh-v0.3.0-rc.4` / `22a53e17`）。アップストリームの新版が出たら `node scripts/sync-official-docs.mjs --ref <tag>`（クロスプラットフォーム）または `pwsh -File scripts/sync-official-docs.ps1 -Ref <tag>`（Windows）で再同期してください。より新しいタグがあるかは `node scripts/check-docs-drift.mjs` で判定できます。鮮度スタンプとコミット ID は `references/official-docs/SNAPSHOT.md` を参照してください。
- **`downloads/` はスクリプト生成でリポジトリ未収録です。** 生スナップショット（コミュニティリポジトリアーカイブ、Discussions、記事）は利用前に `scripts/download-*.ps1` で生成する必要があります。
- **`awesome-dsh-plugins` の内容はローカル限定です。** アップストリームが内部利用制限を明記しているため、本リポジトリには同梱・再配布しません。

## 他の DSH プラグインとの相互運用性

本プラグインは他のプラグインに**干渉しません**：

- **唯一の依存先は `skills` サービス。** `ctx.skills` 経由でスキルを 1 つ登録するだけで、ホスト実装を import せず、サービスキーも提供しません。
- **ツール／コマンドの衝突なし。** ツールもコマンドも登録しないため、名前空間を占有しません。
- **slot および HTTP ルートの衝突なし。** クライアント slot key も `webServer` プレフィックスも登録しません。
- **patch レイヤーの衝突なし。** バンドル patch は自身の行を `insert` するのみで、組み込み行の `config` を上書きしません。
- **共有イベントの購読なし。** 順序依存イベントを購読しないため、waterfall チェーンを短絡させることがありません。
- **登録は effect として管理。** `ctx.effect(() => ctx.skills.register(...))` により、停止やホットリロード時に自動で取り消されます。

## 互換性

| 項目 | 状態 |
|---|---|
| Harness | `engines.dsh` = `>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`。現在のホスト系統：npm `latest` = `0.3.0-rc.4`、`next` = `0.3.0-rc.4`、`alpha` = `0.3.0-alpha.1`、最新タグ = `dsh-v0.3.0-rc.4`。**安定版は存在しません**——55 件の npm バージョンと 50 件の GitHub Release はすべて prerelease です。公式ドキュメントミラーはリリース・タグ `dsh-v0.3.0-rc.4`（`22a53e17…`、2026-12-18 同期、1047 件の md / 521 組の中英ペア）に固定。 |
| Node | `^24.22.3 || >=26.13.1` |
| プラットフォーム | DSH が動作する任意の環境（純 ESM バンドル；ネイティブコードなし、通信なし） |
| モデル | 任意（モデルを呼び出さない：スキル本文はホストがコンテキストに注入） |

## 公開チャネル

すべてのチャネルは本リポジトリまたは npm から解決されるため、**タグを 1 つプッシュするだけで全チャネルに反映されます**：

| チャネル | 真実のソース | 更新方法 |
|---|---|---|
| npm（`dsh-primer`） | 本リポジトリの `package.json` | `v*` タグで `.github/workflows/release.yml` が起動：`verify-kit` ゲート → CHANGELOG の該当バージョン節検証 → `npm publish --provenance`（既存バージョンはスキップ） |
| GitHub Release | 同一タグ | 同じ workflow が冪等に作成 |
| バッジ（npm バージョン、dshfind、OpenSSF、DSH Market） | リアルタイム照会 | リリース作業不要——描画のたびに npm/registry を参照 |
| DSH Desktop Market / dsh1024 | npm | マーケットプレイスは npm パッケージをそのまま導入するため、公開と同時にインストール可能（バージョンごとの個別申請不要） |

## エコシステムと品質

- [npm パッケージページ](https://www.npmjs.com/package/dsh-primer)（公開バージョンとダウンロード数）
- [dshfind プラグインページ](https://dshfind.com/plugins/PerryLink/dsh-primer)（インストール数とランキング）
- [OpenSSF Scorecard レポート](https://securityscorecards.dev/viewer/?uri=github.com/PerryLink/dsh-primer)（[.github/workflows/scorecard.yml](.github/workflows/scorecard.yml) により運用）
- [dsh-plugin-doctor 検証レポート](https://github.com/PerryLink/dsh-plugin-doctor#verified-徽章)（ファミリーチェックリストと本リポジトリ 16 項目の対照は [guide/family-toolchain.md](guide/family-toolchain.md) を参照）
- [DSH Market](https://dsh.market/)（掲載済み）
- **1024 ストア経路**：先に `npm i -g dsh1024`、続いて `dsh1024 plugin --profile web add dsh-primer`（[deepseek1024.com](https://deepseek1024.com) のインストールランキングに集計）
- [ドキュメントサイト](https://perrylink.github.io/dsh-primer/)：各章が独立ページになっており、機械可読な [llms.txt](https://perrylink.github.io/dsh-primer/llms.txt) も提供

## ナレッジベースを最新に保つ

```sh
pwsh -File scripts/sync-official-docs.ps1                     # ローカル checkout から逐語ドキュメントコピーを取得
pwsh -File scripts/download-sources.ps1                       # 公式サイト／ドキュメント、Cordis、論文
pwsh -File scripts/download-community-repos.ps1               # コミュニティリポジトリ（codeload tarballs）
pwsh -File scripts/download-community-articles.ps1            # zh/en/HN コミュニティ記事
pwsh -File scripts/archive-discussions.ps1                    # 公式 Discussions（$env:GH_TOKEN が必要）
pwsh -File scripts/gen-topic-snapshot.ps1 -OutDir <dir>       # dsh-plugin トピック全数調査
pwsh -File scripts/verify-kit.ps1 -Checkout <checkout>        # 重要パス + リンクスキャン + ドキュメントドリフト
```

## 開発

スキルバンドル（`index.js`）は純 ESM でビルド工程不要。`dsh-plugin-dev` CLI は TypeScript 製で tsdown によりビルドします。ゲート：

```sh
pnpm install --frozen-lockfile
pnpm run typecheck && pnpm run typecheck:ci
pnpm test
pnpm run build
pnpm run verify:artifacts        # 自己検査 + seam カバレッジ + llms 再現性 + スキャフォールドスモーク（オフライン）
pnpm run verify:self-contained   # パック + クリーンプロファイルでの導入／起動／削除スモーク
pnpm run check:readmes           # 多言語 README の章構造と設定キーの一致検証
pnpm run check:guides            # アップグレードガイド一覧とミラーの一致検証
pnpm run check:parity            # 多言語 README の節ごとブロック数一致検証
pnpm run check:facts             # 自称数値と data/facts.json の一致検証
pnpm run build:llms             # 25 ソースから llms-full.txt を再生成
pnpm run check:llms             # llms-full.txt の再現性検証
pnpm run check:ps1-bom           # PowerShell スクリプトの UTF-8 BOM 維持検証
pnpm pack
pwsh -File scripts/verify-kit.ps1   # 重要パス + リンクスキャン（-Checkout <checkout> 追加でドキュメントドリフト検証）
```

図版は [`scripts/gen-readme-assets.py`](scripts/gen-readme-assets.py) によりプログラム生成され（Pillow で hero と端末デモ GIF を描画、手書き SVG で構成図を生成）、`docs/assets/dsh-primer-hero-{zh,en}-{light,dark}.webp`、`docs/assets/dsh-primer-flow-v5-{light,dark}.svg`、`docs/assets/dsh-primer-demo.gif` を冪等に上書きします。

Topics：`dsh`, `deepseek-harness`, `dsh-plugin`, `cordis`, `agent-skill`, `plugin-development`, `knowledge-base`, `cli`, `scaffold`, `checker`

## ファミリーと謝辞

本プロジェクトは [PerryLink](https://github.com/PerryLink) が保守する DeepSeek Harness プラグインファミリーの一員です（すべて Apache-2.0）。役に立ったら **star を付けてください**——機能が解放されるわけではありませんが、次の人が見つけやすくなります。

- [@PerryLink](https://github.com/PerryLink) —— 作成者・メンテナー：ナレッジベース執筆、インストール可能バンドル化、エコシステム登録およびコミュニティエンジニアリング。
- [@Yisa-yi](https://github.com/Yisa-yi) —— **プロダクトマネージャー**。設計全工程に参画：「インストール可能バンドル + オンデマンド登録エージェントスキル」という提供形態、全 10 章の開発ガイド情報設計、「すべての事実に出典リンクを付ける」規律、認知層（`SKILL.md` + `guide/`）と機械層（`dsh-plugin-dev new / check / verify / seams / compat`）の分離設計、さらに `guide/unfixed-issues.md` の根拠基準と `guide/when-to-retire-a-plugin.md` の凍結／退役基準を策定。
- 日常の保守作業は DeepSeek Harness エージェントの補助を受けています（GitHub アカウントを持たないため、透明性確保としてここに記載し、コントリビューターとは区別しています）。

<details>
<summary>すべてのプラグインを展開</summary>

| プラグイン | 状態 |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 凍結済み — リポジトリ README を参照 |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 退役済み — リポジトリ README を参照 |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 凍結済み — リポジトリ README を参照 |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 凍結済み — リポジトリ README を参照 |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 凍結済み — リポジトリ README を参照 |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 凍結済み — リポジトリ README を参照 |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 凍結済み — リポジトリ README を参照 |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 凍結済み — リポジトリ README を参照 |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 凍結済み — リポジトリ README を参照 |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 凍結済み — リポジトリ README を参照 |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 凍結済み — リポジトリ README を参照 |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 凍結済み — リポジトリ README を参照 |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 退役済み — リポジトリ README を参照 |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 退役済み — リポジトリ README を参照 |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>

## License

[LICENSE](LICENSE)（Apache License 2.0）© 2026 dsh-primer contributors —— 独自テキスト（`SKILL.md`、`guide/`、`references/`、`scripts/`、本 README）は Apache-2.0 に従い、同梱されるサードパーティ製コンテンツは [NOTICE.md](NOTICE.md) を参照してください。

<p align="center"><sub>Apache-2.0 · コミュニティ製プラグインであり、DeepSeek とは無関係です。</sub></p>

## ツールチェーンとアップストリーム（事実、2026-12）

- 本リポジトリはバージョンアーカイブ・クロスバージョン移行・公式ドキュメントミラー（`seams` / `compat`）に特化しています。日常のプラグイン検査・ガイド・ジェネレーターはそれぞれ `dsh-standards`、`dsh-plugin-guide`、`dsh-plugin-start` にあります。
- アップストリーム：`dsh-plugin-hub` `main` にバージョン認識型 npm メタデータ検証がマージされました（[`4f3a560`](https://github.com/dshplugin/dsh-plugin-hub/commit/4f3a560)、2026-11-09）。対象はインストール側の npm メタデータに限られ、ENTRY の実行や推奨・保証を意味しません。
