import BenefitCard from './BenefitCard'
import { MedalIcon, RocketIcon, ShieldIcon } from './icons'

const BENEFITS = [
  {
    id: 'seguridad',
    icon: <ShieldIcon />,
    title: 'Seguridad galáctica',
    description:
      'Garantizá la protección de billones de ciudadanos. Hacé cumplir la voluntad del Emperador en los territorios del borde exterior.',
  },
  {
    id: 'tecnologia',
    icon: <RocketIcon />,
    title: 'Tecnología avanzada',
    description:
      'Operá la maquinaria y el armamento más sofisticados jamás desarrollados en la historia de la galaxia.',
  },
  {
    id: 'proposito',
    icon: <MedalIcon />,
    title: 'Propósito supremo',
    description:
      'Encontrá tu lugar dentro de una jerarquía diseñada para traer perfección a un universo imperfecto.',
  },
]

function BenefitsSection({ items = BENEFITS }) {
  return (
    <section
      id='beneficios'
      aria-labelledby='beneficios-title'
      className='mx-auto w-full max-w-7xl border-b border-secondary px-lg py-xxl md:px-xxl md:py-xxxl'
    >
      <h2
        id='beneficios-title'
        className='mb-xl font-display text-headline-md uppercase text-primary'
      >
        Beneficios del servicio
      </h2>

      <ul className='grid grid-cols-1 gap-md md:grid-cols-3'>
        {items.map(({ id, icon, title, description }) => (
          <li key={id}>
            <BenefitCard icon={icon} title={title} description={description} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default BenefitsSection
