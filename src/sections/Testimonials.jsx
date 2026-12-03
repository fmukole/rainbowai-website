import { testimonials } from '../data/testimonials.js'
import { site } from '../data/site.js'
import SectionHeader from '../components/SectionHeader.jsx'

// Job: let clients speak for us. Real, approved quotes only; until they exist,
// clearly marked placeholders show while site.showPlaceholders is true.
function Quote() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="h-8 w-8 text-ws-violet">
      <path fill="currentColor" d="M13 8H7a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h3v1a3 3 0 0 1-3 3H6v3h1a6 6 0 0 0 6-6V8Zm15 0h-6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h3v1a3 3 0 0 1-3 3h-1v3h1a6 6 0 0 0 6-6V8Z" />
    </svg>
  )
}

export default function Testimonials() {
  const real = testimonials.length > 0
  if (!real && !site.showPlaceholders) return null
  const items = real ? testimonials.slice(0, 3) : [1, 2, 3]

  return (
    <section className="section relative overflow-hidden bg-ws-void text-white" aria-labelledby="testimonials-title">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-48 bg-gradient-to-r from-ws-violet/10 via-pink/10 to-ws-violet/10 blur-2xl" />
      <div className="container-site relative">
        <SectionHeader id="testimonials-title" label="Testimonials" title="What our clients say" dark />
        {/* One row: three cards on desktop, swipe sideways on phones */}
        <ul className="-mx-6 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 sm:-mx-10 sm:px-10 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
          {items.map((t, i) =>
            real ? (
              <li key={t.name} className="w-[85%] shrink-0 snap-start sm:w-[60%] lg:w-auto">
                <figure className="flex h-full flex-col rounded-2xl border border-ws-edge bg-ws-panel p-7 shadow-workspace">
                  <Quote />
                  <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ws-frost">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-ws-edge pt-5">
                    {t.photo && <img src={t.photo} alt="" className="h-11 w-11 rounded-full object-cover" loading="lazy" />}
                    <span>
                      <span className="block font-medium text-white">{t.name}</span>
                      <span className="text-sm text-ws-mist">{[t.role, t.organisation].filter(Boolean).join(', ')}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ) : (
              <li key={i} className="w-[85%] shrink-0 snap-start sm:w-[60%] lg:w-auto">
                <div className="flex h-full flex-col rounded-2xl border-2 border-dashed border-ws-edge bg-ws-ink p-7">
                  <Quote />
                  <p className="mt-4 flex-1 text-ws-mist">
                    Placeholder: a real, approved client testimonial will appear here.
                  </p>
                  <p className="mt-6 border-t border-ws-edge pt-5 text-sm text-ws-quiet">Add quotes in src/data/testimonials.js</p>
                </div>
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  )
}
