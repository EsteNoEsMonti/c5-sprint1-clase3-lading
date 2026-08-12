function DivisionCard({ title, code, image, imageAlt }) {
  return (
    <article className='group flex h-96 flex-col border border-secondary bg-surface transition-colors hover:border-primary'>
      <div className='h-1/2 overflow-hidden'>
        <img
          src={image}
          alt={imageAlt}
          className='h-full w-full object-cover grayscale transition-all duration-300 group-hover:grayscale-0'
        />
      </div>

      <div className='flex flex-grow flex-col justify-between border-t border-secondary p-lg'>
        <h3 className='font-display text-headline-sm uppercase text-on-surface transition-colors group-hover:text-primary'>
          {title}
        </h3>
        <p className='mt-auto self-start bg-secondary px-xs py-1 font-mono text-code-sm uppercase text-on-secondary'>
          Legajo: {code}
        </p>
      </div>
    </article>
  )
}

export default DivisionCard
