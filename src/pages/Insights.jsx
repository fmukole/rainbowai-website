import { useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import EditorialHero from '../components/heroes/EditorialHero.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import InsightCard from '../components/InsightCard.jsx'
import Photo from '../components/Photo.jsx'
import FinalCta from '../sections/FinalCta.jsx'
import { insights, insightTypes } from '../data/insights.js'
import { caseStudies } from '../data/caseStudies.js'
import { site, primaryCta } from '../data/site.js'
import { breadcrumbLd } from '../lib/seo.js'

export function Component() {
  const crumbs = [{ label: 'Home', to: '/' }, { label: 'Insights' }]
  const available = insightTypes.filter((t) => insights.some((p) => p.type === t))
  const [type, setType] = useState('all')
  const feature = [...insights].sort((a, b) => (b.date || '').localeCompare(a.date || ''))[0]
  const list = type === 'all' ? insights : insights.filter((p) => p.type === type)
  const recent = [...insights].sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 4)

  return (
    <>
      <Seo
        title="AI Insights, Guides & Resources"
        description="Practical AI articles, tutorials, adoption guides, industry insights and responsible AI resources for businesses, government and non-profit organisations."
        path="/insights"
        jsonLd={breadcrumbLd(crumbs)}
      />
      <EditorialHero
        label="Insights & resources"
        masthead="Insights"
        intro="Practical AI, explained. Articles, tutorials, adoption guides and responsible AI resources for decision-makers who want clear answers, not hype."
        crumbs={crumbs}
        feature={feature}
        topics={[...new Set(['Practical AI', ...insights.flatMap((p) => [p.type, p.topic]), 'Responsible AI'].filter(Boolean))]}
      />

      {/* Library: blue section with a sticky sidebar beside the article grid */}
      <section className="section relative overflow-hidden bg-blue-deep text-white" aria-labelledby="library-title">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_0%,rgba(125,179,242,0.35),transparent_70%),radial-gradient(50%_60%_at_0%_100%,rgba(21,28,53,0.45),transparent_70%)]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(180deg,black,transparent)]" />
        <div className="container-site relative">
          <SectionHeader id="library-title" label="Library" title="Latest insights" intro="Practical articles, tutorials and guides, newest first." dark />

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            {/* Sidebar */}
            <aside className="lg:col-span-4 xl:col-span-3" aria-label="Browse insights">
              <div className="space-y-5 lg:sticky lg:top-28">
                {available.length > 1 && (
                  <div className="rounded-card border border-white/15 bg-white/10 p-5 backdrop-blur">
                    <p className="text-sm font-semibold uppercase tracking-wide text-white/80">Browse by type</p>
                    <div role="group" aria-label="Filter by type" className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
                      {['all', ...available].map((t) => {
                        const n = t === 'all' ? insights.length : insights.filter((p) => p.type === t).length
                        return (
                          <button
                            key={t}
                            type="button"
                            aria-pressed={type === t}
                            onClick={() => setType(t)}
                            className={`flex min-h-[44px] items-center justify-between gap-3 rounded-xl px-4 text-left text-sm font-medium transition-colors ${
                              type === t ? 'bg-white text-navy' : 'text-white/85 hover:bg-white/10'
                            }`}
                          >
                            {t === 'all' ? 'All insights' : t}
                            <span className={`rounded-full px-2 py-0.5 text-xs ${type === t ? 'bg-blue-tint text-blue-deep' : 'bg-white/15 text-white'}`}>{n}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}

                <div className="hidden rounded-card border border-white/15 bg-white/10 p-5 backdrop-blur lg:block">
                  <p className="text-sm font-semibold uppercase tracking-wide text-white/80">Most recent</p>
                  <ol className="mt-3 space-y-3">
                    {recent.map((p, i) => (
                      <li key={p.slug} className="flex gap-3">
                        <span aria-hidden="true" className="font-display text-lg font-medium text-blue-soft">{String(i + 1).padStart(2, '0')}</span>
                        <Link to={`/insights/${p.slug}`} className="text-[0.95rem] leading-snug text-white hover:underline">{p.title}</Link>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="rounded-card bg-white p-6 text-navy shadow-lift">
                  <p className="font-display text-xl font-medium">Have a question about AI?</p>
                  <p className="mt-2 text-sm text-ink/75">Tell us what you are working on and we will point you to the right first step.</p>
                  <Link to={primaryCta.to} className="btn btn-primary mt-5 w-full">{primaryCta.label}</Link>
                </div>
              </div>
            </aside>

            {/* Articles */}
            <ul className="grid content-start gap-5 md:grid-cols-2 lg:col-span-8 xl:col-span-9" aria-live="polite">
              {list.map((p) => <li key={p.slug}><InsightCard p={p} headingLevel={3} /></li>)}
            </ul>
          </div>
        </div>
      </section>

      {(caseStudies.length > 0 || site.showPlaceholders) && (
        <section className="section bg-white" aria-labelledby="cases-title">
          <div className="container-site">
            <SectionHeader id="cases-title" label="Case studies" title="Client projects" />
            {caseStudies.length > 0 ? (
              <ul className="mt-10 grid gap-5 md:grid-cols-3">
                {caseStudies.map((c) => (
                  <li key={c.slug} className="overflow-hidden rounded-card ring-1 ring-line">
                    {c.image && <Photo name={c.image} alt="" className="aspect-[16/10] w-full object-cover" sizes="(min-width: 768px) 33vw, 100vw" />}
                    <div className="p-6">
                      <p className="text-sm text-ink/70">{c.client}</p>
                      <h3 className="mt-2 text-xl font-medium text-navy">{c.title}</h3>
                      <p className="mt-2 text-ink/70">{c.summary}</p>
                      {c.results?.length > 0 && (
                        <ul className="mt-4 space-y-1 text-sm text-ink/75">{c.results.map((r) => <li key={r}>{r}</li>)}</ul>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-10 rounded-card border-2 border-dashed border-ink/25 p-7 text-ink/70">
                <p className="text-sm font-semibold text-ink/80">Placeholder: case studies</p>
                <p className="mt-1 text-sm">Client-approved projects added to src/data/caseStudies.js will appear here and on related service and industry pages.</p>
              </div>
            )}
          </div>
        </section>
      )}

      <FinalCta heading="Have a question about AI?" text="If you cannot find the answer here, ask us directly. We are happy to point you in the right direction." />
    </>
  )
}
