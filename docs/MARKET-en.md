# DSH Plugin Development Knowledge Base & CLI (`dsh-primer`)

Ask which host version you are targeting before writing code: packages DeepSeek Harness's verbatim offline docs mirror, version-compatibility matrix, migration seams, and verified pitfalls as an on-demand agent skill alongside the zero-dependency `dsh-plugin-dev` CLI.

## What It Solves

- **On-Demand Agent Skill (`dsh-primer`)**: Keeps only name and description in the session catalog until invoked, then loads `SKILL.md`, `guide/`, and `references/official-docs/` (verbatim bilingual official docs mirror) on demand.
- **Version Matrix & Migration Seams**: Documents breaking seams across 0.1.x → 0.2.x → 0.3.x → `0.4.0-rc.1` / `0.4.1-alpha.1` (including default PTC Agent Mode, Cordis 4.3.0, and Node `^24.22.3 || >=26.13.1`) plus 30+ verified pitfalls.
- **Zero-Dependency CLI (`dsh-plugin-dev`)**: Ships `new` (scaffolder), `check` (16 static checks), `verify` (pack + clean profile smoke test), `seams` (seam index lookup), and `compat` (deprecated API scanner).

## Quick Start

```sh
dsh plugin --profile web add dsh-primer
```

Verify via CLI in 60 seconds:

```sh
npx dsh-primer new hello-plugin
cd hello-plugin && npx dsh-primer check --json
npx dsh-primer verify
```

## Safety Boundaries & Compatibility

- **Permissions & Privacy**: Declares `filesystem:read` only (reads bundled `SKILL.md`, `guide/`, and `references/`); zero runtime network calls, zero disk writes, zero telemetry.
- **Ecosystem Focus**: Focuses on version archives, cross-version migrations, and the official docs mirror (`seams` / `compat`), complementing `dsh-standards`, `dsh-plugin-guide`, and `dsh-plugin-start`.
- **Compatibility**: DSH `>=0.3.0-rc.4 <0.5.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (verified on `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1` · Apache-2.0.
