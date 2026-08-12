function BenefitCard({ icon, title, description }) {
  return (
    <article className='flex flex-col gap-md border border-secondary bg-surface p-lg'>
      <span aria-hidden='true' className='text-primary'>
        {icon}
      </span>
      <h3 className='font-display text-headline-sm uppercase text-on-surface'>
        {title}
      </h3>
      <p className='font-mono text-body-md text-on-surface-variant'>
        {description}
      </p>
    </article>
  )
}

export default BenefitCard
