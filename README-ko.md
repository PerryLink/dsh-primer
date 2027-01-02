<div align="center">

![dsh-primer 히어로 이미지](docs/assets/dsh-primer-hero-en-light.webp)

# dsh-primer

현재 버전 `0.6.4`.

**코드를 쓰기 전에 먼저 대상 버전을 확인하세요 — 오래된 API 기억이 아니라 대상 호스트 라인에 맞춰 에이전트가 플러그인을 작성하게 합니다.**

DeepSeek Harness 플러그인 개발 지식 베이스: 공식 문서 원문 미러, 버전 호환성 매트릭스, 마이그레이션 seam 및 실전 함정을 온디맨드 에이전트 스킬로 패키징하고, `dsh-plugin-dev new / check / verify / seams / compat` 스캐폴드 및 검사 CLI를 함께 제공합니다.

최근 검증: DeepSeek Harness `dsh-v0.4.1-alpha.1`(2026-12-29, 기본 PTC `run_code` Agent Mode, 내장 Creator `cordis` preset 제거, 내장 `@deepseek-ai/cordis@4.3.0`; 오프라인 공식 문서 미러 스냅샷 `dsh-v0.3.0-rc.4`).

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

```sh
dsh plugin --profile <name> add dsh-primer
```

</div>

<sub>커뮤니티 플러그인이며 DeepSeek 공식 제품이 아닙니다.</sub>

## 개요

![dsh-primer 터미널 출력 예시 렌더링](docs/assets/dsh-primer-demo.gif)

*예시 애니메이션(Illustrative mockup): 실제 명령 출력을 렌더링한 프레임이며 실환경 캡처가 아닙니다.*

`dsh-primer`는 DSH 플러그인 개발에 필요한 지식을 설치 가능한 번들로 묶었습니다. 지식 베이스는 `dsh-primer` 에이전트 스킬로 등록되어 세션 목록에 최소 메타데이터만 상주하며 필요 시 워크플로·공식 문서·커뮤니티 분석을 로드합니다. 또한 런타임 의존성이 없는 `dsh-plugin-dev` CLI가 `new / check / verify / seams / compat` 다섯 가지 하위 명령을 제공합니다.

커뮤니티가 유지 관리하며 DeepSeek 공식 제품이 아닙니다. DeepSeek Harness는 개발자 프리뷰 단계로 호환성 깨짐 변경이 잦으므로 최종 기준은 `references/official-docs/`의 공식 문서를 따릅니다.

공식 문서만 읽으면 부족한 이유는 DSH가 1.7–2.8일 간격으로 프리릴리스를 배포하며 호환성 단층을 동반하기 때문입니다. 이 플러그인은 가장 시간이 많이 드는 세 가지 공백을 메웁니다.

| 공백 | 이 플러그인이 보완하는 내용 |
|---|---|
| **"지금 어느 버전을 대상으로 개발 중인가?"** | [버전 매트릭스](guide/version-matrix.md) + [전 버전 진화 교훈](guide/version-lessons.md): 여러 "최신" 태그의 차이, 서브패키지 `latest` 동결 함정, 6세대 호환성 단층, `engines.dsh` 범위 선택법. **안정판은 존재하지 않습니다.** |
| **"이번 버전에서 무엇이 깨졌는가?"** | [migration-0.2.md](guide/migration-0.2.md)(0.1.6 → 0.2.2-rc.3), [migration-0.3.md](guide/migration-0.3.md)(0.2.2-rc.3 → 0.3.0-rc.4 U/P 통로), [migration-0.4.md](guide/migration-0.4.md)(0.3.0-rc.5 → `0.4.0-rc.1` / `0.4.1-alpha.1`, PTC 기본 Agent Mode, `presets/cordis.patch.yml` 제거, `FiberError`, `createMode`, Cordis 4.3.0, Node `^24.22.3 \|\| >=26.13.1`). |
| **"내 플러그인이 정말 규격에 맞는가?"** | [제로 의존성 CLI](SKILL.md)(내장 `dsh-plugin-dev new / check / verify / seams / compat`) + [공식 문서 원문 오프라인 미러](references/official-docs/)로 추측 대신 정확한 페이지를 인용합니다. |

![dsh-primer 이중 채널 구조도](docs/assets/dsh-primer-flow-v5-light.svg)

## 3단계 시작

1. **설치**(택 1):

   ```sh
   # npm 채널(권장)
   dsh plugin --profile web add dsh-primer
   # git 채널(최신 main): dist/ 미포함으로 prepare 빌드 허용 필요
   dsh plugin --profile web add github:PerryLink/dsh-primer#<sha>
   # tarball 채널: pnpm pack 후 설치
   dsh plugin --profile web add ./dsh-primer-<version>.tgz
   ```

2. **재시작 후 마운트 확인**:

   ```sh
   dsh --profile web --dump-config | grep -A3 'id: dsh-primer'
   ```

   ```text
   - id: dsh-primer
     name: dsh-primer
   ```

   세션 스킬 목록에 `dsh-primer`가 표시되며 본문은 `SKILL.md`, 상대 경로 참조는 디렉터리형 `resourceBase`를 통해 `guide/`와 `references/`로 해석됩니다.

3. **60초 자체 검증**(또는 에이전트에게 `dsh-primer` 스킬로 플러그인 작성 요청):

   ```sh
   npx dsh-primer new hello-plugin                  # TS 플러그인 저장소 스캐폴드
   cd hello-plugin && npx dsh-primer check --json   # 16개 정적 검사
   npx dsh-primer verify                            # 패키징 + 클린 프로필 스모크 테스트
   ```

**제거**: `dsh plugin --profile web remove dsh-primer`. 스킬 등록은 Cordis effect이므로 제거 시 잔여물 없이 철회됩니다.

> 처음 설치할 때는 npm 채널을 사용하세요. git 채널은 `dist/`가 포함되지 않아 `prepare` 빌드를 위해 `allowBuilds` 설정이 필요합니다.

<details>
<summary>DSH Desktop 마켓에서 설치</summary>

DSH Desktop 내장 마켓의 PerryLink 카탈로그 소스를 추가하거나, 1024 채널(`npm i -g dsh1024` 후 `dsh1024 plugin --profile web add dsh-primer`)로 설치할 수 있습니다.

</details>

## 핵심 기능

`dsh-primer`는 DSH 플러그인 개발 지식 베이스와 CLI 도구 체인을 하나의 설치 가능한 번들로 제공합니다. 지식 베이스는 `dsh-primer` 에이전트 스킬로 온디맨드 로드되며, `dsh-plugin-dev` CLI는 다섯 가지 기계적 하위 명령(`new / check / verify / seams / compat`)을 제공합니다.

- **플러그인 계약과 금지선** —— effect/disposer, waterfall `next()` 필수 호출, 호스트 세션 이벤트, 모델 가시성 ⟺ 기록 원칙, Schemastery 설정, UI 및 성능 규칙.
- **공식 문서 원문 미러** —— `references/official-docs/`: 공식 저장소 영/중 문서 원문 사본(문서 사이트에 노출되지 않는 페이지 포함).
- **버전 호환 매트릭스와 전 버전 교훈** —— [guide/version-matrix.md](guide/version-matrix.md) 및 [guide/version-lessons.md](guide/version-lessons.md): 0.0.1 → 0.4.0-rc.1 6세대 단층, `engines.dsh` 범위 작성법, 세션 포맷 V0→V4 계보.
- **세대별 마이그레이션 가이드** —— [guide/migration-0.2.md](guide/migration-0.2.md), [guide/migration-0.3.md](guide/migration-0.3.md), [guide/migration-0.4.md](guide/migration-0.4.md).
- **Cordis 입문, 커널 버전 및 공식 스킬 원문** —— DSH 내장 `@deepseek-ai/cordis@4.3.0`(공용 npm `cordis` 사용 금지), [references/official-plugin-dev-skill.md](references/official-plugin-dev-skill.md) 및 [guide/cordis-in-dsh.md](guide/cordis-in-dsh.md).
- **출처 검증 버그 색인** —— [guide/unfixed-issues.md](guide/unfixed-issues.md): `path:line`, 우회법, 수정 커밋과 설계 의도 대비표 포함.
- **30+ 실전 함정 모음** —— 근본 원인과 해결책(cordis 이중 인스턴스, tsconfig, 멀티프레임 zstd 세션, Windows junction 등).
- **커뮤니티 심층 분석** —— 114개 커뮤니티 저장소 아카이브(15개 심층 분석)와 출처 색인.
- **CLI 도구 체인** —— `dsh-plugin-dev new / check / verify / seams / compat`: 스캐폴드, 정적 검사, 패키징 검증, seam 조회 및 제거 API 스캔.
- **패밀리 도구 라우팅과 미러 범위 결정** —— [guide/family-toolchain.md](guide/family-toolchain.md) 및 [references/mirror-scope-decision.md](references/mirror-scope-decision.md).
- **채택 등급 모델(비공식)** —— [guide/standards.md](guide/standards.md): DSH-ENTRY / DSH-FLOW / DSH-BOOST 3계층 및 증거 상태 표.

### 인터페이스 표면

| 표면 | 유형 | 설명 |
|---|---|---|
| `dsh-primer` | skill | `ctx.skills`로 등록; `SKILL.md` + `./guide/` + `./references/` 온디맨드 로드 |
| `dsh-plugin-dev` | bin (CLI) | `new` / `check` / `verify` / `seams` / `compat` 하위 명령 |

## 지식 베이스 지도

| 경로 | 내용 |
|---|---|
| `SKILL.md` | `dsh-primer` 에이전트 스킬: 핵심 규칙 및 작업 유형별 워크플로 |
| `package.json` · `cordis.patch.yml` · `index.js` · `locale/` · `icon.svg` | 설치 가능한 DSH 번들 메타데이터, 패치 및 진입점 |
| `guide/plugin-dev-guide.md` | 전체 개발 가이드(10개 장) |
| `guide/version-matrix.md` | 버전 호환성 매트릭스 및 L/K·U/P 통로 정리 |
| `guide/migration-0.2.md` | 0.2 세대 호환성 깨짐 마이그레이션 가이드 |
| `guide/migration-0.3.md` · `guide/cordis-in-dsh.md` · `guide/surface-atlas.md` | 0.3.0 U/P 마이그레이션, Cordis 커널 사실 및 확장면 지도 |
| `guide/unfixed-issues.md` | 출처 검증 버그 색인 및 수정 목록 |
| `guide/quick-reference.md` | 한 페이지 빠른 참조표(5개 언어) |
| `guide/links.md` | 공식·커뮤니티 개발 문서 색인 |
| `guide/when-to-retire-a-plugin.md` | 플러그인 은퇴 및 동결 기준(중/영) |
| `guide/choosing-a-plugin.md` | 기능별 플러그인 선택 가이드(중/영) |
| `guide/family-toolchain.md` | 패밀리 도구 라우팅 및 16개 검사 대조표 |
| `guide/standards.md` | 비공식 채택 등급 모델(DSH-ENTRY/FLOW/BOOST) |
| `references/official-docs/` | 공식 저장소 문서 원문 사본(기준점은 `SNAPSHOT.md`) |
| `references/official-plugin-dev-skill.md` | 공식 내장 스킬 원문 위치 및 차이 설명 |
| `references/mirror-scope-decision.md` | 미러 범위 유지 결정 기록 |
| `references/*.md` | 조사 보고서 및 114개 커뮤니티 저장소 아카이브 |
| `scripts/` | 멱등 동기화·무결성 검사·이미지 생성 스크립트 |
| `bin/` · `src/cli/` · `dist/` | `dsh-plugin-dev` CLI(TypeScript, tsdown 번들) |
| `templates/` | TS + JS 스캐폴드 템플릿 및 다국어 README |
| `downloads/` | 로컬 스크립트로 생성되는 원시 스냅샷(저장소 미포함) |
| `data/` | `facts.json`, `seams/index.json`, `upgrade-guides.json`, `standards.json` |

## CLI 도구 체인

번들에는 런타임 의존성이 없는 `dsh-plugin-dev` CLI가 포함됩니다. 각 검사 항목은 해당 스킬 장을 참조합니다.

```sh
dsh-plugin-dev new <name> [--lang ts|js] [--dir <path>] [--force] [--git]
dsh-plugin-dev check [--cwd <dir>] [--json] [--strict]
dsh-plugin-dev verify [--cwd <dir>] [--dsh <bin>] [--pnpm <bin>]
dsh-plugin-dev seams <query> | --since <version> | --coverage
dsh-plugin-dev compat [--cwd <dir>] [--target <version>] [--json] [--strict]
```

| 하위 명령 | 역할 |
|---|---|
| `new <name>` | TS 또는 JS 플러그인 저장소 스캐폴드 생성(비어 있지 않은 디렉터리는 `--force` 없이 덮어쓰지 않음). |
| `check` | `cordis.patch.yml`, `package.json`, 다국어 README 정합성 및 금지선 정적 검사(CI용 JSON 출력). |
| `verify` | `pnpm pack` 후 임시 `DSH_HOME` 프로필에서 설치/기동/제거 스모크 테스트 실행. |
| `seams` | seam 색인 조회(`--since`, `--coverage` 지원). |
| `compat` | 대상 버전 기준으로 구 API 토큰을 스캔(`--strict` 지정 시 실패 종료). |

### 업스트림 로드맵

`dsh-plugin-dev`는 공식 플러그인 개발 CLI(계획 항목 C12)의 업스트림 후보이며, `SKILL.md` + `guide/`는 인지 계층으로 유지됩니다.

## 예시

설치 후 바로 실행할 수 있는 실제 진입점 예시입니다.

### 상세 예시

**명령**

```sh
dsh-plugin-dev seams L3
```

**출력**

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

### 실패 분기

**입력**

```text
node bin/dsh-plugin-dev.js seams no-such-seam-xyz
```

**출력**

```text
no seam or capability matches "no-such-seam-xyz". This is an absence of evidence in the knowledge base, not evidence that the API is absent from your target host — check references/official-docs/ before concluding either way.
```

*Observed from `src/cli/lib/seams.ts:122-130; src/cli/commands/seams.ts:87-92; tests/seams.test.ts:88-90`*

### 간단한 예시

`dsh-plugin-dev check --json` · `dsh-plugin-dev seams L3`

## 설정

스킬 번들은 Schemastery `Config`를 노출하지 않으며 `cordis.patch.yml`은 자신의 행만 `insert`합니다. 조정 가능한 항목은 모두 `dsh-plugin-dev` CLI 플래그와 `DSH_PLUGIN_DEV_*` 환경 변수로 제공됩니다.

| 키 | Flag | 환경 변수 | 기본값 |
|---|---|---|---|
| `DSH_PLUGIN_DEV_TEMPLATES` | — | `DSH_PLUGIN_DEV_TEMPLATES` | `<package>/templates` |
| `--dsh` | `--dsh` | `DSH_PLUGIN_DEV_DSH` | `dsh` |
| `--pnpm` | `--pnpm` | `DSH_PLUGIN_DEV_PNPM` | `pnpm` |
| `--timeout` | `--timeout` | `DSH_PLUGIN_DEV_TIMEOUT` | `300000` ms |
| `--smoke-timeout` | `--smoke-timeout` | `DSH_PLUGIN_DEV_SMOKE_TIMEOUT` | `120000` ms |

비활성화하려면 프로필 패치에서 해당 행을 제거하거나 `dsh plugin --profile web remove dsh-primer`를 실행하세요.

<details>
<summary>전체 패치 파일(cordis.patch.yml, 9줄)</summary>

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
<summary>지식 베이스가 오래된 문서를 최신처럼 취급하나요?</summary>

아니요. 공식 문서 미러의 커밋·태그·동기화 시각은 `references/official-docs/SNAPSHOT.md`에 고정되며 주간 드리프트 검사와 `check:facts`가 `data/facts.json`과의 불일치를 차단합니다.

</details>

<details>
<summary>프로필에 설치하면 기존 설정이나 다른 플러그인을 바꾸나요?</summary>

아니요. `id: dsh-primer` 행만 삽입하고 `ctx.effect()` 안에서 스킬 하나만 등록하므로 제거·핫리로딩 시 깔끔히 철회됩니다.

</details>

<details>
<summary>네트워크 통신이나 모델 호출을 수행하나요?</summary>

아니요. 런타임에는 번들 내 `guide/`와 `references/`만 읽기 전용으로 접근하며 `filesystem:read` 권한만 선언합니다.

</details>

<details>
<summary>다국어 README와 지식 베이스 숫자의 정합성은 어떻게 유지하나요?</summary>

CI에서 `check:readmes`, `check:parity`, `check:facts`, `check:guides`, `check:ps1-bom` 게이트를 실행하여 구조와 수치를 자동 검증합니다.

</details>

## 보안 경계

- **읽기 전용 지식 베이스.** 번들은 자체 파일만 읽으며 쓰기·네트워크·모델 호출을 수행하지 않습니다.
- **공식 문서는 원문 그대로 유지.** `references/official-docs/`는 직접 편집하지 않고 동기화 스크립트로만 갱신합니다.
- **배포 경계.** 포함된 서드파티 자료의 라이선스는 [NOTICE.md](NOTICE.md)를 따릅니다.

## 권한 및 데이터

- **권한**: `package.json#dshWorkshop.permissions`는 `filesystem:read`만 선언하며 패키지 내부 `SKILL.md`, `guide/`, `references/`만 읽습니다.
- **데이터**: 완전 읽기 전용이며 텔레메트리나 외부 전송이 전혀 없습니다.

## 알려진 제한

- **공식 문서는 스냅샷입니다.** 현재 미러는 `dsh-v0.3.0-rc.4`(`22a53e17`)에 고정되어 있으며 `scripts/sync-official-docs.mjs`로 재동기화합니다.
- **`downloads/`는 스크립트 생성물입니다.** 원시 스냅샷은 저장소에 커밋되지 않습니다.
- **`awesome-dsh-plugins` 자료는 로컬 전용입니다.** 업스트림 제약에 따라 재배포하지 않습니다.

## 다른 DSH 플러그인과의 상호운용성

이 플러그인은 다른 플러그인과 **충돌하지 않습니다**:

- **유일한 의존성은 `skills` 서비스입니다.** `ctx.skills`에 스킬 하나만 등록합니다.
- **도구/명령 충돌 없음.** 에이전트 도구나 명령을 등록하지 않습니다.
- **slot 및 HTTP 라우트 충돌 없음.** 클라이언트 slot이나 `webServer` 프리픽스를 점유하지 않습니다.
- **패치 계층 충돌 없음.** 자기 행만 `insert`하며 내장 행을 덮어쓰지 않습니다.
- **공유 이벤트 리스너 없음.** waterfall 순서를 방해하지 않습니다.
- **Cordis effect 기반 등록.** 중지 또는 핫리로딩 시 즉시 해제됩니다.

## 호환성

| 항목 | 상태 |
|---|---|
| Harness | `engines.dsh` = `>=0.3.0-rc.4 <0.5.0-0 \|\| >=0.4.0-alpha.1 <0.5.0-0`. 공식 문서 미러 기준 태그 `dsh-v0.3.0-rc.4`(2026-12-18 동기화, 1047편 md / 521쌍 중영). |
| Node | `^24.22.3 \|\| >=26.13.1` |
| 플랫폼 | DSH가 동작하는 모든 환경(순수 ESM 번들, 네이티브 코드/네트워크 없음) |
| 모델 | 제한 없음(모델을 직접 호출하지 않고 호스트가 스킬 본문을 주입) |

## 배포 채널

모든 채널이 본 저장소 또는 npm을 기준으로 해석됩니다:

| 채널 | 기준 소스 | 갱신 방식 |
|---|---|---|
| npm (`dsh-primer`) | `package.json` | `v*` 태그 시 릴리스 워크플로가 게이트 통과 후 `npm publish --provenance` 실행 |
| GitHub Release | 동일 태그 | 동일 워크플로에서 멱등 생성 |
| 배지(npm, dshfind, OpenSSF, DSH Market) | 실시간 조회 | 별도 배포 불필요 |
| DSH Desktop Market / dsh1024 | npm | npm 배포 즉시 설치 가능 |

## 생태계 및 품질

- npm 패키지 `dsh-primer`(배포 버전 및 다운로드)
- dshfind 플러그인 페이지(설치 통계)
- OpenSSF Scorecard 리포트([.github/workflows/scorecard.yml](.github/workflows/scorecard.yml))
- `dsh-plugin-doctor` 검증 리포트 및 [guide/family-toolchain.md](guide/family-toolchain.md) 교차 대조표
- DSH Market 등재
- **1024 스토어 채널**: `npm i -g dsh1024` 후 `dsh1024 plugin --profile web add dsh-primer`
- 문서 사이트 및 기계 판독용 `llms.txt`

## 지식 베이스 최신 유지

```sh
pwsh -File scripts/sync-official-docs.ps1
pwsh -File scripts/download-sources.ps1
pwsh -File scripts/download-community-repos.ps1
pwsh -File scripts/download-community-articles.ps1
pwsh -File scripts/archive-discussions.ps1
pwsh -File scripts/gen-topic-snapshot.ps1 -OutDir <dir>
pwsh -File scripts/verify-kit.ps1 -Checkout <checkout>
```

## 개발

스킬 번들(`index.js`)은 빌드 없는 순수 ESM이며 `dsh-plugin-dev` CLI는 TypeScript(tsdown)로 빌드합니다:

```sh
pnpm install --frozen-lockfile
pnpm run typecheck && pnpm run typecheck:ci
pnpm test
pnpm run build
pnpm run verify:artifacts
pnpm run verify:self-contained
pnpm run check:readmes
pnpm run check:guides
pnpm run check:parity
pnpm run check:facts
pnpm run build:llms
pnpm run check:llms
pnpm run check:ps1-bom
pnpm pack
pwsh -File scripts/verify-kit.ps1
```

배너 및 도식은 [`scripts/gen-readme-assets.py`](scripts/gen-readme-assets.py)로 재현 가능하게 생성됩니다.

Topics: `dsh`, `deepseek-harness`, `dsh-plugin`, `cordis`, `agent-skill`, `plugin-development`, `knowledge-base`, `cli`, `scaffold`, `checker`

## 제품군 및 감사의 말

이 프로젝트는 PerryLink가 유지 관리하는 DeepSeek Harness 플러그인 제품군(Apache-2.0)의 구성원입니다.

- `@PerryLink` —— 생성자 및 유지 관리자: 지식 베이스, 설치형 번들, 생태계 통합.
- `@Yisa-yi` —— **제품 관리자**: 번들+온디맨드 스킬 아키텍처, 10장 개발 가이드 정보 구조 및 인지/기계 계층 분리 설계.
- 일상 유지 관리는 DeepSeek Harness 에이전트의 보조를 받습니다.

<details>
<summary>전체 플러그인 목록 펼치기</summary>

| 플러그인 | 상태 |
|---|---|
| **dsh-aqua-input-check** |  |
| **dsh-archive-check** |  |
| **dsh-auto-review** |  |
| **dsh-autotier** | 🧊 동결 — 저장소 README 참고 |
| **dsh-background-agents** | 🚫 은퇴 — 저장소 README 참고 |
| **dsh-bid-ca-precheck** |  |
| **dsh-bid-qual-check** |  |
| **dsh-budget** | 🧊 동결 — 저장소 README 참고 |
| **dsh-cert-mcp** | 🧊 동결 — 저장소 README 참고 |
| **dsh-check-pack** |  |
| **dsh-checkpoint-rewind** |  |
| **dsh-claude-move** | 🧊 동결 — 저장소 README 참고 |
| **dsh-click** |  |
| **dsh-clinic** |  |
| **dsh-codemod** |  |
| **dsh-community-bench** | 🧊 동결 — 저장소 README 참고 |
| **dsh-composer-history** |  |
| **dsh-contract-stance** |  |
| **dsh-customs-doc-check** |  |
| **dsh-data-quality** | 🧊 동결 — 저장소 README 참고 |
| **dsh-defend** | 🧊 동결 — 저장소 README 참고 |
| **dsh-demurrage-ledger** |  |
| **dsh-dida** |  |
| **dsh-doublecheck** |  |
| **dsh-draw** | 🧊 동결 — 저장소 README 참고 |
| **dsh-drill-script-check** |  |
| **dsh-eia-guide-check** |  |
| **dsh-emergency-plan** |  |
| **dsh-essay-rubric-check** |  |
| **dsh-evidence-check** |  |
| **dsh-export-ctl-check** |  |
| **dsh-fast** |  |
| **dsh-fmea-table-check** |  |
| **dsh-forecast-penalty** |  |
| **dsh-fund-research** |  |
| **dsh-github-bot** |  |
| **dsh-gongwen-flow-check** |  |
| **dsh-gongwen-word-check** |  |
| **dsh-guard-plan-qc** |  |
| **dsh-hazchem-check** |  |
| **dsh-hazplan-check** |  |
| **dsh-hidden-risk-map** |  |
| **dsh-hs-classify** |  |
| **dsh-icd-rule-check** |  |
| **dsh-industry-research** |  |
| **dsh-lawcite-adapter** |  |
| **dsh-laya** |  |
| **dsh-lc-doc-check** |  |
| **dsh-learning-gap-check** |  |
| **dsh-library** |  |
| **dsh-local-ai** |  |
| **dsh-lsp-actions** |  |
| **dsh-mask** |  |
| **dsh-mcp-panel** |  |
| **dsh-medrec-qc** |  |
| **dsh-memento** | 🧊 동결 — 저장소 README 참고 |
| **dsh-nsfc-form-check** |  |
| **dsh-nurse-record-check** |  |
| **dsh-observe** |  |
| **dsh-origin-rvc-check** |  |
| **dsh-ota-review-check** |  |
| **dsh-output-styles** |  |
| **dsh-paper-doc-adapter** |  |
| **dsh-param-repair** |  |
| **dsh-permission-rules** |  |
| **dsh-permit-report-check** |  |
| **dsh-phocinae** |  |
| **dsh-phone-inbox** |  |
| **dsh-pipeline-check** |  |
| **dsh-pleading-draft** |  |
| **dsh-policy-brief-draft** |  |
| **dsh-power-loss-split** |  |
| **dsh-power-ticket-check** |  |
| **dsh-ppap-check** |  |
| **dsh-primer** |  |
| **dsh-protest-deadline** |  |
| **dsh-railway-window** |  |
| **dsh-reach** | 🧊 동결 — 저장소 README 참고 |
| **dsh-repair-order-qc** |  |
| **dsh-research-report** |  |
| **dsh-review-reply-check** |  |
| **dsh-rulefile-check** |  |
| **dsh-safety-brief-check** |  |
| **dsh-scaffold** |  |
| **dsh-score** | 🧊 동결 — 저장소 README 참고 |
| **dsh-security-pack** |  |
| **dsh-session-pin** | 🚫 은퇴 — 저장소 README 참고 |
| **dsh-session-sync** |  |
| **dsh-site-log-check** |  |
| **dsh-soe-decision-check** |  |
| **dsh-soilwater-check** |  |
| **dsh-sop-sync-check** |  |
| **dsh-spc-gbt-adapter** |  |
| **dsh-talk** |  |
| **dsh-team-rooms** | 🚫 은퇴 — 저장소 README 참고 |
| **dsh-tender-extract** |  |
| **dsh-tender-matrix** |  |
| **dsh-test-drive** |  |
| **dsh-warranty-calc** |  |

</details>

## 라이선스

[LICENSE](LICENSE) (Apache License 2.0) © 2026 dsh-primer contributors — 자체 문서(`SKILL.md`, `guide/`, `references/`, `scripts/`, README)는 Apache-2.0, 포함된 서드파티 자료는 [NOTICE.md](NOTICE.md)를 따릅니다.

<p align="center"><sub>Apache-2.0 · 커뮤니티 플러그인, DeepSeek 공식 제품 아님.</sub></p>

## 도구 체인 및 업스트림 (사실, 2026-12)

- 본 저장소는 버전 아카이브, 크로스 버전 마이그레이션 및 공식 문서 미러(`seams` / `compat`)에 집중하며 일상 검사·가이드·스캐폴드는 `dsh-standards`, `dsh-plugin-guide`, `dsh-plugin-start`가 담당합니다.
- 업스트림 `dsh-plugin-hub` main에 버전 인식 npm 메타데이터 검증(`4f3a560`, 2026-11-09)이 병합되었습니다. 범위는 설치 측 메타데이터에 한정되며 ENTRY 실행이나 공식 보증을 의미하지 않습니다.
