import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { journey } from '../data/home.js'
import { primaryCta } from '../data/site.js'
import Workspace from '../components/Workspace.jsx'

const accents = ['bg-purple', 'bg-blue', 'bg-teal', 'bg-orange', 'bg-pink']
const numText = ['text-purple-soft', 'text-blue-soft', 'text-teal-soft', 'text-orange-soft', 'text-pink-soft']

// Job: show that adoption is a sequence with an output at every step.
// The only scroll-driven moment on Home: cards stack as you scroll (desktop only).
export default function Journey() {
  const ref = useRef(null)

  useEffect(() => {
    let ctx
    let cancelled = false
    import('../lib/gsap.js').then(({ gsap, reducedMotion }) => {
      if (cancelled || reducedMotion()) return
      ctx = gsap.context(() => {
        const mm = gsap.matchMedia()
        mm.add('(min-width: 1024px)', () => {
          gsap.utils.toArray('.step').slice(0, -1).forEach((el) => {
            gsap.to(el, {
              scale: 0.94,
              opacity: 0.5,
              ease: 'none',
              scrollTrigger: { trigger: el, start: 'top top+=120', end: '+=380', scrub: 1 },
            })
          })
        })
      }, ref)
    })
    return () => {
      cancelled = true
      ctx && ctx.revert()
    }
  }, [])

  return (
    <section ref={ref} className="section relative overflow-hidden bg-navy text-white" aria-labelledby="journey-title">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow text-white/90">Your AI adoption journey</p>
            <h2 id="journey-title" className="mt-4 text-3xl font-medium leading-tight tracking-tight text-white sm:text-5xl">
              Five steps from curiosity to results
            </h2>
            <p className="lead mt-6 text-white/75">
              You can join at any step. Many clients begin with training or an assessment, then decide what to build.
            </p>
            <Link to={primaryCta.to} className="btn btn-primary mt-8">{primaryCta.label}</Link>
            <div className="hidden shrink-0 lg:block mt-12 max-w-md"><Workspace kind="plan" /></div>
          </div>
        </div>

        <ol className="lg:col-span-7">
          {journey.map((s, i) => (
            <li
              key={s.title}
              className="step relative mb-5 origin-top overflow-hidden rounded-card border border-white/10 bg-charcoal p-7 shadow-2xl shadow-black/30 sm:p-9 lg:sticky lg:top-[var(--stack-top)]"
              style={{ '--stack-top': `${8 + i * 1.1}rem` }}
            >
              <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-1.5 ${accents[i]}`} />
              <div className="flex items-start gap-6">
                <span className={`font-display text-5xl font-medium leading-none sm:text-6xl ${numText[i]}`} aria-hidden="true">{i + 1}</span>
                <div>
                  <h3 className="text-2xl font-medium text-white">
                    <span className="sr-only">Step {i + 1}: </span>{s.title}
                  </h3>
                  <p className="mt-3 text-white/75">{s.text}</p>
                  <p className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-white/[0.07] px-3 py-1.5 text-sm font-medium text-white">
                    <span aria-hidden="true" className={`h-2 w-2 rounded-full ${accents[i]}`} />
                    You get: {s.output}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
