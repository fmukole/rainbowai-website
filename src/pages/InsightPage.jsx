import { Link, useParams } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import ArticleHero from '../components/heroes/ArticleHero.jsx'
import InsightCard, { formatDate } from '../components/InsightCard.jsx'
import FinalCta from '../sections/FinalCta.jsx'
import { insights } from '../data/insights.js'
import { site } from '../data/site.js'
import { offerBySlug, serviceHref } from '../lib/content.js'
import { breadcrumbLd } from '../lib/seo.js'
import { Component as NotFound } from './NotFound.jsx'

function Body({ blocks }) {
  return blocks.map((b, i) => {
    if (b.type === 'h2') return <h2 key={i} className="mt-12 text-2xl font-medium text-navy sm:text-3xl">{b.text}</h2>
    if (b.type === 'ul' || b.type === 'ol') {
      const L = b.type
      return (
        <L key={i} className={`mt-5 space-y-2 pl-6 text-ink/80 ${b.type === 'ol' ? 'list-decimal' : 'list-disc'} marker:text-purple`}>
          {b.items.map((t) => <li key={t} className="pl-1">{t}</li>)}
        </L>
      )
    }
    if (b.type === 'quote') return <blockquote key={i} className="mt-8 border-l-4 border-purple pl-6 font-display text-2xl text-navy">{b.text}</blockquote>
    if (b.type === 'note') return <p key={i} className="mt-8 rounded-xl bg-teal/10 p-5 text-ink/85">{b.text}</p>
    return <p key={i} className="mt-5 text-ink/80">{b.text}</p>
  })
}

export function Component() {
  const { slug } = useParams()
  const p = insights.find((x) => x.slug === slug)
  if (!p) return <NotFound />
  const path = `/insights/${p.slug}`
  const crumbs = [{ label: 'Home', to: '/' }, { label: 'Insights', to: '/insights' }, { label: p.title }]
  const more = insights.filter((x) => x.slug !== p.slug).slice(0, 3)
  const related = (p.services || []).map(offerBySlug).filter(Boolean)
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: p.title,
    description: p.excerpt,
    datePublished: p.date,
    dateModified: p.updated || p.date,
    ...(p.image ? { image: `${site.url}/images/${p.image.name}-1600.webp` } : {}),
    author: { '@type': 'Organization', name: site.name },
    publisher: { '@type': 'Organization', name: site.name },
    mainEntityOfPage: `${site.url}${path}`,
  }

  return (
    <>
      <Seo title={p.seoTitle || p.title} description={p.excerpt} path={path} image={p.image ? `/images/${p.image.name}-1600.webp` : undefined} jsonLd={[articleLd, breadcrumbLd(crumbs)]} />
      <ArticleHero key={p.slug} p={p} crumbs={crumbs} />

      <article className="section bg-white">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="drop-cap text-[1.075rem] leading-[1.75] lg:col-span-8 lg:col-start-1 xl:col-span-7">
            {p.sample && (
              <p className="no-cap mb-8 rounded-xl border border-dashed border-ink/30 p-4 text-sm text-ink/70">
                Sample article: a starter draft prepared for the launch of this website.
              </p>
            )}
            <Body blocks={p.body} />
            {p.downloadUrl && <a href={p.downloadUrl} download className="btn btn-primary mt-10">Download the resource</a>}
          </div>
          {related.length > 0 && (
            <aside className="lg:col-span-4 xl:col-span-4 xl:col-start-9">
              <div className="rounded-card bg-mist p-7 lg:sticky lg:top-28">
                <h2 className="text-lg font-medium text-navy">Related services</h2>
                <ul className="mt-4 space-y-1">
                  {related.map((s) => (
                    <li key={s.slug}>
                      <Link to={serviceHref(s)} className="text-link text-navy decoration-navy/30 hover:decoration-navy">{s.title}</Link>
                    </li>
                  ))}
                </ul>
                <Link to="/contact?type=consultation" className="btn btn-primary mt-6 w-full">Book an AI consultation</Link>
              </div>
            </aside>
          )}
        </div>
      </article>

      {more.length > 0 && (
        <section className="section bg-mist" aria-labelledby="more-title">
          <div className="container-site">
            <h2 id="more-title" className="text-3xl font-medium text-navy">More insights</h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">
              {more.map((x) => <li key={x.slug}><InsightCard p={x} /></li>)}
            </ul>
          </div>
        </section>
      )}
      <FinalCta />
    </>
  )
}
