import { useRef } from 'react'
import { Words, useHeroIntro } from '../fx/Kinetic.jsx'
import { Crumbs } from './parts.jsx'
import { formatDate } from '../InsightCard.jsx'
import NeuralMesh from '../fx/NeuralMesh.jsx'

// Single article: a calm reading layout. Large title on warm paper, a thin
// animated banner of the topic, and the page's progress bar along the top.
export default function ArticleHero({ p, crumbs }) {
  const ref = useRef(null)
  useHeroIntro(ref)
  return (
    <section ref={ref} className="relative overflow-hidden bg-[#FBFAF7] pt-24 sm:pt-28">
      <div className="container-site relative">
        <Crumbs crumbs={crumbs} dark={false} className="border-b border-navy/20 pb-3" />
        <div className="mt-10 max-w-4xl">
          <p className="hs text-sm font-semibold uppercase tracking-[0.2em] text-pink-deep">{p.type}{p.topic ? ` · ${p.topic}` : ''}</p>
          <h1 className="mt-5 text-4xl font-medium leading-[1.05] tracking-tight text-navy sm:text-6xl">
            <Words text={p.title} />
          </h1>
          <p className="hs lead mt-6 text-ink/70">{p.excerpt}</p>
          <p className="hs mt-6 text-sm text-ink/60">
            <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readTime} min read
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="hx relative mt-12 h-40 overflow-hidden bg-aurora-dark sm:h-56">
        <NeuralMesh density={0.9} />
        <div className="absolute inset-x-0 bottom-4 overflow-hidden whitespace-nowrap">
          <span className="drift inline-block font-display text-7xl font-semibold uppercase tracking-tight text-outline sm:text-9xl">{`${p.type} · `.repeat(10)}</span>
        </div>
      </div>
    </section>
  )
}
