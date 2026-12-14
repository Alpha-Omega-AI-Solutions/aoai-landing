import { readFile, writeFile, readdir, stat } from 'node:fs/promises'
import { join } from 'node:path'
import { gzipSync } from 'node:zlib'

const evidence = 'docs/phase-0/evidence'
const { directory } = JSON.parse(await readFile(`${evidence}/preview-package.json`, 'utf8'))
const checks = JSON.parse((await readFile(`${evidence}/preview-http-checks.json`, 'utf8')).replace(/^\uFEFF/, ''))
const deploymentId = 'dpl_3GcLbK4kFD43SENet8ubNW2VjAXQ'
const toolbar = `<script async data-explicit-opt-in="true" data-deployment-id="${deploymentId}" src="https://vercel.live/_next-live/feedback/feedback.js"></script>`
for (const check of checks) {
  if (check.path.endsWith('.html')) {
    const local = await readFile(`dist/${check.path}`, 'utf8')
    const deployed = await readFile(join(directory, `verified-${check.path}`), 'utf8')
    check.matchesTestedBuildWithVercelToolbar = deployed === local + toolbar
    check.platformAddition = check.matchesTestedBuildWithVercelToolbar ? 'Vercel feedback toolbar script only' : null
    check.noindex = deployed.includes('content="noindex, nofollow"')
  }
  if (check.status !== '200' || !(check.matchesTestedBuild || check.matchesTestedBuildWithVercelToolbar)) {
    throw new Error(`Deployed preview mismatch: ${check.path}`)
  }
}
await writeFile(`${evidence}/preview-http-checks.json`, JSON.stringify(checks, null, 2))
const assets = []
for (const file of await readdir('dist/assets')) {
  const bytes = await readFile(`dist/assets/${file}`)
  assets.push({ file, bytes: bytes.length, gzipBytes: gzipSync(bytes).length })
}
const images = []
for (const file of (await readdir('dist')).filter(file => /\.(png|jpe?g)$/i.test(file))) {
  images.push({ file, bytes: (await stat(`dist/${file}`)).size })
}
await writeFile(`${evidence}/build-metrics.json`, JSON.stringify({ measuredAt: new Date().toISOString(), assets, images,
  limits: 'Artifact byte sizes only. No Lighthouse score, throttled runtime baseline, or field Core Web Vitals were measured.' }, null, 2))
console.log(JSON.stringify({ checked: checks.length, result: 'pass', htmlDifference: 'Vercel toolbar only', assets }))
