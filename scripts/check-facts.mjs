// Assert that the numbers this project states about itself match reality.
//
// Why this exists: the audits found the same class of defect repeatedly, always
// a number stated in prose that no longer matched the thing it described.
//   * the family roster was written four different ways in four files;
//   * the pitfall list was "30+" in English and "20+" in three translations;
//   * the mirror was described as "215 pages" long after it reached 429;
//   * `unfixed-issues.md` carried four separate arithmetic slips ("4 items ...
//     5 items").
// None of those are content errors — they are drift between a claim and its
// source. `data/facts.json` is the single home for the numbers; this script
// checks the claims a machine can verify.
//
// Usage: node scripts/check-facts.mjs [--json]

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const root = process.cwd()
const asJson = process.argv.includes('--json')
const facts = JSON.parse(readFileSync(join(root, 'data', 'facts.json'), 'utf8'))

const failures = []
const checked = []
const ok = (name, detail) => checked.push(`${name}: ${detail}`)
const bad = (name, detail) => failures.push(`${name}: ${detail}`)
const sameNumber = (name, actual, expected) => {
  if (actual !== expected) bad(name, `${actual} vs ${expected}`)
  else ok(name, String(actual))
}

const read = (p) => readFileSync(join(root, p), 'utf8')

/** Count `## ` sections in a document. */
const sections = (text) => text.split(/\r?\n/).filter((l) => /^##\s/.test(l)).length

/** Count top-level bullets inside the H2 section at `ordinal` (0 = preamble). */
function bulletsInSection(text, ordinal) {
  const lines = text.split(/\r?\n/)
  let index = 0
  let inside = false
  let count = 0
  for (const line of lines) {
    if (/^##\s/.test(line)) {
      index++
      inside = index === ordinal
      continue
    }
    if (inside && /^- \S/.test(line)) count++
  }
  return count
}

/** Count data rows in the first table inside the H2 section at `ordinal`. */
function tableDataRowsInSection(text, ordinal) {
  const lines = text.split(/\r?\n/)
  let index = 0
  let inside = false
  let rows = 0
  let headerSeen = false
  for (const line of lines) {
    if (/^##\s/.test(line)) {
      index++
      inside = index === ordinal
      continue
    }
    if (!inside || !/^\s*\|/.test(line)) continue
    if (/^\s*[\s:|-]+\|\s*$/.test(line)) continue
    if (!headerSeen) {
      headerSeen = true
      continue
    }
    rows++
  }
  return rows
}

// ---- 1. README structure claims -------------------------------------------------
// The five READMEs no longer share ENGLISH headings: README.md is the Chinese
// source and README.<lang>.md translate the headings, so a frozen section count
// in data/facts.json is not comparable across files. What must hold — and what
// this checks now — is cross-file equality: every translation carries the same
// H2 count and the same number of entries in the capabilities section (the
// fourth H2 of the family layout: preamble, what-it-is, setup, capabilities).
{
  const files = ['README.md', 'README-en.md', 'README-es.md', 'README-pt.md', 'README-hi.md']
  const texts = files.map((f) => read(f))
  const sectionCounts = texts.map((t) => sections(t))
  const sectionRef = sectionCounts[0]
  const sectionDrift = files.filter((f, i) => sectionCounts[i] !== sectionRef)
  if (sectionDrift.length > 0) bad('README sections', `${sectionDrift.join(', ')} do not carry ${sectionRef} sections like README.md`)
  else ok('README sections', `${sectionRef} in all ${files.length} languages`)
  if (sectionRef !== facts.readme.sections) bad('README section count', `${sectionRef} vs ${facts.readme.sections} in facts.json`)
  else ok('README section count', String(sectionRef))

  const capabilityCounts = texts.map((t) => bulletsInSection(t, 3))
  const capabilityRef = capabilityCounts[0]
  const capabilityDrift = files.filter((f, i) => capabilityCounts[i] !== capabilityRef)
  if (capabilityDrift.length > 0) bad('README capabilities entries', `${capabilityDrift.join(', ')} do not carry ${capabilityRef} entries like README.md`)
  else ok('README capabilities entries', `${capabilityRef} in all ${files.length} languages`)
  if (capabilityRef !== facts.readme.whatYouGetEntries) bad('README capability entry count', `${capabilityRef} vs ${facts.readme.whatYouGetEntries} in facts.json`)
  else ok('README capability entry count', String(capabilityRef))

  const mapRows = tableDataRowsInSection(texts[0], 4)
  if (mapRows !== facts.readme.knowledgeBaseRows) bad('README knowledge-map rows', `${mapRows} vs ${facts.readme.knowledgeBaseRows} in facts.json`)
  else ok('README knowledge-map rows', String(mapRows))
}

// ---- 2. Knowledge-base inventory -------------------------------------------------
{
  const guide = readdirSync(join(root, 'guide')).filter((f) => f.endsWith('.md')).length
  if (guide !== facts.knowledgeBase.guideDocuments) bad('guide/ documents', `${guide} vs ${facts.knowledgeBase.guideDocuments}`)
  else ok('guide/ documents', String(guide))

  const refs = readdirSync(join(root, 'references'))
    .filter((f) => f.endsWith('.md') && statSync(join(root, 'references', f)).isFile()).length
  if (refs !== facts.knowledgeBase.referenceDocuments) bad('references/ documents', `${refs} vs ${facts.knowledgeBase.referenceDocuments}`)
  else ok('references/ documents', String(refs))
}

// ---- 3. Mirror claims ------------------------------------------------------------
{
  const snap = read('references/official-docs/SNAPSHOT.md')
  const commit = /^\|\s*Source commit\s*\|\s*`([0-9a-f]{40})`\s*\|/m.exec(snap)?.[1]
  if (commit !== facts.mirror.pinnedCommit) bad('mirror pinned commit', `${commit} in SNAPSHOT.md vs ${facts.mirror.pinnedCommit} in facts.json`)
  else ok('mirror pinned commit', commit.slice(0, 7))

  // A snapshot pinned to a release tag must say so: the old 'origin/master' ref is what let a
  // master sync commit get labelled as a release tag.
  const ref = /^\|\s*Source ref\s*\|\s*`([^`]+)`\s*\|/m.exec(snap)?.[1]
  if (ref !== facts.mirror.pinnedTag) bad('mirror pinned tag', `${ref} in SNAPSHOT.md vs ${facts.mirror.pinnedTag} in facts.json`)
  else ok('mirror pinned tag', ref)

  // Count the mirrored markdown pages and the zh pairs independently.
  let md = 0
  let zh = 0
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, e.name)
      if (e.isDirectory()) walk(p)
      else if (e.name.endsWith('.md')) {
        md++
        if (e.name.endsWith('.zh.md')) zh++
      }
    }
  }
  walk(join(root, 'references', 'official-docs', 'docs'))
  if (md !== facts.mirror.mdPages) bad('mirror md pages', `${md} counted vs ${facts.mirror.mdPages} in facts.json`)
  else ok('mirror md pages', String(md))
  if (zh !== facts.mirror.zhPairs) bad('mirror zh pairs', `${zh} counted vs ${facts.mirror.zhPairs} in facts.json`)
  else ok('mirror zh pairs', String(zh))

  // Any document quoting a page count must quote the current one.
  for (const f of ['guide/quick-reference.md', 'guide/quick-reference.zh-CN.md', 'references/sources.md']) {
    let t
    try { t = read(f) } catch { continue }
    const stale = /\b(215|369|182)\s*(?:md|pages|篇)/i.exec(t)
    if (stale) bad(`${f} stale page count`, `states "${stale[0]}" but the mirror has ${facts.mirror.mdPages} pages`)
  }
}

// ---- 4. Host line and the post-rc.3 guide directories -------------------------------
// The facts.json host block is the one home for the published line; the dist-tags are
// restated in seven prose files. The rc.3 tag's 46-guide count is a historical measurement
// kept in facts.json: upstream keeps adding guide directories to released version folders,
// so it is not asserted against a mirror that has moved past the rc.3 tag.
{
  const host = facts.host
  // Every prose file that states the host line must restate these exact tokens.
  const docFiles = ['README.md', 'README-en.md', 'README-es.md', 'README-pt.md', 'README-hi.md', 'SKILL.md', 'guide/version-matrix.md', 'llms.txt', 'llms-full.txt']
  const tokens = [host.npmLatest, host.npmNext, host.npmAlpha, host.newestTag, String(host.npmVersionCount), String(host.githubReleaseCount), host.node]
  for (const f of docFiles) {
    const t = read(f)
    const missing = tokens.filter((token) => !t.includes(token))
    if (missing.length) bad(`${f} host line`, `missing ${missing.join(', ')}`)
    else ok(`${f} host line`, `${host.npmLatest}/${host.npmNext}/${host.npmAlpha}`)
  }

  // The mirror pin and its counts are restated in the same places.
  const pinFiles = ['README.md', 'README-en.md', 'README-es.md', 'README-pt.md', 'README-hi.md', 'SKILL.md', 'references/sources.md', 'references/official-docs/README.md', 'guide/quick-reference.md', 'guide/quick-reference.zh-CN.md', 'guide/quick-reference.es.md', 'guide/quick-reference.pt.md', 'guide/quick-reference.hi.md', 'llms.txt', 'llms-full.txt']
  const pinTokens = [facts.mirror.pinnedCommit.slice(0, 8), String(facts.mirror.mdPages), String(facts.mirror.zhPairs)]
  for (const f of pinFiles) {
    const t = read(f)
    const missing = pinTokens.filter((token) => !t.includes(token))
    if (missing.length) bad(`${f} mirror pin`, `missing ${missing.join(', ')}`)
    else ok(`${f} mirror pin`, facts.mirror.pinnedCommit.slice(0, 8))
  }
}

// ---- 5. CLI check counts ---------------------------------------------------------
{
  const src = read('src/cli/skill-sections.ts')
  const n = [...src.matchAll(/^\s*'[a-z0-9-]+':\s*\{/gm)].length
  if (n !== facts.cli.staticChecks) bad('CLI static checks', `${n} citations vs ${facts.cli.staticChecks} in facts.json`)
  else ok('CLI static checks', String(n))
}

// ---- 6. Seam index consistency ---------------------------------------------------
{
  const idx = JSON.parse(read('data/seams/index.json'))
  const corridor = idx.seams.filter((s) => /^L\d+$/.test(s.id)).length
  if (corridor !== facts.seams.corridorL) bad('corridor L seams', `${corridor} vs ${facts.seams.corridorL}`)
  else ok('corridor L seams', String(corridor))

  const areas = idx.capabilities.filter((c) => /^A\d+$/.test(c.id)).length
  if (areas !== facts.seams.capabilityAreas) bad('capability areas', `${areas} vs ${facts.seams.capabilityAreas}`)
  else ok('capability areas', String(areas))

  const corridorSeams = idx.seams.filter((s) => /^L\d+$/.test(s.id))
  const detectable = corridorSeams.filter((s) => s.detectable).length
  const advisory = corridorSeams.length - detectable
  if (detectable !== facts.seams.staticallyDetectable) bad('statically detectable seams', `${detectable} vs ${facts.seams.staticallyDetectable}`)
  else ok('statically detectable seams', String(detectable))
  if (advisory !== facts.seams.advisoryOnly) bad('advisory-only seams', `${advisory} vs ${facts.seams.advisoryOnly}`)
  else ok('advisory-only seams', String(advisory))

  // The 0.2.2 line covered by the rc.3 tag: 46 K seams, and the 13 master-only rc.2 guides
  // recorded separately rather than smuggled into the rc.3 count.
  const kSeams = idx.seams.filter((s) => /^K\d+$/.test(s.id))
  if (kSeams.length !== facts.seams.corridorK) bad('corridor K seams', `${kSeams.length} vs ${facts.seams.corridorK}`)
  else ok('corridor K seams', String(kSeams.length))
  const kDetectable = kSeams.filter((s) => s.detectable).length
  if (kDetectable !== facts.seams.corridorKDetectable) bad('corridor K detectable', `${kDetectable} vs ${facts.seams.corridorKDetectable}`)
  else ok('corridor K detectable', String(kDetectable))
  const kAdvisory = kSeams.length - kDetectable
  if (kAdvisory !== facts.seams.corridorKAdvisory) bad('corridor K advisory', `${kAdvisory} vs ${facts.seams.corridorKAdvisory}`)
  else ok('corridor K advisory', String(kAdvisory))

  const uSeams = idx.seams.filter((s) => /^U\d+$/.test(s.id))
  sameNumber('corridor U seams', uSeams.length, facts.seams.corridorU)

  const pSeams = idx.seams.filter((s) => /^P\d+$/.test(s.id))
  sameNumber('corridor P seams', pSeams.length, facts.seams.corridorP)
  const pDetectable = pSeams.filter((s) => s.detectable).length
  sameNumber('corridor P detectable', pDetectable, facts.seams.corridorPDetectable)
  sameNumber('corridor P advisory', pSeams.length - pDetectable, facts.seams.corridorPAdvisory)

  const unreleased = Array.isArray(idx.unreleased) ? idx.unreleased.length : 0
  sameNumber('unreleased seams', unreleased, facts.seams.unreleased)

  // The seam index keeps its own baseline. It was derived from the 0.2.2 line inside the rc.3
  // tag, and the mirror pin has since moved to a newer release; tying the two together would
  // force a false claim that the index covers the newer line. Both values still have one home.
  if (idx.hostBaseline !== facts.seams.hostBaseline) bad('seam host baseline', `${idx.hostBaseline} vs ${facts.seams.hostBaseline} in facts.json`)
  else ok('seam host baseline', idx.hostBaseline)

  // Every seam cites an official guide under docs/upgrade-guide/**. The mirror refresh must not
  // silently drop the evidence the index depends on (the guide tree legitimately gains files, so
  // this asserts presence, not an exact count).
  const cited = idx.seams.map((s) => s.doc).filter((doc) => typeof doc === 'string' && doc.startsWith('docs/'))
  const missing = cited.filter((doc) => !existsSync(join(root, 'references', 'official-docs', doc)))
  if (missing.length) bad('seam docs present in mirror', `${missing.length} cited guide(s) missing, e.g. ${missing.slice(0, 3).join(', ')}`)
  else ok('seam docs present in mirror', `${cited.length} cited guides`)

  // Join the generated guide manifest with the seam docs. This is the same
  // calculation `seams --coverage` performs; keeping it here makes the counts
  // in facts.json and the READMEs answer to the data files.
  const rank = (value) => {
    const m = /^(?:dsh-v)?(\d+)\.(\d+)\.(\d+)(?:-([a-z]+)(?:\.(\d+))?)?$/i.exec(value.trim())
    if (!m) return [Number.NaN, 0, 0, 0, 0]
    const channel = m[4] === 'alpha' ? 1 : m[4] === 'rc' ? 2 : m[4] === undefined ? 3 : 0
    return [Number(m[1]), Number(m[2]), Number(m[3]), channel, Number(m[5] ?? 0)]
  }
  const compare = (a, b) => {
    const x = rank(a)
    const y = rank(b)
    if (Number.isNaN(x[0]) || Number.isNaN(y[0])) return NaN
    for (let i = 0; i < 5; i++) if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1
    return 0
  }
  const guides = JSON.parse(read('data/upgrade-guides.json'))
  if (guides.schema !== 'dsh-plugin-guide/upgrade-guides/v1') bad('guide manifest schema', guides.schema)
  else ok('guide manifest schema', guides.schema)
  if (guides.generatedFrom?.mirrorRef !== facts.mirror.pinnedTag) bad('guide manifest ref', `${guides.generatedFrom?.mirrorRef} vs ${facts.mirror.pinnedTag}`)
  else ok('guide manifest ref', guides.generatedFrom.mirrorRef)
  if (guides.generatedFrom?.mirrorCommit !== facts.mirror.pinnedCommit) bad('guide manifest commit', `${guides.generatedFrom?.mirrorCommit} vs ${facts.mirror.pinnedCommit}`)
  else ok('guide manifest commit', guides.generatedFrom.mirrorCommit.slice(0, 8))
  sameNumber('guide manifest entries', guides.entries.length, facts.seams.guideEntries)
  sameNumber('guide manifest count', guides.counts?.total, facts.seams.guideEntries)

  const target = facts.seams.hostBaseline.replace(/^dsh-v/i, '')
  const landed = guides.entries.filter((e) => compare(e.version, target) < 0)
  const indexedDocs = new Set(idx.seams.map((s) => s.doc))
  const indexedGuides = landed.filter((e) => indexedDocs.has(e.doc)).length
  sameNumber('guide entries landed', landed.length, facts.seams.guideEntriesLanded)
  sameNumber('guide entries indexed', indexedGuides, facts.seams.guideEntriesIndexed)
  sameNumber('guide entries unindexed', landed.length - indexedGuides, facts.seams.guideEntriesUnindexed)

  const windowStart = facts.seams.windowStart
  const windowEntries = guides.entries.filter(
    (e) => compare(e.version, windowStart) >= 0 && compare(e.version, target) < 0,
  )
  const windowIndexed = windowEntries.filter((e) => indexedDocs.has(e.doc)).length
  sameNumber('window guide entries', windowEntries.length, facts.seams.windowEntries)
  sameNumber('window guide entries indexed', windowIndexed, facts.seams.windowIndexed)
  sameNumber('window guide entries unindexed', windowEntries.length - windowIndexed, facts.seams.windowUnindexed)
}

// ---- 7. Release consistency ------------------------------------------------------
{
  const pkg = JSON.parse(read('package.json'))
  const changelog = read('CHANGELOG.md')
  if (!changelog.includes(`## [${pkg.version}]`)) {
    bad('CHANGELOG section', `no "## [${pkg.version}]" section for the current package.json version`)
  } else ok('CHANGELOG section', pkg.version)
}

// ---- 8. Repository identity and declared compatibility --------------------------
// The 2026-12-16 audit found the package renamed to dsh-primer while the plugin
// display metadata, docs site basePath and compatibility declaration still named
// dsh-plugin-guide or quoted the old Node floor. Guard the current spellings.
{
  const pkg = JSON.parse(read('package.json'))
  if (pkg.name !== 'dsh-primer') bad('package name', `expected dsh-primer, found ${pkg.name}`)
  else ok('package name', pkg.name)

  for (const file of ['locale/en.json', 'locale/zh.json']) {
    const locale = JSON.parse(read(file))
    if (locale?.meta?.title !== 'dsh-primer') bad(`${file} title`, `expected dsh-primer, found ${locale?.meta?.title}`)
    else ok(`${file} title`, locale.meta.title)
  }

  for (const [file, needle] of [
    ['README.md', `当前版本 \`${pkg.version}\``],
    ['README-en.md', `Current version \`${pkg.version}\``],
    ['README-es.md', `Versión actual \`${pkg.version}\``],
    ['README-pt.md', `Versão atual \`${pkg.version}\``],
    ['README-hi.md', `वर्तमान संस्करण \`${pkg.version}\``],
  ]) {
    if (!read(file).includes(needle)) bad(`${file} version line`, `does not carry ${needle}`)
    else ok(`${file} version line`, pkg.version)
  }

  const html = read('index.html')
  for (const [name, needle] of [
    ['docsify title', '<title>dsh-primer —'],
    ['docsify name', "name: 'dsh-primer'"],
    ['docsify repo', "repo: 'PerryLink/dsh-primer'"],
    ['docsify basePath', "basePath: '/dsh-primer/'"],
  ]) {
    if (!html.includes(needle)) bad(name, `index.html does not contain ${needle}`)
    else ok(name, needle)
  }

  if (!read('icon.svg').includes('aria-label="dsh-primer"')) bad('icon label', 'icon.svg does not say dsh-primer')
  else ok('icon label', 'dsh-primer')

  const compat = read('docs/compatibility.md')
  if (!compat.includes(`\`engines.node\`: \`${pkg.engines.node}\``)) bad('compat engines.node', 'docs/compatibility.md disagrees with package.json')
  else ok('compat engines.node', pkg.engines.node)
  if (!compat.includes(`\`engines.dsh\`: \`${pkg.engines.dsh}\``)) bad('compat engines.dsh', 'docs/compatibility.md disagrees with package.json')
  else ok('compat engines.dsh', 'matches package.json')
  if (!compat.includes(pkg.peerDependencies['@deepseek-ai/dsh'])) bad('compat peer range', 'docs/compatibility.md disagrees with package.json')
  else ok('compat peer range', 'matches package.json')

  const sidebar = read('_sidebar.md')
  for (const link of ['guide/migration-0.3.md', 'guide/cordis-in-dsh.md', 'guide/surface-atlas.md']) {
    if (!sidebar.includes(`(${link})`)) bad('docs site navigation', `_sidebar.md is missing ${link}`)
    else ok('docs site navigation', link)
  }
}

if (asJson) {
  console.log(JSON.stringify({ facts: facts.schema, checked, failures }, null, 2))
} else {
  for (const c of checked) console.log(`  ok    ${c}`)
  if (failures.length) {
    console.error('\ncheck-facts: FAIL')
    for (const f of failures) console.error(`  - ${f}`)
    console.error('\nEvery number above has one home: data/facts.json. Update it, then update the prose.')
  } else {
    console.log(`\ncheck-facts OK (${checked.length} assertions against data/facts.json)`)
  }
}
process.exit(failures.length ? 1 : 0)
