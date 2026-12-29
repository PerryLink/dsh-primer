<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-hero-en-light.webp" width="100%" alt="dsh-primer: сначала уточните версию, затем пишите плагин — база знаний загружается по требованию как агентский навык (в каталоге сессии постоянно только name + description, при активации читается SKILL.md, при ссылке подгружаются guide/ и references/); в комплекте CLI dsh-plugin-dev new / check / verify / seams / compat">
</picture>

# dsh-primer

Текущая версия `0.6.4`.

**Сначала уточните версию, потом пишите код — пусть агент создаёт плагины под целевой хост, а не по памяти из старых API.**

База знаний по разработке плагинов для DeepSeek Harness: дословное зеркало официальной документации, матрица совместимости версий, migration seams и практические подводные камни, упакованные как загружаемый по требованию агентский навык; плюс CLI `dsh-plugin-dev new / check / verify / seams / compat` для генерации и проверки плагинов.

Последняя проверка: DeepSeek Harness `dsh-v0.4.0-rc.1` (2026-12-29, встроенный `@deepseek-ai/cordis@4.3.0`; офлайн-снимок официальной документации зафиксирован на `dsh-v0.3.0-rc.4`).

[Установка](#быстрый-старт-за-три-шага) · [Настройка](#настройка) · [FAQ](#faq) · [简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-%E2%89%A50.2.1%20%3C0.4.0-4B67B4?style=flat-square&labelColor=2B3245)](#совместимость)
[![npm](https://img.shields.io/npm/v/dsh-primer?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-primer)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-primer/verify.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-primer/actions/workflows/verify.yml)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9-339933?style=flat-square&labelColor=2B3245)](#совместимость)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-primer?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-primer/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-primer?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-primer)
[![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-primer?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-primer?ref=badge)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/PerryLink/dsh-primer/badge)](https://securityscorecards.dev/viewer/?uri=github.com/PerryLink/dsh-primer)
[![DSH Market](https://img.shields.io/badge/DSH_Market-listed-4B67B4?style=flat-square&labelColor=2B3245)](https://dsh.market/)

```sh
dsh plugin --profile <name> add dsh-primer
```

</div>

<sub>Плагин сообщества, не связан с официальной командой DeepSeek. Единственный репозиторий: <https://github.com/PerryLink/dsh-primer>.</sub>

## Что это

![Иллюстративный рендер вывода dsh-primer в терминале](https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-demo.gif)

*Иллюстративная анимация (Illustrative mockup): кадры сгенерированы из реального вывода команд этого репозитория, не живой скриншот.*

`dsh-primer` упаковывает всё необходимое для разработки плагинов DSH в один устанавливаемый бандл: одна часть — база знаний, регистрируемая как агентский навык `dsh-primer` (видна в каталоге навыков каждой сессии и по требованию подгружает в контекст шаги рабочего процесса, официальную документацию и разборы сообщества); другая часть — CLI `dsh-plugin-dev` без runtime-зависимостей, предоставляющий поверх базы знаний пять механических подкоманд (`new` / `check` / `verify` / `seams` / `compat`).

Поддерживается сообществом и **не** является официальным продуктом DeepSeek. DeepSeek Harness находится в стадии developer preview и регулярно выпускает ломающие изменения; при сомнениях ориентируйтесь на официальную документацию в `references/official-docs/`.

Почему недостаточно просто читать официальную документацию? Официальная документация написана для тех, кто «уже знает, какую страницу открыть», тогда как DSH выпускает prerelease-сборки каждые 1.7–2.8 дня с ломающими изменениями. Этот плагин закрывает три самых затратных по времени пробела:

| Пробел | Что закрывает этот плагин |
|---|---|
| **«Под какую версию я вообще разрабатываю?»** | [Матрица версий](guide/version-matrix.md) + [Уроки эволюции всех версий](guide/version-lessons.md): пять значений, называющих себя «latest», ловушка замороженного `latest` у подпакетов, шесть эпох ломающих разрывов и тихих отказов, а также выбор диапазона `engines.dsh`. **Стабильной версии не существует**. |
| **«Что сломалось в этой версии?»** | [migration-0.2.md](guide/migration-0.2.md) (0.1.6 → 0.2.2-rc.3), [migration-0.3.md](guide/migration-0.3.md) (коридор U/P для 0.2.2-rc.3 → 0.3.0-rc.4) и [migration-0.4.md](guide/migration-0.4.md) (0.3.0-rc.5 → 0.4.0-rc.1, включая Cordis 4.3.0, миграцию `MessageSourceMap` и список удалённых API). |
| **«Мой плагин действительно корректен?»** | [CLI без зависимостей](SKILL.md) (встроенный `dsh-plugin-dev new / check / verify / seams / compat` — не путать с отдельным пакетом плагина `dsh-plugin-dev`) + [дословное офлайн-зеркало официальной документации](references/official-docs/), чтобы агент ссылался на точные страницы, а не угадывал. |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-flow-v5-light.svg" width="100%" alt="Двухканальная архитектура dsh-primer: один read-only бандл разделён на когнитивный слой (регистрация навыка → 1 строка в каталоге → загрузка страниц по требованию) и механический слой (new / check / verify / seams / compat), оба канала сходятся к единому выводу">
</picture>

## Быстрый старт за три шага

1. **Установка** (один из трёх способов):

   ```sh
   # Канал npm (опубликованная версия, рекомендуется)
   dsh plugin --profile web add dsh-primer
   # Канал git (последний main): dist/ не хранится в git, pnpm потребует добавить сборку prepare этого пакета в allowlist
   dsh plugin --profile web add github:PerryLink/dsh-primer#<sha>
   # Канал tarball: после выполнения pnpm pack в этом репозитории
   dsh plugin --profile web add ./dsh-primer-<version>.tgz
   ```

2. **Перезапустите и проверьте, что строка подключена**:

   ```sh
   dsh --profile web --dump-config | grep -A3 'id: dsh-primer'
   ```

   ```text
   - id: dsh-primer
     name: dsh-primer
   ```

   В каталоге навыков сессии должен появиться `dsh-primer`; текст навыка берётся из `SKILL.md` внутри пакета, а относительные ссылки разрешаются через каталожный `resourceBase` в `guide/` и `references/`.

3. **Самопроверка за 60 секунд** (или просто скажите агенту: «используй навык dsh-primer, чтобы сделать плагин …»):

   ```sh
   npx dsh-primer new hello-plugin                  # Сгенерировать шаблон TS-репозитория плагина
   cd hello-plugin && npx dsh-primer check --json   # 16 статических проверок
   npx dsh-primer verify                            # Упаковка + дымовой тест в чистом профиле
   ```

**Удаление**: `dsh plugin --profile web remove dsh-primer` (или удалите эту строку из патча профиля). Регистрация навыка — это Cordis effect, при удалении он полностью откатывается без следов.

> Для первой установки используйте канал npm. Канал git тянет исходники без `dist/` в репозитории, поэтому pnpm обязан запускать скрипт `prepare`, что требует заранее внести пакет в `allowBuilds` профиля — это известное ограничение git-установки, не баг, но плохой вариант для первого знакомства.

<details>
<summary>Установка из маркетплейса DSH Desktop</summary>

Все плагины PerryLink доступны во встроенном маркетплейсе DSH Desktop: **Marketplace → Sources → Add Source → вставьте** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ выберите**. Установка по-прежнему проходит проверку npm-личности маркетплейса и требует вашего подтверждения. Через магазин 1024: сначала `npm i -g dsh1024`, затем `dsh1024 plugin --profile web add dsh-primer`.

</details>

## Основные возможности

`dsh-primer` — это база знаний по разработке плагинов DSH плюс инструментарий CLI в одном устанавливаемом бандле. База знаний регистрируется как агентский навык `dsh-primer` (виден в каждом каталоге сессии, по требованию подгружает шаги рабочего процесса, официальную документацию и разборы сообщества); CLI `dsh-plugin-dev` поверх неё даёт пять механических подкоманд (`new` / `check` / `verify` / `seams` / `compat`).

- **Контракт плагина и красные линии** — effect/disposer, обязательный вызов `next()` в waterfall, собственные события сессии хоста, видимость модели ⟺ запись в историю, конфигурация Schemastery, правила UI и производительности.
- **Дословное зеркало официальной документации** — `references/official-docs/`: побайтовая копия документации официального репозитория (EN + ZH) на момент последней проверки, включая страницы, которые никогда не попадают на сайт документации.
- **Матрица совместимости и уроки всех версий** — [guide/version-matrix.md](guide/version-matrix.md) и [guide/version-lessons.md](guide/version-lessons.md): различия между несколькими «latest», ловушка замороженного `latest` у подпакетов, шесть поколений ломающих разрывов 0.0.1 → 0.4.0-rc.1 и тихих отказов, диапазоны и мульти-кортежи `engines.dsh`, генеалогия форматов сессии V0→V4.
- **Руководства по миграции по поколениям** — [guide/migration-0.2.md](guide/migration-0.2.md) (0.1.6 → 0.2.2-rc.3), [guide/migration-0.3.md](guide/migration-0.3.md) (0.2.2-rc.3 → 0.3.0-rc.4) и [guide/migration-0.4.md](guide/migration-0.4.md) (0.3.0-rc.5 → 0.4.0-rc.1).
- **Введение в Cordis, версия ядра и исходники официальных навыков** — пять концепций Cordis, ядро DSH (в 0.4.0-rc.1 встроен `@deepseek-ai/cordis@4.3.0`, апстрим `4.0.0-rc.16`; никогда не используйте публичный npm-пакет `cordis`); оригиналы `dsh-doc` / `dsh-upgrade-plugin` уже в зеркале, [references/official-plugin-dev-skill.md](references/official-plugin-dev-skill.md) указывает их расположение, а [guide/cordis-in-dsh.md](guide/cordis-in-dsh.md) фиксирует факты о ядре.
- **Проверяемый индекс багов со ссылками на источники** — [guide/unfixed-issues.md](guide/unfixed-issues.md): 22 неисправленных + 11 заново проверенных записей, каждая с `path:line`, обходным путём и коммитом исправления, плюс таблица «архитектурный компромисс vs настоящий баг» и явный раздел «не воспроизводится».
- **30+ практических подводных камней** — с первопричинами и решениями (дубликат cordis, триада tsconfig, многокадровые zstd-сессии, junction в Windows, устаревший npm `latest`, копия при установке через `file:`, запись live-патчей…).
- **Глубокий разбор сообщества** — архив 114 репозиториев сообщества (15 глубоких разборов) с полным индексом источников для каждого факта.
- **Инструментарий CLI** — `dsh-plugin-dev new / check / verify / seams / compat`: генератор, статический анализатор (включая метаданные отображения и списки мульти-патчей), верификатор упаковки, поиск по версиям/покрытию и сканер удалённых API; каждая проверка ссылается на раздел навыка, который она обеспечивает.
- **Маршрутизация инструментов семейства и решение об объёме зеркала** — [guide/family-toolchain.md](guide/family-toolchain.md) объясняет, какой инструмент отвечает за какую задачу, и даёт полную таблицу 33 проверок `dsh-plugin-doctor` в перекрёстном сопоставлении с 16 проверками этого репозитория; [references/mirror-scope-decision.md](references/mirror-scope-decision.md) документирует, почему идея «вырезать неиспользуемый контент ради экономии 80% объёма» не подтвердилась повторными замерами.
- **Уровни внедрения (неофициальные)** — [guide/standards.md](guide/standards.md): трёхуровневая модель DSH-ENTRY / DSH-FLOW / DSH-BOOST, двухосевая таблица «глубина внедрения × статус доказательств», что каждый уровень **не** утверждает, и путь повышения уровня. GB / GB-T / GB-Z приведены только как аналогия; сертификация A–D ортогональна этим трём уровням.

### Поверхности

| Поверхность | Тип | Описание |
|---|---|---|
| `dsh-primer` | skill | Регистрируется через `ctx.skills`; по требованию загружает `SKILL.md` + `./guide/` + `./references/` |
| `dsh-plugin-dev` | bin (CLI) | Подкоманды `new` / `check` / `verify` / `seams` / `compat`; не является строкой плагина DSH |

## Карта базы знаний

| Путь | Что внутри |
|---|---|
| `SKILL.md` | Агентский навык `dsh-primer`: красные линии + маршруты разработки по типу задачи |
| `package.json` · `cordis.patch.yml` · `index.js` · `locale/` · `icon.svg` | Устанавливаемый DSH-бандл: манифест `dsh.bundle.patch`, точка входа регистрации навыка и метаданные отображения для Plugin Manager |
| `guide/plugin-dev-guide.md` | Полное руководство по разработке (10 глав) |
| `guide/version-matrix.md` | Матрица совместимости: отличия разных «latest», заморозка `latest` у подпакетов, разрывы по поколениям, выбор peer-диапазонов, генеалогия форматов сессии, коридоры L/K ветки 0.2.1/0.2.2 и коридор U/P ветки 0.3.0 |
| `guide/migration-0.2.md` | Руководство по миграции ломающих изменений поколения 0.2 (§0–§12 до `0.2.1-alpha.1`, §13 покрывает 19 seam в `0.2.1-alpha.2`, §14 покрывает 46 seam ветки 0.2.2 внутри пакета rc.3 (`K1`–`K46`)) |
| `guide/migration-0.3.md` · `guide/cordis-in-dsh.md` · `guide/surface-atlas.md` | Миграция U/P ветки 0.3.0, факты о ядре Cordis и атлас поверхностей расширения |
| `guide/unfixed-issues.md` | Проверяемый индекс багов + список исправленных + таблица «дизайн vs баг» |
| `guide/quick-reference.md` | Одностраничная шпаргалка (на 5 языках) |
| `guide/links.md` | Отобранный индекс URL: официальная документация (сайт ↔ локальная копия) + ссылки сообщества + страницы только в репозитории |
| `guide/when-to-retire-a-plugin.md` | Вывод из эксплуатации и заморозка плагинов: критерии и реальные замеры аудита портфеля (двуязычный ZH/EN) |
| `guide/choosing-a-plugin.md` | Выбор плагина: что использовать для каждой поверхности возможностей, с реальными цифрами и предупреждениями проверки (двуязычный ZH/EN) |
| `guide/family-toolchain.md` | Маршрутизация инструментов семейства: вопрос → владелец → цитируемый артефакт; полная таблица 33 проверок `dsh-plugin-doctor` в сопоставлении с 16 проверками этого репозитория |
| `guide/standards.md` | Уровни внедрения (неофициальные): три уровня DSH-ENTRY / DSH-FLOW / DSH-BOOST и двухосевая таблица (двуязычный ZH/EN) |
| `references/official-docs/` | Дословная копия документации официального репозитория (EN + ZH), штамп актуальности в `SNAPSHOT.md` |
| `references/official-plugin-dev-skill.md` | Расположение оригиналов встроенных официальных навыков и описание отличий (оригиналы в `references/official-docs/packages/preset/agent-preset/skills/**`) |
| `references/mirror-scope-decision.md` | Запись решения об объёме зеркала: почему не обрезаем по «нулевым ссылкам» (с воспроизводимым скриптом замеров) |
| `references/*.md` | Исследовательские отчёты: документация репозитория, сайт, Cordis, статьи, экосистема сообщества, архив 114 репозиториев (15 глубоких разборов) |
| `scripts/` | Идемпотентные скрипты загрузки + проверки целостности + генератор снимка темы + скрипт генерации иллюстраций для этого README |
| `bin/` · `src/cli/` · `dist/` | CLI `dsh-plugin-dev`: генератор, анализатор, верификатор (TypeScript, сборка tsdown) |
| `templates/` | Скелеты TS + JS: шаблон контракта, Config, тесты, `cordis.patch.yml`, метаданные locale, иконка, README на 5 языках |
| `downloads/` | Исходные снимки — создаются через `scripts/`, не коммитятся в репозиторий |
| `data/` | `facts.json` (единый источник чисел), `seams/index.json` (индекс seam для запросов), `upgrade-guides.json` (каталог 283 официальных руководств), `standards.json` |

## Инструментарий CLI

В бандл входит CLI `dsh-plugin-dev` без runtime-зависимостей (`bin/` → собранный tsdown `dist/dsh-plugin-dev.js`). Каждая проверка ссылается на раздел навыка, который она контролирует, чтобы агент мог продолжить ручной аудит.

```sh
dsh-plugin-dev new <name> [--lang ts|js] [--dir <path>] [--force] [--git]
dsh-plugin-dev check [--cwd <dir>] [--json] [--strict]
dsh-plugin-dev verify [--cwd <dir>] [--dsh <bin>] [--pnpm <bin>]
dsh-plugin-dev seams <query> | --since <version> | --coverage   # versioned seam lookup / coverage
dsh-plugin-dev compat [--cwd <dir>] [--target <version>] [--json] [--strict]
```

| Подкоманда | Назначение |
|---|---|
| `new <name>` | Генерирует шаблон TS- или JS-репозитория плагина: контрактный шаблон `src/index.ts`, Schemastery Config, тесты, tsdown/vitest, полностью прокомментированный `cordis.patch.yml`, README на 5 языках. Идемпотентна; без `--force` отказывается перезаписывать непустой каталог. |
| `check` | Статическая проверка: корректность `cordis.patch.yml`, метаданные `package.json` (ссылка `dsh.bundle.patch`, peer-зависимости, engines, белый список `files`), согласованность README на 5 языках, шаблоны инженерных красных линий. Выводит JSON для CI. |
| `verify` | Выполняет `pnpm pack` и ставит пакет в чистый профиль `DSH_HOME` во временном каталоге mkdtemp для дымового теста установка/запуск/удаление (эквивалент `verify:self-contained`). При ошибке показывает хвост лога и рекомендации. |
| `seams` | Поиск по индексу seam: по id/слову находит API, `--since` выводит структурированные изменения после указанной версии, `--coverage` показывает ещё не структурированные официальные руководства; код выхода 3 при превышении покрытия. |
| `compat` | Сканирует плагин на устаревшие токены API по зафиксированным seam и отдельно перечисляет три категории пробелов (не поддающиеся поиску / runtime / неучтённые); работает в рекомендательном режиме, завершается ошибкой по срабатываниям только с `--strict`. |

### Дорожная карта апстрима

`dsh-plugin-dev` — апстрим-кандидат для официального CLI разработки плагинов (пункт плана C12): генератор/анализатор/верификатор образуют механический слой, а `SKILL.md` + `guide/` остаются когнитивным слоем.

## Примеры

Ниже показаны реальные точки входа плагина; достаточно вызвать одну после установки.

### Подробный пример

**Команда**

```sh
dsh-plugin-dev seams L3
```

**Вывод**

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

### Ветка ошибки

**Ввод**

```text
node bin/dsh-plugin-dev.js seams no-such-seam-xyz
```

**Вывод**

```text
no seam or capability matches "no-such-seam-xyz". This is an absence of evidence in the knowledge base, not evidence that the API is absent from your target host — check references/official-docs/ before concluding either way.
```

*Observed from `src/cli/lib/seams.ts:122-130; src/cli/commands/seams.ts:87-92; tests/seams.test.ts:88-90`*

### Краткий пример

`dsh-plugin-dev check --json` · `dsh-plugin-dev seams L3`

## Настройка

Бандл навыка не экспортирует никаких Schemastery `Config` — он лишь регистрирует базу знаний как агентский навык без настраиваемых ключей; `cordis.patch.yml` только делает `insert` собственной строки. Все настраиваемые параметры относятся к CLI `dsh-plugin-dev` и считываются из флагов и переменных окружения `DSH_PLUGIN_DEV_*`.

| Ключ | Флаг | Переменная окружения | По умолчанию |
|---|---|---|---|
| `DSH_PLUGIN_DEV_TEMPLATES` | — | `DSH_PLUGIN_DEV_TEMPLATES` | `<package>/templates` |
| `--dsh` | `--dsh` | `DSH_PLUGIN_DEV_DSH` | `dsh` |
| `--pnpm` | `--pnpm` | `DSH_PLUGIN_DEV_PNPM` | `pnpm` |
| `--timeout` | `--timeout` | `DSH_PLUGIN_DEV_TIMEOUT` | `300000` ms |
| `--smoke-timeout` | `--smoke-timeout` | `DSH_PLUGIN_DEV_SMOKE_TIMEOUT` | `120000` ms |

Для отключения: удалите эту строку из патча профиля или выполните `dsh plugin --profile web remove dsh-primer`.

<details>
<summary>Полный файл патча (cordis.patch.yml, 9 строк)</summary>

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
<summary>Не будет ли база знаний выдавать устаревшую документацию за актуальную?</summary>

Тихого устаревания нет. Исходный коммит, тег, время синхронизации и число страниц зеркала официальной документации зафиксированы в `references/official-docs/SNAPSHOT.md`; `.github/workflows/docs-drift.yml` еженедельно сравнивает **последний release-тег** апстрима с зафиксированным тегом/коммитом и при расхождении открывает issue со списком изменённых файлов, а само обновление запускает человек через `scripts/sync-official-docs.ps1 -Ref <tag>`. `data/facts.json` служит единым источником чисел, и `check:facts` блокирует любые расхождения.

</details>

<details>
<summary>Изменит ли установка в профиль мои настройки или другие плагины?</summary>

Нет. Патч бандла только делает `insert` собственной строки (`id: dsh-primer`) и никогда не перезаписывает `config` встроенных строк; плагин в `apply()` лишь регистрирует один навык через `ctx.skills`, обёрнутый в `ctx.effect()`, так что при остановке или горячей перезагрузке регистрация откатывается. Он не регистрирует инструменты, команды, клиентские слоты или префиксы `webServer` и не подписывается на чувствительные к порядку события вроде `agent/pre-step`.

</details>

<details>
<summary>Выходит ли плагин в сеть и вызывает ли модели?</summary>

Нет. Во время работы он только читает собственные упакованные `guide/` и `references/` — никаких сетевых запросов, никакой записи и никаких вызовов моделей; `package.json#dshWorkshop.permissions` объявляет только `filesystem:read`. Сеть требуется лишь когда вы сами запускаете `scripts/download-*.ps1` для генерации исходных снимков в `downloads/`.

</details>

<details>
<summary>Как гарантируется синхронность README на всех языках и чисел в базе знаний?</summary>

В CI работают пять проверок: `check:readmes` сверяет структуру разделов и ключи конфигурации во всех языковых README, `check:parity` сравнивает число блоков по каждому разделу, `check:facts` проверяет соответствие чисел файлу `data/facts.json`, `check:guides` следит за совпадением каталога руководств обновления с зеркалом, а `check:ps1-bom` гарантирует наличие UTF-8 BOM у скриптов PowerShell; дополнительно `scripts/verify-kit.ps1` сканирует критические пути и относительные ссылки.

</details>

## Границы безопасности

- **База знаний только для чтения.** Бандл читает только собственные файлы; никогда не пишет, не выходит в сеть и не вызывает модели.
- **Официальная документация — дословная копия.** `references/official-docs/` никогда не редактируется в этом репозитории; ошибки отправляются в апстрим, а обновление выполняется только через `scripts/sync-official-docs.ps1`.
- **Границы распространения.** Включённые сторонние материалы сохраняют исходные лицензии апстрима; см. [NOTICE.md](NOTICE.md) (например, `downloads/` только локально, `awesome-dsh-plugins` не подлежит перераспространению).

## Права и данные

- **Права**: `package.json#dshWorkshop.permissions` объявляет только `filesystem:read`; в `apply()` плагин читает встроенный `SKILL.md`, а относительные ссылки в тексте навыка разрешаются через каталожный `resourceBase` к встроенным `guide/` и `references/`.
- **Данные**: только чтение — никакой записи в workspace или за пределы профиля; никакой телеметрии и никакой передачи данных в PerryLink. Политика хранения сессий и логов хоста управляется самим хостом.

## Известные ограничения

- **Официальная документация — это снимок.** Зеркало зафиксировано на release-теге (сейчас `dsh-v0.3.0-rc.4` / `22a53e17`); при выходе новой версии апстрима пересинхронизируйте через `node scripts/sync-official-docs.mjs --ref <tag>` (кроссплатформенно) или `pwsh -File scripts/sync-official-docs.ps1 -Ref <tag>` (Windows); проверить наличие более нового тега можно через `node scripts/check-docs-drift.mjs`. Штамп актуальности и хеш коммита указаны в `references/official-docs/SNAPSHOT.md`.
- **`downloads/` генерируется скриптами и не хранится в git.** Исходные снимки (архив репозиториев сообщества, Discussions, статьи) перед использованием нужно сгенерировать через `scripts/download-*.ps1`.
- **Материалы `awesome-dsh-plugins` только для локального использования.** Апстрим указывает ограничение на внутреннее использование, поэтому они не перераспространяются вместе с репозиторием.

## Совместимость с другими плагинами DSH

Этот плагин **не мешает** другим плагинам:

- **Единственная зависимость — сервис `skills`.** Регистрирует один навык через `ctx.skills`, не импортирует внутренние модули хоста и не предоставляет собственных сервисных ключей.
- **Нет конфликтов инструментов и команд.** Не регистрирует инструменты или команды, поэтому не занимает никаких имён.
- **Нет конфликтов слотов и HTTP-маршрутов.** Не регистрирует клиентские slot key и префиксы `webServer`.
- **Нет конфликтов слоёв патча.** Патч бандла только делает `insert` своей строки и никогда не перезаписывает `config` встроенных строк.
- **Нет подписок на общие события.** Не слушает чувствительные к порядку события и не может прервать цепочку waterfall.
- **Регистрация как effect.** `ctx.effect(() => ctx.skills.register(...))` — при остановке или горячей перезагрузке вклад автоматически отменяется.

## Совместимость

| Параметр | Статус |
|---|---|
| Harness | `engines.dsh` = `>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`. Текущая линия хоста: npm `latest` = `0.3.0-rc.4`, `next` = `0.3.0-rc.4`, `alpha` = `0.3.0-alpha.1`, последний тег = `dsh-v0.3.0-rc.4`; **стабильной версии не существует** — все 55 версий npm и 50 релизов GitHub являются prerelease. Зеркало официальной документации зафиксировано на теге `dsh-v0.3.0-rc.4` (`22a53e17…`, синхронизировано 2026-12-18, 1047 файлов md / 521 двуязычная пара ZH/EN). |
| Node | `^24.22.3 || >=26.13.1` |
| Платформа | Любая среда, где работает DSH (чистый ESM-бандл; без нативного кода и без сети) |
| Модель | Любая (модели не вызываются: текст навыка подставляется хостом в контекст) |

## Каналы публикации

Все каналы разрешаются напрямую из этого репозитория или npm, поэтому **отправка одного тега обновляет все каналы**:

| Канал | Источник истины | Способ обновления |
|---|---|---|
| npm (`dsh-primer`) | `package.json` этого репозитория | Тег `v*` запускает `.github/workflows/release.yml`: проверка `verify-kit` → проверка секции версии в CHANGELOG → `npm publish --provenance` (пропускается, если версия уже существует) |
| GitHub Release | Тот же тег | Идемпотентно создаётся тем же workflow |
| Значки (версия npm, dshfind, OpenSSF, DSH Market) | Живые запросы | Публикация не требуется — при каждом рендере читаются данные npm/registry |
| DSH Desktop Market / dsh1024 | npm | Маркетплейс устанавливает пакет напрямую из npm; после публикации доступен сразу без ручной подачи каждой версии |

## Экосистема и качество

- [Страница пакета npm](https://www.npmjs.com/package/dsh-primer) (опубликованные версии и загрузки)
- [Страница плагина dshfind](https://dshfind.com/plugins/PerryLink/dsh-primer) (установки и рейтинг)
- [Отчёт OpenSSF Scorecard](https://securityscorecards.dev/viewer/?uri=github.com/PerryLink/dsh-primer) (управляется через [.github/workflows/scorecard.yml](.github/workflows/scorecard.yml))
- [Отчёт проверки dsh-plugin-doctor](https://github.com/PerryLink/dsh-plugin-doctor#verified-徽章) (перекрёстное сопоставление чек-листа семейства с 16 проверками этого репозитория см. в [guide/family-toolchain.md](guide/family-toolchain.md))
- [DSH Market](https://dsh.market/) (опубликован)
- **Канал магазина 1024**: сначала `npm i -g dsh1024`, затем `dsh1024 plugin --profile web add dsh-primer` (учитывается в рейтинге установок [deepseek1024.com](https://deepseek1024.com))
- [Сайт документации](https://perrylink.github.io/dsh-primer/): каждая глава на отдельной странице, плюс машиночитаемый [llms.txt](https://perrylink.github.io/dsh-primer/llms.txt)

## Поддержание актуальности базы знаний

```sh
pwsh -File scripts/sync-official-docs.ps1                     # Извлечь дословную копию документации из локального checkout
pwsh -File scripts/download-sources.ps1                       # Официальный сайт/документация, Cordis, статьи
pwsh -File scripts/download-community-repos.ps1               # Репозитории сообщества (codeload tarballs)
pwsh -File scripts/download-community-articles.ps1            # Статьи сообщества zh/en/HN
pwsh -File scripts/archive-discussions.ps1                    # Официальные Discussions (требуется $env:GH_TOKEN)
pwsh -File scripts/gen-topic-snapshot.ps1 -OutDir <dir>       # Перепись темы dsh-plugin
pwsh -File scripts/verify-kit.ps1 -Checkout <checkout>        # Критические пути + проверка ссылок + дрейф документации
```

## Разработка

Бандл навыка (`index.js`) — чистый ESM без шага сборки; CLI `dsh-plugin-dev` написан на TypeScript и собирается через tsdown. Проверки:

```sh
pnpm install --frozen-lockfile
pnpm run typecheck && pnpm run typecheck:ci
pnpm test
pnpm run build
pnpm run verify:artifacts        # Самопроверка + покрытие seam + воспроизводимость llms + дымовой тест генератора (без сети)
pnpm run verify:self-contained   # Упаковка + дымовой тест установка/запуск/удаление в чистом профиле
pnpm run check:readmes           # Соответствие структуры разделов и ключей конфигурации README
pnpm run check:guides            # Соответствие каталога руководств обновления зеркалу
pnpm run check:parity            # Соответствие числа блоков по разделам во всех языковых README
pnpm run check:facts             # Соответствие чисел файлу data/facts.json
pnpm run build:llms             # Пересборка llms-full.txt из 25 источников
pnpm run check:llms             # Проверка воспроизводимости llms-full.txt
pnpm run check:ps1-bom           # Проверка наличия UTF-8 BOM у скриптов PowerShell
pnpm pack
pwsh -File scripts/verify-kit.ps1   # Критические пути + сканирование ссылок (добавьте -Checkout <checkout> для проверки дрейфа)
```

Иллюстрации генерируются программно скриптом [`scripts/gen-readme-assets.py`](scripts/gen-readme-assets.py) (Pillow для hero-изображений и анимации терминала, ручной SVG для схемы архитектуры) и идемпотентно перезаписывают `docs/assets/dsh-primer-hero-{zh,en}-{light,dark}.webp`, `docs/assets/dsh-primer-flow-v5-{light,dark}.svg` и `docs/assets/dsh-primer-demo.gif`.

Topics: `dsh`, `deepseek-harness`, `dsh-plugin`, `cordis`, `agent-skill`, `plugin-development`, `knowledge-base`, `cli`, `scaffold`, `checker`

## Семейство и благодарности

Проект входит в семейство плагинов DeepSeek Harness от [PerryLink](https://github.com/PerryLink) (все под Apache-2.0). Если этот плагин вам помог, **поставьте star** — он не открывает скрытых функций, но помогает следующему разработчику быстрее его найти.

- [@PerryLink](https://github.com/PerryLink) — создатель и мейнтейнер: содержание базы знаний, упаковка в устанавливаемый бандл, публикация в экосистеме и комьюнити-инжиниринг.
- [@Yisa-yi](https://github.com/Yisa-yi) — **продакт-менеджер**. Участие на всех этапах проектирования: формат поставки «устанавливаемый бандл + регистрация агентского навыка по требованию», информационная архитектура 10 глав руководства, дисциплина «каждый факт ссылается на источник», разделение на когнитивный (`SKILL.md` + `guide/`) и механический (`dsh-plugin-dev new / check / verify / seams / compat`) слои, а также стандарты доказательности `guide/unfixed-issues.md` и критерии заморозки/вывода из эксплуатации в `guide/when-to-retire-a-plugin.md`.
- В повседневном сопровождении помогают агенты DeepSeek Harness (у них нет аккаунтов GitHub; указаны здесь для прозрачности, а не в качестве контрибьюторов).

<details>
<summary>Показать все плагины</summary>

| Плагин | Статус |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 Заморожен — см. README репозитория |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 Выведен из эксплуатации — см. README репозитория |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 Заморожен — см. README репозитория |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 Заморожен — см. README репозитория |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 Заморожен — см. README репозитория |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 Заморожен — см. README репозитория |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 Заморожен — см. README репозитория |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 Заморожен — см. README репозитория |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 Заморожен — см. README репозитория |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 Заморожен — см. README репозитория |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 Заморожен — см. README репозитория |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 Заморожен — см. README репозитория |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 Выведен из эксплуатации — см. README репозитория |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 Выведен из эксплуатации — см. README репозитория |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>

## License

[LICENSE](LICENSE) (Apache License 2.0) © 2026 dsh-primer contributors — собственный текст (`SKILL.md`, `guide/`, `references/`, `scripts/`, этот README) распространяется под Apache-2.0; лицензии включённых сторонних материалов см. в [NOTICE.md](NOTICE.md).

<p align="center"><sub>Apache-2.0 · Плагин сообщества, не связан с DeepSeek.</sub></p>

## Инструментарий и апстрим (факты, 2026-12)

- Этот репозиторий сосредоточен на архиве версий, межверсионной миграции и зеркале официальной документации (`seams` / `compat`); повседневные проверки плагинов, руководства и генератор находятся соответственно в `dsh-standards`, `dsh-plugin-guide` и `dsh-plugin-start`.
- Апстрим: в ветку `main` репозитория `dsh-plugin-hub` добавлена проверка npm-метаданных с учётом версии ([`4f3a560`](https://github.com/dshplugin/dsh-plugin-hub/commit/4f3a560), 2026-11-09); область проверки ограничена npm-метаданными при установке, ENTRY не запускается и одобрением не является.
