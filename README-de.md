<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-hero-en-light.webp" width="100%" alt="dsh-primer: Zuerst Version klären, dann Plugin schreiben — die Wissensdatenbank wird bei Bedarf als Agent-Skill geladen (im Sitzungskatalog bleiben nur name + description resident, bei Auslösung wird SKILL.md gelesen, bei Verweis guide/ und references/); dazu das CLI dsh-plugin-dev new / check / verify / seams / compat">
</picture>

# dsh-primer

Aktuelle Version `0.6.4`.

**Erst die Version klären, dann loslegen — damit der Agent Plugins für den Ziel-Host schreibt statt alte APIs aus dem Gedächtnis zu raten.**

Wissensdatenbank für die Plugin-Entwicklung rund um DeepSeek Harness: wortgetreuer Spiegel der offiziellen Dokumentation, Versions-Kompatibilitätsmatrix, Migrations-Seams und Praxis-Fallstricke als bedarfsgerecht geladener Agent-Skill; plus das CLI `dsh-plugin-dev new / check / verify / seams / compat` für Scaffolding und Prüfungen.

Zuletzt geprüft: DeepSeek Harness `dsh-v0.4.0-rc.1` (2026-12-29, gebündeltes `@deepseek-ai/cordis@4.3.0`; Offline-Spiegel der offiziellen Dokumentation auf `dsh-v0.3.0-rc.4` fixiert).

[Installation](#in-drei-schritten-startklar) · [Konfiguration](#konfiguration) · [FAQ](#faq) · [简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-%E2%89%A50.2.1%20%3C0.4.0-4B67B4?style=flat-square&labelColor=2B3245)](#kompatibilität)
[![npm](https://img.shields.io/npm/v/dsh-primer?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-primer)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-primer/verify.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-primer/actions/workflows/verify.yml)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9-339933?style=flat-square&labelColor=2B3245)](#kompatibilität)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-primer?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-primer/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-primer?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-primer)
[![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-primer?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-primer?ref=badge)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/PerryLink/dsh-primer/badge)](https://securityscorecards.dev/viewer/?uri=github.com/PerryLink/dsh-primer)
[![DSH Market](https://img.shields.io/badge/DSH_Market-listed-4B67B4?style=flat-square&labelColor=2B3245)](https://dsh.market/)

```sh
dsh plugin --profile <name> add dsh-primer
```

</div>

<sub>Community-Plugin, nicht mit dem offiziellen DeepSeek-Team verbunden. Einziges Repository: <https://github.com/PerryLink/dsh-primer>.</sub>

## Was es ist

![Illustratives Terminal-Rendering von dsh-primer](https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-demo.gif)

*Illustratives Mockup (Illustrative mockup): aus echter Befehlsausgabe dieses Repositories gerenderte Frames, kein Live-Screenshot.*

`dsh-primer` bündelt alles für die DSH-Plugin-Entwicklung in einem installierbaren Bundle: Ein Teil ist die Wissensdatenbank, die als Agent-Skill `dsh-primer` registriert wird (im Skill-Katalog jeder Sitzung sichtbar, lädt Workflow-Schritte, offizielle Dokumentation und Community-Analysen bei Bedarf in den Kontext); der andere Teil ist das laufzeitabhängigkeitsfreie CLI `dsh-plugin-dev`, das darauf fünf mechanische Unterbefehle (`new` / `check` / `verify` / `seams` / `compat`) bereitstellt.

Von der Community gepflegt, **kein** offizielles DeepSeek-Produkt. DeepSeek Harness befindet sich in der Entwicklervorschau und veröffentlicht laufend Breaking Changes; im Zweifel gilt die offizielle Dokumentation in `references/official-docs/`.

Warum reicht die offizielle Dokumentation allein nicht aus? Sie richtet sich an Leser, die bereits wissen, welche Seite sie aufschlagen müssen, während DSH alle 1.7–2.8 Tage ein Prerelease mit Breaking Changes veröffentlicht. Dieses Plugin schließt genau die drei zeitraubendsten Lücken:

| Lücke | Was dieses Plugin schließt |
|---|---|
| **„Gegen welche Version entwickle ich eigentlich?“** | [Versionsmatrix](guide/version-matrix.md) + [Lehren aus allen Versionen](guide/version-lessons.md): fünf Werte, die sich alle als „latest“ bezeichnen, die eingefrorene `latest`-Falle bei Unterpaketen, sechs Generationen von Breaking Changes und stillen Fehlermodi sowie die Wahl des `engines.dsh`-Bereichs. **Es gibt keine stabile Version**. |
| **„Was hat diese Version gebrochen?“** | [migration-0.2.md](guide/migration-0.2.md) (0.1.6 → 0.2.2-rc.3), [migration-0.3.md](guide/migration-0.3.md) (U/P-Korridor für 0.2.2-rc.3 → 0.3.0-rc.4) und [migration-0.4.md](guide/migration-0.4.md) (0.3.0-rc.5 → 0.4.0-rc.1, inkl. Cordis 4.3.0, `MessageSourceMap`-Migration und Liste entfernter APIs). |
| **„Stimmt mein Plugin wirklich?“** | [Abhängigkeitsfreies CLI](SKILL.md) (eingebautes `dsh-plugin-dev new / check / verify / seams / compat` — nicht zu verwechseln mit dem eigenständigen Plugin-Paket `dsh-plugin-dev`) + [wortgetreuer Offline-Spiegel der offiziellen Dokumentation](references/official-docs/), damit der Agent exakte Seiten zitiert statt zu raten. |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-flow-v5-light.svg" width="100%" alt="Zweikanal-Architektur von dsh-primer: dasselbe schreibgeschützte Bundle teilt sich in die kognitive Ebene (Skill-Registrierung → 1 Katalogeintrag → Seitenabruf bei Bedarf) und die mechanische Ebene (new / check / verify / seams / compat); beide Kanäle münden in dasselbe Ergebnis">
</picture>

## In drei Schritten startklar

1. **Installieren** (eine von drei Optionen):

   ```sh
   # npm-Kanal (veröffentlichte Version, empfohlen)
   dsh plugin --profile web add dsh-primer
   # git-Kanal (aktueller main): dist/ ist nicht eingecheckt, pnpm muss den prepare-Build dieses Pakets erst freigeben
   dsh plugin --profile web add github:PerryLink/dsh-primer#<sha>
   # Tarball-Kanal: nach pnpm pack in diesem Repository
   dsh plugin --profile web add ./dsh-primer-<version>.tgz
   ```

2. **Neu starten und prüfen, dass die Zeile eingebunden ist**:

   ```sh
   dsh --profile web --dump-config | grep -A3 'id: dsh-primer'
   ```

   ```text
   - id: dsh-primer
     name: dsh-primer
   ```

   Im Skill-Katalog der Sitzung sollte `dsh-primer` erscheinen; der Skill-Inhalt stammt aus `SKILL.md` im Paket, und relative Verweise werden über das verzeichnisbasierte `resourceBase` nach `guide/` und `references/` aufgelöst.

3. **60-Sekunden-Selbsttest** (oder einfach zum Agent sagen: „Nutze den dsh-primer-Skill und bau mir ein …-Plugin“):

   ```sh
   npx dsh-primer new hello-plugin                  # TS-Plugin-Repository per Scaffold erzeugen
   cd hello-plugin && npx dsh-primer check --json   # 16 statische Prüfungen
   npx dsh-primer verify                            # Packen + Smoke-Test im sauberen Profil
   ```

**Deinstallieren**: `dsh plugin --profile web remove dsh-primer` (oder die Zeile aus dem Profil-Patch entfernen). Die Skill-Registrierung ist ein Cordis-Effect und wird beim Entfernen rückstandslos zurückgenommen.

> Für die Erstinstallation bitte den npm-Kanal wählen. Der git-Kanal zieht Quellcode ohne eingechecktes `dist/`, weshalb pnpm das `prepare`-Skript ausführen muss und das Paket vorher in `allowBuilds` des Profils aufgenommen werden muss — das ist eine bekannte Hürde bei git-Installationen, kein Bug, aber für den ersten Eindruck unnötig umständlich.

<details>
<summary>Über den DSH-Desktop-Marktplatz installieren</summary>

Alle PerryLink-Plugins lassen sich im eingebauten DSH-Desktop-Marktplatz durchsuchen: **Marketplace → Sources → Add Source → einfügen** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ auswählen**. Die Installation durchläuft weiterhin die npm-Identitätsprüfung des Marktplatzes und erfordert deine Bestätigung. Über den 1024-Store: zuerst `npm i -g dsh1024`, dann `dsh1024 plugin --profile web add dsh-primer`.

</details>

## Kernfunktionen

`dsh-primer` kombiniert eine Wissensdatenbank für die DSH-Plugin-Entwicklung mit einer CLI-Toolchain in einem installierbaren Bundle. Die Wissensdatenbank wird als Agent-Skill `dsh-primer` registriert (in jedem Sitzungskatalog sichtbar; lädt Workflow-Schritte, offizielle Dokumentation und Community-Analysen bei Bedarf); das CLI `dsh-plugin-dev` stellt darauf fünf mechanische Unterbefehle (`new` / `check` / `verify` / `seams` / `compat`) bereit.

- **Plugin-Vertrag und rote Linien** — effect/disposer, Pflichtaufruf von `next()` im Waterfall, Host-eigene Sitzungsereignisse, Modell-Sichtbarkeit ⟺ protokolliert, Schemastery-Konfiguration, UI- und Performance-Regeln.
- **Wortgetreuer Spiegel der offiziellen Dokumentation** — `references/official-docs/`: bytegenaue Kopie der offiziellen Repo-Dokumentation (EN + ZH) zum letzten Prüfstand, einschließlich Seiten, die nie auf der Doku-Website erscheinen.
- **Versions-Kompatibilitätsmatrix und Lehren aller Versionen** — [guide/version-matrix.md](guide/version-matrix.md) und [guide/version-lessons.md](guide/version-lessons.md): Unterschiede zwischen mehreren „latest“-Werten, eingefrorene `latest`-Falle bei Unterpaketen, sechs Generationen von Breaking Changes 0.0.1 → 0.4.0-rc.1 und stillen Fehlermodi, `engines.dsh`-Bereiche und Multi-Tupel, Sitzungsformat-Stammbaum V0→V4.
- **Migrationsleitfäden nach Generation** — [guide/migration-0.2.md](guide/migration-0.2.md) (0.1.6 → 0.2.2-rc.3), [guide/migration-0.3.md](guide/migration-0.3.md) (0.2.2-rc.3 → 0.3.0-rc.4) und [guide/migration-0.4.md](guide/migration-0.4.md) (0.3.0-rc.5 → 0.4.0-rc.1).
- **Cordis-Einstieg, Kernversion und offizielle Skill-Originale** — die fünf Cordis-Konzepte, der DSH-Kern (0.4.0-rc.1 bündelt `@deepseek-ai/cordis@4.3.0`, Upstream `4.0.0-rc.16`; niemals das öffentliche npm-Paket `cordis` verwenden); die Originale von `dsh-doc` / `dsh-upgrade-plugin` liegen im Spiegel, [references/official-plugin-dev-skill.md](references/official-plugin-dev-skill.md) verortet sie, und [guide/cordis-in-dsh.md](guide/cordis-in-dsh.md) dokumentiert die Kernfakten.
- **Quellenprüfbarer Bug-Index** — [guide/unfixed-issues.md](guide/unfixed-issues.md): 22 ungelöste + 11 neu verifizierte Einträge, jeweils mit `path:line`, Workaround und Fix-Commit, plus Vergleichstabelle „Design-Abwägung vs. echter Bug“ und klarem Abschnitt „nicht reproduzierbar“.
- **30+ Praxis-Fallstricke** — mit Ursache und Lösung (doppeltes cordis, tsconfig-Dreierpack, Multi-Frame-zstd-Sitzungen, Windows-Junctions, veraltetes npm `latest`, Kopie bei `file:`-Installation, Live-Patch-Schreibvorgänge…).
- **Community-Tiefenanalysen** — Archiv von 114 Community-Repositories (15 Tiefenanalysen) mit vollständigem Quellenindex für jede Aussage.
- **CLI-Toolchain** — `dsh-plugin-dev new / check / verify / seams / compat`: Scaffolding, statische Prüfungen (inkl. Anzeige-Metadaten und Multi-Patch-Manifesten), Paket-Verifikation, Versions-/Abdeckungsabfragen und Scanner für entfernte APIs; jede Prüfung verlinkt auf das durchgesetzte Skill-Kapitel.
- **Familien-Toolchain-Routing und Spiegelumfang-Entscheidung** — [guide/family-toolchain.md](guide/family-toolchain.md) zeigt, welches Tool für welches Problem zuständig ist, und stellt alle 33 Prüfungen von `dsh-plugin-doctor` den 16 Prüfungen dieses Repos gegenüber; [references/mirror-scope-decision.md](references/mirror-scope-decision.md) belegt, warum „unreferenzierte Inhalte entfernen, um 80% Größe zu sparen“ einer Nachmessung nicht standhielt.
- **Adoptionsstufen (inoffiziell)** — [guide/standards.md](guide/standards.md): Dreistufenmodell DSH-ENTRY / DSH-FLOW / DSH-BOOST, Zwei-Achsen-Tabelle „Adoptionstiefe × Evidenzstatus“, was jede Stufe **nicht** beansprucht, sowie Upgrade-Pfade. GB / GB-T / GB-Z dienen nur als Analogie; die Zertifizierung A–D ist orthogonal zu den drei Stufen.

### Oberflächen

| Oberfläche | Typ | Beschreibung |
|---|---|---|
| `dsh-primer` | skill | Über `ctx.skills` registriert; lädt bei Bedarf `SKILL.md` + `./guide/` + `./references/` |
| `dsh-plugin-dev` | bin (CLI) | Unterbefehle `new` / `check` / `verify` / `seams` / `compat`; keine DSH-Plugin-Zeile |

## Karte der Wissensdatenbank

| Pfad | Inhalt |
|---|---|
| `SKILL.md` | Agent-Skill `dsh-primer`: rote Linien + Entwicklungspfade nach Aufgabentyp |
| `package.json` · `cordis.patch.yml` · `index.js` · `locale/` · `icon.svg` | Installierbares DSH-Bundle: `dsh.bundle.patch`-Manifest, Einstiegspunkt für die Skill-Registrierung und Anzeige-Metadaten für den Plugin Manager |
| `guide/plugin-dev-guide.md` | Vollständiger Entwicklungsleitfaden (10 Kapitel) |
| `guide/version-matrix.md` | Versions-Kompatibilitätsmatrix: Unterschiede zwischen „latest“-Werten, eingefrorenes Unterpaket-`latest`, Generationsbrüche, Peer-Bereichswahl, Sitzungsformat-Stammbaum, L/K-Korridor der 0.2.1/0.2.2-Linie und U/P-Korridor der 0.3.0-Linie |
| `guide/migration-0.2.md` | Migrationsleitfaden für Breaking Changes der 0.2-Generation (§0–§12 bis `0.2.1-alpha.1`, §13 deckt 19 Seams in `0.2.1-alpha.2` ab, §14 deckt 46 Seams der 0.2.2-Linie im rc.3-Paket (`K1`–`K46`) ab) |
| `guide/migration-0.3.md` · `guide/cordis-in-dsh.md` · `guide/surface-atlas.md` | U/P-Migration der 0.3.0-Linie, Cordis-Kernfakten und Atlas der Erweiterungsflächen |
| `guide/unfixed-issues.md` | Quellenprüfbarer Bug-Index + Liste behobener Bugs + Tabelle „Design vs. Bug“ |
| `guide/quick-reference.md` | Einseitige Kurzreferenz (5 Sprachen) |
| `guide/links.md` | Kuratierter URL-Index: offizielle Entwicklungsdoku (Website ↔ lokale Kopie) + Community-Doku + Nur-Repo-Seiten |
| `guide/when-to-retire-a-plugin.md` | Plugin-Stilllegung und Einfrieren: Kriterien und reale Messdaten eines Portfolio-Audits (zweisprachig ZH/EN) |
| `guide/choosing-a-plugin.md` | Plugin-Auswahl: welches Plugin für welche Fähigkeitsfläche passt, inkl. Messwerte und Prüfhinweise (zweisprachig ZH/EN) |
| `guide/family-toolchain.md` | Familien-Toolchain-Routing: Problem → Zuständigkeit → zitierbares Artefakt; Gesamttabelle der 33 Prüfungen von `dsh-plugin-doctor` im Abgleich mit den 16 Prüfungen dieses Repos |
| `guide/standards.md` | Adoptionsstufen (inoffiziell): drei Stufen DSH-ENTRY / DSH-FLOW / DSH-BOOST und Zwei-Achsen-Tabelle (zweisprachig ZH/EN) |
| `references/official-docs/` | Wortgetreue Kopie der offiziellen Repo-Dokumentation (EN + ZH), Aktualitätsstempel in `SNAPSHOT.md` |
| `references/official-plugin-dev-skill.md` | Fundort und Abweichungen der eingebauten offiziellen Skills (Originale unter `references/official-docs/packages/preset/agent-preset/skills/**`) |
| `references/mirror-scope-decision.md` | Entscheidungsprotokoll zum Spiegelumfang: warum wir nicht nach „Null-Referenzen“ kürzen (mit reproduzierbarem Messskript) |
| `references/*.md` | Rechercheberichte: Repo-Doku, Website, Cordis, Artikel, Community-Ökosystem, Archiv aus 114 Repos (15 Tiefenanalysen) |
| `scripts/` | Idempotente Download-Skripte + Integritätsprüfer + Topic-Snapshot-Generator + Grafik-Generator für dieses README |
| `bin/` · `src/cli/` · `dist/` | `dsh-plugin-dev`-CLI: Scaffold, Checker, Verifier (TypeScript, gebündelt mit tsdown) |
| `templates/` | TS- und JS-Scaffolding-Vorlagen: Vertrags-Template, Config, Tests, `cordis.patch.yml`, Locale-Metadaten, Icon, fünfsprachiges README |
| `downloads/` | Roh-Snapshots — von `scripts/` erzeugt, nicht im Repository eingecheckt |
| `data/` | `facts.json` (einzige Quelle für Selbstangaben), `seams/index.json` (abfragbarer Seam-Index), `upgrade-guides.json` (Katalog aus 283 offiziellen Guides), `standards.json` |

## CLI-Toolchain

Das Bundle bringt das laufzeitabhängigkeitsfreie CLI `dsh-plugin-dev` mit (`bin/` → per tsdown gebautes `dist/dsh-plugin-dev.js`). Jede Prüfung referenziert das zugehörige Skill-Kapitel, sodass der Agent manuell weiterprüfen kann.

```sh
dsh-plugin-dev new <name> [--lang ts|js] [--dir <path>] [--force] [--git]
dsh-plugin-dev check [--cwd <dir>] [--json] [--strict]
dsh-plugin-dev verify [--cwd <dir>] [--dsh <bin>] [--pnpm <bin>]
dsh-plugin-dev seams <query> | --since <version> | --coverage   # versioned seam lookup / coverage
dsh-plugin-dev compat [--cwd <dir>] [--target <version>] [--json] [--strict]
```

| Unterbefehl | Aufgabe |
|---|---|
| `new <name>` | Erzeugt ein TS- oder JS-Plugin-Repository: Vertragsvorlage `src/index.ts`, Schemastery-Config, Tests, tsdown/vitest, vollständig kommentierte `cordis.patch.yml`, fünfsprachiges README. Idempotent; überschreibt ohne `--force` keine nicht-leeren Verzeichnisse. |
| `check` | Statische Prüfung: Gültigkeit von `cordis.patch.yml`, `package.json`-Metadaten (`dsh.bundle.patch`-Verweis, Peer-Abhängigkeiten, engines, `files`-Whitelist), Konsistenz der fünfsprachigen READMEs, Muster für rote Linien. Gibt CI-taugliches JSON aus. |
| `verify` | Packt mit `pnpm pack` und installiert in ein sauberes mkdtemp-`DSH_HOME`-Profil für einen Install/Start/Remove-Smoke-Test (entspricht `verify:self-contained`). Bei Fehlern werden Log-Ende und Hinweise ausgegeben. |
| `seams` | Abfrage des Seam-Index: findet APIs per ID/Begriff, `--since` listet strukturierte Änderungen nach einer Zielversion, `--coverage` zeigt noch unstrukturierte offizielle Guides; Exit-Code 3 bei Überschreitung der Abdeckung. |
| `compat` | Scannt ein Plugin anhand hinterlegter Seams nach alten API-Tokens und trennt drei Lückenkategorien (nicht durchsuchbar / Laufzeit / nicht erfasst); beratend, bricht erst mit `--strict` bei Treffern ab. |

### Upstream-Roadmap

`dsh-plugin-dev` ist ein Upstream-Kandidat für das offizielle Plugin-Entwicklungs-CLI (Planungspunkt C12): Scaffold/Checker/Verifier bilden die mechanische Ebene, `SKILL.md` + `guide/` bleiben die kognitive Ebene.

## Beispiele

Nachfolgend echte Einstiegspunkte des Plugins — nach der Installation genügt ein Aufruf.

### Ausführliches Beispiel

**Befehl**

```sh
dsh-plugin-dev seams L3
```

**Ausgabe**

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

### Fehlerzweig

**Eingabe**

```text
node bin/dsh-plugin-dev.js seams no-such-seam-xyz
```

**Ausgabe**

```text
no seam or capability matches "no-such-seam-xyz". This is an absence of evidence in the knowledge base, not evidence that the API is absent from your target host — check references/official-docs/ before concluding either way.
```

*Observed from `src/cli/lib/seams.ts:122-130; src/cli/commands/seams.ts:87-92; tests/seams.test.ts:88-90`*

### Kurzbeispiel

`dsh-plugin-dev check --json` · `dsh-plugin-dev seams L3`

## Konfiguration

Das Skill-Bundle exponiert keine Schemastery-`Config` — es registriert lediglich die Wissensdatenbank als Agent-Skill ohne konfigurierbare Schlüssel; `cordis.patch.yml` macht nur `insert` für die eigene Zeile. Alle einstellbaren Optionen gehören zum `dsh-plugin-dev`-CLI und werden über Flags sowie `DSH_PLUGIN_DEV_*`-Umgebungsvariablen gelesen.

| Schlüssel | Flag | Umgebungsvariable | Standardwert |
|---|---|---|---|
| `DSH_PLUGIN_DEV_TEMPLATES` | — | `DSH_PLUGIN_DEV_TEMPLATES` | `<package>/templates` |
| `--dsh` | `--dsh` | `DSH_PLUGIN_DEV_DSH` | `dsh` |
| `--pnpm` | `--pnpm` | `DSH_PLUGIN_DEV_PNPM` | `pnpm` |
| `--timeout` | `--timeout` | `DSH_PLUGIN_DEV_TIMEOUT` | `300000` ms |
| `--smoke-timeout` | `--smoke-timeout` | `DSH_PLUGIN_DEV_SMOKE_TIMEOUT` | `120000` ms |

Zum Deaktivieren: die Zeile aus dem Profil-Patch löschen oder `dsh plugin --profile web remove dsh-primer` ausführen.

<details>
<summary>Vollständige Patch-Datei (cordis.patch.yml, 9 Zeilen)</summary>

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
<summary>Behandelt die Wissensdatenbank veraltete Doku stillschweigend als aktuell?</summary>

Nein, es gibt kein stilles Veralten. Quell-Commit, Quell-Tag, Synchronisationszeitpunkt und Seitenzahl des offiziellen Doku-Spiegels sind in `references/official-docs/SNAPSHOT.md` fixiert; `.github/workflows/docs-drift.yml` vergleicht wöchentlich das **neueste Upstream-Release-Tag** mit dem fixierten Tag/Commit, öffnet bei Abweichungen ein Issue mit den geänderten Dateien und überlässt die Aktualisierung dem manuellen Lauf von `scripts/sync-official-docs.ps1 -Ref <tag>`. `data/facts.json` ist die einzige Quelle für Selbstangaben, und `check:facts` blockiert Abweichungen.

</details>

<details>
<summary>Verändert die Installation im Profil meine Konfiguration oder andere Plugins?</summary>

Nein. Der Bundle-Patch macht nur `insert` für seine eigene Zeile (`id: dsh-primer`) und überschreibt niemals die `config` eingebauter Zeilen; das Plugin registriert in `apply()` lediglich einen Skill über `ctx.skills`, verpackt in `ctx.effect()`, sodass Stopp oder Hot-Reload alles rückgängig machen. Es registriert weder Tools, Befehle, Client-Slots noch `webServer`-Präfixe und lauscht nicht auf reihenfolgekritische Events wie `agent/pre-step`.

</details>

<details>
<summary>Geht das Plugin ins Netz oder ruft es Modelle auf?</summary>

Nein. Zur Laufzeit liest es ausschließlich die eigenen mitgelieferten `guide/`- und `references/`-Dateien — keine Netzwerkanfragen, keine Schreibzugriffe, keine Modellaufrufe; `package.json#dshWorkshop.permissions` deklariert nur `filesystem:read`. Netzwerkzugriff wird nur benötigt, wenn du selbst `scripts/download-*.ps1` ausführst, um Roh-Snapshots in `downloads/` zu erzeugen.

</details>

<details>
<summary>Wie bleiben die mehrsprachigen READMEs und Zahlen in der Wissensdatenbank synchron?</summary>

Fünf Gates laufen in der CI: `check:readmes` prüft Kapitelstruktur und Konfigurationsschlüssel über alle Sprach-READMEs hinweg, `check:parity` vergleicht die Blockanzahl je Abschnitt, `check:facts` gleicht Selbstangaben mit `data/facts.json` ab, `check:guides` hält den Upgrade-Guide-Katalog synchron zum Spiegel, und `check:ps1-bom` stellt sicher, dass PowerShell-Skripte ihren UTF-8-BOM behalten; zusätzlich prüft `scripts/verify-kit.ps1` kritische Pfade und relative Links.

</details>

## Sicherheitsgrenzen

- **Schreibgeschützte Wissensdatenbank.** Das Bundle liest nur eigene Dateien; niemals Schreibzugriffe, Netzwerkverkehr oder Modellaufrufe.
- **Offizielle Dokumentation ist eine wortgetreue Kopie.** `references/official-docs/` wird in diesem Repo niemals bearbeitet; Fehler werden Upstream gemeldet und nur über `scripts/sync-official-docs.ps1` neu synchronisiert.
- **Verbreitungsgrenzen.** Gebündelte Inhalte Dritter behalten ihre Upstream-Lizenzen; siehe [NOTICE.md](NOTICE.md) (z. B. `downloads/` nur lokal, `awesome-dsh-plugins` nicht weiterverbreiten).

## Berechtigungen & Daten

- **Berechtigungen**: `package.json#dshWorkshop.permissions` deklariert ausschließlich `filesystem:read`; in `apply()` liest das Plugin die paketinterne `SKILL.md`, und relative Verweise werden über das verzeichnisbasierte `resourceBase` auf `guide/` und `references/` aufgelöst.
- **Daten**: Nur Lesezugriff — kein Schreiben in den Workspace oder außerhalb des Profils; keine Telemetrie und keine Datenübertragung an PerryLink. Die Aufbewahrung von Sitzungen und Logs steuert allein der Host.

## Bekannte Einschränkungen

- **Die offizielle Dokumentation ist ein Snapshot.** Der Spiegel ist auf ein Release-Tag fixiert (aktuell `dsh-v0.3.0-rc.4` / `22a53e17`); bei neuen Upstream-Releases mit `node scripts/sync-official-docs.mjs --ref <tag>` (plattformübergreifend) oder `pwsh -File scripts/sync-official-docs.ps1 -Ref <tag>` (Windows) neu synchronisieren; `node scripts/check-docs-drift.mjs` prüft auf neuere Release-Tags. Aktualitätsstempel und Commit-Hash stehen in `references/official-docs/SNAPSHOT.md`.
- **`downloads/` wird per Skript erzeugt und nicht eingecheckt.** Roh-Snapshots (Community-Repo-Archive, Discussions, Artikel) müssen vor der Nutzung über `scripts/download-*.ps1` erzeugt werden.
- **Inhalte von `awesome-dsh-plugins` bleiben lokal.** Der Upstream schränkt die Nutzung auf den internen Gebrauch ein, daher erfolgt keine Weiterverbreitung im Repository.

## Interoperabilität mit anderen DSH-Plugins

Dieses Plugin **stört keine** anderen Plugins:

- **Einzige Abhängigkeit ist der `skills`-Service.** Registriert genau einen Skill über `ctx.skills`, importiert keine Host-Interna und stellt keine eigenen Service-Keys bereit.
- **Keine Tool-/Befehlskonflikte.** Registriert weder Tools noch Befehle und belegt daher keine Namen.
- **Keine Slot- oder HTTP-Routenkonflikte.** Registriert weder Client-Slot-Keys noch `webServer`-Präfixe.
- **Keine Patch-Layer-Konflikte.** Der Bundle-Patch macht nur `insert` für seine eigene Zeile und überschreibt nie die `config` eingebauter Zeilen.
- **Keine Listener auf geteilten Events.** Lauscht nicht auf reihenfolgekritische Events und kann keine Waterfall-Kette abbrechen.
- **Registrierung als Effect.** `ctx.effect(() => ctx.skills.register(...))` — Stopp oder Hot-Reload ziehen den Beitrag automatisch zurück.

## Kompatibilität

| Dimension | Status |
|---|---|
| Harness | `engines.dsh` = `>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`. Aktuelle Host-Linie: npm `latest` = `0.3.0-rc.4`, `next` = `0.3.0-rc.4`, `alpha` = `0.3.0-alpha.1`, neuestes Tag = `dsh-v0.3.0-rc.4`; **es gibt keine stabile Version** — alle 55 npm-Versionen und 50 GitHub-Releases sind Prereleases. Der offizielle Doku-Spiegel ist auf Release-Tag `dsh-v0.3.0-rc.4` (`22a53e17…`, synchronisiert 2026-12-18, 1047 md-Dateien / 521 ZH/EN-Paare) fixiert. |
| Node | `^24.22.3 || >=26.13.1` |
| Plattform | Überall, wo DSH läuft (reines ESM-Bundle; kein nativer Code, kein Netzwerk) |
| Modell | Beliebig (ruft kein Modell auf: der Skill-Text wird vom Host in den Kontext injiziert) |

## Veröffentlichungskanäle

Alle Kanäle lösen direkt aus diesem Repository oder über npm auf — **ein einziger Tag-Push aktualisiert alle Kanäle**:

| Kanal | Quelle der Wahrheit | Aktualisierung |
|---|---|---|
| npm (`dsh-primer`) | `package.json` dieses Repos | `v*`-Tag startet `.github/workflows/release.yml`: `verify-kit`-Gate → Prüfung des CHANGELOG-Abschnitts → `npm publish --provenance` (überspringt bereits existierende Versionen) |
| GitHub Release | Dasselbe Tag | Idempotent im selben Workflow erstellt |
| Badges (npm-Version, dshfind, OpenSSF, DSH Market) | Live-Abfrage | Kein Release nötig — jeder Aufruf liest live aus npm/Registry |
| DSH Desktop Market / dsh1024 | npm | Der Marktplatz installiert direkt das npm-Paket; sofort nach Veröffentlichung installierbar, ohne einzelne Einreichungen |

## Ökosystem & Qualität

- [npm-Paketseite](https://www.npmjs.com/package/dsh-primer) (veröffentlichte Versionen & Downloads)
- [dshfind-Plugin-Seite](https://dshfind.com/plugins/PerryLink/dsh-primer) (Installationen & Ranking)
- [OpenSSF-Scorecard-Bericht](https://securityscorecards.dev/viewer/?uri=github.com/PerryLink/dsh-primer) (gesteuert durch [.github/workflows/scorecard.yml](.github/workflows/scorecard.yml))
- [dsh-plugin-doctor-Prüfbericht](https://github.com/PerryLink/dsh-plugin-doctor#verified-徽章) (Abgleich der Familien-Checkliste mit den 16 Prüfungen dieses Repos siehe [guide/family-toolchain.md](guide/family-toolchain.md))
- [DSH Market](https://dsh.market/) (gelistet)
- **1024-Store-Kanal**: zuerst `npm i -g dsh1024`, dann `dsh1024 plugin --profile web add dsh-primer` (zählt für das Installations-Ranking auf [deepseek1024.com](https://deepseek1024.com))
- [Dokumentationsseite](https://perrylink.github.io/dsh-primer/): jedes Kapitel als eigene Seite, plus maschinenlesbare [llms.txt](https://perrylink.github.io/dsh-primer/llms.txt)

## Wissensdatenbank aktuell halten

```sh
pwsh -File scripts/sync-official-docs.ps1                     # Wortgetreue Doku-Kopie aus lokalem Checkout ziehen
pwsh -File scripts/download-sources.ps1                       # Offizielle Website/Doku, Cordis, Artikel
pwsh -File scripts/download-community-repos.ps1               # Community-Repos (codeload tarballs)
pwsh -File scripts/download-community-articles.ps1            # zh/en/HN-Community-Artikel
pwsh -File scripts/archive-discussions.ps1                    # Offizielle Discussions (erfordert $env:GH_TOKEN)
pwsh -File scripts/gen-topic-snapshot.ps1 -OutDir <dir>       # Bestandsaufnahme zum Topic dsh-plugin
pwsh -File scripts/verify-kit.ps1 -Checkout <checkout>        # Kritische Pfade + Link-Scan + Doku-Drift
```

## Entwicklung

Das Skill-Bundle (`index.js`) ist reines ESM ohne Build-Schritt; das `dsh-plugin-dev`-CLI ist TypeScript und wird mit tsdown gebaut. Gates:

```sh
pnpm install --frozen-lockfile
pnpm run typecheck && pnpm run typecheck:ci
pnpm test
pnpm run build
pnpm run verify:artifacts        # Selbstprüfung + Seam-Abdeckung + llms-Reproduzierbarkeit + Scaffold-Smoke (offline)
pnpm run verify:self-contained   # Packen + Install/Start/Remove-Smoke im sauberen Profil
pnpm run check:readmes           # Konsistenz von Kapitelstruktur und Konfigurationsschlüsseln der READMEs
pnpm run check:guides            # Abgleich Upgrade-Guide-Katalog vs. Spiegel
pnpm run check:parity            # Abschnittsweise Block-Parität über alle Sprach-READMEs
pnpm run check:facts             # Abgleich der Selbstangaben mit data/facts.json
pnpm run build:llms             # llms-full.txt aus 25 Quellen neu bauen
pnpm run check:llms             # Reproduzierbarkeit von llms-full.txt prüfen
pnpm run check:ps1-bom           # UTF-8-BOM der PowerShell-Skripte prüfen
pnpm pack
pwsh -File scripts/verify-kit.ps1   # Kritische Pfade + Link-Scan (mit -Checkout <checkout> für Doku-Drift)
```

Die Grafiken werden programmatisch über [`scripts/gen-readme-assets.py`](scripts/gen-readme-assets.py) erzeugt (Pillow für Hero-Grafiken und Terminal-Animation, handgeschriebenes SVG für das Strukturdiagramm) und überschreiben idempotent `docs/assets/dsh-primer-hero-{zh,en}-{light,dark}.webp`, `docs/assets/dsh-primer-flow-v5-{light,dark}.svg` sowie `docs/assets/dsh-primer-demo.gif`.

Topics: `dsh`, `deepseek-harness`, `dsh-plugin`, `cordis`, `agent-skill`, `plugin-development`, `knowledge-base`, `cli`, `scaffold`, `checker`

## Familie & Dank

Dieses Projekt gehört zur DeepSeek-Harness-Plugin-Familie von [PerryLink](https://github.com/PerryLink) (alle unter Apache-2.0). Wenn dir dieses Plugin geholfen hat, **gib ihm einen Star** — er schaltet keine Funktionen frei, hilft aber den Nächsten, es schneller zu finden.

- [@PerryLink](https://github.com/PerryLink) — Ersteller & Maintainer: Inhalte der Wissensdatenbank, Umbau zum installierbaren Bundle, Ökosystem-Einreichungen und Community-Engineering.
- [@Yisa-yi](https://github.com/Yisa-yi) — **Produktmanagerin**. Durchgehend am Design beteiligt: Lieferform „installierbares Bundle + bedarfsgerechte Agent-Skill-Registrierung“, Informationsarchitektur des 10-Kapitel-Leitfadens, Disziplin „jeder Fakt verlinkt seine Quelle“, Trennung in kognitive Ebene (`SKILL.md` + `guide/`) und mechanische Ebene (`dsh-plugin-dev new / check / verify / seams / compat`) sowie die Evidenzstandards in `guide/unfixed-issues.md` und die Einfrier-/Stilllegungskriterien in `guide/when-to-retire-a-plugin.md`.
- Die laufende Pflege wird von DeepSeek-Harness-Agents unterstützt (sie haben keinen GitHub-Account und werden hier der Transparenz halber aufgeführt, nicht als Contributors).

<details>
<summary>Alle Plugins anzeigen</summary>

| Plugin | Status |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 Eingefroren — siehe Repo-README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 Stillgelegt — siehe Repo-README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 Eingefroren — siehe Repo-README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 Eingefroren — siehe Repo-README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 Eingefroren — siehe Repo-README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 Eingefroren — siehe Repo-README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 Eingefroren — siehe Repo-README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 Eingefroren — siehe Repo-README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 Eingefroren — siehe Repo-README |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 Eingefroren — siehe Repo-README |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 Eingefroren — siehe Repo-README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 Eingefroren — siehe Repo-README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 Stillgelegt — siehe Repo-README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 Stillgelegt — siehe Repo-README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>

## License

[LICENSE](LICENSE) (Apache License 2.0) © 2026 dsh-primer contributors — eigene Texte (`SKILL.md`, `guide/`, `references/`, `scripts/`, dieses README) stehen unter Apache-2.0; für gebündelte Inhalte Dritter siehe [NOTICE.md](NOTICE.md).

<p align="center"><sub>Apache-2.0 · Community-Plugin, nicht mit DeepSeek verbunden.</sub></p>

## Toolchain & Upstream (Fakten, 2026-12)

- Dieses Repository konzentriert sich auf Versionsarchiv, versionsübergreifende Migration und Spiegelung der offiziellen Dokumentation (`seams` / `compat`); alltägliche Plugin-Prüfungen, Leitfäden und Generatoren liegen jeweils in `dsh-standards`, `dsh-plugin-guide` und `dsh-plugin-start`.
- Upstream: `dsh-plugin-hub` `main` hat eine versionsbewusste Prüfung von npm-Metadaten aufgenommen ([`4f3a560`](https://github.com/dshplugin/dsh-plugin-hub/commit/4f3a560), 2026-11-09); der Umfang beschränkt sich auf npm-Metadaten bei der Installation, führt ENTRY nicht aus und stellt keine Empfehlung dar.
