#!/usr/bin/env node
// Cross-platform port of scripts/sync-official-docs.ps1.
//
// Why this exists: the PowerShell script needs `pwsh`, which the Linux fix host does not have,
// so a mirror refresh there was a hand-rolled copy of the same rules. This file is that script
// in Node, with identical scope, pruning, pin record and output format; the .ps1 remains the
// Windows path and is not deprecated.
//
// Purpose: sync the deepseek-harness checkout's official docs into references/official-docs/
// (verbatim copy). Source is pinned to origin/master (HEAD fallback) by default, or to the ref
// passed with --ref (a release tag makes a reproducible snapshot): untracked drafts and unpushed
// commits in the checkout never enter the KB.
// Output: references/official-docs/SNAPSHOT.md (source ref/SHA, sync time, file counts - the
// freshness authority for READMEs).
//
// Usage: node scripts/sync-official-docs.mjs [--checkout <path>] [--ref <tag|sha>] [--skip-git]
//                                          [--dest <path>] [--source-label <text>]
// Verify: pwsh -File scripts/verify-kit.ps1 -Checkout <path>   # drift report KB vs checkout
//
// The sync scope, root/subdirectory keep-lists, prune rules and SNAPSHOT.md layout are copied
// from the .ps1 one-for-one; keep the two in step when the scope changes.
//
// Differences from the .ps1, all deliberate:
//   * `--dest` overrides the destination so a run can be smoke-tested outside the repository;
//     the default is the KB's references/official-docs.
//   * `--source-label` overrides the recorded "Source checkout" value (the path is recorded
//     verbatim by default, as the .ps1 does).
//   * SNAPSHOT.md is written with LF; .gitattributes normalises the committed form to LF, so
//     this keeps the working tree byte-identical across platforms.

import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const kit = path.dirname(path.dirname(fileURLToPath(import.meta.url)))

/** Parse `--flag value` and `--flag` (boolean) arguments. */
function parseArgs(argv) {
  const out = {
    checkout: 'D:\\deepseek-harness',
    ref: '',
    skipGit: false,
    dest: path.join(kit, 'references', 'official-docs'),
    sourceLabel: '',
  }
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === '--checkout') out.checkout = argv[++i]
    else if (arg === '--ref') out.ref = argv[++i]
    else if (arg === '--skip-git') out.skipGit = true
    else if (arg === '--dest') out.dest = path.resolve(argv[++i])
    else if (arg === '--source-label') out.sourceLabel = argv[++i]
    else {
      console.error(`Unknown argument: ${arg}`)
      process.exit(2)
    }
  }
  if (!out.sourceLabel) out.sourceLabel = out.checkout
  return out
}

const opts = parseArgs(process.argv.slice(2))
const { checkout, ref: pinnedArg, skipGit, dest } = opts

/** Run git in the checkout and return stdout, or throw. */
function git(args) {
  return execFileSync('git', ['-C', checkout, ...args], { encoding: 'utf8', maxBuffer: 1 << 28 })
}

/** Run git and return null on a non-zero exit (used for `rev-parse --verify` probes). */
function gitOptional(args) {
  try {
    return git(args)
  } catch {
    return null
  }
}

if (!existsSync(checkout)) {
  console.error(`ERROR: checkout not found: ${checkout}`)
  process.exit(1)
}

const gitOk = !skipGit && gitOptional(['rev-parse', '--is-inside-work-tree'])?.trim() === 'true'

let ref = 'filesystem'
let sha = ''
let pruned = 0

// Sync scope: docs/, root AGENTS.md/BENCHMARK.md/CLAUDE.md/CONTRIBUTING.*/README.zh.md/
// README.i18n.yaml/THIRD_PARTY_NOTICES.md/LICENSE, packages/AGENTS.md, packages/README.md,
// packages/preset/agent-preset/skills/** (the official plugin-development and upgrade
// skills), vendor/README.md, website/docs.ts.
// Upstream root README.md is out of scope: official-docs/README.md is the KB-owned index.
// Every pathspec uses the :(top) anchor so git's basename-wide matching cannot sweep in
// same-named symlinks (e.g. the various CLAUDE.md files).
const paths = [
  ':(top)docs',
  ':(top)AGENTS.md',
  ':(top)BENCHMARK.md',
  ':(top)CONTRIBUTING.md',
  ':(top)CONTRIBUTING.zh.md',
  ':(top)CONTRIBUTING.i18n.yaml',
  ':(top)README.zh.md',
  ':(top)README.i18n.yaml',
  ':(top)THIRD_PARTY_NOTICES.md',
  ':(top)LICENSE',
  ':(top)packages/AGENTS.md',
  ':(top)packages/README.md',
  ':(top)packages/preset/agent-preset/skills',
  ':(top)vendor/README.md',
  ':(top)website/docs.ts',
]

if (gitOk) {
  // An explicit --ref (normally a release tag) pins a reproducible snapshot; otherwise prefer
  // origin/master, fall back to HEAD - never the working tree (may contain untracked content).
  if (pinnedArg) {
    if (!gitOptional(['rev-parse', '--verify', '-q', `${pinnedArg}^{commit}`])) {
      console.error(`ERROR: ref not found in checkout: ${pinnedArg}`)
      process.exit(1)
    }
    ref = pinnedArg
  } else if (gitOptional(['rev-parse', '--verify', '-q', 'origin/master']) !== null) {
    ref = 'origin/master'
  } else {
    ref = 'HEAD'
  }
  sha = git(['rev-parse', `${ref}^{commit}`]).trim()

  const tmp = path.join(tmpdir(), `dsh-official-docs-${sha}.tar`)
  rmSync(tmp, { force: true })
  try {
    git(['archive', '-o', tmp, ref, '--', ...paths])
  } catch (error) {
    console.error(`ERROR: git archive failed (ref=${ref}): ${error.message.split('\n')[0]}`)
    process.exit(1)
  }

  mkdirSync(dest, { recursive: true })
  // Verbatim copy: clear the destination before extracting (keep only the KB-owned index
  // README.md, which is unrelated to upstream), so structural residue from older snapshots
  // cannot interfere with the extraction.
  for (const entry of readdirSync(dest)) {
    if (entry === 'README.md') continue
    rmSync(path.join(dest, entry), { recursive: true, force: true })
    pruned++
  }
  try {
    execFileSync('tar', ['-xf', tmp, '-C', dest], { stdio: 'pipe' })
  } catch (error) {
    console.error(`ERROR: tar extraction failed: ${error.message.split('\n')[0]}`)
    process.exit(1)
  }
  rmSync(tmp, { force: true })

  // CLAUDE.md is a symlink upstream (target AGENTS.md, mode 120000); git archive would check it
  // out as a symlink and the "CLAUDE.md" pathspec would basename-match same-named symlinks deeper
  // in the repo, so it stays out of `paths`. Record the target text as a plain file instead.
  let claudeTarget = ''
  try {
    claudeTarget = (git(['cat-file', '-p', `${ref}:CLAUDE.md`]).split(/\r?\n/)[0] ?? '').trim()
  } catch {
    // A missing symlink is not fatal: fall back to the target the .ps1 assumes.
  }
  if (!claudeTarget) claudeTarget = 'AGENTS.md'
  writeFileSync(path.join(dest, 'CLAUDE.md'), claudeTarget, 'utf8')

  // website/docs.ts keeps its in-repo filename in the archive; move it to the KB's flat name.
  const websiteDocs = path.join(dest, 'website', 'docs.ts')
  if (existsSync(websiteDocs)) {
    copyFileSync(websiteDocs, path.join(dest, 'website-docs.ts'))
    rmSync(websiteDocs, { force: true })
    rmSync(path.join(dest, 'website'), { recursive: true, force: true })
  }

  // Keep only in-scope entries at the destination root (drops stale extraction residue and
  // upstream-deleted root files so the copy stays verbatim).
  const rootKeep = new Set([
    'docs',
    'examples',
    'packages',
    'vendor',
    'AGENTS.md',
    'BENCHMARK.md',
    'CLAUDE.md',
    'CONTRIBUTING.md',
    'CONTRIBUTING.zh.md',
    'CONTRIBUTING.i18n.yaml',
    'LICENSE',
    'README.zh.md',
    'README.i18n.yaml',
    'THIRD_PARTY_NOTICES.md',
    'SNAPSHOT.md',
    'README.md',
    'website-docs.ts',
  ])
  for (const entry of readdirSync(dest)) {
    if (rootKeep.has(entry)) continue
    rmSync(path.join(dest, entry), { recursive: true, force: true })
    pruned++
  }
  const subKeep = {
    examples: new Set(['AGENTS.md']),
    packages: new Set(['AGENTS.md', 'README.md', 'preset']),
    vendor: new Set(['README.md']),
  }
  for (const [sub, keep] of Object.entries(subKeep)) {
    const subDir = path.join(dest, sub)
    if (!existsSync(subDir)) continue
    for (const entry of readdirSync(subDir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (!keep.has(entry.name)) {
          rmSync(path.join(subDir, entry.name), { recursive: true, force: true })
          pruned++
        }
      } else if (!keep.has(entry.name)) {
        rmSync(path.join(subDir, entry.name), { force: true })
        pruned++
      }
    }
  }

  // Prune docs/ files that no longer exist in the source ref (a verbatim copy does not keep
  // upstream-deleted content).
  const tracked = new Set(
    git(['ls-tree', '-r', '--name-only', ref, '--', 'docs'])
      .split('\n')
      .filter(Boolean)
      .map((line) => line.replace(/\\/g, '/')),
  )
  const docsDir = path.join(dest, 'docs')
  if (existsSync(docsDir)) {
    const walk = (dir) => {
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name)
        if (entry.isDirectory()) {
          walk(full)
          continue
        }
        const rel = `docs/${path.relative(docsDir, full).split(path.sep).join('/')}`
        if (!tracked.has(rel)) {
          rmSync(full, { force: true })
          pruned++
        }
      }
    }
    walk(docsDir)
  }
} else {
  console.log('WARN: checkout is not a git repo (or --skip-git) - copying the filesystem as-is; untracked files are not filtered and no pruning runs.')
  for (const spec of paths) {
    const rel = spec.replace(/^:\(top\)/, '') // strip the pathspec anchor to get the in-repo relative path
    const srcFull = path.join(checkout, rel)
    if (!existsSync(srcFull)) {
      console.log(`SKIP(source missing): ${rel}`)
      continue
    }
    const target = path.join(dest, rel)
    mkdirSync(path.dirname(target), { recursive: true })
    copyFileSync(srcFull, target)
  }
}

/** Recursively list files under dir. */
function walkFiles(dir) {
  if (!existsSync(dir)) return []
  const out = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walkFiles(full))
    else out.push(full)
  }
  return out
}

const mdFiles = walkFiles(path.join(dest, 'docs')).filter((file) => file.endsWith('.md'))
const mdCount = mdFiles.length
const zhCount = mdFiles.filter((file) => file.endsWith('.zh.md')).length
const utc = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z')
const lines = [
  '# official-docs snapshot (SNAPSHOT.md)',
  '',
  '> Generated by `scripts/sync-official-docs.mjs` (or the `.ps1` equivalent). This file is the single authority for how `references/official-docs/` lines up with upstream deepseek-harness.',
  '> The "last verified" dates and commit SHAs in README/guide must cite this file; do not hand-edit them.',
  '',
  '| Item | Value |',
  '|---|---|',
  `| Source checkout | \`${opts.sourceLabel}\` |`,
  `| Source ref | \`${ref}\` |`,
  `| Source commit | \`${sha}\` |`,
  `| Synced at (UTC) | ${utc} |`,
  '| Scope | tracked files at the ref: `docs/`, root `AGENTS.md`, `BENCHMARK.md`, `CLAUDE.md` (symlink target text), `CONTRIBUTING.md`/`.zh.md`/`.i18n.yaml`, `README.zh.md`/`.i18n.yaml` (the upstream English `README.md` is not in this dir; its snapshot lives in `downloads/github/harness/README.md`), `THIRD_PARTY_NOTICES.md`, `LICENSE`, `packages/AGENTS.md`, `packages/README.md`, `packages/preset/agent-preset/skills/**`, `vendor/README.md`, `website/docs.ts` |',
  `| File counts | docs/: ${mdCount} md files (${zhCount} .zh.md pairs) |`,
  `| Pruned this run | ${pruned} out-of-scope/upstream-deleted entries |`,
  '',
  'Drift check: `node scripts/check-docs-drift.mjs` (no checkout) or `pwsh -File scripts/verify-kit.ps1 -Checkout <checkout>` (tracked files only).',
]
if (pinnedArg) {
  // A tag pin is the point of this mode: record why the numbers differ from master HEAD, so the
  // next reader does not 'fix' the snapshot back to master.
  const last = lines.pop()
  lines.push('', `> Pinned to \`${pinnedArg}\` (commit \`${sha}\`), not the checkout's master HEAD. Docs that exist only after this ref are not part of the snapshot.`, last)
}
writeFileSync(path.join(dest, 'SNAPSHOT.md'), lines.join('\n') + '\n', 'utf8')

console.log(`DONE: ref=${ref} sha=${sha} pruned=${pruned} -> ${dest}`)
