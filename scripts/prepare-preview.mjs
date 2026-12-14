import { cp, mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { randomUUID } from 'node:crypto'

const robots = await readFile('dist/robots.txt', 'utf8')
if (robots !== 'User-agent: *\nDisallow: /\n') {
  throw new Error('Run npm run build:preview and verify the preview build before packaging.')
}

// A fresh directory keeps source files, Git metadata and environment files out of the upload.
const directory = join(tmpdir(), `aoai-phase0-preview-${randomUUID()}`)
const output = join(directory, '.vercel/output')
await mkdir(output, { recursive: true })
await cp('dist', join(output, 'static'), { recursive: true })
await cp('.vercel/project.json', join(directory, '.vercel/project.json'))
await writeFile(join(output, 'config.json'), JSON.stringify({
  version: 3,
  routes: [
    {
      src: '/(.*)',
      headers: {
        'X-Robots-Tag': 'noindex, nofollow',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
      },
      continue: true,
    },
    { handle: 'filesystem' },
  ],
}, null, 2))
await writeFile('docs/phase-0/evidence/preview-package.json', JSON.stringify({
  createdAt: new Date().toISOString(), directory, target: 'preview',
}, null, 2))
console.log(directory)
