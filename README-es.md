# dsh-primer

Base de conocimientos de desarrollo de plugins para DeepSeek Harness empaquetada como skill de agente bajo demanda: incluye un espejo literal de la documentación oficial, matriz de compatibilidad de versiones, puntos de migración y problemas verificados, junto con la CLI sin dependencias `dsh-plugin-dev new / check / verify / seams / compat`.

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-primer?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-primer) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-primer/verify.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-primer/actions/workflows/verify.yml) [![Node](https://img.shields.io/badge/node-%3E%3D24.9-339933?style=flat-square&labelColor=2B3245)](#compatibilidad) [![DSH Market](https://img.shields.io/badge/DSH_Market-listed-4B67B4?style=flat-square&labelColor=2B3245)](https://dsh.market/)

[简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md) · [Configuración](docs/configuration.md) · [Familia de plugins](docs/family.md)

<!-- automd:compat -->
**Compatibility**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · License `Apache-2.0` · Last verified `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **4,598** (2026-11-01 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-01:2026-12-21/dsh-primer); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Resumen

`dsh-primer` guía a los agentes para confirmar la versión objetivo del host DeepSeek Harness antes de escribir código de plugin, fundamentando cada llamada a la API en documentación verificada en lugar de memoria obsoleta. Empaqueta un espejo de la documentación oficial, un registro de compatibilidad de versiones, puntos de migración y trampas verificadas en código fuente como skill de agente bajo demanda, junto con una CLI sin dependencias para scaffolding y comprobaciones estáticas.

Plugin comunitario, no afiliado a DeepSeek. Repositorio canónico: [PerryLink/dsh-primer](https://github.com/PerryLink/dsh-primer).

## Inicio rápido

1. Instala el plugin en tu perfil objetivo de DeepSeek Harness:

```sh
dsh plugin --profile <name> add dsh-primer
```

2. Reinicia el perfil para que el host cargue `cordis.patch.yml` y registre la skill `dsh-primer`.
3. Pide al agente que cree o migre un plugin DSH en el chat, o invoca directamente la CLI incluida:

```sh
npx dsh-primer compat
npx dsh-primer check .
```

## Capacidades principales

- **Skill de agente bajo demanda**: Mantiene solo `name` y `description` en el catálogo de sesión hasta que se invoca; luego carga `SKILL.md`, `guide/` y `references/` bajo demanda.
- **Espejo de documentación oficial y registro de versiones**: Incluye un espejo literal de la documentación oficial y skills preestablecidas, una matriz de compatibilidad y puntos de migración entre versiones.
- **CLI sin dependencias**: Expone los binarios `dsh-primer` y `dsh-plugin-dev` cubriendo `new`, `check`, `verify`, `seams` y `compat`.
- **Verificación de paquete autocontenido**: Incluye `verify` para auditar artefactos compilados y el contenido del paquete para instalación sin conexión.

## Cómo funciona

![dsh-primer architecture and on-demand loading flow](docs/assets/dsh-primer-flow-v5-light.svg)

Al iniciar el perfil, `cordis.patch.yml` registra el servicio `dsh-primer` con una entrada ligera en el catálogo. Cuando un agente inicia la creación, migración o depuración de un plugin, `ctx.skills.get('dsh-primer')` resuelve `SkillDefinition` y lee bajo demanda `SKILL.md` junto con los archivos incluidos en `guide/` y `references/official-docs/`. La CLI incluida lee exactamente los mismos archivos locales sin dependencias en tiempo de ejecución.

## Comandos, herramientas e interfaz

| Entrada | Tipo | Descripción |
|---|---|---|
| `dsh-primer` | Skill de agente | Base de conocimientos de desarrollo de plugins bajo demanda resuelta vía `ctx.skills.get('dsh-primer')` |
| `dsh-primer new <dir>` | CLI | Genera la estructura inicial de un nuevo plugin para una versión específica de DSH |
| `dsh-primer check [dir]` | CLI | Ejecuta comprobaciones estáticas de especificación y compatibilidad en un repositorio de plugin |
| `dsh-primer verify [dir]` | CLI | Verifica artefactos empaquetados y autocontención |
| `dsh-primer seams` / `compat` | CLI | Inspecciona puntos de migración entre versiones y matriz de compatibilidad |

## Configuración

`dsh-primer` no requiere claves de configuración en el perfil y funciona de inmediato tras añadirse. Consulta [docs/configuration.md](docs/configuration.md) para los subcomandos de CLI y detalles del ciclo de vida.

## Límites de seguridad, permisos y limitaciones conocidas

- **Permisos**: Declara únicamente `filesystem:read`, estrictamente para leer `SKILL.md`, `guide/`, `references/` y `data/` incluidos.
- **Operación sin conexión**: La carga de la skill y las comprobaciones de CLI se ejecutan localmente sin llamadas de red externas ni telemetría.
- **Coexistencia de binarios**: Este paquete registra `dsh-plugin-dev`; el paquete despachador unificado `dsh-plugin-dev` expone el comando corto `dsh-dev`, por lo que ambos coexisten limpiamente.
- **Vigencia de versiones**: El espejo y el registro reflejan la última versión verificada del host (`dsh-v0.4.0-rc.1`); actualiza `dsh-primer` al apuntar a versiones más recientes.

## Compatibilidad

| Requisito | Rango compatible |
|---|---|
| DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25 || >=26.13.1` |
| Protocolo de integración | `harness-profile` (`cordis.patch.yml`) |
| Ciclo de vida | `activation: restart-profile` · `dispose: supported` |

## Extensiones y uso avanzado

- **Generación de guías de actualización**: Ejecuta `pnpm run gen:guides` y `pnpm run check:guides` para regenerar y verificar guías de actualización de versión desde el registro.
- **Comprobaciones de deriva**: Ejecuta `pnpm run check:facts`, `pnpm run check:drift` y `pnpm run check:llms` en CI para mantener sincronizados el espejo y los índices.
- **Plantillas reutilizables**: Reutiliza `templates/` y `guide/` incluidos al construir plantillas internas de plugins para tu equipo.

## Preguntas frecuentes

**¿Instalar `dsh-primer` incrementa el uso de tokens en chats normales?**
No. Solo `name` y `description` aparecen en el catálogo de skills de sesión; el archivo completo `SKILL.md` y las guías de referencia se cargan únicamente cuando se activa la skill.

**¿En qué se diferencia `dsh-primer` de `dsh-plugin-dev` (`dsh-dev`)?**
`dsh-primer` se centra en la skill de base de conocimientos bajo demanda y en comprobaciones base integradas, mientras que `dsh-plugin-dev` (`dsh-dev`) es el despachador CLI unificado para scaffolding, pruebas de humo y comprobaciones de envío.

**¿Funciona sin conexión?**
Sí. Todos los espejos de documentación oficial, registros de puntos de migración y plantillas se distribuyen dentro del paquete npm.

## Ecosistema e interoperabilidad

`dsh-primer` sirve como base de conocimiento de la cadena de herramientas para desarrolladores de plugins PerryLink junto con [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev), [dsh-scaffold](https://github.com/PerryLink/dsh-scaffold) y [dsh-clinic](https://github.com/PerryLink/dsh-clinic). Explora el catálogo completo de 99 plugins en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```sh
pnpm install
pnpm run build
pnpm run check
pnpm run check:readmes
```

Con licencia [Apache-2.0](LICENSE). Reporta problemas en [GitHub Issues](https://github.com/PerryLink/dsh-primer/issues).

<!-- automd:footer -->
Maintained by [PerryLink](https://github.com/PerryLink) · [dsh-primer](https://github.com/PerryLink/dsh-primer)
<!-- /automd:footer -->
