# dsh-primer

Base de conhecimento para desenvolvimento de plugins do DeepSeek Harness empacotada como skill de agente sob demanda — contendo espelho literal da documentação oficial, matriz de compatibilidade de versões, pontos de migração e armadilhas verificadas — combinada à CLI sem dependências `dsh-plugin-dev new / check / verify / seams / compat`.

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-primer?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-primer) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-primer/verify.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-primer/actions/workflows/verify.yml) [![Node](https://img.shields.io/badge/node-%3E%3D24.9-339933?style=flat-square&labelColor=2B3245)](#compatibilidade) [![DSH Market](https://img.shields.io/badge/DSH_Market-listed-4B67B4?style=flat-square&labelColor=2B3245)](https://dsh.market/)

[简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md) · [Configuração](docs/configuration.md) · [Família de plugins](docs/family.md)

<!-- automd:compat -->
**Compatibility**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · License `Apache-2.0` · Last verified `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **4,598** (2026-11-01 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-01:2026-12-21/dsh-primer); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Visão geral

`dsh-primer` orienta agentes a confirmar a versão alvo do host DeepSeek Harness antes de escrever código de plugin, fundamentando cada chamada de API em documentação verificada em vez de memória desatualizada. Ele empacota um espelho da documentação oficial, registro de compatibilidade de versões, pontos de migração e armadilhas verificadas no código-fonte como uma skill sob demanda, ao lado de uma CLI sem dependências para scaffolding e verificações estáticas.

Plugin comunitário, não afiliado à DeepSeek. Repositório canônico: [PerryLink/dsh-primer](https://github.com/PerryLink/dsh-primer).

## Início rápido

1. Instale o plugin no seu perfil alvo do DeepSeek Harness:

```sh
dsh plugin --profile <name> add dsh-primer
```

2. Reinicie o perfil para que o host carregue `cordis.patch.yml` e registre a skill `dsh-primer`.
3. Peça ao agente para criar ou migrar um plugin DSH no chat, ou invoque diretamente a CLI incluída:

```sh
npx dsh-primer compat
npx dsh-primer check .
```

## Recursos principais

- **Skill de agente sob demanda**: Mantém apenas `name` e `description` no catálogo da sessão até ser invocada; em seguida carrega `SKILL.md`, `guide/` e `references/` sob demanda.
- **Espelho da documentação oficial e registro de versões**: Inclui espelho literal da documentação oficial e skills predefinidas, matriz de compatibilidade e pontos de migração entre versões.
- **CLI sem dependências**: Expõe os binários `dsh-primer` e `dsh-plugin-dev` cobrindo `new`, `check`, `verify`, `seams` e `compat`.
- **Verificação de pacote autocontido**: Inclui `verify` para auditar artefatos de build e conteúdo do pacote para instalação offline.

## Como funciona

![dsh-primer architecture and on-demand loading flow](docs/assets/dsh-primer-flow-v5-light.svg)

Na inicialização do perfil, `cordis.patch.yml` registra o serviço `dsh-primer` com uma entrada leve no catálogo. Quando um agente inicia criação, migração ou depuração de plugin, `ctx.skills.get('dsh-primer')` resolve `SkillDefinition` e lê `SKILL.md` junto com os arquivos de `guide/` e `references/official-docs/` sob demanda. A CLI incluída lê exatamente os mesmos arquivos locais sem dependências de runtime.

## Comandos, ferramentas e interface

| Entrada | Tipo | Descrição |
|---|---|---|
| `dsh-primer` | Skill de agente | Base de conhecimento de desenvolvimento de plugins sob demanda resolvida via `ctx.skills.get('dsh-primer')` |
| `dsh-primer new <dir>` | CLI | Gera a estrutura inicial de um novo plugin para uma versão específica do DSH |
| `dsh-primer check [dir]` | CLI | Executa verificações estáticas de especificação e compatibilidade em um repositório de plugin |
| `dsh-primer verify [dir]` | CLI | Verifica artefatos empacotados e autocontenção |
| `dsh-primer seams` / `compat` | CLI | Inspeciona pontos de migração entre versões e matriz de compatibilidade |

## Configuração

`dsh-primer` não exige chaves de configuração no perfil e funciona imediatamente após ser adicionado. Consulte [docs/configuration.md](docs/configuration.md) para subcomandos da CLI e detalhes do ciclo de vida.

## Limites de segurança, permissões e limitações conhecidas

- **Permissões**: Declara apenas `filesystem:read`, estritamente para ler `SKILL.md`, `guide/`, `references/` e `data/` incluídos.
- **Operação offline**: O carregamento da skill e as verificações da CLI ocorrem localmente sem chamadas de rede externas ou telemetria.
- **Coexistência de binários**: Este pacote registra `dsh-plugin-dev`; o pacote despachante unificado `dsh-plugin-dev` expõe o comando curto `dsh-dev`, permitindo convivência limpa.
- **Atualidade das versões**: O espelho e o registro refletem a versão mais recente verificada do host (`dsh-v0.4.0-rc.1`); atualize `dsh-primer` ao direcionar versões mais novas.

## Compatibilidade

| Requisito | Intervalo suportado |
|---|---|
| DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25 || >=26.13.1` |
| Protocolo de integração | `harness-profile` (`cordis.patch.yml`) |
| Ciclo de vida | `activation: restart-profile` · `dispose: supported` |

## Extensões e uso avançado

- **Geração de guias de atualização**: Execute `pnpm run gen:guides` e `pnpm run check:guides` para regenerar e verificar guias de atualização de versão a partir do registro.
- **Verificações de deriva**: Execute `pnpm run check:facts`, `pnpm run check:drift` e `pnpm run check:llms` no CI para manter espelho e índices sincronizados.
- **Modelos reutilizáveis**: Reutilize `templates/` e `guide/` incluídos ao criar modelos internos de plugins para a equipe.

## Perguntas frequentes

**Instalar `dsh-primer` aumenta o uso de tokens em conversas normais?**
Não. Apenas `name` e `description` aparecem no catálogo de skills da sessão; o `SKILL.md` completo e os guias de referência são carregados somente quando a skill é acionada.

**Qual é a diferença entre `dsh-primer` e `dsh-plugin-dev` (`dsh-dev`)?**
`dsh-primer` foca na skill de base de conhecimento sob demanda e em verificações base integradas, enquanto `dsh-plugin-dev` (`dsh-dev`) é o despachante CLI unificado para scaffolding, testes de fumaça e checagens de submissão.

**Funciona offline?**
Sim. Todos os espelhos da documentação oficial, registros de migração e modelos são distribuídos dentro do pacote npm.

## Ecossistema e interoperabilidade

`dsh-primer` atua como base de conhecimento da cadeia de ferramentas de desenvolvimento PerryLink ao lado de [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev), [dsh-scaffold](https://github.com/PerryLink/dsh-scaffold) e [dsh-clinic](https://github.com/PerryLink/dsh-clinic). Explore o catálogo completo de 99 plugins em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```sh
pnpm install
pnpm run build
pnpm run check
pnpm run check:readmes
```

Licenciado sob [Apache-2.0](LICENSE). Reporte problemas em [GitHub Issues](https://github.com/PerryLink/dsh-primer/issues).

<!-- automd:footer -->
Maintained by [PerryLink](https://github.com/PerryLink) · [dsh-primer](https://github.com/PerryLink/dsh-primer)
<!-- /automd:footer -->
