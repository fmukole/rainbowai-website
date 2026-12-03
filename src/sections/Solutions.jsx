import { Link } from 'react-router-dom'
import { solutions } from '../data/solutions.js'
import SolutionCard from '../components/SolutionCard.jsx'

// Job: make "custom AI" concrete. Every card states its status honestly.
// Live products and demos are shown first, then prototypes, then concepts.
const order = { live: 0, demo: 1, prototype: 2, concept: 3 }

export default function Solutions() {
  const list = [...solutions].sort((a, b) => order[a.status] - order[b.status]).slice(0, 4)
  const hasOnlyConcepts = list.every((s) => s.status === 'concept')
  return (
    <section className="section relative overflow-hidden bg-white" aria-labelledby="solutions-title">
      <div className="container-site relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow text-purple-deep">AI solutions</p>
            <h2 id="solutions-title" className="mt-4 text-3xl font-medium leading-tight tracking-tight text-navy sm:text-5xl">
              The kind of tools we build
            </h2>
          </div>
          <Link to="/solutions" className="btn btn-outline-dark self-start lg:self-auto">Explore AI solutions</Link>
        </div>
        {hasOnlyConcepts && (
          <p className="mt-6 max-w-2xl text-ink/70">
            These are solution concepts that show what is possible for organisations like yours. Live products and
            demonstrations will be listed here as they launch.
          </p>
        )}
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {list.map((s) => <li key={s.slug}><SolutionCard s={s} dark={false} /></li>)}
        </ul>
      </div>
    </section>
  )
}
