import App from '../App.jsx'
import Booking from '../components/Booking.jsx'
import { Micro, Photo, Reveal } from '../components/ui.jsx'
import { SITE } from '../data/site.js'
import cutTarima from '../assets/img/cut-tarima.webp'
import taller from '../assets/img/taller.webp'
import audiencia from '../assets/img/audiencia.webp'
import soldOut from '../assets/img/sold-out.webp'
import charla from '../assets/img/charla-escenario.webp'
import charlaPerfil from '../assets/img/charla-perfil.webp'

// Temas propuestos a partir de la trayectoria. Edita títulos y textos libremente.
const TALKS = [
  {
    title: 'Empresario 23X',
    text: 'La metodología aplicada a emprendedores y empresarios venezolanos.',
    kind: 'Conferencia o taller',
  },
  {
    title: 'Negocios digitales en Venezuela',
    text: 'Lo que se aprende creando ECOM y operando negocios digitales en el país.',
    kind: 'Conferencia',
  },
  {
    title: 'El fin del tráfico basura',
    text: 'Landing pages, píxel de Meta y embudos para que la publicidad venda.',
    kind: 'Taller',
  },
  {
    title: 'Contenido que construye negocio',
    text: 'Comunicación y contenido para hacer crecer una marca.',
    kind: 'Conferencia o taller',
  },
]

const FORMATS = [
  { title: 'Conferencia', text: 'Charla en tarima para eventos, congresos, universidades y gremios.' },
  { title: 'Taller', text: 'Sesión práctica con ejercicios para equipos y emprendedores.' },
  { title: 'Panel', text: 'Invitado o moderador en conversaciones sobre negocios.' },
]

const FIELDS = [
  { name: 'nombre', label: 'Nombre', required: true, autoComplete: 'name' },
  { name: 'organizacion', label: 'Empresa o evento', required: true, autoComplete: 'organization' },
  { name: 'formato', label: 'Formato', options: [...FORMATS.map((f) => f.title), 'No lo sé todavía'] },
  { name: 'fecha', label: 'Fecha', placeholder: 'Ej. 15 de marzo' },
  { name: 'ciudad', label: 'Ciudad', placeholder: 'O evento online' },
  { name: 'asistentes', label: 'Asistentes', placeholder: 'Cantidad aproximada' },
  { name: 'detalle', label: 'Cuéntame del evento', type: 'textarea', wide: true, placeholder: 'Público, tema y objetivo' },
]

export default function Speaker() {
  return (
    <App page="speaker">
      <section className="stage">
        <div className="stage__stack" aria-hidden="true">
          <span>SPEAKER</span>
          <span>SPEAKER</span>
        </div>
        <img className="stage__cut" src={cutTarima} alt="Bryan Domínguez habla con micrófono en tarima" width="867" height="1613" fetchPriority="high" />
        <div className="hero__fade" aria-hidden="true" />
        <Micro className="micro--right" lines={['Conferencias', 'Talleres', 'Paneles']} />
        <div className="stage__frame">
          <h1>
            <span className="sr">Conferencias y talleres</span>
            <span aria-hidden="true">Confe</span>
            <span aria-hidden="true">rencias</span>
          </h1>
          <div className="stage__info">
            <p className="mono">Con</p>
            <p className="stage__name">Bryan Domínguez</p>
            <p className="stage__pill mono">+ Talleres y paneles</p>
          </div>
          <p className="mono stage__foot">Negocios, emprendimiento y negocios digitales</p>
        </div>
      </section>

      <section className="statement wrap">
        <Reveal>
          <h2 className="serif">
            Comunicador de profesión y empresario de oficio. <em>Subo a tarima con lo que aplico en mis negocios.</em>
          </h2>
          <ul className="facts">
            <li>
              <strong>ECOM</strong>
              <span>Creador del evento más grande de negocios digitales de Venezuela</span>
            </li>
            <li>
              <strong>#1</strong>
              <span>Cocreador del podcast #1 de negocios en Venezuela</span>
            </li>
            <li>
              <strong>+{SITE.followers}</strong>
              <span>Seguidores en redes sociales</span>
            </li>
          </ul>
        </Reveal>
      </section>

      <section className="talks wrap" aria-labelledby="talks-title">
        <Reveal as="h2" className="display" id="talks-title">
          Temas
        </Reveal>
        <ul>
          {TALKS.map((t) => (
            <Reveal as="li" key={t.title}>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
              <p className="mono">{t.kind}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="mosaic" aria-label="Fotos de charlas y talleres">
        <Photo src={taller} alt="Bryan dicta un taller frente a un salón con participantes" position="50% 60%" />
        <Photo src={charla} alt="Bryan durante una charla en escenario" position="50% 60%" />
        <Photo src={audiencia} alt="Selfie de Bryan con el público de un auditorio" />
        <Photo src={charlaPerfil} alt="Bryan de perfil durante una charla" position="50% 30%" />
        <Photo src={soldOut} alt="Público con una tela que dice Sold Out" position="50% 70%" />
      </section>

      <section className="formats formats--three wrap" aria-labelledby="formats-title">
        <Reveal as="h2" className="display" id="formats-title">
          Formatos
        </Reveal>
        <ul>
          {FORMATS.map((f) => (
            <Reveal as="li" key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="contact" id="contacto">
        <Reveal className="wrap contact__in contact__in--form">
          <div>
            <h2 className="display">Invítame a tu evento</h2>
            <p>Dime fecha, ciudad y público, y te confirmo disponibilidad.</p>
          </div>
          <Booking intro="Hola Bryan, quiero invitarte como speaker." subject="Invitación como speaker" fields={FIELDS} />
        </Reveal>
      </section>
    </App>
  )
}
