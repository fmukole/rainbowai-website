import Icon from './Icon.jsx'

// Page section with a named background, so every page uses the same rhythm.
//   white | mist | lavender | sky | aurora (soft gradient) | navy | charcoal | night | vibrant (dark gradient)
// `divider` adds a thin RAINBOWAI gradient line at the top.
const bg = {
  white: 'bg-white',
  mist: 'bg-mist',
  lavender: 'bg-lavender',
  sky: 'bg-sky',
  aurora: 'bg-aurora',
  navy: 'bg-navy text-white',
  charcoal: 'bg-charcoal text-white',
  night: 'bg-night text-white',
  vibrant: 'bg-aurora-dark text-white',
}

export const isDark = (tone) => ['navy', 'charcoal', 'night', 'vibrant'].includes(tone)

export default function Section({ tone = 'white', id, labelledBy, label, className = '', containerClass = 'container-site', divider = false, children }) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      aria-label={label}
      className={`section relative overflow-hidden ${bg[tone] || bg.white} ${className}`}
    >
      {divider && <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-rainbow opacity-80" />}
      <div className={`relative ${containerClass}`}>{children}</div>
    </section>
  )
}

export function RainbowRule({ className = '' }) {
  return <span aria-hidden="true" className={`block h-[3px] w-12 rounded-full bg-rainbow ${className}`} />
}

export function IconBadge({ icon, t, size = 'md', dark = false }) {
  const s = size === 'lg' ? 'h-14 w-14 rounded-2xl' : size === 'sm' ? 'h-9 w-9 rounded-xl' : 'h-12 w-12 rounded-2xl'
  const i = size === 'lg' ? 'h-7 w-7' : size === 'sm' ? 'h-[18px] w-[18px]' : 'h-6 w-6'
  return (
    <span aria-hidden="true" className={`inline-flex shrink-0 items-center justify-center ${s} ${dark ? 'bg-white/10 ' + t.soft : t.tint + ' ' + t.text}`}>
      <Icon name={icon} className={i} />
    </span>
  )
}
