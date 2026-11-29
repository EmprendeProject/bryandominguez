import App from '../App.jsx'
import Booking from '../components/Booking.jsx'
import { Micro, Photo, Reveal, SocialIcon } from '../components/ui.jsx'
import { SITE } from '../data/site.js'
import cutSonrisa from '../assets/img/cut-sonrisa.webp'
import retratoSonrisa from '../assets/img/retrato-sonrisa.webp'
import podcast from '../assets/img/podcast.webp'
import tarimaEcom from '../assets/img/tarima-ecom.webp'

const CREDITS = [
  ['Podcast', 'Cocreador del podcast #1 de negocios en Venezuela'],
  ['ECOM', 'Creador del evento más grande de negocios digitales de Venezuela'],
  ['Empresario 23X', 'Creador de la metodología para emprendedores y empresarios venezolanos'],
  ['Empresario', 'Negocios retail y negocios digitales'],
  ['Formación', 'Licenciado en Comunicación'],
]

const TOPICS = ['Negocios en Venezuela', 'Emprendimiento', 'Negocios digitales', 'Retail']

// Formatos que una marca puede solicitar. Ajusta la lista a lo que ofreces hoy.
const FORMATS = [
  { title: 'Video corto', text: 'Reel o TikTok con tu producto integrado a un tema de negocios.', where: 'Instagram, TikTok' },
  { title: 'Historias', text: 'Secuencia con enlace directo para llevar tráfico a tu marca.', where: 'Instagram' },
  { title: 'Video largo', text: 'Mención o integración dentro de un video del canal.', where: 'YouTube' },
  { title: 'Cobertura', text: 'Contenido desde tu evento, lanzamiento o punto de venta.', where: 'Presencial' },
]

const FIELDS = [
  { name: 'nombre', label: 'Nombre', required: true, autoComplete: 'name' },
  { name: 'marca', label: 'Marca', required: true, autoComplete: 'organization' },
  { name: 'formato', label: 'Formato', options: [...FORMATS.map((f) => f.title), 'Campaña completa', 'No lo sé todavía'] },
  { name: 'fecha', label: 'Fecha estimada', placeholder: 'Ej. febrero' },
  { name: 'detalle', label: 'Cuéntame de la campaña', type: 'textarea', wide: true, placeholder: 'Producto, objetivo y presupuesto aproximado' },
]

export default function MediaKit() {
  return (
    <App page="media-kit">
      <section className="hero hero--kit">
        <div className="hero__stack" aria-hidden="true">
          <span>MEDIA</span>
          <span>MEDIA</span>
          <span>MEDIA</span>
        </div>
        <img className="hero__cut" src={cutSonrisa} alt="Bryan Domínguez sonríe de brazos cruzados" width="1200" height="1500" fetchPriority="high" />
        <div className="hero__fade" aria-hidden="true" />
        <Micro className="micro--left" lines={['Instagram', 'TikTok', 'YouTube']} />
        <div className="hero__front">
          <p className="mono hero__kicker">Bryan Domínguez</p>
          <h1>Media kit</h1>
          <div className="hero__row mono">
            <p>Creador de contenido sobre negocios en Venezuela</p>
            <p>+{SITE.followers} seguidores</p>
          </div>
        </div>
      </section>

      <section className="about about--flip wrap">
        <Reveal className="about__text">
          <h2 className="serif">
            Una audiencia que está <em>montando, vendiendo y creciendo</em> un negocio.
          </h2>
          <p>
            Creo contenido sobre negocios en Venezuela para emprendedores y empresarios. Si tu marca les sirve, aquí
            tienes cómo llegar a ellos.
          </p>
          <ul className="tags mono" aria-label="Temas de contenido">
            {TOPICS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <a className="btn" href="#contacto">
            Proponer una campaña
          </a>
        </Reveal>
        <Reveal className="about__photo">
          <Photo src={retratoSonrisa} alt="Retrato de Bryan Domínguez sonriente, en blanco y negro" position="55% 40%" />
        </Reveal>
      </section>

      <section className="reach">
        <Reveal className="wrap reach__in">
          <p className="reach__num">
            <span>+</span>
            {SITE.followers}
          </p>
          <div className="reach__side">
            <p className="serif">seguidores sumando todas mis redes</p>
            <ul className="socials">
              {SITE.socials.map((s) => (
                <li key={s.id}>
                  <a href={s.url} target="_blank" rel="noreferrer">
                    <SocialIcon id={s.id} />
                    <span>{s.label}</span>
                    <span className="mono">{s.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="note">Alcance, interacción y datos de audiencia por red: los envío actualizados con cada propuesta.</p>
          </div>
        </Reveal>
      </section>

      <section className="credits wrap">
        <Reveal as="h2" className="display">
          Trayectoria
        </Reveal>
        <dl>
          {CREDITS.map(([k, v]) => (
            <Reveal key={k} className="credits__row">
              <dt>{k}</dt>
              <dd>{v}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section className="duo" aria-label="Fotos de trabajo">
        <Photo src={podcast} alt="Bryan en el set de grabación del podcast" position="60% 70%" />
        <Photo src={tarimaEcom} alt="Bryan con micrófono en la tarima de ECOM" position="50% 48%" />
      </section>

      <section className="formats wrap" aria-labelledby="formats-title">
        <Reveal as="h2" className="display" id="formats-title">
          Cómo podemos trabajar
        </Reveal>
        <ul>
          {FORMATS.map((f) => (
            <Reveal as="li" key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              <p className="mono">{f.where}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="contact" id="contacto">
        <Reveal className="wrap contact__in contact__in--form">
          <div>
            <h2 className="display">Propón una campaña</h2>
            <p>Con estos datos puedo responderte con una propuesta y métricas al día.</p>
          </div>
          <Booking intro="Hola Bryan, quiero proponerte una colaboración." subject="Propuesta de colaboración" fields={FIELDS} />
        </Reveal>
      </section>
    </App>
  )
}
