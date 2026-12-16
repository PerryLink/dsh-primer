// Seam and capability lookup over `data/seams/index.json`.
//
// Why a lookup rather than more prose: `guide/version-matrix.md` gives
// capability introductions at package/path granularity and says so. The question
// an author actually asks is narrower — "is this API present in the version I am
// targeting?" — and that is a lookup, not a document.
//
// The third state is mandatory. A record whose evidence the knowledge base does
// not establish reports `unknown`, never "no", mirroring the verdict discipline
// in `guide/family-toolchain.md` §2.1 where an unevaluated check must never be
// rendered as a pass. The same applies per-target: a change that only breaks at
// runtime for a given configuration is recorded `detectable: false`, so a scanner
// built on this data cannot silently upgrade it to a pass.
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

/** One breaking-change or mechanism record. */
export interface SeamRecord {
  id: string
  title: string
  kind: string
  /** The release in which the change LANDS. */
  target: string
  /** The guide release directory this record was authored under, when recorded. */
  authoredIn?: string
  doc: string
  removed: string[]
  replacement: string
  /** Corpus a scanner must inspect; empty when nothing can be inspected. */
  targets: string[]
  /**
   * Exact source tokens a scanner should search for. When present they override
   * a heuristic extraction from `removed`; when absent the scanner reports the
   * record as not machine-scannable rather than guessing.
   */
  needles?: string[]
  detectable: boolean
  undetectableReason?: string
  confidence: 'documented' | 'inferred' | 'unknown'
  inferredFrom?: string
  note?: string
  ids?: string[]
}

/** One official upgrade-guide entry enumerated from the verbatim mirror. */
export interface UpgradeGuideEntry {
  doc: string
  version: string
  item: string
  title: string
  description: string
}

/** The generated coverage manifest for `docs/upgrade-guide/**`. */
export interface UpgradeGuideIndex {
  schema: string
  generatedFrom: {
    mirrorRef: string
    mirrorCommit: string
    source: string
  }
  counts: {
    total: number
    byVersion: Record<string, number>
  }
  entries: UpgradeGuideEntry[]
}

/** One capability-introduction record. */
export interface CapabilityRecord {
  id: string
  area: string
  introducedIn: string
  anchor: string
  confidence: 'documented' | 'inferred' | 'unknown'
  inferredFrom?: string
}

/** The parsed index. */
export interface SeamIndex {
  schema: string
  measuredAt: string
  hostBaseline: string
  notes: string[]
  seams: SeamRecord[]
  /** Historical slot from the 0.2.2 baseline; kept optional for older snapshots. */
  unreleased?: SeamRecord[]
  capabilities: CapabilityRecord[]
}

/** Resolve one JSON file under `data/`, tolerating source and bundled layouts. */
function resolveDataFile(relative: string): string {
  const here = dirname(fileURLToPath(import.meta.url))
  const candidates = [
    join(here, '..', '..', '..', 'data', relative), // source: src/cli/lib -> <pkg>/data
    join(here, '..', '..', 'data', relative), // source: src/cli -> <pkg>/data
    join(here, '..', 'data', relative), // bundled: dist -> <pkg>/data
    join(here, 'data', relative),
  ]
  for (const c of candidates) {
    try {
      readFileSync(c)
      return c
    } catch {
      /* try the next candidate */
    }
  }
  throw new Error(`${relative} not found under the package root`)
}

/** Resolve the index path, tolerating the source tree and the bundled dist. */
export function resolveSeamIndexPath(): string {
  return resolveDataFile('seams/index.json')
}

/** Load and parse the seam index. */
export function loadSeamIndex(path = resolveSeamIndexPath()): SeamIndex {
  return JSON.parse(readFileSync(path, 'utf8')) as SeamIndex
}

/** Resolve the generated upgrade-guide manifest path. */
export function resolveUpgradeGuideIndexPath(): string {
  return resolveDataFile('upgrade-guides.json')
}

/** Load and parse the generated upgrade-guide manifest. */
export function loadUpgradeGuideIndex(path = resolveUpgradeGuideIndexPath()): UpgradeGuideIndex {
  return JSON.parse(readFileSync(path, 'utf8')) as UpgradeGuideIndex
}

/** How a lookup resolved. `unknown` is never a negative answer. */
export type LookupState = 'found' | 'unknown'

/** The outcome of asking about one name. */
export interface SeamLookup {
  query: string
  state: LookupState
  seams: SeamRecord[]
  capabilities: CapabilityRecord[]
  /** Populated when state is `unknown`. */
  reason?: string
}

/**
 * Look up a seam or capability by id, area, or a free-text substring.
 *
 * @param index - parsed seam index.
 * @param query - id (`L3`, `A20`), area substring, or any word in a title.
 * @returns matches, or `state: 'unknown'` with a reason when nothing matches.
 */
export function lookupSeam(index: SeamIndex, query: string): SeamLookup {
  const q = query.trim().toLowerCase()
  const exactSeam = index.seams.filter((s) => s.id.toLowerCase() === q)
  const exactCap = index.capabilities.filter((c) => c.id.toLowerCase() === q)
  if (exactSeam.length || exactCap.length) {
    return { query, state: 'found', seams: exactSeam, capabilities: exactCap }
  }

  const seams = index.seams.filter(
    (s) =>
      s.title.toLowerCase().includes(q)
      || s.kind.toLowerCase().includes(q)
      || s.target.toLowerCase().includes(q)
      || s.removed.some((r) => r.toLowerCase().includes(q))
      || (s.ids ?? []).some((i) => i.toLowerCase().includes(q)),
  )
  const capabilities = index.capabilities.filter(
    (c) => c.area.toLowerCase().includes(q) || c.introducedIn.toLowerCase().includes(q),
  )

  if (!seams.length && !capabilities.length) {
    return {
      query,
      state: 'unknown',
      seams: [],
      capabilities: [],
      reason: `no seam or capability matches "${query}". This is an absence of evidence in the knowledge base, not evidence that the API is absent from your target host — check references/official-docs/ before concluding either way.`,
    }
  }
  return { query, state: 'found', seams, capabilities }
}

/** Strip the wording some legacy seam records use in their `target`. */
function bareTarget(target: string): string {
  return target.replace(/^(?:removed|retired) in /, '').trim()
}

/** Total order over DSH version strings. */
function rank(v: string): number[] {
  // Accepts `0.2.1-alpha.2`, `dsh-v0.2.1-alpha.2`, `0.2.0-rc.2`, `0.1.0-rc.8`.
  // The separator before the prerelease counter may be `.` or nothing, which an
  // earlier version of this function got wrong: a pattern requiring `-alpha.2`
  // to carry a dot inside the counter returned NaN, every comparison against NaN
  // is false, and `seamsAfter` therefore reported the ENTIRE index as landing
  // after any target — the most dangerous possible failure for this command,
  // because it reads as "everything changed for you".
  const m = /^(?:dsh-v)?(\d+)\.(\d+)\.(\d+)(?:-([a-z]+)(?:\.(\d+))?)?$/i.exec(v.trim())
  if (!m) return [Number.NaN, 0, 0, 0, 0]
  const channel = m[4] === 'alpha' ? 1 : m[4] === 'rc' ? 2 : m[4] === undefined ? 3 : 0
  return [Number(m[1]), Number(m[2]), Number(m[3]), channel, Number(m[5] ?? 0)]
}

/** Compare two ranks; a NaN on either side compares as "unknown", never "after". */
function cmp(a: number[], b: number[]): number {
  if (Number.isNaN(a[0]) || Number.isNaN(b[0])) return Number.NaN
  for (let i = 0; i < 5; i++) {
    if (a[i] !== b[i]) return a[i] < b[i] ? -1 : 1
  }
  return 0
}

/**
 * Compare two DSH version strings.
 *
 * @returns `-1`, `0`, or `1`, or `NaN` when either side is not a version this
 *   build understands (callers must treat NaN as unknown).
 */
export function compareVersions(a: string, b: string): number {
  return cmp(rank(a), rank(b))
}

function compareSeamTarget(target: string, version: string): number {
  return compareVersions(bareTarget(target), version)
}

/**
 * Every recorded change that lands AFTER the given target version.
 *
 * A target this build cannot parse yields an empty list rather than everything:
 * reporting the whole index for an unparseable query would read as "all of this
 * changed for you", which is worse than reporting nothing.
 *
 * @param index - parsed seam index.
 * @param target - the version the plugin targets.
 * @returns matching seam records.
 */
export function seamsAfter(index: SeamIndex, target: string): SeamRecord[] {
  if (Number.isNaN(rank(target)[0])) return []
  return index.seams.filter((s) => {
    const got = compareVersions(bareTarget(s.target), target)
    return !Number.isNaN(got) && got > 0
  })
}

/** Result of a version-window query with an explicit third state. */
export type WindowState = 'found' | 'none' | 'unknown'

/** Outcome of asking which recorded changes land after a target version. */
export interface SeamsSinceResult {
  target: string
  state: WindowState
  seams: SeamRecord[]
  reason?: string
}

/**
 * Every recorded change landing after `target`, with coverage as the boundary.
 *
 * A target newer than `hostBaseline` is UNKNOWN, not an empty answer: the index
 * does not cover that release. This is the same third-state discipline the
 * lookup path uses; consumers that trust only the exit code must see it here
 * too.
 */
export function seamsSince(index: SeamIndex, target: string): SeamsSinceResult {
  const parsed = rank(target)
  if (Number.isNaN(parsed[0])) {
    return {
      target,
      state: 'unknown',
      seams: [],
      reason: `cannot parse version "${target}". Give a DSH version such as 0.3.0-rc.3.`,
    }
  }
  const boundary = compareVersions(target, index.hostBaseline.replace(/^dsh-v/i, ''))
  if (Number.isNaN(boundary)) {
    return {
      target,
      state: 'unknown',
      seams: [],
      reason: `the seam index declares hostBaseline "${index.hostBaseline}", which this build cannot parse.`,
    }
  }
  if (boundary > 0) {
    return {
      target,
      state: 'unknown',
      seams: [],
      reason: `the seam index covers changes through ${index.hostBaseline}; ${target} is newer, so "no recorded change" would be an absence-of-evidence answer, not a result.`,
    }
  }
  const seams = seamsAfter(index, target)
  return { target, state: seams.length ? 'found' : 'none', seams }
}

/** One version row of the guide coverage report. */
export interface CoverageVersion {
  version: string
  landed: number
  indexed: number
  unindexed: number
}

/** Outcome of joining the guide manifest with the structured seam index. */
export interface CoverageReport {
  target: string
  state: CoverageState
  landed: number
  indexed: number
  unindexed: number
  byVersion: CoverageVersion[]
  unindexedEntries: UpgradeGuideEntry[]
  reason?: string
}

/** Whether the guide coverage query is inside the index's declared reach. */
export type CoverageState = 'covered' | 'unknown'

/**
 * Report how much of the authored guide set is represented by structured seams.
 *
 * A guide authored under version X describes a change that lands after X, so a
 * host at X still has the old behavior. "Landed" therefore means `version < target`.
 * An entry counts as indexed when any seam record cites its document.
 */
export function coverage(index: SeamIndex, guides: UpgradeGuideIndex, target: string): CoverageReport {
  const empty = { landed: 0, indexed: 0, unindexed: 0, byVersion: [], unindexedEntries: [] }
  if (Number.isNaN(rank(target)[0])) {
    return { target, state: 'unknown', ...empty, reason: `cannot parse version "${target}".` }
  }
  const boundary = compareVersions(target, index.hostBaseline.replace(/^dsh-v/i, ''))
  if (Number.isNaN(boundary)) {
    return { target, state: 'unknown', ...empty, reason: `cannot parse hostBaseline "${index.hostBaseline}".` }
  }
  if (boundary > 0) {
    return {
      target,
      state: 'unknown',
      ...empty,
      reason: `the seam index covers through ${index.hostBaseline}; coverage beyond that release is not established.`,
    }
  }

  const cited = new Set(index.seams.map((s) => s.doc))
  for (const legacy of index.unreleased ?? []) cited.add(legacy.doc)

  const rows = new Map<string, CoverageVersion>()
  const unindexedEntries: UpgradeGuideEntry[] = []
  let landed = 0
  let indexed = 0
  for (const entry of guides.entries) {
    if (!(compareVersions(entry.version, target) < 0)) continue
    landed++
    const isIndexed = cited.has(entry.doc)
    if (isIndexed) indexed++
    else unindexedEntries.push(entry)
    const row = rows.get(entry.version) ?? { version: entry.version, landed: 0, indexed: 0, unindexed: 0 }
    row.landed++
    if (isIndexed) row.indexed++
    else row.unindexed++
    rows.set(entry.version, row)
  }
  const unindexed = landed - indexed
  return {
    target,
    state: 'covered',
    landed,
    indexed,
    unindexed,
    byVersion: [...rows.values()],
    unindexedEntries,
  }
}

/** Seam records whose landing target is at or before `target`. */
export function seamsLandedBy(index: SeamIndex, target: string): SeamRecord[] {
  return index.seams.filter((s) => {
    const got = compareSeamTarget(s.target, target)
    return !Number.isNaN(got) && got <= 0
  })
}
