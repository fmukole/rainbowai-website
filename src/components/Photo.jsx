import sizes from '../data/image-sizes.json'

// Responsive photo from public/images (made by scripts/images.mjs).
// `name` is the output name, e.g. "trainer-at-screen".
export default function Photo({ name, alt, className = '', sizes: sz = '(min-width: 1024px) 50vw, 100vw', priority = false }) {
  if (!name) return null
  const [w, h] = sizes[name] || [800, 533]
  return (
    <img
      src={`${import.meta.env.BASE_URL}images/${name}-800.webp`}
      srcSet={`${import.meta.env.BASE_URL}images/${name}-800.webp 800w, ${import.meta.env.BASE_URL}images/${name}-1600.webp 1600w`}
      sizes={sz}
      width={w}
      height={h}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={className}
    />
  )
}
