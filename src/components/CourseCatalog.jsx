import { useState } from 'react'
import { Link } from 'react-router-dom'
import { courses, audienceLabels } from '../data/courses.js'
import { site } from '../data/site.js'
import SectionHeader from './SectionHeader.jsx'
import { tone } from '../lib/tones.js'

const audienceTone = { everyone: 'purple', business: 'blue', public: 'teal', 'non-profit': 'pink', leaders: 'orange', professionals: 'blue' }

// Filterable catalogue built from data/courses.js. Pass `industry` to show only
// courses tagged for that industry (no filter bar in that case).
export default function CourseCatalog({ industry, title = 'Courses and programmes', intro }) {
  const base = industry ? courses.filter((c) => c.industries.includes(industry)) : courses
  const audiences = ['all', ...new Set(base.map((c) => c.audience))]
  const [filter, setFilter] = useState('all')
  if (!base.length) return null
  const list = filter === 'all' ? base : base.filter((c) => c.audience === filter)

  return (
    <section className="section bg-white" aria-labelledby="courses-title">
      <div className="container-site">
        <SectionHeader
          id="courses-title"
          label="Training catalogue"
          title={title}
          intro={intro || 'Every course can be adapted to your sector and delivered in person or live online. Ask about combining modules into a programme.'}
        >
          {site.learningPlatformUrl && (
            <a href={site.learningPlatformUrl} className="btn btn-outline-dark self-start lg:self-auto">Learn online</a>
          )}
        </SectionHeader>

        {!industry && audiences.length > 2 && (
          <div role="group" aria-label="Filter courses by audience" className="mt-10 flex flex-wrap gap-2">
            {audiences.map((a) => (
              <button
                key={a}
                type="button"
                aria-pressed={filter === a}
                onClick={() => setFilter(a)}
                className={`min-h-[44px] rounded-full border px-4 text-sm font-medium transition-colors ${
                  filter === a ? 'border-purple bg-purple text-white' : 'border-line bg-white text-ink/75 hover:border-purple/40'
                }`}
              >
                {a === 'all' ? 'All courses' : audienceLabels[a]}
              </button>
            ))}
          </div>
        )}

        <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {list.map((c) => (
            <li key={c.slug} className="card-lift relative flex flex-col overflow-hidden rounded-card bg-white p-7 shadow-card ring-1 ring-line">
              <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 ${tone(audienceTone[c.audience]).solid}`} />
              <div className="flex flex-wrap gap-2 text-xs">
                <span className={`chip border-transparent font-semibold ${tone(audienceTone[c.audience]).tint} ${tone(audienceTone[c.audience]).text}`}>{c.level}</span>
                <span className="chip border-line text-ink/70">{audienceLabels[c.audience]}</span>
              </div>
              <h3 className="mt-4 text-xl font-medium text-navy">{c.title}</h3>
              <p className="mt-2 text-ink/70">{c.summary}</p>
              <p className="mt-5 text-sm font-semibold text-navy">You will learn</p>
              <ul className="mt-2 space-y-1.5 text-[0.95rem] text-ink/75">
                {c.learn.map((l) => (
                  <li key={l} className="flex gap-3"><span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />{l}</li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-ink/70">{c.formats.join(' or ')}</p>
              <div className="mt-auto flex flex-wrap gap-x-5 pt-5">
                <Link
                  to={`/contact?type=training&course=${c.slug}`}
                  className="text-link text-navy decoration-navy/30 hover:decoration-navy"
                >
                  Enquire about this course<span className="sr-only">: {c.title}</span>
                </Link>
                {c.onlineUrl && <a href={c.onlineUrl} className="text-link text-navy decoration-navy/30">Start online</a>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
