// Type-only wordmark (navy/white "RAINBOW" + purple "AI"), used until a clean
// vector version of the supplied logo is available.
export default function Wordmark({ dark = true, className = '' }) {
  return (
    <span className={`font-display text-[1.35rem] font-semibold tracking-tight leading-none ${className}`}>
      <span className={dark ? 'text-white' : 'text-navy'}>RAINBOW</span>
      <span className={dark ? 'text-purple-soft' : 'text-purple'}>AI</span>
    </span>
  )
}
