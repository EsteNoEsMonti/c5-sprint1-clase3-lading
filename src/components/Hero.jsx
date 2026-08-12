import heroImg from '../assets/hero.png'

function Hero({
  title = 'Orden. Paz. Unidad.',
  subtitle = 'La galaxia está en caos. Llevá la estabilidad a las estrellas.',
  ctaLabel = 'Alistate hoy',
  imageSrc = heroImg,
}) {
  return (
    <section
      aria-labelledby='hero-title'
      className='relative flex min-h-screen w-full max-w-7xl flex-col items-start justify-center border-b border-secondary px-lg py-xxl md:px-xxl mx-auto'
    >
      {/* Imagen de fondo decorativa */}
      <div aria-hidden='true' className='absolute inset-0 z-0'>
        <img
          src={imageSrc}
          alt=''
          className='h-full w-full object-cover opacity-30 grayscale contrast-150'
        />
        <div className='absolute inset-0 bg-linear-to-r from-background to-transparent' />
      </div>

      <div className='relative z-10 w-full md:w-2/3'>
        <h1
          id='hero-title'
          className='mb-lg font-display text-headline-lg uppercase text-primary sm:text-display-lg'
        >
          {title}
        </h1>

        <p className='mb-xl max-w-2xl font-mono text-body-md text-on-background md:text-body-lg'>
          {subtitle}
        </p>

        <button
          type='button'
          className='w-full border-2 border-primary bg-primary px-xl py-md font-display text-label-caps font-bold uppercase text-on-primary transition-colors hover:border-inverse-primary hover:bg-inverse-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-fixed sm:w-auto'
        >
          {ctaLabel}
        </button>
      </div>
    </section>
  )
}

export default Hero
