# dsh-primer

> **[LEGACY / Retired Entrypoint]**: New plugin scaffolding has moved to `dsh-plugin-start`, conformance checking is unified in `dsh-standards`, and the three-track quality guide lives in `dsh-plugin-guide`. This package remains available for historical compatibility matrices and migration seam reference.

DeepSeek Harness plugin development knowledge base packaged as an on-demand agent skill—carrying a verbatim official-docs mirror, version-compatibility matrix, migration seams, and verified pitfalls—paired with the zero-dependency `dsh-plugin-dev new / check / verify / seams / compat` CLI.

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-primer?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-primer) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-primer/verify.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-primer/actions/workflows/verify.yml) [![Node](https://img.shields.io/badge/node-%3E%3D24.9-339933?style=flat-square&labelColor=2B3245)](#compatibility) [![DSH Market](https://img.shields.io/badge/DSH_Market-listed-4B67B4?style=flat-square&labelColor=2B3245)](https://dsh.market/)

[简体中文](README.md) · [English](README-en.md) · [Configuration](docs/configuration.md) · [Plugin Family](docs/family.md)

<!-- automd:compat -->
**Compatibility**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · License `Apache-2.0` · Last verified `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **4,598** (2026-11-01 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-11-01:2026-12-21/dsh-primer); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

## Overview

`dsh-primer` guides agents to confirm the target DeepSeek Harness host version before writing plugin code, grounding every API call in verified documentation rather than stale memory. It packages an official-docs mirror, version-compatibility ledger, migration seams, and source-verified pitfalls as an on-demand agent skill, alongside a zero-dependency CLI for scaffolding and static checks.

Community plugin, not affiliated with DeepSeek. Canonical repository: [PerryLink/dsh-primer](https://github.com/PerryLink/dsh-primer).

## Quick Start

1. Install the plugin into your target DeepSeek Harness profile:

```sh
dsh plugin --profile <name> add dsh-primer
```

2. Restart the profile so the host loads `cordis.patch.yml` and registers the `dsh-primer` skill.
3. Ask the agent to build or migrate a DSH plugin in chat, or invoke the bundled CLI directly:

```sh
npx dsh-primer compat
npx dsh-primer check .
```

## Core Capabilities

- **On-demand agent skill**: Keeps only skill `name` and `description` in the session catalog until invoked, then loads `SKILL.md`, `guide/`, and `references/` on demand.
- **Official-docs & version ledger**: Ships a verbatim mirror of official docs and preset skills, a compatibility matrix, and cross-version migration seams.
- **Zero-dependency CLI**: Exposes both `dsh-primer` and `dsh-plugin-dev` binaries covering `new`, `check`, `verify`, `seams`, and `compat`.
- **Self-contained pack verification**: Includes `verify` to audit build artifacts and package contents for offline installation.

## How It Works

![dsh-primer architecture and on-demand loading flow](docs/assets/dsh-primer-flow-v5-light.svg)

On profile startup, `cordis.patch.yml` registers the `dsh-primer` service with a lightweight catalog entry. When an agent starts plugin authoring, migration, or debugging, `ctx.skills.get('dsh-primer')` resolves the `SkillDefinition` and reads `SKILL.md` plus bundled `guide/` and `references/official-docs/` files on demand. The bundled CLI reads the exact same local data files with zero runtime dependencies.

## Commands, Tools & UI

| Entry | Type | Description |
|---|---|---|
| `dsh-primer` | Agent Skill | On-demand plugin development knowledge base resolved via `ctx.skills.get('dsh-primer')` |
| `dsh-primer new <dir>` | CLI | Scaffold a new plugin targeting a specific DSH version |
| `dsh-primer check [dir]` | CLI | Run static spec and compatibility checks on a plugin repo |
| `dsh-primer verify [dir]` | CLI | Verify packaged artifacts and self-containment |
| `dsh-primer seams` / `compat` | CLI | Inspect cross-version migration seams and compatibility matrix |

## Configuration

`dsh-primer` requires no profile configuration keys and works out of the box once added to a profile. See [docs/configuration.md](docs/configuration.md) for CLI subcommands and lifecycle details.

## Security Boundaries, Permissions & Known Limitations

- **Permissions**: Declares `filesystem:read` only, strictly to read bundled `SKILL.md`, `guide/`, `references/`, and `data/` files.
- **Offline operation**: Skill loading and CLI checks run locally without external network calls or telemetry.
- **Binary coexistence**: This package registers `dsh-plugin-dev`; the unified dispatcher package `dsh-plugin-dev` exposes the short command `dsh-dev`, so both coexist cleanly.
- **Version freshness**: Mirror and ledger data reflect the latest verified host release (`dsh-v0.4.0-rc.1`); upgrade `dsh-primer` when targeting newer host releases.

## Compatibility

| Requirement | Supported Range |
|---|---|
| DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25 || >=26.13.1` |
| Integration Protocol | `harness-profile` (`cordis.patch.yml`) |
| Lifecycle | `activation: restart-profile` · `dispose: supported` |

## Extensions & Advanced Usage

- **Upgrade guide generation**: Run `pnpm run gen:guides` and `pnpm run check:guides` to regenerate and verify version upgrade guides from the ledger.
- **Drift checks**: Run `pnpm run check:facts`, `pnpm run check:drift`, and `pnpm run check:llms` in CI to keep the docs mirror and indexes synchronized.
- **Reusable templates**: Reuse the bundled `templates/` and `guide/` assets when building internal team plugin scaffolds.

## FAQ

**Does installing `dsh-primer` inflate token usage on regular chats?**
No. Only `name` and `description` appear in the session skill catalog; the full `SKILL.md` and reference guides load only when the skill is triggered.

**How does `dsh-primer` differ from `dsh-plugin-dev` (`dsh-dev`)?**
`dsh-primer` focuses on the on-demand agent knowledge base skill and bundled baseline checks, whereas `dsh-plugin-dev` (`dsh-dev`) is the unified developer CLI dispatcher for scaffolding, smoke testing, and submission checks.

**Does it work offline?**
Yes. All official-docs mirrors, seam ledgers, and templates ship inside the npm package.

## Ecosystem & Interoperability

`dsh-primer` serves as the knowledge foundation of the PerryLink plugin developer toolchain alongside [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev), [dsh-scaffold](https://github.com/PerryLink/dsh-scaffold), and [dsh-clinic](https://github.com/PerryLink/dsh-clinic). Browse the full 99-plugin catalog in [docs/family.md](docs/family.md).

## Development & License

```sh
pnpm install
pnpm run build
pnpm run check
pnpm run check:readmes
```

Licensed under [Apache-2.0](LICENSE). Report issues at [GitHub Issues](https://github.com/PerryLink/dsh-primer/issues).

<!-- automd:footer -->
Maintained by [PerryLink](https://github.com/PerryLink) · [dsh-primer](https://github.com/PerryLink/dsh-primer)
<!-- /automd:footer -->
