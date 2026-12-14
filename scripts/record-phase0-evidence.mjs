import { readFile, writeFile, readdir, stat, copyFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'

const evidence = 'docs/phase-0/evidence'
const git = (...args) => execFileSync('git', ['-c', `safe.directory=${process.cwd().replaceAll('\\', '/')}`, ...args])
const hash = bytes => createHash('sha256').update(bytes).digest('hex')
const sourceCommit = git('rev-parse', 'HEAD').toString().trim()
const assets = []
for (const file of (await readdir('public')).filter(file => /\.(png|jpe?g|svg|webp)$/i.test(file))) {
  const path = `public/${file}`
  const current = hash(await readFile(path))
  const original = hash(git('show', `HEAD:${path}`))
  assets.push({ path, sha256: current, unchangedFromSource: current === original })
}
const prices = value => value.match(/\$\s*[\d,]+(?:\.\d{2})?/g) || []
const originalPrices = prices(git('show', 'HEAD:public/catalog.html').toString())
const currentPrices = prices(await readFile('public/catalog.html', 'utf8'))
const screenshots = []
for (const file of (await readdir(evidence)).filter(file => file.endsWith('.png'))) {
  const bytes = await readFile(`${evidence}/${file}`)
  screenshots.push({ file, sha256: hash(bytes), width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20),
    modifiedAt: (await stat(`${evidence}/${file}`)).mtime.toISOString(),
    provenance: file.startsWith('before-production') ? 'Production homepage, December 11 capture' :
      file.startsWith('before-recovered') ? `Recovered standalone source ${sourceCommit}` : 'Restored preview working tree' })
}
await copyFile('test-results/results.json', `${evidence}/preview-tests.json`)
const manifest = { recordedAt: new Date().toISOString(), sourceCommit,
  productionBaselineDeployment: 'dpl_83ivA168RpbUqqRnKYC3z6FTG1ut',
  originalAssetsUnchanged: assets.every(asset => asset.unchangedFromSource), assets,
  pricesUnchanged: JSON.stringify(originalPrices) === JSON.stringify(currentPrices), originalPrices, currentPrices,
  screenshots,
  baselineLogNote: 'baseline.json preserves interrupted capture attempts; screenshot presence and hashes are independently recorded here.',
}
await writeFile(`${evidence}/source-integrity.json`, JSON.stringify(manifest, null, 2))
console.log(JSON.stringify({ sourceCommit, originalAssetsUnchanged: manifest.originalAssetsUnchanged, pricesUnchanged: manifest.pricesUnchanged, screenshots: screenshots.length }))
if (!manifest.originalAssetsUnchanged || !manifest.pricesUnchanged) process.exitCode = 1
