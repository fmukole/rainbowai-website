import { Link } from 'react-router-dom'

export function Crumbs({ crumbs = [], dark = true, className = '' }) {
  if (!crumbs.length) return null
  return (
    <nav aria-label="Breadcrumb" className={`hs text-sm ${dark ? 'text-white/70' : 'text-ink/60'} ${className}`}>
      <ol className="flex flex-wrap gap-2">
        {crumbs.map((c, i) => (
          <li key={c.label} className="flex gap-2">
            {c.to ? (
              <Link to={c.to} className={dark ? 'hover:text-white' : 'hover:text-navy'}>{c.label}</Link>
            ) : (
              <span aria-current="page" className={dark ? 'text-white/90' : 'text-navy'}>{c.label}</span>
            )}
            {i < crumbs.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function Actions({ actions = [], dark = true, className = '' }) {
  if (!actions.length) return null
  return (
    <div className={`hs flex flex-wrap gap-3 ${className}`}>
      {actions.map((a, i) => (
        <Link key={a.to} to={a.to} className={`btn ${i === 0 ? 'btn-primary' : dark ? 'btn-outline-light' : 'btn-outline-dark'}`}>{a.label}</Link>
      ))}
    </div>
  )
}

export function Eyebrow({ children, className = 'text-teal-soft' }) {
  if (!children) return null
  return <p className={`eyebrow hs ${className}`}><span data-scramble>{children}</span></p>
}
