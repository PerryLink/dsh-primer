import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

import { buildCompatReport, deriveNeedles } from '../src/cli/commands/compat'
import type { SeamIndex, UpgradeGuideIndex } from '../src/cli/lib/seams'

const index: SeamIndex = {
  schema: 'dsh-plugin-guide/seam-index/v1',
  measuredAt: '2026-12-16',
  hostBaseline: 'dsh-v0.3.0-rc.3',
  notes: [],
  capabilities: [],
  seams: [
    {
      id: 'P1',
      title: 'Inspection tool renamed',
      kind: 'tool-renamed',
      target: '0.2.3-alpha.1',
      doc: 'docs/upgrade-guide/v0.2.2-rc.3/cordis-inspect-tool/guide.md',
      removed: ['tool cordis_inspect_list'],
      replacement: 'Use cordis_inspect.',
      targets: ['src/**/*.ts'],
      needles: ['cordis_inspect_list'],
      detectable: true,
      confidence: 'documented',
    },
    {
      id: 'P2',
      title: 'A behaviour-only change',
      kind: 'behavior-changed',
      target: '0.2.3-alpha.1',
      doc: 'docs/upgrade-guide/v0.2.3-alpha.1/node-24-22-3/guide.md',
      removed: ['remove this sentence entirely'],
      replacement: 'Read the guide.',
      targets: ['src/**/*.ts'],
      detectable: true,
      confidence: 'documented',
    },
    {
      id: 'P3',
      title: 'Advisory runtime change',
      kind: 'behavior-changed',
      target: '0.2.3-alpha.1',
      doc: 'docs/upgrade-guide/v0.2.3-alpha.1/node-24-22-3/guide.md',
      removed: [],
      replacement: 'Read the guide.',
      targets: [],
      detectable: false,
      undetectableReason: 'This requires a runtime composition observation and cannot be proven by a source token.',
      confidence: 'documented',
    },
    {
      id: 'P4',
      title: 'Not present in the corpus',
      kind: 'api-removed',
      target: '0.2.3-alpha.1',
      doc: 'docs/upgrade-guide/v0.2.3-alpha.1/node-24-22-3/guide.md',
      removed: ['never_present'],
      replacement: 'Use the replacement.',
      targets: ['src/**/*.ts'],
      needles: ['never_present'],
      detectable: true,
      confidence: 'documented',
    },
  ],
}

const guides: UpgradeGuideIndex = {
  schema: 'dsh-plugin-guide/upgrade-guides/v1',
  generatedFrom: { mirrorRef: 'dsh-v0.3.0-rc.3', mirrorCommit: '0'.repeat(40), source: 'test' },
  counts: { total: 0, byVersion: {} },
  entries: [],
}

describe('deriveNeedles', () => {
  it('extracts code tokens and package names from human descriptions', () => {
    expect(deriveNeedles(['config key backgroundMode'])).toContain('backgroundMode')
    expect(deriveNeedles(['package @deepseek-ai/dsh-tools'])).toContain('@deepseek-ai/dsh-tools')
    expect(deriveNeedles(['ctx.subagents.start()'])).toContain('ctx.subagents.start')
    expect(deriveNeedles(['remove this sentence entirely'])).toEqual([])
  })
})

describe('compat report', () => {
  it('reports hits, unscannable records, advisory records and guide coverage separately', () => {
    const root = mkdtempSync(join(tmpdir(), 'dsh-primer-compat-'))
    try {
      mkdirSync(join(root, 'src'))
      writeFileSync(join(root, 'src', 'index.ts'), "import { x } from 'y'\nexport const v = cordis_inspect_list({})\n")
      const report = buildCompatReport(index, guides, { root, target: '0.3.0-rc.3' })
      expect(report.state).toBe('covered')
      expect(report.landedSeams).toBe(4)
      expect(report.searchedSeams).toBe(2)
      expect(report.hits).toHaveLength(1)
      expect(report.hits[0]).toMatchObject({
        seam: 'P1',
        file: 'src/index.ts',
        line: 2,
        needle: 'cordis_inspect_list',
        needleSource: 'explicit',
      })
      expect(report.unscannable.map((gap) => gap.id)).toEqual(['P2'])
      expect(report.advisory.map((gap) => gap.id)).toEqual(['P3'])
      expect(report.guideCoverage).toEqual({ landed: 0, indexed: 0, unindexed: 0 })
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
  })

  it('is unknown rather than "no hit" beyond the index coverage', () => {
    const root = mkdtempSync(join(tmpdir(), 'dsh-primer-compat-'))
    try {
      const report = buildCompatReport(index, guides, { root, target: '0.3.0-rc.4' })
      expect(report.state).toBe('unknown')
      expect(report.hits).toEqual([])
      expect(report.reason).toMatch(/covers through/i)
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
  })
})
