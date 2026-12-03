// Runs before every build: writes public/sitemap.xml and public/robots.txt from the data files,
// so new services, industries and articles are included automatically.
import fs from 'fs'
import { site } from '../src/data/site.js'
import { services } from '../src/data/services.js'
import { industries } from '../src/data/industries.js'
import { insights } from '../src/data/insights.js'

const today = new Date().toISOString().slice(0, 10)
const dated = Object.fromEntries(insights.map((p) => [`/insights/${p.slug}`, p.updated || p.date]))
const paths = [
  '/', '/about', '/services', ...services.map((s) => `/services/${s.slug}`),
  '/industries', ...industries.map((i) => `/industries/${i.slug}`),
  '/consulting', '/solutions', '/insights', ...insights.map((p) => `/insights/${p.slug}`),
  '/contact', '/privacy', '/terms',
]
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${site.url}${p}</loc><lastmod>${dated[p] || today}</lastmod></url>`).join('\n')}
</urlset>
`
fs.writeFileSync('public/sitemap.xml', xml)
fs.writeFileSync('public/robots.txt', `User-agent: *
Allow: /
Disallow: /__forms.html

Sitemap: ${site.url}/sitemap.xml
`)
console.log(`sitemap.xml: ${paths.length} URLs`)
