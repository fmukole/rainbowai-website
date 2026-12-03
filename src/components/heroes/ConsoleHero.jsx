import { useEffect, useRef, useState } from 'react'
import { Words, useHeroIntro } from '../fx/Kinetic.jsx'
import { Crumbs, Actions, Eyebrow } from './parts.jsx'

// Solutions: a violet-lit developer console. Commands type themselves out and
// "deploy" each solution in the catalogue, line by line. Illustrative only.
export default function ConsoleHero({ label, title, highlight, intro, crumbs, actions, lines }) {
  const ref = useRef(null)
  useHeroIntro(ref)
  const [shown, setShown] = useState(lines.length) // all lines for no-JS / reduced motion
  const [typed, setTyped] = useState('')

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let i = 0
    let c = 0
    let timer
    setShown(0)
    const next = () => {
      const l = lines[i]
      if (!l) { timer = setTimeout(() => { i = 0; setShown(0); next() }, 4000); return }
      if (l.cmd && c < l.text.length) {
        c++
        setTyped(l.text.slice(0, c))
        timer = setTimeout(next, 28 + Math.random() * 50)
        return
      }
      c = 0
      setTyped('')
      i++
      setShown(i)
      timer = setTimeout(next, l.cmd ? 260 : 420)
    }
    timer = setTimeout(next, 900)
    return () => clearTimeout(timer)
  }, [lines])

  const typingCmd = lines[shown]?.cmd ? typed : null

  return (
    <section ref={ref} className="bg-navy p-3 sm:p-5">
      <div className="frame bg-ws-void px-6 pb-14 pt-28 sm:px-10 sm:pt-32 lg:px-14">
        <div aria-hidden="true" className="matrix-dots absolute inset-0 [mask-image:radial-gradient(60%_60%_at_70%_50%,black,transparent)]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(50%_60%_at_75%_40%,rgba(112,100,242,0.35),transparent_70%)]" />
        <div className="relative grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Crumbs crumbs={crumbs} className="mb-6" />
            <Eyebrow className="text-ws-violet">{label}</Eyebrow>
            <h1 className="mt-5 text-5xl font-medium leading-[1.02] tracking-tight text-ws-frost sm:text-7xl">
              <Words text={title} highlight={highlight} hlClass="text-flow" />
            </h1>
            <p className="hs lead mt-7 max-w-xl text-ws-mist">{intro}</p>
            <Actions actions={actions} className="mt-9" />
          </div>
          <div className="hx lg:col-span-6">
            <div data-tilt="5" className="relative overflow-hidden rounded-2xl border border-ws-edge bg-ws-panel font-mono text-[13px] shadow-workspace">
              <div aria-hidden="true" className="scanline pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-transparent via-ws-violet/10 to-transparent" />
              <div className="flex items-center gap-2 border-b border-ws-edge px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-pink/80" /><span className="h-3 w-3 rounded-full bg-orange/80" /><span className="h-3 w-3 rounded-full bg-teal/80" />
                <span className="ml-3 text-ws-quiet">rainbowai — solutions</span>
              </div>
              <div aria-hidden="true" className="h-[340px] space-y-1.5 overflow-hidden p-5 sm:h-[360px]">
                {lines.slice(0, shown).map((l, i) => (
                  <p key={i} className={l.cmd ? 'text-ws-frost' : l.ok ? 'text-teal-soft' : 'text-ws-quiet'}>
                    {l.cmd ? <><span className="text-ws-violet">❯</span> {l.text}</> : l.text}
                  </p>
                ))}
                {shown < lines.length && (
                  <p className="text-ws-frost">
                    <span className="text-ws-violet">❯</span> {typingCmd}<span className="caret ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-ws-frost" />
                  </p>
                )}
              </div>
              <p className="sr-only">Illustration: a console listing RAINBOWAI solutions as they are set up.</p>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-rainbow opacity-80" />
      </div>
    </section>
  )
}
