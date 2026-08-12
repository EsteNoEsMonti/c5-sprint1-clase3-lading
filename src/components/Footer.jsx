const FOOTER_LINKS = [
  { label: 'Protocolo imperial', href: '#protocolo' },
  { label: 'Directivas de seguridad', href: '#directivas' },
  { label: 'Soberanía de datos', href: '#datos' },
]

function Footer({
  copyright = '© 42 DBY. Comando del Sector Imperial. Todos los derechos reservados.',
  links = FOOTER_LINKS,
}) {
  return (
    <footer className='w-full border-t border-secondary bg-surface'>
      <div className='mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-sm px-lg py-xl md:flex-row'>
        <p className='font-display text-label-caps uppercase text-on-surface'>
          {copyright}
        </p>

        <nav aria-label='Enlaces legales'>
          <ul className='flex flex-col items-center gap-md sm:flex-row'>
            {links.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className='font-mono text-body-sm text-on-surface-variant transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}

export default Footer
