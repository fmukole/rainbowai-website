// Label, heading and optional intro used at the top of most sections.
// The label carries the short rainbow dash that marks RAINBOWAI sections.
export default function SectionHeader({ id, label, title, intro, dark = false, center = false, className = '', children }) {
  return (
    <div className={`flex flex-col gap-6 ${center ? 'items-center text-center' : 'lg:flex-row lg:items-end lg:justify-between'} ${className}`}>
      <div className={center ? 'max-w-3xl' : 'max-w-2xl'}>
        {label && <p className={`eyebrow ${dark ? 'text-white/90' : 'text-purple-deep'}`}>{label}</p>}
        <h2 id={id} className={`mt-4 text-3xl font-medium leading-tight tracking-tight sm:text-[2.6rem] ${dark ? 'text-white' : 'text-navy'}`}>
          {title}
        </h2>
        {intro && <p className={`lead mt-5 ${dark ? 'text-white/75' : 'text-ink/70'}`}>{intro}</p>}
      </div>
      {children}
    </div>
  )
}
