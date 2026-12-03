// Static audit of the built site (run after `npm run build`): node scripts/audit.mjs
// Checks every page for broken internal links, missing/duplicate titles and descriptions,
// H1 count, skipped heading levels, missing image alt text and JSON-LD validity.
import fs from 'fs'
import path from 'path'

const dist = 'dist'
const pages = []
const walk = (d) => fs.readdirSync(d).forEach((f) => {
  const p = path.join(d, f)
  if (fs.statSync(p).isDirectory()) walk(p)
  else if (f.endsWith('.html') && !p.includes('__forms') && p !== path.join(dist, '404.html')) pages.push(p)
})
walk(dist)

const exists = (url) => {
  const clean = url.split(/[?#]/)[0]
  if (clean === '' || clean === '/') return fs.existsSync(path.join(dist, 'index.html'))
  const base = path.join(dist, clean)
  return fs.existsSync(base) || fs.existsSync(base + '.html') || fs.existsSync(path.join(base, 'index.html'))
}

const problems = []
const titles = new Map(), descs = new Map()
for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8')
  const route = '/' + path.relative(dist, file).split(path.sep).join('/').replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '')
  const p = (m) => problems.push(`${route}: ${m}`)
  const title = (html.match(/<title[^>]*>([^<]*)<\/title>/g) || [])
  if (title.length !== 1) p(`${title.length} <title> tags`)
  const t = title[0]?.replace(/<[^>]+>/g, '')
  if (t) { if (titles.has(t)) p(`duplicate title with ${titles.get(t)}`); titles.set(t, route); if (t.length > 70) p(`title long (${t.length}): ${t}`) }
  const d = html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/)?.[1]
  if (route.startsWith('/404')) { /* noindex page: description length not important */ }
  else if (!d) p('no meta description')
  else { if (descs.has(d)) p(`duplicate description with ${descs.get(d)}`); descs.set(d, route); if (d.length > 170 || d.length < 70) p(`description length ${d.length}`) }
  if ((html.match(/rel="canonical"/g) || []).length !== 1) p('canonical count != 1')
  const h1 = (html.match(/<h1[\s>]/g) || []).length
  if (h1 !== 1 && !route.startsWith('/404')) p(`${h1} h1 elements`)
  // heading order
  const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1])
  levels.forEach((l, i) => { if (i && l > levels[i - 1] + 1) p(`heading jumps h${levels[i - 1]} -> h${l}`) })
  // images
  for (const img of html.match(/<img[^>]*>/g) || []) if (!/\salt=/.test(img)) p(`img without alt: ${img.slice(0, 80)}`)
  for (const img of html.match(/<img[^>]*src="([^"]+)"/g) || []) {
    const src = img.match(/src="([^"]+)"/)[1]
    if (src.startsWith('/') && !fs.existsSync(path.join(dist, src))) p(`missing image ${src}`)
  }
  // internal links
  for (const m of html.matchAll(/<a[^>]*href="([^"]+)"/g)) {
    const href = m[1].replace(/&amp;/g, '&')
    if (href.startsWith('/') && !href.startsWith('//') && !exists(href)) p(`broken link ${href}`)
    if (href.startsWith('#') && href.length > 1 && !html.includes(`id="${href.slice(1)}"`)) p(`missing anchor ${href}`)
  }
  for (const m of html.matchAll(/<a([^>]*)target="_blank"([^>]*)>/g)) if (!/noopener/.test(m[0])) p('target=_blank without noopener')
  // JSON-LD
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]) } catch { p('invalid JSON-LD') } }
}
console.log(`Audited ${pages.length} pages.`)
console.log(problems.length ? problems.join('\n') : 'No problems found.')
process.exitCode = problems.length ? 1 : 0
