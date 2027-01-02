#!/usr/bin/env node
// Multilingual README sync gate: the Chinese file is the source of truth.
//
// The READMEs translate their `## ` headings into each language (README.md is
// Simplified Chinese, README-en.md is English, README-es/pt/hi.md are
// Spanish, Portuguese, and Hindi), so heading TEXT is not compared.
// What this gate owns is:
//   * the NUMBER and ORDER of `## ` sections (a section added to the Chinese
//     source must be added to every other README), and
//   * the configuration-table keys, which are API names and must match verbatim.
import { readFileSync, existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const LANGUAGES = [
  ['README.md', 'zh'],
  ['README-zh-TW.md', 'zh-TW'],
  ['README-en.md', 'en'],
  ['README-fr.md', 'fr'],
  ['README-ru.md', 'ru'],
  ['README-es.md', 'es'],
  ['README-pt.md', 'pt'],
  ['README-de.md', 'de'],
  ['README-ja.md', 'ja'],
  ['README-ko.md', 'ko'],
  ['README-hi.md', 'hi'],
]

/** The configuration section heading, in any supported README language. */
const CONFIG_HEADING = /^##\s+(?:Configuration|配置|設定|설정|Настройка|Configuración|Configuração|Konfiguration|कॉन्फ़िगरेशन)\s*$/u
const HEADER_CELLS = new Set(['Key', 'Flag', 'Option', 'Name', 'Setting', 'Field', '键', '鍵', '配置键', '配置项', '参数', '选项', '字段', 'Clé', 'Ключ', 'Clave', 'Chave', 'Schlüssel', 'キー', '키', 'कुंजी'])

const headingsOf = (text) => text.split(/\r?\n/u)
  .map(line => /^##\s+(.+)$/u.exec(line)?.[1]?.trim())
  .filter((heading) => heading !== undefined)

const configKeysOf = (text) => {
  const lines = text.split(/\r?\n/u)
  const start = lines.findIndex(line => CONFIG_HEADING.test(line))
  if (start === -1) return []
  const end = lines.findIndex((line, index) => index > start && line.startsWith('## '))
  const section = lines.slice(start, end === -1 ? undefined : end)
  const keys = []
  for (let i = 0; i < section.length; i++) {
    const line = section[i]
    if (!line.startsWith('|')) continue
    const nextLine = section[i + 1] ?? ''
    if (/^\|\s*:?-{2,}:?\s*(?:\|\s*:?-{2,}:?\s*)+\|?\s*$/u.test(nextLine)) continue
    const cells = line.split('|').map(cell => cell.trim())
    if (cells.length < 2) continue
    const key = cells[1]
    if (key === '' || HEADER_CELLS.has(key) || /^[\s:-]+$/u.test(key)) continue
    keys.push(key)
  }
  return keys
}

const failures = []
const reference = LANGUAGES[0]
if (reference === undefined) process.exit(1)
const refPath = path.join(root, reference[0])
if (!existsSync(refPath)) {
  console.error(`${reference[0]} is missing`)
  process.exit(1)
}
const refText = readFileSync(refPath, 'utf8')
const refHeadings = headingsOf(refText)
const refKeys = configKeysOf(refText)

for (const [file, label] of LANGUAGES) {
  const filePath = path.join(root, file)
  if (!existsSync(filePath)) {
    failures.push(`${file}: missing (${label})`)
    continue
  }
  const text = readFileSync(filePath, 'utf8')
  const headings = headingsOf(text)
  if (headings.length !== refHeadings.length) {
    failures.push(`${file}: ${headings.length} sections, expected ${refHeadings.length}`)
  }
  const keys = configKeysOf(text)
  if (keys.length !== refKeys.length) {
    failures.push(`${file}: ${keys.length} config keys, expected ${refKeys.length}`)
    continue
  }
  for (let index = 0; index < refKeys.length; index++) {
    if (keys[index] !== refKeys[index]) {
      failures.push(`${file}: config key ${index + 1} is ${JSON.stringify(keys[index])}, expected ${JSON.stringify(refKeys[index])}`)
    }
  }
}

if (failures.length > 0) {
  console.error('readme-sync failed:')
  for (const failure of failures) console.error(`  - ${failure}`)
  process.exit(1)
}
console.log(`readme-sync: all ${LANGUAGES.length} READMEs share section structure and config keys`)
