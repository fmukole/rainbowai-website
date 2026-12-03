import { site } from '../data/site.js'

// Embedded Google Map for the address in data/site.js (no API key needed).
// Loads lazily so it does not slow down the page.
export const directionsHref = () => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapQuery)}`

export default function GoogleMap({ className = '' }) {
  if (!site.mapQuery) return null
  const src = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=16&output=embed`
  return (
    <iframe
      title={`Map showing the RAINBOWAI office at ${site.location}`}
      src={src}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
      className={`block h-full min-h-[320px] w-full border-0 ${className}`}
    />
  )
}
