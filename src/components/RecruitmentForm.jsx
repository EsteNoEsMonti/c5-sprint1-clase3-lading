const DIVISION_OPTIONS = [
  { value: 'infanteria', label: 'Infantería de asalto' },
  { value: 'pilotos', label: 'Pilotos de caza' },
  { value: 'ingenieria', label: 'Ingeniería imperial' },
]

const labelClass = 'font-mono text-code-sm uppercase text-on-surface-variant'
const fieldClass =
  'w-full border border-secondary bg-background p-sm font-mono text-body-md uppercase text-on-background placeholder:text-outline focus:border-primary focus:outline-none'

function RecruitmentForm({ options = DIVISION_OPTIONS }) {
  // Sin estado todavía: el formulario es no controlado.
  // Solo evitamos que el navegador recargue la página al enviar.
  function handleSubmit(event) {
    event.preventDefault()
  }

  return (
    <section
      id='alistamiento'
      aria-labelledby='alistamiento-title'
      className='mx-auto w-full max-w-3xl px-lg py-xxl md:py-xxxl'
    >
      <h2
        id='alistamiento-title'
        className='mb-xl border-b border-secondary pb-sm font-display text-headline-md uppercase text-primary'
      >
        Protocolo de alistamiento
      </h2>

      <form
        onSubmit={handleSubmit}
        className='flex flex-col gap-lg border border-secondary bg-surface p-lg md:p-xl'
      >
        <div className='flex flex-col gap-xs'>
          <label htmlFor='identificacion' className={labelClass}>
            Identificación ciudadana
          </label>
          <input
            id='identificacion'
            name='identificacion'
            type='text'
            required
            placeholder='Ingresá tu secuencia de ID'
            className={fieldClass}
          />
        </div>

        <div className='flex flex-col gap-xs'>
          <label htmlFor='planeta' className={labelClass}>
            Planeta de origen
          </label>
          <input
            id='planeta'
            name='planeta'
            type='text'
            required
            placeholder='Ingresá la designación del sistema'
            className={fieldClass}
          />
        </div>

        <div className='flex flex-col gap-xs'>
          <label htmlFor='division' className={labelClass}>
            División deseada
          </label>
          <select
            id='division'
            name='division'
            defaultValue='infanteria'
            className={`${fieldClass} cursor-pointer appearance-none`}
          >
            {options.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <button
          type='submit'
          className='mt-md w-full bg-primary px-xl py-md font-display text-headline-sm uppercase text-on-primary transition-colors hover:bg-inverse-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-fixed'
        >
          Enviar solicitud
        </button>
      </form>
    </section>
  )
}

export default RecruitmentForm
