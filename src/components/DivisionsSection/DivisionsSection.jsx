import DivisionCard from './DivisionCard'
// TODO: reemplazar por una imagen propia de cada división cuando estén los assets.
import placeholder from '../../assets/hero.png'

const DIVISIONS = [
  {
    id: 'infanteria',
    title: 'Infantería de asalto',
    code: 'TK-421',
    image: placeholder,
    imageAlt: 'Soldado imperial de élite con armadura blanca y negra',
  },
  {
    id: 'pilotos',
    title: 'Pilotos de caza',
    code: 'DS-61-2',
    image: placeholder,
    imageAlt: 'Piloto imperial en la cabina de un caza estelar',
  },
  {
    id: 'ingenieria',
    title: 'Ingeniería imperial',
    code: 'EN-1138',
    image: placeholder,
    imageAlt: 'Bahía de ingeniería con maquinaria imperial de gran escala',
  },
]

function DivisionsSection({ items = DIVISIONS }) {
  return (
    <section
      id='divisiones'
      aria-labelledby='divisiones-title'
      className='mx-auto w-full max-w-7xl border-b border-secondary px-lg py-xxl md:px-xxl md:py-xxxl'
    >
      <h2
        id='divisiones-title'
        className='mb-xl font-display text-headline-md uppercase text-primary'
      >
        Divisiones de carrera
      </h2>

      <ul className='grid grid-cols-1 gap-md md:grid-cols-3'>
        {items.map(({ id, title, code, image, imageAlt }) => (
          <li key={id}>
            <DivisionCard
              title={title}
              code={code}
              image={image}
              imageAlt={imageAlt}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default DivisionsSection
