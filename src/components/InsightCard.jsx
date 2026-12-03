import { Link } from 'react-router-dom'
import { tone } from '../lib/tones.js'
import Photo from './Photo.jsx'

// Colour per content type, so the library is easy to scan.
const typeTone = { Article: 'blue', Tutorial: 'teal', Guide: 'purple', 'Industry insight': 'orange', Resource: 'teal', 'Responsible AI': 'pink' }

const fmt = (d) => new Date(d).toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' })

export default function InsightCard({ p, headingLevel = 3 }) {
  const H = `h${headingLevel}`
  const t = tone(typeTone[p.type])
  return (
    <article data-tilt="5" className="group relative flex h-full flex-col overflow-hidden rounded-card bg-white shadow-card ring-1 ring-line">
      {p.image && (
        <div className={`relative overflow-hidden ${p.image.fit === 'contain' ? 'bg-white' : 'bg-mist'}`}>
          <Photo name={p.image.name} alt="" sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
            className={`aspect-[16/9] w-full transition-transform duration-700 group-hover:scale-105 ${p.image.fit === 'contain' ? 'object-contain p-3' : 'object-cover'}`} />
        </div>
      )}
      <span aria-hidden="true" className={`absolute inset-x-0 top-0 z-10 h-1 ${t.solid}`} />
      <div className="flex flex-1 flex-col p-7">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className={`chip border-transparent font-semibold ${t.tint} ${t.text}`}>{p.type}</span>
        {p.topic && <span className="chip border-line text-ink/70">{p.topic}</span>}
        {p.sample && <span className="chip border-dashed border-ink/30 text-ink/70">Sample article</span>}
      </div>
      <H className="mt-5 text-xl font-medium leading-snug text-navy">
        <Link to={`/insights/${p.slug}`} className="after:absolute after:inset-0 after:rounded-card">{p.title}</Link>
      </H>
      <p className="mt-3 text-[0.95rem] text-ink/70">{p.excerpt}</p>
      <p className="mt-auto pt-6 text-sm text-ink/70">
        {p.date && <time dateTime={p.date}>{fmt(p.date)}</time>}
        {p.readTime && <> · {p.readTime} min read</>}
      </p>
      </div>
    </article>
  )
}

export { fmt as formatDate }
