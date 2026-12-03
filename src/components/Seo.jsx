import { Head } from 'vite-react-ssg'
import { site } from '../data/site.js'

export default function Seo({ title, description, path = '/', image, jsonLd, noindex }) {
  const full = path === '/' ? `${site.name} | ${site.tagline}` : `${title} | ${site.name}`
  const url = `${site.url}${path === '/' ? '/' : path}`
  const img = `${site.url}${image || '/og-default.jpg'}`
  const ld = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : []
  return (
    <Head>
      <title>{full}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:locale" content="en_ZA" />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta name="twitter:card" content="summary_large_image" />
      {ld.map((d, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(d)}</script>
      ))}
    </Head>
  )
}
