// Datos del taller. Lo que dejes vacío ('') no se muestra en la página.
export const TALLER = {
  dia: '16',
  mes: 'Ene',
  fecha: '16 de enero de 2027',
  iso: '2027-01-16',
  fechaTentativa: true,
  ciudad: 'Maracay',
  precio: '$27',
  cupos: 12, // cintillo de arriba: bájalo a medida que vendas; con 0 no se muestra
  hora: '', // ej. '9:00 a. m. a 4:00 p. m.'
  lugar: '', // ej. 'Hotel Pipo, salón 2'
}

export const PARA_TI = [
  'Tienes un negocio y quieres una página web que venda, sin depender de terceros.',
  'Tienes una idea de aplicación y no sabes por dónde empezar.',
  'Quieres ofrecer páginas y aplicaciones como servicio.',
  'Creas contenido o trabajas en marketing y quieres construir lo que promocionas.',
  'Quieres aprender en 2027 una habilidad que el mercado está pidiendo.',
]

// Lo que se lleva el asistente. Confirma cada punto antes de vender: es una promesa al comprador.
export const ENTREGA = [
  { icon: 'web', title: 'Tu página web', text: 'La diseñas y la montas durante el taller.' },
  { icon: 'app', title: 'Tu aplicación', text: 'Conviertes una idea en una primera versión que funciona.' },
  { icon: 'ruta', title: 'El paso a paso', text: 'El orden completo, de la idea al proyecto terminado.' },
  { icon: 'tools', title: 'Las herramientas', text: 'Cuáles usar, para qué sirven y cómo combinarlas.' },
  { icon: 'mano', title: 'Práctica en vivo', text: 'Construyes mientras aprendes, no solo tomas apuntes.' },
  { icon: 'chat', title: 'Tus dudas resueltas', text: 'Espacio de preguntas sobre tu propio proyecto.' },
]

// Los videos se leen solos de src/assets/videos. "01 Ana Pérez - Dueña de tienda.mp4" → nombre y rol.
const files = import.meta.glob('../assets/videos/*.{mp4,webm,MP4,WEBM}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export const VIDEOS = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b, 'es', { numeric: true }))
  .map(([path, src]) => {
    const base = path.split('/').pop().replace(/\.\w+$/, '').replace(/^\d+[\s._-]*/, '').normalize('NFC')
    const [name, ...role] = base.split(' - ')
    return { src, name, role: role.join(' - ') }
  })
