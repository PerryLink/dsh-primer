// `dsh-plugin-dev compat` — advisory scan of a plugin repo against the seam index.
//
// This is deliberately NOT a pass/fail linter. A hit is a token of a removed API
// that lands by the target host. A miss proves nothing: records without searchable
// tokens and official guides without structured records stay in the report as
// explicit gaps. Exit 3 means the index does not cover the host at all.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, resolve, sep } from 'node:path'
import { readCliVersion } from '../meta'
import {
  coverage,
  loadSeamIndex,
  loadUpgradeGuideIndex,
  seamsLandedBy,
  type SeamIndex,
  type SeamRecord,
  type UpgradeGuideIndex,
  type CoverageState,
} from '../lib/seams'

/** Directories that are never a plugin's source corpus. */
const EXCLUDED_DIRS = new Set(['node_modules', '.git', 'dist', 'coverage', 'downloads', '.tmp', '.cache'])
/** Paths whose contents are documentation mirrors or generated snapshots. */
const EXCLUDED_PREFIXES = ['references/official-docs/']
const MAX_FILE_BYTES = 1024 * 1024

export interface CompatOptions {
  root: string
  /** Host version to check against; defaults to the seam index's hostBaseline. */
  target?: string
  strict: boolean
}

export interface CompatHit {
  seam: string
  title: string
  target: string
  doc: string
  file: string
  line: number
  needle: string
  needleSource: 'explicit' | 'derived'
  replacement: string
}

export interface CompatGap {
  id: string
  title: string
  reason: string
}

export interface CompatReport {
  schemaVersion: 1
  command: 'compat'
  cli: 'dsh-plugin-dev'
  version: string
  root: string
  target: string
  hostBaseline: string
  state: CoverageState
  reason?: string
  scannedFiles: number
  landedSeams: number
  searchedSeams: number
  hits: CompatHit[]
  unscannable: CompatGap[]
  advisory: CompatGap[]
  guideCoverage: { landed: number; indexed: number; unindexed: number }
}

/** A code-like token the generic scanner can safely search for. */
function codeLikeToken(raw: string): string | undefined {
  let token = raw.trim()
  token = token.replace(/^(?:config key|tool parameter|tool name|package|service|row|field|prompt variable|method|class|type|schema field|export|module|option|subpath)\s+/i, '')
  token = token.replace(/\(\)$/, '')
  if (!token || token.length < 3) return undefined
  if (!/^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*$/.test(token)) return undefined
  // A plain lowercase English word is too broad for a repo-wide substring scan.
  return /[._]|[a-z][A-Z]|^[A-Z]/.test(token) ? token : undefined
}

/** Derive searchable tokens from the human `removed` descriptions. */
export function deriveNeedles(removed: string[]): string[] {
  const out = new Set<string>()
  const add = (value: string | undefined): void => {
    if (value && value.length >= 3) out.add(value)
  }
  for (const raw of removed) {
    const text = raw.trim()
    for (const match of text.matchAll(/`([^`]+)`/g)) add(match[1])
    for (const match of text.matchAll(/@[a-z0-9-]+\/[a-z0-9._-]+/gi)) add(match[0])
    for (const match of text.matchAll(/\b[A-Z][A-Z0-9_]{3,}=/g)) add(match[0].slice(0, -1))
    for (const match of text.matchAll(/\b(?:ctx|config|dsh)\.[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g)) add(match[0])
    add(codeLikeToken(text))
  }
  return [...out]
}

/** Compile a small, path-separator-independent glob subset (`*`, `**`, `?`). */
function globToRegExp(glob: string): RegExp {
  const normalized = glob.replace(/\\/g, '/').replace(/^\.\//, '')
  let pattern = '^'
  for (let i = 0; i < normalized.length; i++) {
    const char = normalized[i]
    if (char === '*') {
      if (normalized[i + 1] === '*') {
        i++
        if (normalized[i + 1] === '/') {
          i++
          pattern += '(?:.*/)?'
        } else {
          pattern += '.*'
        }
      } else {
        pattern += '[^/]*'
      }
    } else if (char === '?') {
      pattern += '[^/]'
    } else {
      pattern += char.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    }
  }
  return new RegExp(`${pattern}$`)
}

function shouldSkip(rel: string): boolean {
  const parts = rel.split('/')
  if (parts.some((part) => EXCLUDED_DIRS.has(part))) return true
  return EXCLUDED_PREFIXES.some((prefix) => rel.startsWith(prefix))
}

/** Recursively collect candidate source files under the repository root. */
function collectFiles(root: string): string[] {
  const out: string[] = []
  const walk = (dir: string): void => {
    let entries
    try {
      entries = readdirSync(dir, { withFileTypes: true })
    } catch {
      return
    }
    for (const entry of entries) {
      const full = join(dir, entry.name)
      const rel = relative(root, full).split(sep).join('/')
      if (shouldSkip(rel)) continue
      if (entry.isDirectory()) {
        walk(full)
      } else if (entry.isFile()) {
        try {
          if (statSync(full).size <= MAX_FILE_BYTES) out.push(rel)
        } catch {
          /* unreadable files are not part of the corpus */
        }
      }
    }
  }
  walk(root)
  return out.sort()
}

function needlesFor(seam: SeamRecord): { needles: string[]; source: 'explicit' | 'derived' } {
  if (seam.needles && seam.needles.length) return { needles: seam.needles, source: 'explicit' }
  return { needles: deriveNeedles(seam.removed ?? []), source: 'derived' }
}

/**
 * Build the compatibility report against an explicit target host.
 *
 * Exported separately from `runCompat` so tests can feed a small index and a
 * temporary plugin tree without coupling to the shipped data file.
 */
export function buildCompatReport(
  index: SeamIndex,
  guides: UpgradeGuideIndex,
  options: { root: string; target: string },
): CompatReport {
  const root = resolve(options.root)
  const cov = coverage(index, guides, options.target)
  const base = {
    schemaVersion: 1 as const,
    command: 'compat' as const,
    cli: 'dsh-plugin-dev' as const,
    version: readCliVersion(),
    root,
    target: options.target,
    hostBaseline: index.hostBaseline,
    scannedFiles: 0,
    landedSeams: 0,
    searchedSeams: 0,
    hits: [],
    unscannable: [],
    advisory: [],
    guideCoverage: { landed: cov.landed, indexed: cov.indexed, unindexed: cov.unindexed },
  }
  if (cov.state === 'unknown') {
    return { ...base, state: 'unknown', reason: cov.reason }
  }

  const files = collectFiles(root)
  const cache = new Map<string, string | undefined>()
  const read = (rel: string): string | undefined => {
    if (cache.has(rel)) return cache.get(rel)
    let text: string | undefined
    try {
      text = readFileSync(join(root, rel), 'utf8')
    } catch {
      text = undefined
    }
    cache.set(rel, text)
    return text
  }

  const landed = seamsLandedBy(index, options.target)
  const hits: CompatHit[] = []
  const unscannable: CompatGap[] = []
  const advisory: CompatGap[] = []
  let searchedSeams = 0

  for (const seam of landed) {
    if (!seam.detectable) {
      advisory.push({
        id: seam.id,
        title: seam.title,
        reason: seam.undetectableReason ?? 'marked not statically detectable',
      })
      continue
    }
    const { needles, source } = needlesFor(seam)
    if (!needles.length) {
      unscannable.push({
        id: seam.id,
        title: seam.title,
        reason: 'no explicit needles and no code-like token in removed; read its official guide and audit by hand',
      })
      continue
    }
    const patterns = (seam.targets?.length ? seam.targets : ['src/**/*', '**/*.md', 'package.json', 'cordis.yml', 'cordis.patch.yml']).map(globToRegExp)
    searchedSeams++
    for (const file of files) {
      if (!patterns.some((pattern) => pattern.test(file))) continue
      const text = read(file)
      if (!text) continue
      const lines = text.split(/\r?\n/)
      for (const needle of needles) {
        for (let i = 0; i < lines.length; i++) {
          if (!lines[i].includes(needle)) continue
          hits.push({
            seam: seam.id,
            title: seam.title,
            target: seam.target,
            doc: seam.doc,
            file,
            line: i + 1,
            needle,
            needleSource: source,
            replacement: seam.replacement,
          })
        }
      }
    }
  }

  return {
    ...base,
    state: 'covered',
    scannedFiles: files.length,
    landedSeams: landed.length,
    searchedSeams,
    hits,
    unscannable,
    advisory,
  }
}

/** Run compat against the shipped index and guide manifest. */
export function runCompat(options: CompatOptions): { report: CompatReport; exitCode: number } {
  const index = loadSeamIndex()
  const report = buildCompatReport(index, loadUpgradeGuideIndex(), {
    root: options.root,
    target: options.target ?? index.hostBaseline,
  })
  const exitCode = report.state === 'unknown' ? 3 : options.strict && report.hits.length > 0 ? 1 : 0
  return { report, exitCode }
}

/** Render a compat report for humans. */
export function renderCompatReport(report: CompatReport): string {
  const lines: string[] = [
    `compat: ${report.root}`,
    `target: ${report.target} (index covers through ${report.hostBaseline})`,
    '',
  ]
  if (report.state === 'unknown') {
    lines.push(`state: unknown — ${report.reason}`)
    return lines.join('\n')
  }
  lines.push(
    `state: analysed — ${report.landedSeams} landed seam record(s), ${report.searchedSeams} machine-searched, ${report.scannedFiles} file(s) scanned.`,
  )
  lines.push('')
  if (report.hits.length === 0) {
    lines.push('No removed-API token was found in the scanned corpus. This is NOT a compatibility pass: see the gaps below.')
  } else {
    lines.push(`${report.hits.length} potential hit(s):`)
    for (const hit of report.hits) {
      lines.push(`  [${hit.seam}] ${hit.file}:${hit.line}  ${hit.needle} (${hit.needleSource})`)
      lines.push(`    ${hit.title}`)
      lines.push(`    instead: ${hit.replacement}`)
      lines.push(`    evidence: ${hit.doc}`)
    }
  }
  if (report.unscannable.length) {
    lines.push('', `${report.unscannable.length} detectable record(s) have no machine-searchable token:`)
    for (const gap of report.unscannable) lines.push(`  [${gap.id}] ${gap.title} — ${gap.reason}`)
  }
  if (report.advisory.length) {
    lines.push('', `${report.advisory.length} landed record(s) are runtime-only (advisory):`)
    for (const gap of report.advisory) lines.push(`  [${gap.id}] ${gap.title} — ${gap.reason}`)
  }
  lines.push(
    '',
    `guide coverage: ${report.guideCoverage.landed} authored, ${report.guideCoverage.indexed} structured, ${report.guideCoverage.unindexed} unindexed. Run \`seams --coverage\` for the list.`,
  )
  return lines.join('\n')
}
