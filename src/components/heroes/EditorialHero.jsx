import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Words, useHeroIntro } from '../fx/Kinetic.jsx'
import { Crumbs, Eyebrow } from './parts.jsx'
import Photo from '../Photo.jsx'
import { formatDate } from '../InsightCard.jsx'
import NeuralMesh from '../fx/NeuralMesh.jsx'
import PromptLaptop from '../PromptLaptop.jsx'

// Insights: a magazine masthead. A giant wordmark spans the page, a running
// ticker of topics underneath, and the newest article as the cover story.
export default function EditorialHero({ crumbs, label, masthead, intro, feature, topics = [] }) {
  const ref = useRef(null)
  useHeroIntro(ref)
  const tick = topics.join('  ✦  ') + '  ✦  '
  return (
    <section ref={ref} className="relative overflow-hidden bg-[#FBFAF7] pb-16 pt-24 sm:pb-20 sm:pt-28">
      <div className="container-site relative">
        <div className="hs flex flex-wrap items-center justify-between gap-4 border-b-2 border-navy pb-3 text-sm text-navy">
          <Crumbs crumbs={crumbs} dark={false} />
          <span className="font-medium uppercase tracking-[0.2em]">{label}</span>
        </div>
        <h1 className="mt-4 font-display text-[18vw] font-semibold uppercase leading-[0.82] tracking-[-0.05em] text-navy lg:text-[13.5rem]">
          <Words text={masthead} />
        </h1>
        <div className="hs mt-4 flex flex-col gap-4 border-y border-navy/20 py-4 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-2xl text-lg text-ink/75">{intro}</p>
          <Eyebrow className="text-purple-deep">Updated regularly</Eyebrow>
        </div>
      </div>

      <div aria-hidden="true" className="mt-8 overflow-hidden whitespace-nowrap bg-navy py-3 font-display text-lg text-white">
        <div className="drift inline-block" style={{ animationDuration: '30s' }}>{tick.repeat(4)}</div>
      </div>

      {feature && (
        <div className="container-site mt-12">
          <article className="group relative grid items-center gap-8 lg:grid-cols-12" data-tilt="2">
            <div className="hx overflow-hidden rounded-card lg:col-span-7">
              {feature.cover === 'prompt-laptop' ? (
                <PromptLaptop />
              ) : feature.image ? (
                <Photo name={feature.image.name} alt="" priority sizes="(min-width: 1024px) 55vw, 100vw" className={`aspect-[16/10] w-full transition-transform duration-700 group-hover:scale-105 ${feature.image.fit === 'contain' ? 'bg-white object-contain p-6' : 'object-cover'}`} />
              ) : (
                <div aria-hidden="true" className="sheen relative flex aspect-[16/10] w-full items-end overflow-hidden bg-aurora-dark p-8">
                  <NeuralMesh density={0.8} />
                  <span className="relative font-display text-6xl font-semibold uppercase leading-none tracking-tight text-outline sm:text-8xl">{feature.type}</span>
                </div>
              )}
            </div>
            <div className="hs lg:col-span-5">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-pink-deep">Cover story · {feature.type}</p>
              <h2 className="mt-4 font-display text-3xl font-medium leading-tight text-navy sm:text-5xl">
                <Link to={`/insights/${feature.slug}`} className="after:absolute after:inset-0 hover:text-purple">{feature.title}</Link>
              </h2>
              <p className="mt-4 text-lg text-ink/70">{feature.excerpt}</p>
              <p className="mt-5 text-sm text-ink/60"><time dateTime={feature.date}>{formatDate(feature.date)}</time> · {feature.readTime} min read</p>
            </div>
          </article>
        </div>
      )}
    </section>
  )
}
