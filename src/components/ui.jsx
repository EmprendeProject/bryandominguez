import { useEffect, useRef, useState } from 'react'

const ICONS = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5.2" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.2" cy="6.8" r=".7" fill="currentColor" stroke="none" />
    </>
  ),
  tiktok: <path d="M14 3v11.6a3.9 3.9 0 1 1-3.9-3.9M14 3c.3 2.9 2.2 4.8 5 5" />,
  youtube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10.2 9.2v5.6l4.8-2.8z" fill="currentColor" stroke="none" />
    </>
  ),
}

export function SocialIcon({ id }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      {ICONS[id]}
    </svg>
  )
}

/** Aparece al entrar en pantalla. Si el navegador pide menos movimiento, se ve desde el inicio. */
export function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setSeen(true)
        io.disconnect()
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={`reveal ${seen ? 'is-seen' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

export function Photo({ src, alt, className = '', caption, position }) {
  return (
    <figure className={`photo ${className}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" style={position && { objectPosition: position }} />
      {caption && <figcaption className="mono">{caption}</figcaption>}
    </figure>
  )
}

/** Microtexto vertical, como en los afiches de referencia. */
export function Micro({ lines, className = '' }) {
  return (
    <p className={`micro ${className}`} aria-hidden="true">
      {lines.map((l) => (
        <span key={l}>{l}</span>
      ))}
    </p>
  )
}
