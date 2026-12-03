import { Link } from 'react-router-dom'
import { solutions } from '../data/solutions.js'
import { caseStudies } from '../data/caseStudies.js'
import { insights } from '../data/insights.js'
import { relatedTo } from '../lib/content.js'
import SectionHeader from './SectionHeader.jsx'
import SolutionCard from './SolutionCard.jsx'
import InsightCard from './InsightCard.jsx'
import Photo from './Photo.jsx'

// Pulls in every solution, case study and article tagged with this service or
// industry. New content appears here automatically; empty groups render nothing.
export default function RelatedContent({ service, industry }) {
  const sols = relatedTo(solutions, { service, industry }).slice(0, 4)
  const cases = relatedTo(caseStudies, { service, industry }).slice(0, 3)
  const posts = relatedTo(insights, { service, industry }).slice(0, 3)

  return (
    <>
      {cases.length > 0 && (
        <section className="section bg-white" aria-labelledby="cases-title">
          <div className="container-site">
            <SectionHeader id="cases-title" label="Client work" title="Projects in this area" />
            <ul className="mt-10 grid gap-5 md:grid-cols-3">
              {cases.map((c) => (
                <li key={c.slug} className="overflow-hidden rounded-card ring-1 ring-line">
                  {c.image && <Photo name={c.image} alt="" className="aspect-[16/10] w-full object-cover" sizes="(min-width: 768px) 33vw, 100vw" />}
                  <div className="p-6">
                    <p className="text-sm text-ink/70">{c.client}</p>
                    <h3 className="mt-2 text-xl font-medium text-navy">{c.title}</h3>
                    <p className="mt-2 text-ink/70">{c.summary}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {sols.length > 0 && (
        <section className="section bg-sky" aria-labelledby="related-solutions-title">
          <div className="container-site">
            <SectionHeader id="related-solutions-title" label="AI solutions" title="Tools we can build for this">
              <Link to="/solutions" className="btn btn-outline-dark self-start lg:self-auto">All AI solutions</Link>
            </SectionHeader>
            <ul className="mt-12 grid gap-5 md:grid-cols-2">
              {sols.map((s) => <li key={s.slug}><SolutionCard s={s} /></li>)}
            </ul>
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="section bg-white" aria-labelledby="related-insights-title">
          <div className="container-site">
            <SectionHeader id="related-insights-title" label="Insights" title="Further reading">
              <Link to="/insights" className="btn btn-outline-dark self-start lg:self-auto">All insights</Link>
            </SectionHeader>
            <ul className="mt-10 grid gap-5 md:grid-cols-3">
              {posts.map((p) => <li key={p.slug}><InsightCard p={p} /></li>)}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
