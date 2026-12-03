import { Link } from 'react-router-dom'
import { reasons } from '../data/home.js'
import { IconBadge } from '../components/Section.jsx'
import { tone, toneAt } from '../lib/tones.js'

// Job: build trust with principles we can stand behind, not invented numbers.
export default function WhyUs() {
  return (
    <section className="section bg-lavender" aria-labelledby="why-title">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-5">
          <img
            src={`${import.meta.env.BASE_URL}images/consulting-meeting-800.webp`}
            srcSet={`${import.meta.env.BASE_URL}images/consulting-meeting-800.webp 800w, ${import.meta.env.BASE_URL}images/consulting-meeting-1600.webp 1600w`}
            sizes="(min-width: 1024px) 40vw, 100vw"
            width="800"
            height="533"
            loading="lazy"
            decoding="async"
            alt="Three professionals in discussion at a meeting table with a laptop and tablet"
            className="aspect-[4/5] w-full rounded-frame object-cover shadow-lift lg:sticky lg:top-28"
          />
        </div>
        <div className="lg:col-span-7">
          <p className="eyebrow text-purple-deep">Why RAINBOWAI</p>
          <h2 id="why-title" className="mt-4 text-3xl font-medium leading-tight tracking-tight text-navy sm:text-5xl">
            Practical AI, explained in plain English
          </h2>
          <p className="lead mt-6 max-w-2xl text-ink/70">
            We work with decision-makers who need results they can explain to a board, a funder or a team, not a demo
            that looks good for a week.
          </p>
          <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {reasons.map((r, i) => (
              <li key={r.title}>
                <IconBadge icon={r.icon} t={tone(toneAt(i))} />
                <h3 className="mt-4 text-xl font-medium text-navy">{r.title}</h3>
                <p className="mt-2 text-ink/70">{r.text}</p>
              </li>
            ))}
          </ul>
          <Link to="/about" className="text-link mt-10 text-navy decoration-navy/30 hover:decoration-navy">
            More about our approach
          </Link>
        </div>
      </div>
    </section>
  )
}
