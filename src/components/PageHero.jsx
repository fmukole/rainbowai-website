import { Link } from 'react-router-dom'
import Photo from './Photo.jsx'
import Mockup from './Mockups.jsx'
import Icon from './Icon.jsx'
import { tone as toneOf } from '../lib/tones.js'
import Workspace from './Workspace.jsx'

// Dark framed header for inner pages.
// Options: label, highlight (a word in the title to colour), actions (buttons),
// image ({ name, alt }) with optional chips ([{ icon, label, tone }]), or mockup ('chat' | 'dashboard' | ...),
// or background ({ name, alt }): a photo behind the blue. Headers with none of these show a
// product workspace rising from the lower edge on large screens.
function Title({ title, highlight }) {
  if (!highlight || !title.includes(highlight)) return title
  const [a, b] = title.split(highlight)
  return <>{a}<span className="text-spectrum">{highlight}</span>{b}</>
}

function Orbits() {
  return (
    <svg aria-hidden="true" viewBox="0 0 600 600" className="pointer-events-none absolute -right-40 -top-24 h-[680px] w-[680px] opacity-40">
      <defs>
        <linearGradient id="orb" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#7047C9" /><stop offset=".5" stopColor="#3485E8" /><stop offset="1" stopColor="#20B6AA" />
        </linearGradient>
      </defs>
      {[120, 180, 240].map((r) => <circle key={r} cx="300" cy="300" r={r} fill="none" stroke="url(#orb)" strokeWidth="1" strokeDasharray="2 7" />)}
      <circle cx="420" cy="132" r="5" fill="#E88A45" /><circle cx="130" cy="380" r="4" fill="#D95C91" /><circle cx="520" cy="330" r="3.5" fill="#20B6AA" />
    </svg>
  )
}

export default function PageHero({ label, title, highlight, intro, crumbs = [], actions = [], image, chips = [], mockup, background, workspace = 'inbox', children }) {
  const visual = image || mockup
  const showWorkspace = !visual && !background && workspace
  return (
    <section className="bg-navy p-3 sm:p-5">
      <div className={`frame bg-aurora-dark px-6 pb-12 pt-28 sm:px-10 sm:pb-16 sm:pt-32 lg:px-14 ${showWorkspace ? 'lg:min-h-[480px]' : ''}`}>
        {background && (
          <>
            <Photo name={background.name} alt={background.alt || ''} priority sizes="100vw" className="absolute inset-0 h-full w-full object-cover object-right opacity-90" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy/10" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-navy/30" />
          </>
        )}
        {showWorkspace && (
          <div className="pointer-events-none absolute bottom-0 right-10 hidden w-[44%] max-w-[600px] translate-y-[22%] lg:block xl:right-14">
            <div aria-hidden="true" className="absolute -inset-10 rounded-full bg-ws-violet/20 blur-3xl" />
            <Workspace kind={workspace} className="relative" />
          </div>
        )}
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(90deg,transparent,black_60%)]" />
        <Orbits />
        <div className={`relative grid gap-10 lg:gap-12 ${visual ? 'lg:grid-cols-12 lg:items-center' : ''}`}>
          <div className={visual ? 'lg:col-span-7' : showWorkspace ? 'max-w-3xl lg:max-w-[50%]' : 'max-w-3xl'}>
            {crumbs.length > 0 && (
              <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/70">
                <ol className="flex flex-wrap gap-2">
                  {crumbs.map((c, i) => (
                    <li key={c.label} className="flex gap-2">
                      {c.to ? <Link to={c.to} className="hover:text-white">{c.label}</Link> : <span aria-current="page" className="text-white/90">{c.label}</span>}
                      {i < crumbs.length - 1 && <span aria-hidden="true">/</span>}
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            {label && <p className="eyebrow text-teal-soft">{label}</p>}
            <h1 className="mt-4 text-4xl font-medium leading-[1.05] tracking-tight text-white sm:text-6xl">
              <Title title={title} highlight={highlight} />
            </h1>
            {intro && <p className="lead mt-6 max-w-2xl text-white/80">{intro}</p>}
            {actions.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-3">
                {actions.map((a, i) => (
                  <Link key={a.to} to={a.to} className={`btn ${i === 0 ? 'btn-primary' : 'btn-outline-light'}`}>{a.label}</Link>
                ))}
              </div>
            )}
            {children}
          </div>

          {visual && (
            <div className="relative lg:col-span-5">
              {image ? (
                <Photo
                  name={image.name}
                  alt={image.alt}
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className={`aspect-[4/3] w-full rounded-card ring-1 ring-white/15 ${image.fit === 'contain' ? 'bg-white object-contain p-4 lg:aspect-[4/3]' : 'object-cover lg:aspect-[4/5]'}`}
                />
              ) : (
                <div className="animate-float-slow">
                  <Mockup kind={mockup} />
                </div>
              )}
              {chips.map((c, i) => {
                const t = toneOf(c.tone)
                const pos = ['-left-4 top-8 lg:-left-10', '-right-3 bottom-10 lg:-right-6', 'left-6 -bottom-5'][i % 3]
                return (
                  <div key={c.label} aria-hidden="true" className={`glass absolute hidden items-center gap-2.5 px-3.5 py-2.5 text-sm text-white shadow-xl sm:flex ${pos} ${i % 2 ? 'animate-float-slow' : 'animate-float'}`}>
                    <span className={`flex h-8 w-8 items-center justify-center rounded-xl ${t.solid}`}><Icon name={c.icon} className="h-4 w-4 text-white" /></span>
                    {c.label}
                  </div>
                )
              })}
            </div>
          )}
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-rainbow opacity-70" />
      </div>
    </section>
  )
}
