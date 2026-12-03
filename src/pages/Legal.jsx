import { useLocation } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import PageHero from '../components/PageHero.jsx'
import { formatDate } from '../components/InsightCard.jsx'
import { legal } from '../data/legal.js'
import { site } from '../data/site.js'
import { breadcrumbLd } from '../lib/seo.js'

export function Component() {
  const { pathname } = useLocation()
  const key = pathname.replace(/\/$/, '')
  const page = legal[key]
  if (!page) return null
  const crumbs = [{ label: 'Home', to: '/' }, { label: page.title }]
  return (
    <>
      <Seo title={page.seoTitle} description={page.description} path={key} jsonLd={breadcrumbLd(crumbs)} />
      <PageHero title={page.title} crumbs={crumbs}>
        <p className="mt-4 text-sm text-white/65">Last updated <time dateTime={page.updated}>{formatDate(page.updated)}</time></p>
      </PageHero>
      <section className="section bg-white">
        <div className="container-site max-w-3xl text-[1.05rem] leading-[1.75]">
          {site.showPlaceholders && (
            <p className="mb-8 rounded-xl border border-dashed border-ink/30 p-4 text-sm text-ink/70">
              Draft: to be reviewed by a legal adviser and completed with company details before launch.
            </p>
          )}
          {page.body.map((b, i) => {
            if (b.type === 'h2') return <h2 key={i} className="mt-10 text-2xl font-medium text-navy">{b.text}</h2>
            if (b.type === 'ul') return <ul key={i} className="mt-4 list-disc space-y-2 pl-6 text-ink/80 marker:text-purple">{b.items.map((t) => <li key={t}>{t}</li>)}</ul>
            return <p key={i} className="mt-4 text-ink/80">{b.text}</p>
          })}
        </div>
      </section>
    </>
  )
}
