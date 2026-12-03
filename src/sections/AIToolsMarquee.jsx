import { aiTools } from '../data/aiTools.js'
import Icon from '../components/Icon.jsx'

// Job: show visitors we work with the AI tools they already hear about.
// A slow, continuous slider; pauses on hover and stops for reduced motion.
function Item({ t }) {
  return (
    <li className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white"><Icon name={t.icon} className="h-[18px] w-[18px]" /></span>
      <span className="leading-tight">
        <span className="block font-display text-lg font-medium text-white">{t.name}</span>
        <span className="text-xs text-white/70">{t.maker}</span>
      </span>
    </li>
  )
}

export default function AIToolsMarquee() {
  return (
    <section className="relative overflow-hidden bg-navy pb-14 pt-10 text-white sm:pb-16" aria-labelledby="tools-strip-title">
      <div className="container-site text-center">
        <h2 id="tools-strip-title" className="text-base font-medium text-white/85">
          We help teams get real value from the AI tools they already hear about
        </h2>
      </div>
      <div className="marquee group relative mt-8 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee-track flex w-max gap-4 group-hover:[animation-play-state:paused]">
          <ul className="flex gap-4" aria-label="AI tools we work with">
            {aiTools.map((t) => <Item key={t.name} t={t} />)}
          </ul>
          <ul className="flex gap-4" aria-hidden="true">
            {aiTools.map((t) => <Item key={t.name} t={t} />)}
          </ul>
        </div>
      </div>
      <p className="container-site mt-6 text-center text-xs text-white/60">
        Product names are trademarks of their owners. Listing does not imply partnership or endorsement.
      </p>
    </section>
  )
}
