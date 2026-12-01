import { useEffect, useRef, useState } from 'react'
import App from '../App.jsx'
import Booking from '../components/Booking.jsx'
import { Photo, Reveal } from '../components/ui.jsx'
import { CAN_PREFILL } from '../data/site.js'
import { HERRAMIENTAS } from '../data/herramientas.js'
import { ENTREGA, PARA_TI, TALLER, VIDEOS } from '../data/taller.js'
import tallerEjdlv from '../assets/img/taller-ejdlv.webp'
import cutSonrisa from '../assets/img/cut-sonrisa.webp'
import taller from '../assets/img/taller.webp'
import tallerTarima from '../assets/img/taller-tarima.webp'
import audiencia from '../assets/img/audiencia.webp'
import soldOut from '../assets/img/sold-out.webp'
import charla from '../assets/img/charla-escenario.webp'
import charlaPerfil from '../assets/img/charla-perfil.webp'
import certificado from '../assets/img/certificado.webp'

const CREDITS = [
  'Creador de ECOM, el evento más grande de negocios digitales de Venezuela',
  'Cocreador del podcast #1 de negocios en Venezuela',
  'Creador de la metodología Empresario 23X',
  'Empresario en negocios retail y negocios digitales',
  'Licenciado en Comunicación',
]

const FIELDS = [
  { name: 'nombre', label: 'Nombre', required: true, autoComplete: 'name' },
  { name: 'telefono', label: 'Teléfono', type: 'tel', required: true, autoComplete: 'tel' },
  {
    name: 'proyecto',
    label: '¿Qué quieres crear?',
    wide: true,
    options: ['Una página web', 'Una aplicación', 'Las dos', 'Todavía no lo sé'],
  },
]

const ICONS = {
  web: (
    <>
      <rect x="4" y="8" width="40" height="32" rx="4" />
      <path d="M4 17h40M11 24h14M11 30h9M31 24h7v10h-7z" />
      <path d="M10 12.5h.01M15 12.5h.01" strokeWidth="3" />
    </>
  ),
  app: (
    <>
      <rect x="13" y="3" width="22" height="42" rx="5" />
      <path d="M21 39h6M19 12h4v4h-4zM26 12h4v4h-4zM19 20h4v4h-4zM26 20h4v4h-4z" />
    </>
  ),
  ruta: (
    <>
      <circle cx="10" cy="38" r="4" />
      <circle cx="38" cy="10" r="4" />
      <path d="M14 38h16a7 7 0 0 0 0-14H18a7 7 0 0 1 0-14h16" />
    </>
  ),
  tools: (
    <>
      <path d="M6 12h14M28 12h14M6 24h22M36 24h6M6 36h8M22 36h20" />
      <circle cx="24" cy="12" r="4" />
      <circle cx="32" cy="24" r="4" />
      <circle cx="18" cy="36" r="4" />
    </>
  ),
  mano: (
    <>
      <path d="m20 20 22 8-9.5 4.5L28 42z" />
      <path d="M16 6v5M6 16h5M8.9 8.9l3.6 3.6M23.1 8.9l-3.6 3.6M8.9 23.1l3.6-3.6" />
    </>
  ),
  chat: (
    <>
      <path d="M8 8h32a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3H22l-10 8v-8H8a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3z" />
      <path d="M15 21h.01M24 21h.01M33 21h.01" strokeWidth="3.6" />
    </>
  ),
}

function daysLeft() {
  const [y, m, d] = TALLER.iso.split('-').map(Number)
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  return Math.round((new Date(y, m - 1, d) - today) / 864e5)
}

function Countdown() {
  const [days] = useState(daysLeft)
  if (days < 0) return null
  const text = days === 0 ? 'Es hoy' : days === 1 ? 'Es mañana' : `Faltan ${days} días`
  return <span className="tk-note">{text}</span>
}

function VideoCard({ src, name, role }) {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)

  function onPlay(e) {
    setPlaying(true)
    for (const other of document.querySelectorAll('.tk-video video')) {
      if (other !== e.currentTarget) other.pause()
    }
  }

  return (
    <figure className={`tk-video ${playing ? 'is-playing' : ''}`}>
      <video
        ref={ref}
        src={`${src}#t=0.1`}
        preload="metadata"
        playsInline
        controls={playing}
        aria-label={`Testimonio de ${name}`}
        onPlay={onPlay}
        onEnded={() => setPlaying(false)}
      />
      {!playing && (
        <button type="button" onClick={() => ref.current.play()} aria-label={`Reproducir el video de ${name}`}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
          </svg>
        </button>
      )}
      <figcaption>
        <strong>{name}</strong>
        {role && <span>{role}</span>}
      </figcaption>
    </figure>
  )
}

/** Sin videos, el público no ve la sección; en desarrollo se ven los espacios reservados. */
function Testimonials() {
  if (!VIDEOS.length && !import.meta.env.DEV) return null
  return (
    <section className="tk-proof" aria-labelledby="proof-title">
      <div className="wrap">
        <Reveal as="h2" className="display" id="proof-title">
          Lo que dicen de este contenido
        </Reveal>
        <div className="tk-videos">
          {VIDEOS.map((v) => (
            <VideoCard key={v.src} {...v} />
          ))}
          {!VIDEOS.length &&
            [1, 2, 3, 4].map((n) => (
              <div key={n} className="tk-video tk-video--empty">
                <p className="mono">Video {n}</p>
                <p>Agrégalo en src/assets/videos</p>
              </div>
            ))}
        </div>
      </div>
    </section>
  )
}

/** Barra de reserva en móvil: visible entre la portada y el formulario. */
function StickyCta() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScreen = new Set()
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) onScreen.add(e.target)
        else onScreen.delete(e.target)
      }
      setShow(onScreen.size === 0)
    })
    for (const el of document.querySelectorAll('.tk-hero, #contacto, .footer')) io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div className={`tk-sticky ${show ? 'is-on' : ''}`} inert={!show}>
      <p>
        <strong>{TALLER.precio}</strong>
        <span>
          {TALLER.dia} {TALLER.mes.toLowerCase()}, {TALLER.ciudad}
        </span>
      </p>
      <a className="btn" href="#contacto">
        Reservar
      </a>
    </div>
  )
}

// La lista va dos veces para que el movimiento no tenga corte; la copia no se lee en voz alta.
function Tools() {
  return (
    <div className="tk-tools" role="group" aria-label="Herramientas">
      <div className="tk-tools__track">
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy || undefined}>
            {HERRAMIENTAS.map((h) => (
              <li key={h.name} style={{ '--brand': h.color }}>
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d={h.path} />
                </svg>
                {h.name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

const { cupos } = TALLER
const CUPOS = cupos > 0 ? (cupos === 1 ? 'Solo 1 cupo disponible' : `Solo ${cupos} cupos disponibles`) : ''

export default function Taller() {
  return (
    <App page="taller" cta="Reservar" notice={CUPOS} solo>
      <section className="tk-hero">
        <img
          className="tk-hero__photo"
          src={tallerEjdlv}
          alt="Bryan Domínguez dicta un taller frente a un salón lleno"
          width="1800"
          height="1786"
          fetchPriority="high"
        />
        <div className="tk-hero__blur" aria-hidden="true" />
        <div className="tk-hero__fade" aria-hidden="true" />
        <div className="wrap tk-hero__front">
          <p className="mono">Taller con Bryan Domínguez</p>
          <h1>Crea aplicaciones y páginas web que facturan mile$</h1>
          <p className="serif tk-hero__lead">La habilidad más valorada del 2027</p>
          <div className="tk-ticket">
            <dl>
              <div>
                <dt className="mono">Fecha</dt>
                <dd>
                  {TALLER.dia} {TALLER.mes}
                </dd>
                {TALLER.hora ? <dd className="tk-note">{TALLER.hora}</dd> : <dd><Countdown /></dd>}
              </div>
              <div>
                <dt className="mono">Ciudad</dt>
                <dd>{TALLER.ciudad}</dd>
                {TALLER.lugar && <dd className="tk-note">{TALLER.lugar}</dd>}
              </div>
              <div>
                <dt className="mono">Precio</dt>
                <dd>{TALLER.precio}</dd>
              </div>
            </dl>
            <a className="btn" href="#contacto">
              Reservar mi cupo
            </a>
          </div>
        </div>
        <Tools />
      </section>

      <Testimonials />

      <section className="tk-for wrap" aria-labelledby="for-title">
        <Reveal as="h2" className="display" id="for-title">
          Esto es para ti si…
        </Reveal>
        <ul>
          {PARA_TI.map((t) => (
            <Reveal as="li" key={t}>
              {t}
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="tk-photos" aria-label="Fotos de talleres anteriores">
        <Photo src={taller} alt="Bryan dicta un taller frente a un salón con participantes" position="50% 58%" />
        <Photo src={charla} alt="Bryan durante una charla en escenario" position="50% 62%" />
        <Photo src={soldOut} alt="Público con una tela que dice Sold Out" position="50% 70%" />
        <Photo src={charlaPerfil} alt="Bryan de perfil mientras explica" position="70% 30%" />
        <Photo src={audiencia} alt="Selfie de Bryan con el público de un auditorio" position="50% 60%" />
        <Photo src={tallerTarima} alt="Bryan explica junto a su computadora durante un taller" />
      </section>

      <section className="tk-me" aria-labelledby="me-title">
        <div className="wrap tk-me__in">
          <Reveal className="tk-me__poster">
            <span aria-hidden="true">BRYAN</span>
            <img src={cutSonrisa} alt="Bryan Domínguez sonríe de brazos cruzados" loading="lazy" />
          </Reveal>
          <Reveal className="tk-me__text">
            <h2 className="serif" id="me-title">
              Soy Bryan Domínguez <em>y voy a darte esta formación.</em>
            </h2>
            <ul>
              {CREDITS.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="tk-get wrap" aria-labelledby="get-title">
        <Reveal as="h2" className="display" id="get-title">
          Qué te llevas
        </Reveal>
        <ul>
          {ENTREGA.map((e) => (
            <Reveal as="li" key={e.title}>
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {ICONS[e.icon]}
              </svg>
              <h3>{e.title}</h3>
              <p>{e.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="tk-cert" aria-labelledby="cert-title">
        <div className="wrap">
          <Reveal className="tk-cert__head">
            <h2 className="display" id="cert-title">
              Sales con certificado
            </h2>
            <p>Al asistir al taller recibes un certificado de participación a tu nombre.</p>
          </Reveal>
          <Reveal className="tk-cert__paper">
            <img
              src={certificado}
              width="1491"
              height="712"
              alt="Certificado de participación del workshop IA Master, con el espacio para el nombre del asistente"
              loading="lazy"
              decoding="async"
            />
          </Reveal>
        </div>
      </section>

      <section className="contact tk-cta" id="contacto">
        <div className="tk-cta__bg" aria-hidden="true">
          {TALLER.dia} {TALLER.mes}
        </div>
        <Reveal className="wrap contact__in contact__in--form">
          <div>
            <h2 className="display">Reserva tu cupo</h2>
            <p>
              {TALLER.fecha} en {TALLER.ciudad}. {TALLER.precio}.
            </p>
            <p>
              {CAN_PREFILL
                ? 'Completa tus datos y te respondo con los pasos para pagar.'
                : 'Al reservar copiamos tu mensaje y abrimos mi chat de Instagram. Pégalo ahí y te respondo con los pasos para pagar.'}
            </p>
          </div>
          <Booking
            intro={`Hola Bryan, quiero reservar mi cupo en el taller del ${TALLER.fecha} en ${TALLER.ciudad}.`}
            subject="Reserva del taller"
            action="Reservar mi cupo"
            fields={FIELDS}
          />
        </Reveal>
      </section>

      <StickyCta />
    </App>
  )
}
