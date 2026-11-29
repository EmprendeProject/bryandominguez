import App from '../App.jsx'
import { Micro, Photo, Reveal, SocialIcon } from '../components/ui.jsx'
import { SITE, contactUrl } from '../data/site.js'
import cutPrincipal from '../assets/img/cut-principal.webp'
import cutSonrisa from '../assets/img/cut-sonrisa.webp'
import cutTarima from '../assets/img/cut-tarima.webp'
import retratoSerio from '../assets/img/retrato-serio.webp'
import podcast from '../assets/img/podcast.webp'
import tarimaEcom from '../assets/img/tarima-ecom.webp'
import taller from '../assets/img/taller.webp'
import charlaPerfil from '../assets/img/charla-perfil.webp'
import audiencia from '../assets/img/audiencia.webp'
import soldOut from '../assets/img/sold-out.webp'
import charla from '../assets/img/charla-escenario.webp'

const WORK = [
  {
    title: 'El podcast',
    text: 'Cocreador del podcast #1 de negocios en Venezuela.',
    img: podcast,
    alt: 'Bryan sonríe junto al micrófono en el set de grabación del podcast',
    pos: '60% 70%',
  },
  {
    title: 'ECOM',
    text: 'Creador del evento más grande de negocios digitales de Venezuela.',
    img: tarimaEcom,
    alt: 'Bryan habla con micrófono en la tarima de ECOM',
    pos: '50% 45%',
  },
  {
    title: 'Empresario 23X',
    text: 'Creador de la metodología para emprendedores y empresarios venezolanos.',
    img: taller,
    alt: 'Bryan dicta un taller frente a un salón con participantes',
    pos: '50% 62%',
  },
  {
    title: 'Empresas',
    text: 'Empresario en negocios retail y negocios digitales.',
    img: charlaPerfil,
    alt: 'Bryan de perfil durante una charla',
    pos: '50% 30%',
  },
]

export default function Home() {
  return (
    <App page="home">
      <section className="hero">
        <div className="hero__stack" aria-hidden="true">
          <span>BRYAN</span>
          <span>BRYAN</span>
          <span>BRYAN</span>
        </div>
        <img className="hero__cut" src={cutPrincipal} alt="Retrato de Bryan Domínguez" width="1200" height="1500" fetchPriority="high" />
        <div className="hero__fade" aria-hidden="true" />
        <Micro className="micro--left" lines={['Creador de contenido', 'Negocios en Venezuela', 'Retail y digital']} />
        <Micro className="micro--right" lines={['Podcast', 'ECOM', 'Empresario 23X']} />
        <div className="hero__front">
          <p className="mono hero__kicker">Lic. en Comunicación</p>
          <h1>
            <span className="sr">Bryan </span>Domínguez
          </h1>
          <div className="hero__row mono">
            <p>Creador de contenido y empresario</p>
            <p>+{SITE.followers} seguidores</p>
          </div>
        </div>
      </section>

      <section className="about wrap">
        <Reveal className="about__photo">
          <Photo src={retratoSerio} alt="Retrato de Bryan Domínguez en blanco y negro" position="55% 40%" />
        </Reveal>
        <Reveal className="about__text">
          <h2 className="serif">
            Hablo de negocios en Venezuela <em>porque los hago</em> en Venezuela.
          </h2>
          <p>
            Soy licenciado en comunicación y creador de contenido sobre negocios. También soy empresario: trabajo en
            retail y en negocios digitales, y de ahí sale lo que comparto.
          </p>
          <div className="actions">
            <a className="btn" href="./media-kit.html">
              Ver media kit
            </a>
            <a className="btn btn--ghost" href="./speaker.html">
              Invitarme a tu evento
            </a>
          </div>
        </Reveal>
      </section>

      <section className="work" aria-labelledby="work-title">
        <div className="wrap">
          <Reveal as="h2" className="display" id="work-title">
            Lo que he creado
          </Reveal>
          <ul className="work__list">
            {WORK.map((w) => (
              <Reveal as="li" key={w.title} className="work__item">
                <Photo src={w.img} alt={w.alt} position={w.pos} />
                <div>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="reach">
        <Reveal className="wrap reach__in">
          <p className="reach__num">
            <span>+</span>
            {SITE.followers}
          </p>
          <div className="reach__side">
            <p className="serif">seguidores en mis redes sociales</p>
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
          </div>
        </Reveal>
      </section>

      <section className="strip" aria-label="Fotos de eventos y talleres">
        <Photo src={audiencia} alt="Selfie de Bryan con el público de un auditorio" />
        <Photo src={charla} alt="Bryan durante una charla en escenario" />
        <Photo src={soldOut} alt="Público con una tela que dice Sold Out" />
      </section>

      <section className="doors wrap" aria-label="Formas de trabajar juntos">
        <Reveal as="a" className="door door--kit" href="./media-kit.html">
          <span className="door__bg" aria-hidden="true">
            MEDIA
          </span>
          <img src={cutSonrisa} alt="" loading="lazy" />
          <span className="door__box">
            <strong>Media kit</strong>
            <span className="mono">Para marcas que buscan creador de contenido</span>
          </span>
        </Reveal>
        <Reveal as="a" className="door door--speaker" href="./speaker.html">
          <span className="door__bg" aria-hidden="true">
            SPEAKER
          </span>
          <img src={cutTarima} alt="" loading="lazy" />
          <span className="door__box">
            <strong>Speaker</strong>
            <span className="mono">Para conferencias y talleres</span>
          </span>
        </Reveal>
      </section>

      <section className="contact" id="contacto">
        <Reveal className="wrap contact__in">
          <h2 className="display">Hablemos de negocios</h2>
          <p>Cuéntame qué tienes en mente: una campaña, un evento o un proyecto.</p>
          <a className="btn" href={contactUrl('Hola Bryan, vi tu web y quiero conversar contigo.')} target="_blank" rel="noreferrer">
            Escribirme
          </a>
        </Reveal>
      </section>
    </App>
  )
}
