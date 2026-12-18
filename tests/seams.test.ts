// Tests for the seam index and its lookup.
//
// The load-bearing property is the THIRD STATE. A lookup the knowledge base
// cannot answer must report `unknown` and exit non-zero, never "absent" — the
// same discipline `guide/family-toolchain.md` §2.1 states for check verdicts,
// where an unevaluated check must never be rendered as a pass. The second
// property is that a change which only breaks at runtime is recorded as
// undetectable, so nothing built on this data can quietly call it a pass.

import { describe, expect, it } from 'vitest'

import {
  coverage,
  loadSeamIndex,
  loadUpgradeGuideIndex,
  lookupSeam,
  seamsAfter,
  seamsLandedBy,
  seamsSince,
} from '../src/cli/lib/seams'

const index = loadSeamIndex()

describe('seam index integrity', () => {
  it('parses and declares its provenance', () => {
    expect(index.schema).toBe('dsh-plugin-guide/seam-index/v1')
    expect(index.measuredAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(index.hostBaseline).toMatch(/^dsh-v/)
    expect(index.notes.length).toBeGreaterThan(0)
  })

  it('has unique ids across seams and capabilities', () => {
    const ids = [...index.seams.map((s) => s.id), ...index.capabilities.map((c) => c.id)]
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('documents every seam with a target, a replacement, and evidence', () => {
    for (const s of index.seams) {
      expect(s.target, `${s.id} target`).toBeTruthy()
      expect(s.replacement, `${s.id} replacement`).toBeTruthy()
      expect(s.doc, `${s.id} doc`).toBeTruthy()
      expect(['documented', 'inferred', 'unknown']).toContain(s.confidence)
      // An inferred record must say what it was inferred from.
      if (s.confidence === 'inferred') expect(s.inferredFrom, `${s.id} inferredFrom`).toBeTruthy()
    }
  })

  it('gives every undetectable seam a stated reason', () => {
    for (const s of index.seams.filter((x) => !x.detectable)) {
      expect(s.undetectableReason, `${s.id} must explain why it cannot be detected`).toBeTruthy()
      expect(s.undetectableReason!.length).toBeGreaterThan(40)
    }
  })

  it('gives every detectable seam a corpus to inspect', () => {
    for (const s of index.seams.filter((x) => x.detectable)) {
      expect(s.targets.length, `${s.id} needs at least one target`).toBeGreaterThan(0)
    }
  })

  it('carries the 0.2.1-alpha.2 corridor as L1-L19', () => {
    const l = index.seams.filter((s) => /^L\d+$/.test(s.id)).map((s) => s.id)
    expect(l).toHaveLength(19)
    for (let i = 1; i <= 19; i++) expect(l).toContain(`L${i}`)
  })

  it('carries the documented capability areas', () => {
    expect(index.capabilities.filter((c) => /^A\d+$/.test(c.id)).length).toBe(22)
  })

  it('carries the promoted U corridor and the post-0.2.2 P corridor', () => {
    expect(index.seams.filter((s) => /^U\d+$/.test(s.id))).toHaveLength(13)
    expect(index.seams.filter((s) => /^P\d+$/.test(s.id))).toHaveLength(33)
    expect(index.unreleased).toBeUndefined()
    expect(index.hostBaseline).toBe('dsh-v0.3.0-rc.4')
    // A record whose guide was authored early but whose implementation landed
    // much later keeps the landing version, not the authored directory.
    expect(index.seams.find((s) => s.id === 'U5')?.target).toBe('0.3.0-rc.2')
    expect(index.seams.find((s) => s.id === 'U3')?.target).toBe('0.2.3-alpha.2')
  })
})

describe('lookupSeam', () => {
  it('resolves an exact seam id', () => {
    const r = lookupSeam(index, 'L3')
    expect(r.state).toBe('found')
    expect(r.seams).toHaveLength(1)
    expect(r.seams[0].title).toMatch(/webRuntime/)
  })

  it('resolves an exact capability id', () => {
    const r = lookupSeam(index, 'A20')
    expect(r.state).toBe('found')
    expect(r.capabilities[0].area).toMatch(/skills/)
  })

  it('is case-insensitive', () => {
    expect(lookupSeam(index, 'l3').state).toBe('found')
  })

  it('finds seams by removed symbol and by target version', () => {
    expect(lookupSeam(index, 'webRuntime').seams.map((s) => s.id)).toContain('L3')
    expect(lookupSeam(index, '0.2.1-alpha.2').seams.length).toBeGreaterThan(5)
  })

  // The property that matters: no answer is reported as an answer.
  it('reports unknown rather than absent for an unmatched query', () => {
    const r = lookupSeam(index, 'zzz-no-such-thing')
    expect(r.state).toBe('unknown')
    expect(r.seams).toEqual([])
    expect(r.capabilities).toEqual([])
    expect(r.reason).toMatch(/absence of evidence/i)
    // It must not claim the API is absent.
    expect(r.reason).not.toMatch(/does not exist/i)
  })
})

describe('seamsAfter', () => {
  it('returns changes landing after the given version, newest host first', () => {
    const hits = seamsAfter(index, '0.2.0-rc.2')
    const ids = hits.map((s) => s.id)
    expect(ids).toContain('L3') // lands in 0.2.1-alpha.2
    expect(ids).toContain('S3') // removed in 0.2.1-alpha.1
  })

  it('returns nothing for a version at or beyond the baseline', () => {
    const hits = seamsAfter(index, '0.2.1-alpha.2')
    const landing = hits.filter((s) => s.target === '0.2.1-alpha.2')
    expect(landing).toEqual([])
  })

  it('is ordered by version, so an older target yields more results', () => {
    const old = seamsAfter(index, '0.1.5-rc.2').length
    const recent = seamsAfter(index, '0.2.0-rc.2').length
    expect(old).toBeGreaterThan(recent)
  })

  it('always reports how many changes static inspection cannot see', () => {
    const hits = seamsAfter(index, '0.1.5-rc.2')
    const undetectable = hits.filter((s) => !s.detectable)
    // The corridor includes at least one data-loss hazard that is not detectable.
    expect(undetectable.length).toBeGreaterThan(0)
    expect(undetectable.map((s) => s.id)).toContain('L8')
  })
})

describe('third state and guide coverage', () => {
  const guides = loadUpgradeGuideIndex()

  it('answers a window at or below the index baseline', () => {
    expect(seamsSince(index, '0.3.0-rc.4').state).toBe('none')
    expect(seamsSince(index, '0.2.2-rc.5').state).toBe('found')
    expect(seamsSince(index, '0.2.2-rc.5').seams.map((s) => s.id)).toContain('P1')
  })

  it('refuses to answer for a version newer than its coverage', () => {
    const result = seamsSince(index, '0.3.0-rc.5')
    expect(result.state).toBe('unknown')
    expect(result.seams).toEqual([])
    expect(result.reason).toMatch(/covers changes through/i)
    expect(seamsSince(index, 'not-a-version').state).toBe('unknown')
  })

  it('joins the guide manifest with the structured seam docs', () => {
    const report = coverage(index, guides, '0.3.0-rc.4')
    expect(report.state).toBe('covered')
    expect(report.landed).toBe(283)
    expect(report.indexed).toBe(115)
    expect(report.unindexed).toBe(168)
    expect(report.unindexedEntries).toHaveLength(168)
    expect(report.unindexedEntries.every((e) => !index.seams.some((s) => s.doc === e.doc))).toBe(true)
    // The index's declared boundary is the same host the guide manifest covers.
    expect(coverage(index, guides, '0.3.0-rc.5').state).toBe('unknown')
  })

  it('only returns seams whose landing version is at or before the host', () => {
    expect(seamsLandedBy(index, '0.2.2-rc.5').some((s) => s.id === 'U3')).toBe(false)
    expect(seamsLandedBy(index, '0.3.0-rc.4').some((s) => s.id === 'U3')).toBe(true)
    expect(seamsLandedBy(index, '0.3.0-rc.4').some((s) => s.id === 'P27')).toBe(true)
  })
})
