import { Link } from 'react-router-dom'
import { insights } from '../data/insights.js'
import InsightCard from '../components/InsightCard.jsx'

// Job: show expertise and give visitors something useful before they enquire.
export default function Insights() {
  if (!insights.length) return null
  return (
    <section className="section bg-white" aria-labelledby="insights-title">
      <div className="container-site">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow text-purple-deep">Insights & resources</p>
            <h2 id="insights-title" className="mt-4 text-3xl font-medium leading-tight tracking-tight text-navy sm:text-5xl">
              Learn what AI can do for you
            </h2>
          </div>
          <Link to="/insights" className="btn btn-outline-dark self-start sm:self-auto">Browse all insights</Link>
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {insights.slice(0, 3).map((p) => <li key={p.slug}><InsightCard p={p} /></li>)}
        </ul>
      </div>
    </section>
  )
}
