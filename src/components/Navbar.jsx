const LINKS = [
  { label: 'Beneficios', href: '#beneficios' },
  { label: 'Divisiones', href: '#divisiones' },
  { label: 'Alistamiento', href: '#alistamiento' },
]

function Navbar({ brand = 'Imperio Galáctico', ctaLabel = 'Alistarse' }) {
  return (
    <header className='fixed inset-x-0 top-0 z-50 border-b border-secondary bg-background'>
      <nav
        aria-label='Navegación principal'
        className='relative mx-auto flex h-xxl w-full max-w-7xl items-center justify-between px-lg'
      >
        <a
          href='#inicio'
          className='font-display text-headline-sm uppercase tracking-tight text-primary md:text-headline-md'
        >
          {brand}
        </a>

        {/* Navegación desktop */}
        <ul className='hidden items-center gap-lg md:flex'>
          {LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className='font-display text-label-caps uppercase text-on-surface-variant transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className='flex items-center gap-sm'>
          {/* Menú mobile: <details> nativo, sin estado */}
          <details className='md:hidden'>
            <summary className='cursor-pointer list-none border-2 border-primary px-sm py-xs font-display text-label-caps uppercase text-primary'>
              Menú
            </summary>
            <ul className='absolute inset-x-0 top-xxl flex flex-col border-b border-secondary bg-surface'>
              {LINKS.map(({ label, href }) => (
                <li key={href} className='border-t border-secondary'>
                  <a
                    href={href}
                    className='block px-lg py-sm font-display text-label-caps uppercase text-on-surface transition-colors hover:bg-primary hover:text-on-primary'
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </details>

          <a
            href='#alistamiento'
            className='bg-primary px-md py-xs font-display text-label-caps font-bold uppercase text-on-primary transition-colors hover:bg-inverse-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-fixed md:px-lg md:py-sm'
          >
            {ctaLabel}
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
