#!/usr/bin/env node
// Build the upgrade-guide coverage manifest from the verbatim official-docs mirror.
//
// The mirror is the evidence; this manifest makes the evidence enumerable without
// reading 1,000 pages. It records every `docs/upgrade-guide/**/guide.md` entry
// with the version directory it was authored under, its title, and its one-line
// frontmatter description. The CLI joins this list with the structured seam
// index to answer "which guides are not indexed yet?".
//
// Usage:
//   node scripts/gen-upgrade-guides.mjs            # rewrite data/upgrade-guides.json
//   node scripts/gen-upgrade-guides.mjs --check    # fail when the checked-in file differs

import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const outPath = join(root, 'data', 'upgrade-guides.json')
const snapshotPath = join(root, 'references', 'official-docs', 'SNAPSHOT.md')
const guideRoot = join(root, 'references', 'official-docs', 'docs', 'upgrade-guide')

if (!existsSync(snapshotPath)) {
  console.error(`gen-upgrade-guides: missing ${snapshotPath}`)
  process.exit(2)
}
if (!existsSync(guideRoot)) {
  console.error(`gen-upgrade-guides: missing ${guideRoot}`)
  process.exit(2)
}

const snapshot = readFileSync(snapshotPath, 'utf8')
const mirrorRef = /^\|\s*Source ref\s*\|\s*`([^`]+)`\s*\|/m.exec(snapshot)?.[1]
const mirrorCommit = /^\|\s*Source commit\s*\|\s*`([0-9a-f]{40})`\s*\|/m.exec(snapshot)?.[1]
if (!mirrorRef || !mirrorCommit) {
  console.error('gen-upgrade-guides: cannot parse Source ref / Source commit from SNAPSHOT.md')
  process.exit(2)
}

/** Order prerelease versions the way DSH publishes them. */
function rank(version) {
  const m = /^(?:dsh-v)?(\d+)\.(\d+)\.(\d+)(?:-([a-z]+)(?:\.(\d+))?)?$/i.exec(version.trim())
  if (!m) return [Number.NaN, 0, 0, 0, 0]
  const channel = m[4] === 'alpha' ? 1 : m[4] === 'rc' ? 2 : m[4] === undefined ? 3 : 0
  return [Number(m[1]), Number(m[2]), Number(m[3]), channel, Number(m[5] ?? 0)]
}

function compare(a, b) {
  const x = rank(a)
  const y = rank(b)
  for (let i = 0; i < x.length; i++) {
    if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1
  }
  return 0
}

/** Read one guide's first heading and frontmatter description. */
function readGuide(text) {
  const title = /^#\s+(.+)$/m.exec(text)?.[1]?.trim() ?? ''
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)?.[1] ?? ''
  const line = frontmatter.split(/\r?\n/).find((l) => l.startsWith('description:'))
  let description = line ? line.slice('description:'.length).trim() : ''
  if (description.startsWith('"')) {
    try {
      description = JSON.parse(description)
    } catch {
      description = description.replace(/^"|"$/g, '').replace(/\\"/g, '"')
    }
  } else if (description.startsWith("'") && description.endsWith("'")) {
    description = description.slice(1, -1).replace(/''/g, "'")
  }
  return { title, description }
}

const entries = []
for (const versionEntry of readdirSync(guideRoot, { withFileTypes: true })) {
  if (!versionEntry.isDirectory() || !versionEntry.name.startsWith('v')) continue
  const versionDir = versionEntry.name
  const version = versionDir.slice(1)
  const versionPath = join(guideRoot, versionDir)
  for (const itemEntry of readdirSync(versionPath, { withFileTypes: true })) {
    if (!itemEntry.isDirectory()) continue
    const guidePath = join(versionPath, itemEntry.name, 'guide.md')
    if (!existsSync(guidePath)) continue
    const { title, description } = readGuide(readFileSync(guidePath, 'utf8'))
    entries.push({
      doc: `docs/upgrade-guide/${versionDir}/${itemEntry.name}/guide.md`,
      version,
      item: itemEntry.name,
      title,
      description,
    })
  }
}

entries.sort((a, b) => compare(a.version, b.version) || a.item.localeCompare(b.item))

const byVersion = {}
for (const entry of entries) byVersion[entry.version] = (byVersion[entry.version] ?? 0) + 1

const manifest = {
  schema: 'dsh-plugin-guide/upgrade-guides/v1',
  generatedFrom: {
    mirrorRef,
    mirrorCommit,
    source: 'docs/upgrade-guide/**/guide.md',
  },
  counts: {
    total: entries.length,
    byVersion,
  },
  entries,
}
const rendered = `${JSON.stringify(manifest, null, 2)}\n`

if (process.argv.includes('--check')) {
  const current = existsSync(outPath) ? readFileSync(outPath, 'utf8') : ''
  if (current !== rendered) {
    console.error('gen-upgrade-guides: data/upgrade-guides.json is stale; run `node scripts/gen-upgrade-guides.mjs`')
    process.exit(1)
  }
  console.log(`upgrade-guides: ${entries.length} entries match the mirror at ${mirrorRef}`)
  process.exit(0)
}

writeFileSync(outPath, rendered, 'utf8')
console.log(`upgrade-guides: wrote ${entries.length} entries from ${mirrorRef} (${mirrorCommit.slice(0, 8)})`)
