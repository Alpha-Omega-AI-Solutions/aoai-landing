import { build } from 'vite'
import { readFile, writeFile } from 'node:fs/promises'

// Preview builds cannot submit inquiries or reviews to the production API.
const preview = process.argv.includes('--preview') || process.env.VERCEL_ENV === 'preview'

await build({
  define: { 'import.meta.env.VITE_PREVIEW_MODE': JSON.stringify(String(preview)) },
})

if (preview) {
  for (const file of ['dist/index.html', 'dist/catalog.html']) {
    const html = await readFile(file, 'utf8')
    await writeFile(file, html.replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, nofollow" />'))
  }
  await writeFile('dist/robots.txt', 'User-agent: *\nDisallow: /\n')
}
