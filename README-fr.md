<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-hero-en-dark.webp">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-hero-en-light.webp" width="100%" alt="dsh-primer : demandez d'abord la version de l'hôte — la base de connaissances se charge comme skill d'agent à la demande ; seuls name + description restent dans le catalogue, SKILL.md se charge au déclenchement et guide/ + references/ ne sont lus qu'au besoin ; accompagné du CLI dsh-plugin-dev new / check / verify / seams / compat">
</picture>

# dsh-primer

Version actuelle `0.6.4`.

**Demandez d'abord la version ciblée — faites coder l'agent contre la ligne d'hôte réelle plutôt que de mémoire.**

Base de connaissances de développement de plugins pour DeepSeek Harness : miroir verbatim de la documentation officielle, matrice de compatibilité, seams de migration et pièges vérifiés, empaquetés en skill d'agent à la demande — accompagnés du CLI `dsh-plugin-dev new / check / verify / seams / compat`.

Dernière vérification : DeepSeek Harness `dsh-v0.4.0-rc.1` (2026-12-29, `@deepseek-ai/cordis@4.3.0` intégré ; miroir hors ligne de la documentation officielle figé sur `dsh-v0.3.0-rc.4`).

[Installation](#démarrer-en-trois-étapes) · [Configuration](#configuration) · [FAQ](#faq) · [简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-%E2%89%A50.2.1%20%3C0.4.0-4B67B4?style=flat-square&labelColor=2B3245)](#compatibilité)
[![npm](https://img.shields.io/npm/v/dsh-primer?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-primer)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-primer/verify.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-primer/actions/workflows/verify.yml)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9-339933?style=flat-square&labelColor=2B3245)](#compatibilité)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-primer?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-primer/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-primer?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-primer)
[![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-primer?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-primer?ref=badge)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/PerryLink/dsh-primer/badge)](https://securityscorecards.dev/viewer/?uri=github.com/PerryLink/dsh-primer)
[![DSH Market](https://img.shields.io/badge/DSH_Market-listed-4B67B4?style=flat-square&labelColor=2B3245)](https://dsh.market/)

```sh
dsh plugin --profile <name> add dsh-primer
```

</div>

<sub>Plugin communautaire, non affilié à DeepSeek. Dépôt canonique : <https://github.com/PerryLink/dsh-primer>.</sub>

## Ce que c'est

![Rendu illustratif de la sortie terminal de dsh-primer](https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-demo.gif)

*Animation illustrative (Illustrative mockup) : images rendues à partir des sorties réelles de ce dépôt, pas une capture d'écran directe.*

`dsh-primer` réunit tout le nécessaire pour développer des plugins DSH dans un bundle installable : d'un côté la base de connaissances, enregistrée comme skill d'agent `dsh-primer` (visible dans le catalogue de chaque session, chargeant étapes de travail, documentation officielle et analyses communautaires à la demande) ; de l'autre le CLI `dsh-plugin-dev` sans dépendance runtime, qui fournit cinq sous-commandes mécaniques (new / check / verify / seams / compat).

Maintenu par la communauté, **non** officiel DeepSeek. DeepSeek Harness est en aperçu développeur et publie régulièrement des changements cassants ; en cas de doute, la documentation officielle dans `references/official-docs/` fait foi.

Pourquoi ne pas lire uniquement la documentation officielle ? Parce qu'elle s'adresse à ceux qui savent déjà quelle page ouvrir, alors que DSH publie une préversion cassante tous les 1,7 à 2,8 jours. Ce plugin comble les trois écarts les plus coûteux en temps :

| Écart | Ce que ce plugin apporte |
|---|---|
| **« Contre quelle version suis-je vraiment en train de développer ? »** | [Matrice des versions](guide/version-matrix.md) + [Leçons d'évolution multi-versions](guide/version-lessons.md) : cinq valeurs qui se disent « latest », piège du tag `latest` figé sur les sous-paquets, six générations de ruptures et modes de panne silencieuse, et choix des plages `engines.dsh`. **Il n'existe aucune version stable.** |
| **« Qu'est-ce que cette version a cassé ? »** | [migration-0.2.md](guide/migration-0.2.md) (0.1.6 → 0.2.2-rc.3), [migration-0.3.md](guide/migration-0.3.md) (couloir U/P 0.2.2-rc.3 → 0.3.0-rc.4) et [migration-0.4.md](guide/migration-0.4.md) (0.3.0-rc.5 → 0.4.0-rc.1, dont Cordis 4.3.0, migration `MessageSourceMap` et liste des API supprimées). |
| **« Mon plugin est-il vraiment conforme ? »** | [CLI zéro dépendance](SKILL.md) (`dsh-plugin-dev new / check / verify / seams / compat` intégré ici, distinct du plugin autonome `dsh-plugin-dev`) + [miroir hors ligne verbatim de la doc officielle](references/official-docs/), pour que l'agent cite la page exacte au lieu de deviner. |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-primer/main/docs/assets/dsh-primer-flow-v5-light.svg" width="100%" alt="Architecture double canal de dsh-primer : un même bundle en lecture seule réparti entre couche cognitive (enregistrement skill → 1 entrée catalogue → lecture à la demande) et couche mécanique (new / check / verify / seams / compat), convergeant vers le même verdict">
</picture>

## Démarrer en trois étapes

1. **Installer** (trois options) :

   ```sh
   # Canal npm (version publiée, recommandé)
   dsh plugin --profile web add dsh-primer
   # Canal git (dernier main) : dist/ n'est pas versionné, pnpm doit autoriser prepare
   dsh plugin --profile web add github:PerryLink/dsh-primer#<sha>
   # Canal tarball : après pnpm pack dans ce dépôt
   dsh plugin --profile web add ./dsh-primer-<version>.tgz
   ```

2. **Redémarrer et vérifier le montage de la ligne** :

   ```sh
   dsh --profile web --dump-config | grep -A3 'id: dsh-primer'
   ```

   ```text
   - id: dsh-primer
     name: dsh-primer
   ```

   `dsh-primer` doit apparaître dans le catalogue de skills de la session ; le corps provient de `SKILL.md` et les liens relatifs pointent vers `guide/` et `references/` via le `resourceBase` de type répertoire.

3. **Auto-vérification en 60 secondes** (ou demandez simplement à l'agent : « utilise la skill dsh-primer pour créer un plugin … ») :

   ```sh
   npx dsh-primer new hello-plugin                  # Génère un dépôt de plugin TS
   cd hello-plugin && npx dsh-primer check --json   # 16 vérifications statiques
   npx dsh-primer verify                            # Empaquetage + smoke sur profil vierge
   ```

**Désinstallation** : `dsh plugin --profile web remove dsh-primer` (ou supprimez la ligne du patch de profil). L'enregistrement du skill est un effect Cordis : il est entièrement annulé à la désinstallation.

> Privilégiez le canal npm pour une première installation. Le canal git récupère les sources sans `dist/`, ce qui impose d'ajouter le paquet à `allowBuilds` dans le profil pour exécuter `prepare` — une contrainte connue du mode git, pas un bug, mais moins fluide au démarrage.

<details>
<summary>Installer depuis le marché DSH Desktop</summary>

Tous les plugins PerryLink sont accessibles depuis le marché intégré de DSH Desktop : **Marché → Sources → Ajouter une source → coller** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ sélectionner**. L'installation reste soumise à la vérification d'identité npm et à votre confirmation. Canal boutique 1024 : `npm i -g dsh1024`, puis `dsh1024 plugin --profile web add dsh-primer`.

</details>

## Capacités clés

`dsh-primer` rassemble une base de connaissances de développement DSH et une chaîne d'outils CLI dans un seul bundle installable. La base s'enregistre comme skill d'agent `dsh-primer` (visible dans chaque catalogue de session, chargeant procédures, doc officielle et analyses communautaires à la demande) ; le CLI `dsh-plugin-dev` propose par-dessus cinq sous-commandes mécaniques (new / check / verify / seams / compat).

- **Contrats de plugin et lignes rouges** — effect/disposer, appel obligatoire à `next()` dans les waterfalls, événements de session réservés à l'hôte, visible au modèle ⟺ enregistré, configuration Schemastery, règles UI et performance.
- **Miroir verbatim de la doc officielle** — `references/official-docs/` : copie exacte (anglais + chinois) du dépôt officiel, identique octet pour octet à la capture vérifiée, y compris les pages absentes du site web.
- **Matrice d'adaptation et leçons multi-versions** — [guide/version-matrix.md](guide/version-matrix.md) et [guide/version-lessons.md](guide/version-lessons.md) : différences entre les « latest », piège du `latest` figé, six générations de ruptures 0.0.1 → 0.4.0-rc.1 et pannes silencieuses, plages `engines.dsh` et lignée de format de session V0→V4.
- **Guides de migration par génération** — [guide/migration-0.2.md](guide/migration-0.2.md) (0.1.6 → 0.2.2-rc.3), [guide/migration-0.3.md](guide/migration-0.3.md) (0.2.2-rc.3 → 0.3.0-rc.4) et [guide/migration-0.4.md](guide/migration-0.4.md) (0.3.0-rc.5 → 0.4.0-rc.1).
- **Cordis, version du noyau et skills officielles** — les cinq concepts de Cordis, noyau DSH (`@deepseek-ai/cordis@4.3.0` intégré dans 0.4.0-rc.1, amont `4.0.0-rc.16` ; ne jamais utiliser le paquet public npm `cordis`) ; textes officiels `dsh-doc` / `dsh-upgrade-plugin` inclus, repérage dans [references/official-plugin-dev-skill.md](references/official-plugin-dev-skill.md) et faits noyau dans [guide/cordis-in-dsh.md](guide/cordis-in-dsh.md).
- **Index de bugs sourcés** — [guide/unfixed-issues.md](guide/unfixed-issues.md) : 22 bugs ouverts + 11 entrées nouvellement vérifiées, chacun avec `path:line`, contournement et commit correctif, plus un tableau « choix de conception vs vrai bug » et une section « non reproductible ».
- **30+ pièges de terrain** — cause racine et correctif (double copie Cordis, trio tsconfig, sessions zstd multi-trames, jonctions Windows, `latest` npm obsolète, copie d'installation `file:`, écriture patch en direct…).
- **Analyses communautaires** — archive de 114 dépôts communautaires (15 analyses approfondies), chaque fait relié à sa source exacte.
- **Chaîne d'outils CLI** — `dsh-plugin-dev new / check / verify / seams / compat` : génération, contrôles statiques (métadonnées d'affichage et manifestes multi-patch inclus), vérification de paquet, requêtes de versions/couverture et scan d'API supprimées ; chaque contrôle renvoie au chapitre de skill qu'il applique.
- **Routage de la famille d'outils et périmètre du miroir** — [guide/family-toolchain.md](guide/family-toolchain.md) relie chaque problème à son outil et croise les 33 contrôles de `dsh-plugin-doctor` avec les 16 contrôles de ce dépôt ; [references/mirror-scope-decision.md](references/mirror-scope-decision.md) documente pourquoi la suppression du contenu « non cité » pour gagner 80 % de taille ne tient pas à la mesure.
- **Niveaux d'adoption (non officiel)** — [guide/standards.md](guide/standards.md) : modèle en trois couches DSH-ENTRY / DSH-FLOW / DSH-BOOST, tableau « profondeur d'adoption × état des preuves », limites explicites de chaque couche et chemin d'évolution. GB / GB-T / GB-Z sont des analogies uniquement ; les notes A–D sont orthogonales.

### Surfaces

| Surface | Type | Description |
|---|---|---|
| `dsh-primer` | skill | Enregistrée via `ctx.skills` ; charge `SKILL.md` + `./guide/` + `./references/` à la demande |
| `dsh-plugin-dev` | bin (CLI) | Sous-commandes `new` / `check` / `verify` / `seams` / `compat` ; pas une ligne de plugin DSH |

## Carte de la base de connaissances

| Chemin | Contenu |
|---|---|
| `SKILL.md` | Skill d'agent `dsh-primer` : lignes rouges + parcours de développement par type de tâche |
| `package.json` · `cordis.patch.yml` · `index.js` · `locale/` · `icon.svg` | Bundle DSH installable : manifeste `dsh.bundle.patch`, entrée d'enregistrement du skill et métadonnées d'affichage lues par Plugin Manager |
| `guide/plugin-dev-guide.md` | Guide complet de développement (10 chapitres) |
| `guide/version-matrix.md` | Matrice d'adaptation : sens des « latest », gel des sous-paquets, ruptures par génération, plages peer, lignée de formats de session, couloirs L/K (0.2.1/0.2.2) et U/P (0.3.0) |
| `guide/migration-0.2.md` | Guide de migration 0.2 (§0–§12 jusqu'à `0.2.1-alpha.1`, §13 couvrant 19 seams `0.2.1-alpha.2`, §14 couvrant 46 seams 0.2.2 (`K1`–`K46`)) |
| `guide/migration-0.3.md` · `guide/cordis-in-dsh.md` · `guide/surface-atlas.md` | Migration U/P 0.3.0, faits noyau Cordis et atlas des surfaces d'extension |
| `guide/unfixed-issues.md` | Index sourcé des bugs + liste corrigée + tableau conception vs bug |
| `guide/quick-reference.md` | Aide-mémoire en une page (5 langues) |
| `guide/links.md` | Index d'URL sélectionnées : documentation officielle (site ↔ copie locale) + liens communautaires + pages dépôt uniquement |
| `guide/when-to-retire-a-plugin.md` | Retrait et gel d'un plugin : critères et mesures d'un audit de portefeuille (bilingue ZH/EN) |
| `guide/choosing-a-plugin.md` | Choix d'un plugin : quel outil pour chaque capacité, avec mesures et alertes (bilingue ZH/EN) |
| `guide/family-toolchain.md` | Routage de la famille d'outils : problème → propriétaire → artefact ; 33 contrôles `dsh-plugin-doctor` croisés avec nos 16 contrôles |
| `guide/standards.md` | Niveaux d'adoption (non officiel) : trois couches DSH-ENTRY / DSH-FLOW / DSH-BOOST et tableau à deux axes (bilingue ZH/EN) |
| `references/official-docs/` | Copie verbatim de la documentation officielle (EN + ZH), horodatage dans `SNAPSHOT.md` |
| `references/official-plugin-dev-skill.md` | Emplacement et différences des skills intégrées officielles (textes dans `references/official-docs/packages/preset/agent-preset/skills/**`) |
| `references/mirror-scope-decision.md` | Décision de périmètre du miroir : pourquoi ne pas couper selon « zéro citation » (avec script de mesure) |
| `references/*.md` | Rapports d'étude : doc dépôt, site, Cordis, articles, écosystème communautaire, archive de 114 dépôts (15 analyses approfondies) |
| `scripts/` | Scripts de téléchargement idempotents + vérificateurs d'intégrité + générateur d'instantanés + génération des visuels README |
| `bin/` · `src/cli/` · `dist/` | CLI `dsh-plugin-dev` : générateur, vérificateur, validateur (TypeScript, bundlé par tsdown) |
| `templates/` | Squelettes TS + JS : contrat, Config, tests, `cordis.patch.yml`, métadonnées locale, icône, README multilingues |
| `downloads/` | Instantanés bruts — générés par `scripts/`, non suivis dans git |
| `data/` | `facts.json` (source unique des chiffres), `seams/index.json` (index des seams), `upgrade-guides.json` (283 guides officiels), `standards.json` |

## Chaîne d'outils CLI

Le bundle inclut le CLI `dsh-plugin-dev` sans dépendance runtime (`bin/` → `dist/dsh-plugin-dev.js` via tsdown). Chaque contrôle cite la section de skill qu'il applique afin que l'agent puisse poursuivre l'audit.

```sh
dsh-plugin-dev new <name> [--lang ts|js] [--dir <path>] [--force] [--git]
dsh-plugin-dev check [--cwd <dir>] [--json] [--strict]
dsh-plugin-dev verify [--cwd <dir>] [--dsh <bin>] [--pnpm <bin>]
dsh-plugin-dev seams <query> | --since <version> | --coverage   # versioned seam lookup / coverage
dsh-plugin-dev compat [--cwd <dir>] [--target <version>] [--json] [--strict]
```

| Sous-commande | Rôle |
|---|---|
| `new <name>` | Génère un dépôt de plugin TS ou JS : modèle `src/index.ts`, Config Schemastery, tests, tsdown/vitest, `cordis.patch.yml` commenté et README multilingues. Idempotent ; refuse d'écraser un dossier non vide sans `--force`. |
| `check` | Contrôle statique : validité de `cordis.patch.yml`, métadonnées `package.json` (`dsh.bundle.patch`, peers, engines, liste blanche `files`), cohérence des README et lignes rouges d'ingénierie. Sortie JSON exploitable en CI. |
| `verify` | Lance `pnpm pack` puis installe/démarre/désinstalle dans un profil `DSH_HOME` temporaire vierge (aligné sur `verify:self-contained`). En cas d'échec, affiche la fin des logs et des pistes. |
| `seams` | Interroge l'index des seams : recherche par id/mot, `--since` liste les changements structurés depuis une version, `--coverage` liste les guides officiels non structurés ; code de sortie 3 au-delà de la couverture. |
| `compat` | Scanne les anciens tokens d'API d'un plugin à l'aide des seams connus et sépare les trois angles morts (non cherchable / runtime / non indexé) ; consultatif sauf avec `--strict`. |

### Feuille de route amont

`dsh-plugin-dev` est candidat amont pour le CLI officiel de développement de plugins (élément C12) : générateur, vérificateur et validateur forment la couche mécanique, tandis que `SKILL.md` + `guide/` restent la couche cognitive.

## Exemples

Points d'entrée réels du plugin ; invoquez-en un après installation.

### Exemple détaillé

**Commande**

```sh
dsh-plugin-dev seams L3
```

**Sortie**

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

### Cas d'échec

**Entrée**

```text
node bin/dsh-plugin-dev.js seams no-such-seam-xyz
```

**Sortie**

```text
no seam or capability matches "no-such-seam-xyz". This is an absence of evidence in the knowledge base, not evidence that the API is absent from your target host — check references/official-docs/ before concluding either way.
```

*Observed from `src/cli/lib/seams.ts:122-130; src/cli/commands/seams.ts:87-92; tests/seams.test.ts:88-90`*

### Exemples courts

`dsh-plugin-dev check --json` · `dsh-plugin-dev seams L3`

## Configuration

Le bundle de skill n'expose aucun `Config` Schemastery — il enregistre la base de connaissances comme skill d'agent sans clé configurable ; `cordis.patch.yml` se contente d'effectuer un `insert` de sa propre ligne. Tous les réglages portent sur le CLI `dsh-plugin-dev` via options et variables d'environnement `DSH_PLUGIN_DEV_*`.

| Clé | Option | Variable d'environnement | Défaut |
|---|---|---|---|
| `DSH_PLUGIN_DEV_TEMPLATES` | — | `DSH_PLUGIN_DEV_TEMPLATES` | `<package>/templates` |
| `--dsh` | `--dsh` | `DSH_PLUGIN_DEV_DSH` | `dsh` |
| `--pnpm` | `--pnpm` | `DSH_PLUGIN_DEV_PNPM` | `pnpm` |
| `--timeout` | `--timeout` | `DSH_PLUGIN_DEV_TIMEOUT` | `300000` ms |
| `--smoke-timeout` | `--smoke-timeout` | `DSH_PLUGIN_DEV_SMOKE_TIMEOUT` | `120000` ms |

Pour désactiver : supprimez la ligne du patch de profil ou lancez `dsh plugin --profile web remove dsh-primer`.

<details>
<summary>Fichier de patch complet (cordis.patch.yml, 9 lignes)</summary>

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
<summary>La base risque-t-elle de présenter une documentation obsolète comme actuelle ?</summary>

Elle ne dérive jamais silencieusement. Le commit source, le tag, l'horodatage et le nombre de pages du miroir sont inscrits dans `references/official-docs/SNAPSHOT.md` ; `.github/workflows/docs-drift.yml` compare chaque semaine le **dernier tag release** amont avec le tag figé, ouvre une issue en listant les fichiers modifiés et laisse un humain relancer `scripts/sync-official-docs.ps1 -Ref <tag>`. `data/facts.json` est la source unique des chiffres et `check:facts` bloque toute incohérence.

</details>

<details>
<summary>L'installation dans un profil modifie-t-elle ma config ou d'autres plugins ?</summary>

Non. Le patch du bundle n'effectue qu'un `insert` de sa propre ligne (`id: dsh-primer`) sans jamais écraser le `config` d'une ligne intégrée ; `apply()` enregistre un seul skill via `ctx.skills` dans `ctx.effect()`, annulé à l'arrêt ou au rechargement à chaud. Aucun outil, commande, slot client, préfixe `webServer` ou écouteur d'événement sensible à l'ordre (`agent/pre-step`) n'est enregistré.

</details>

<details>
<summary>Le plugin accède-t-il au réseau ou appelle-t-il un modèle ?</summary>

Non. Au runtime, il lit uniquement ses propres dossiers `guide/` et `references/` sans requête réseau, sans écriture et sans appel de modèle ; `package.json#dshWorkshop.permissions` ne déclare que `filesystem:read`. Le réseau n'est utilisé que si vous exécutez manuellement `scripts/download-*.ps1` pour générer `downloads/`.

</details>

<details>
<summary>Comment la cohérence des README multilingues et des chiffres est-elle garantie ?</summary>

Cinq portes tournent en CI : `check:readmes` vérifie la structure des sections et les clés de configuration dans toutes les langues, `check:parity` compare le nombre de blocs par section, `check:facts` vérifie les chiffres face à `data/facts.json`, `check:guides` synchronise l'inventaire des guides de mise à niveau et `check:ps1-bom` préserve le BOM UTF-8 des scripts PowerShell ; `scripts/verify-kit.ps1` contrôle en plus chemins clés et liens relatifs.

</details>

## Limites de sécurité

- **Base de connaissances en lecture seule.** Le bundle lit uniquement ses propres fichiers ; aucune écriture, aucun accès réseau, aucun appel modèle.
- **Copie verbatim de la documentation officielle.** `references/official-docs/` n'est jamais édité localement ; les correctifs remontent en amont et ne reviennent que via `scripts/sync-official-docs.ps1`.
- **Frontières de redistribution.** Les contenus tiers inclus conservent leur licence amont ; voir [NOTICE.md](NOTICE.md) (ex. `downloads/` local uniquement, `awesome-dsh-plugins` non redistribuable).

## Permissions et données

- **Permissions** : `package.json#dshWorkshop.permissions` déclare uniquement `filesystem:read` ; `apply()` lit `SKILL.md` dans le paquet et résout les liens relatifs vers `guide/` et `references/` via `resourceBase`.
- **Données** : lecture seule — aucune écriture dans le workspace ni hors du profil, aucune télémétrie et aucun envoi vers PerryLink. La rétention des sessions et journaux dépend uniquement de l'hôte.

## Limites connues

- **La documentation officielle est un instantané.** Le miroir est figé sur un tag release (actuellement `dsh-v0.3.0-rc.4` / `22a53e17`). Resynchronisez avec `node scripts/sync-official-docs.mjs --ref <tag>` (multiplateforme) ou `pwsh -File scripts/sync-official-docs.ps1 -Ref <tag>` (Windows) ; `node scripts/check-docs-drift.mjs` détecte les nouveaux tags. Voir `references/official-docs/SNAPSHOT.md`.
- **`downloads/` est généré par script et exclu de git.** Les instantanés bruts (dépôts communautaires, Discussions, articles) se créent via `scripts/download-*.ps1`.
- **Le contenu `awesome-dsh-plugins` reste local.** Son dépôt amont impose un usage interne et n'est donc pas redistribué.

## Interopérabilité avec d'autres plugins DSH

Ce plugin **n'interfère pas** avec les autres :

- **Unique dépendance : le service `skills`.** Enregistre un seul skill via `ctx.skills`, n'importe aucune interne hôte et n'expose aucun service.
- **Aucun conflit d'outil ou de commande.** N'enregistre ni outil ni commande, n'occupe aucun nom nu.
- **Aucun conflit de slot ni de route HTTP.** N'enregistre ni slot client ni préfixe `webServer`.
- **Aucun conflit de couche patch.** Le patch ne fait qu'un `insert` de sa propre ligne sans toucher aux lignes intégrées.
- **Aucun écouteur d'événement partagé.** N'écoute aucun événement sensible à l'ordre, aucun risque de court-circuiter un waterfall.
- **Enregistrement via effect.** `ctx.effect(() => ctx.skills.register(...))` garantit le retrait propre à l'arrêt ou au rechargement.

## Compatibilité

| Dimension | État |
|---|---|
| Harness | `engines.dsh` = `>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`. Ligne hôte actuelle : npm `latest` = `0.3.0-rc.4`, `next` = `0.3.0-rc.4`, `alpha` = `0.3.0-alpha.1`, dernier tag = `dsh-v0.3.0-rc.4` ; **aucune version stable** — les 55 versions npm et 50 GitHub Releases sont toutes des préversions. Miroir doc figé sur `dsh-v0.3.0-rc.4` (`22a53e17…`, synchronisé le 2026-12-18, 1047 fichiers md / 521 paires bilingues ZH/EN). |
| Node | `^24.22.3 || >=26.13.1` |
| Plateforme | Partout où DSH fonctionne (bundle ESM pur ; aucun code natif, aucun réseau) |
| Modèle | Tous (aucun appel modèle : le texte du skill est injecté par l'hôte) |

## Canaux de publication

Tous les canaux pointent vers ce dépôt ou npm ; **pousser un tag suffit à tout mettre à jour** :

| Canal | Source de vérité | Mise à jour |
|---|---|---|
| npm (`dsh-primer`) | `package.json` du dépôt | Un tag `v*` déclenche `.github/workflows/release.yml` : porte `verify-kit` → vérification du CHANGELOG → `npm publish --provenance` (ignoré si déjà publié) |
| GitHub Release | Même tag | Créée de manière idempotente par le même workflow |
| Badges (version npm, dshfind, OpenSSF, DSH Market) | Requête temps réel | Aucune action requise — lecture directe sur npm/registre |
| DSH Desktop Market / dsh1024 | npm | Installe directement le paquet npm dès sa publication |

## Écosystème et qualité

- [Page npm](https://www.npmjs.com/package/dsh-primer) (versions publiées et téléchargements)
- [Page dshfind](https://dshfind.com/plugins/PerryLink/dsh-primer) (installations et classement)
- [Rapport OpenSSF Scorecard](https://securityscorecards.dev/viewer/?uri=github.com/PerryLink/dsh-primer) (alimenté par [.github/workflows/scorecard.yml](.github/workflows/scorecard.yml))
- [Rapport de vérification dsh-plugin-doctor](https://github.com/PerryLink/dsh-plugin-doctor#verified-徽章) (correspondance entre les contrôles famille et nos 16 contrôles dans [guide/family-toolchain.md](guide/family-toolchain.md))
- [DSH Market](https://dsh.market/) (référencé)
- **Canal boutique 1024** : `npm i -g dsh1024`, puis `dsh1024 plugin --profile web add dsh-primer` (comptabilisé sur [deepseek1024.com](https://deepseek1024.com))
- [Site de documentation](https://perrylink.github.io/dsh-primer/) : un chapitre par page, plus un [llms.txt](https://perrylink.github.io/dsh-primer/llms.txt) lisible par machine

## Maintenir la base à jour

```sh
pwsh -File scripts/sync-official-docs.ps1                     # Copie verbatim depuis un checkout local
pwsh -File scripts/download-sources.ps1                       # Site/doc officiels, Cordis, articles
pwsh -File scripts/download-community-repos.ps1               # Dépôts communautaires (tarballs codeload)
pwsh -File scripts/download-community-articles.ps1            # Articles communautaires zh/en/HN
pwsh -File scripts/archive-discussions.ps1                    # Discussions officielles ($env:GH_TOKEN requis)
pwsh -File scripts/gen-topic-snapshot.ps1 -OutDir <dir>       # Recensement du sujet dsh-plugin
pwsh -File scripts/verify-kit.ps1 -Checkout <checkout>        # Chemins clés + liens + dérive doc
```

## Développement

Le bundle de skill (`index.js`) est en ESM pur sans étape de build ; le CLI `dsh-plugin-dev` est écrit en TypeScript et bundlé via tsdown. Portes de vérification :

```sh
pnpm install --frozen-lockfile
pnpm run typecheck && pnpm run typecheck:ci
pnpm test
pnpm run build
pnpm run verify:artifacts        # Auto-vérif + couverture seams + llms + smoke générateur (hors ligne)
pnpm run verify:self-contained   # Pack + smoke install/start/remove sur profil vierge
pnpm run check:readmes           # Structure des sections et clés config alignées entre README
pnpm run check:guides            # Inventaire des guides aligné sur le miroir
pnpm run check:parity            # Nombre de blocs identique par section entre README
pnpm run check:facts             # Chiffres cohérents avec data/facts.json
pnpm run build:llms             # Reconstruit llms-full.txt depuis 25 sources
pnpm run check:llms             # Vérifie la reproductibilité de llms-full.txt
pnpm run check:ps1-bom           # Préserve le BOM UTF-8 des scripts PowerShell
pnpm pack
pwsh -File scripts/verify-kit.ps1   # Chemins clés + liens (ajouter -Checkout <checkout> pour la dérive)
```

Les visuels sont générés par [`scripts/gen-readme-assets.py`](scripts/gen-readme-assets.py) (Pillow pour le hero et l'animation terminal, SVG pour le schéma), réexécutable de façon idempotente sur `docs/assets/dsh-primer-hero-{zh,en}-{light,dark}.webp`, `docs/assets/dsh-primer-flow-v5-{light,dark}.svg` et `docs/assets/dsh-primer-demo.gif`.

Topics : `dsh`, `deepseek-harness`, `dsh-plugin`, `cordis`, `agent-skill`, `plugin-development`, `knowledge-base`, `cli`, `scaffold`, `checker`

## Famille et remerciements

Ce projet fait partie de la famille de plugins DeepSeek Harness maintenue par [PerryLink](https://github.com/PerryLink) (tous sous Apache-2.0). Si ce plugin vous a aidé, **laissez une étoile** — cela ne débloque aucune fonctionnalité, mais aide les suivants à le découvrir.

- [@PerryLink](https://github.com/PerryLink) — Créateur et mainteneur : contenu de la base, transformation en bundle installable, soumissions écosystème et ingénierie communautaire.
- [@Yisa-yi](https://github.com/Yisa-yi) — **Chef de produit**. Conception de bout en bout : format « bundle installable + skill d'agent à la demande », architecture du guide en 10 chapitres, discipline « chaque fait cite sa source », séparation couche cognitive (`SKILL.md` + `guide/`) vs couche mécanique (`dsh-plugin-dev new / check / verify / seams / compat`), ainsi que critères de preuves de `guide/unfixed-issues.md` et règles de gel/retrait de `guide/when-to-retire-a-plugin.md`.
- La maintenance quotidienne est assistée par des agents DeepSeek Harness (sans compte GitHub, mentionnés ici par transparence et non comme contributeurs).

<details>
<summary>Afficher tous les plugins</summary>

| Plugin | État |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 Gelé — voir le README du dépôt |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 Retiré — voir le README du dépôt |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 Gelé — voir le README du dépôt |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 Gelé — voir le README du dépôt |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 Gelé — voir le README du dépôt |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 Gelé — voir le README du dépôt |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 Gelé — voir le README du dépôt |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 Gelé — voir le README du dépôt |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 Gelé — voir le README du dépôt |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 Gelé — voir le README du dépôt |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 Gelé — voir le README du dépôt |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 Gelé — voir le README du dépôt |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 Retiré — voir le README du dépôt |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 Retiré — voir le README du dépôt |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>

## License

[LICENSE](LICENSE) (Apache License 2.0) © 2026 dsh-primer contributors — contenus propres (`SKILL.md`, `guide/`, `references/`, `scripts/`, ce README) sous Apache-2.0 ; contenus tiers inclus détaillés dans [NOTICE.md](NOTICE.md).

<p align="center"><sub>Apache-2.0 · Plugin communautaire, non affilié à DeepSeek.</sub></p>

## Chaîne d'outils et amont (faits, 2026-12)

- Ce dépôt se concentre sur les archives de versions, la migration inter-versions et le miroir de documentation officielle (`seams` / `compat`) ; les vérifications quotidiennes, le guide et le générateur vivent respectivement dans `dsh-standards`, `dsh-plugin-guide` et `dsh-plugin-start`.
- Amont : `dsh-plugin-hub` main a fusionné la validation des métadonnées npm sensible aux versions ([`4f3a560`](https://github.com/dshplugin/dsh-plugin-hub/commit/4f3a560), 2026-11-09) ; périmètre limité aux métadonnées npm à l'installation, sans exécuter ENTRY ni constituer un aval.
