import { Link } from 'react-router-dom'
import { statusLabels, typeLabels } from '../data/solutions.js'
import Mockup from './Mockups.jsx'
import Icon from './Icon.jsx'

// Visual treatment per status: coordinated, but each recognisable at a glance.
export const statusStyles = {
  concept: {
    icon: 'idea', badge: 'bg-white text-purple-deep ring-1 ring-purple/30', stage: 'bg-gradient-to-br from-lavender to-purple-tint',
    card: 'ring-1 ring-purple/15', help: 'An example of a tool we can build. Not an existing product.', dot: 'bg-purple',
  },
  prototype: {
    icon: 'flask', badge: 'bg-blue-deep text-white', stage: 'bg-gradient-to-br from-sky to-blue-tint',
    card: 'ring-1 ring-blue/25', help: 'Built and being tested with real users.', dot: 'bg-blue',
  },
  demo: {
    icon: 'play', badge: 'bg-teal text-night', stage: 'bg-gradient-to-br from-teal-tint to-sky',
    card: 'ring-2 ring-teal/40', help: 'A demonstration you can try.', dot: 'bg-teal',
  },
  live: {
    icon: 'rocket', badge: 'bg-warm text-white', stage: 'bg-gradient-to-br from-orange-tint to-pink-tint',
    card: 'ring-2 ring-orange/40', help: 'A product in use today.', dot: 'bg-orange',
  },
}

export function StatusBadge({ status }) {
  const st = statusStyles[status]
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${st.badge}`}>
      {status === 'demo' || status === 'live' ? (
        <span aria-hidden="true" className="relative flex h-2 w-2"><span className="absolute h-full w-full animate-pulse-dot rounded-full bg-white" /><span className="relative h-2 w-2 rounded-full bg-white" /></span>
      ) : (
        <Icon name={st.icon} className="h-3.5 w-3.5" />
      )}
      {statusLabels[status]}
    </span>
  )
}

// One solution, product, demo or download. Buttons appear only for links that exist.
export default function SolutionCard({ s }) {
  const st = statusStyles[s.status]
  const link = 'text-navy decoration-navy/30 hover:decoration-navy'
  return (
    <article data-tilt="4" data-spot className={`spot-border group flex h-full flex-col overflow-hidden rounded-card bg-white shadow-card ${st.card}`}>
      {s.mockup && (
        <div className={`relative h-56 overflow-hidden px-8 pt-8 ${st.stage}`}>
          <div className="absolute left-4 top-4 z-10 flex flex-wrap gap-2">
            <StatusBadge status={s.status} />
          </div>
          <div className="origin-top scale-[0.88] transition-transform duration-500 group-hover:-translate-y-2">
            <Mockup kind={s.mockup} />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white to-transparent" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-7 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          {!s.mockup && <StatusBadge status={s.status} />}
          {s.type && <span className="chip border-transparent bg-mist text-ink/75">{typeLabels[s.type]}</span>}
        </div>
        <h3 className="mt-3 text-2xl font-medium text-navy">{s.name}</h3>
        <p className="mt-3 text-ink/75">{s.description}</p>
        <dl className="mt-6 grid gap-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-semibold text-navy">Problem solved</dt>
            <dd className="mt-1.5 text-ink/70">{s.problem}</dd>
          </div>
          <div>
            <dt className="font-semibold text-navy">Intended users</dt>
            <dd className="mt-1.5 text-ink/70">{s.users}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="font-semibold text-navy">Key features</dt>
            <dd className="mt-1.5">
              <ul className="flex flex-wrap gap-2">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-1.5 rounded-lg bg-mist px-3 py-1.5 text-ink/80">
                    <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />{f}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
        <div className="mt-auto flex flex-wrap gap-x-6 pt-6">
          {s.demoUrl && <a href={s.demoUrl} className={`text-link ${link}`} target="_blank" rel="noopener noreferrer">Try the demo</a>}
          {s.productUrl && <a href={s.productUrl} className={`text-link ${link}`} target="_blank" rel="noopener noreferrer">Visit product</a>}
          {s.downloadUrl && <a href={s.downloadUrl} className={`text-link ${link}`} download>Download</a>}
          <Link to={`/contact?type=proposal&solution=${s.slug}`} className={`text-link ${link}`}>
            Enquire about this<span className="sr-only">: {s.name}</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
