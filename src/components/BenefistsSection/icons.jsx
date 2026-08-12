/**
 * Íconos geométricos dibujados a mano para no depender de una librería externa.
 * Heredan el color del contenedor via `currentColor`.
 */
const baseProps = {
  className: 'h-xl w-xl',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'square',
  strokeLinejoin: 'miter',
  focusable: 'false',
  'aria-hidden': true,
}

export function ShieldIcon() {
  return (
    <svg {...baseProps}>
      <path d='M12 2.5 4 5.5v5.7c0 4.9 3.3 8.6 8 10.3 4.7-1.7 8-5.4 8-10.3V5.5l-8-3Z' />
      <path d='M12 7.5v9' />
    </svg>
  )
}

export function RocketIcon() {
  return (
    <svg {...baseProps}>
      <path d='M12 2.5c2.8 3.2 4.2 6.6 4.2 10.1L12 19l-4.2-6.4c0-3.5 1.4-6.9 4.2-10.1Z' />
      <path d='M9.5 16.5 7 21.5l5-2 5 2-2.5-5' />
      <path d='M12 9.5v.01' />
    </svg>
  )
}

export function MedalIcon() {
  return (
    <svg {...baseProps}>
      <path d='M8 2.5l2.5 7M16 2.5l-2.5 7' />
      <path d='M12 9.5a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z' />
      <path d='M12 13v5' />
    </svg>
  )
}
