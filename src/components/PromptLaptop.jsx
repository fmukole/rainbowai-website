import { useEffect, useRef, useState } from 'react'

// A laptop whose screen shows someone writing a prompt with the sandwich
// method (context, task, format). The text types itself while it is on
// screen; people who prefer reduced motion see the finished prompt.
const layers = [
  { label: 'Context', c: 'bg-purple-tint text-purple-deep', text: 'I run a small catering business in Cape Town. Most of our customers are offices ordering lunch for meetings.' },
  { label: 'Task', c: 'bg-teal-tint text-teal-deep', text: 'Write a friendly reply to a customer whose delivery arrived 30 minutes late. Apologise and offer 10% off their next order.' },
  { label: 'Format', c: 'bg-orange-tint text-orange-deep', text: 'Under 100 words, plain English, signed Thandi.' },
]
const total = layers.reduce((n, l) => n + l.text.length, 0)

export default function PromptLaptop({ className = '' }) {
  const ref = useRef(null)
  const [typed, setTyped] = useState(total)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer = null
    let n = 0
    let pause = 0
    const tick = () => {
      if (pause > 0) { pause -= 1; return }
      if (n >= total) { setSent(true); pause = 70; n = 0; return }
      if (n === 0) setSent(false)
      n += 2
      setTyped(Math.min(n, total))
    }
    setTyped(0)
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer)
      if (e.isIntersecting) timer = setInterval(tick, 35)
    })
    io.observe(el)
    return () => { io.disconnect(); clearInterval(timer) }
  }, [])

  // Split the typed count across the three layers.
  let left = typed
  const shown = layers.map((l) => {
    const t = l.text.slice(0, Math.max(0, left))
    left -= l.text.length
    return t
  })
  const active = shown.findIndex((t, i) => t.length < layers[i].text.length)

  return (
    <div ref={ref} className={`relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-aurora-dark ${className}`}>
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_30%,rgba(125,179,242,0.35),transparent_70%)]" />
      <figure className="relative w-[86%]">
        {/* Screen */}
        <div className="rounded-t-[1.1rem] border-[6px] border-b-[10px] border-[#1b2033] bg-[#1b2033] shadow-2xl">
          <div className="overflow-hidden rounded-md bg-white text-left">
            <div className="flex items-center gap-1.5 border-b border-line bg-mist px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-[#FF5F57]" /><span className="h-2 w-2 rounded-full bg-[#FEBC2E]" /><span className="h-2 w-2 rounded-full bg-[#28C840]" />
              <span className="ml-2 text-[0.65rem] font-medium text-ink/70 sm:text-xs">AI assistant · New chat</span>
            </div>
            <div className="space-y-1.5 p-3 sm:space-y-3 sm:p-5">
              {layers.map((l, i) => (
                <div key={l.label} className={`flex gap-2 transition-opacity duration-300 ${shown[i] ? 'opacity-100' : 'opacity-30'}`}>
                  <span className={`h-fit shrink-0 rounded-md px-1.5 py-0.5 text-[0.55rem] font-semibold uppercase tracking-wide sm:text-[0.65rem] ${l.c}`}>{l.label}</span>
                  <p className="min-h-[2.5em] text-[0.62rem] leading-snug text-ink/85 sm:text-[0.8rem] lg:text-[0.9rem]">
                    {shown[i]}
                    {i === active && <span className="caret ml-px inline-block h-[1em] w-[2px] translate-y-[2px] bg-purple" />}
                  </p>
                </div>
              ))}
              <div className="flex items-center justify-between border-t border-line pt-2">
                <span className="text-[0.55rem] text-ink/60 sm:text-[0.7rem]">Context · Task · Format</span>
                <span className={`rounded-full px-2.5 py-1 text-[0.55rem] font-semibold text-white transition-all duration-300 sm:text-[0.7rem] ${sent || typed >= total ? 'bg-purple shadow-[0_0_0_4px_rgba(112,71,201,0.25)]' : 'bg-ink/30'}`}>
                  {sent ? 'Sent ✓' : 'Send'}
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* Base */}
        <div className="relative mx-[-5%] h-3 rounded-b-xl bg-gradient-to-b from-[#c9cede] to-[#8f96ab] shadow-xl sm:h-4">
          <span className="absolute left-1/2 top-0 h-1 w-16 -translate-x-1/2 rounded-b-md bg-[#7b8297]" />
        </div>
        <figcaption className="sr-only">Illustration: a laptop screen showing a prompt written in three parts, context, task and format.</figcaption>
      </figure>
    </div>
  )
}
