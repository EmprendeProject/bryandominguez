import { useEffect, useState } from 'react'
import { SITE, contactUrl } from './data/site.js'
import { SocialIcon } from './components/ui.jsx'

const LINKS = [
  { id: 'home', label: 'Inicio', href: './index.html' },
  { id: 'media-kit', label: 'Media kit', href: './media-kit.html' },
  { id: 'speaker', label: 'Speaker', href: './speaker.html' },
  { id: 'taller', label: 'Taller', href: './taller.html' },
]

const YEAR = new Date().getFullYear()

function useScrolled() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return scrolled
}

function Nav({ page, cta }) {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled()

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <a className="nav__brand" href="./index.html" aria-label="Bryan Domínguez, inicio">
        Bryan Domínguez
      </a>
      <button
        type="button"
        className="nav__toggle"
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen(!open)}
      >
        {open ? 'Cerrar' : 'Menú'}
      </button>
      <nav id="menu" className="nav__menu" aria-label="Principal">
        {LINKS.map((l) => (
          <a key={l.id} href={l.href} aria-current={l.id === page ? 'page' : undefined}>
            {l.label}
          </a>
        ))}
        <a className="nav__cta" href="#contacto" onClick={() => setOpen(false)}>
          {cta}
        </a>
      </nav>
    </header>
  )
}

// Cabecera sin menú ni enlaces a otras páginas: solo el botón que baja al formulario.
function SoloNav({ cta, notice }) {
  const scrolled = useScrolled()
  return (
    <header className={`nav nav--solo ${scrolled ? 'is-scrolled' : ''}`}>
      {notice && (
        <a className="cintillo" href="#contacto">
          {notice}
        </a>
      )}
      <span className="nav__brand">Bryan Domínguez</span>
      <a className="nav__cta" href="#contacto">
        {cta}
      </a>
    </header>
  )
}

function SoloFooter() {
  return (
    <footer className="footer footer--solo">
      <p className="footer__sign" aria-hidden="true">
        Bryan Domínguez
      </p>
      <p className="mono footer__legal">© {YEAR} Bryan Domínguez. Venezuela.</p>
    </footer>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <p className="footer__sign" aria-hidden="true">
        Bryan Domínguez
      </p>
      <ul className="footer__social">
        {SITE.socials.map((s) => (
          <li key={s.id}>
            <a href={s.url} target="_blank" rel="noreferrer">
              <SocialIcon id={s.id} /> {s.label}
            </a>
          </li>
        ))}
        <li>
          <a href={contactUrl()} target="_blank" rel="noreferrer">
            Escríbeme
          </a>
        </li>
      </ul>
      <p className="mono footer__legal">© {YEAR} Bryan Domínguez. Venezuela.</p>
    </footer>
  )
}

// `solo`: página de venta sin salidas (sin menú, redes ni enlaces en el pie).
// `notice`: texto del cintillo sobre la cabecera (solo en páginas `solo`).
export default function App({ page, cta = 'Contacto', solo = false, notice = '', children }) {
  return (
    <>
      <a className="skip" href="#contenido">
        Saltar al contenido
      </a>
      {solo ? <SoloNav cta={cta} notice={notice} /> : <Nav page={page} cta={cta} />}
      <main id="contenido" className={solo && notice ? 'has-cintillo' : undefined}>
        {children}
      </main>
      {solo ? <SoloFooter /> : <Footer />}
      <div className="grain" aria-hidden="true" />
    </>
  )
}
