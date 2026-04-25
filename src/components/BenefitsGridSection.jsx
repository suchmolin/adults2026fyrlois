import { LandingSection } from './LandingSection.jsx'

const BENEFIT_ITEMS = [
  {
    id: '01',
    title: 'Profesores certificados',
    body:
      'Aprende con docentes nativos y bilingües, altamente calificados y con experiencia comprobada.',
  },
  {
    id: '02',
    title: 'Clases 100% en inglés',
    body:
      'Desde el primer día piensas y hablas en inglés. Sin traducciones, con una inmersión real que acelera tu aprendizaje.',
  },
  {
    id: '03',
    title: 'Horarios flexibles',
    body:
      'Estudia a tu ritmo: mañana, tarde o noche. Modalidad online o presencial, tú decides cómo y cuándo aprender.',
  },
  {
    id: '04',
    title: 'Material didáctico incluido',
    body:
      'Todo lo que necesitas para aprender está incluido. Sin costos ocultos ni sorpresas.',
  },
  {
    id: '05',
    title: '27 años en Caracas',
    body:
      'Somos un instituto con experiencia real formando estudiantes. No somos una app más: somos resultados comprobados.',
  },
]

function benefitBgStyle(num) {
  return {
    backgroundImage: `url('/${num}.png')`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'left center',
    /**
     * PNG 1550×375: `auto 100%` escala por alto y el ancho pintado suele pasar del borde
     * (se ve “cortado” con `overflow-hidden`). `100% auto` ancla al ancho de la tarjeta
     * y muestra la franja completa del asset.
     */
    backgroundSize: '100% auto',
  }
}

/**
 * `w-full` + `max-w-*` para que la tarjeta nunca fuerce el min-content del grid
 * (evita recorte con `overflow-x-hidden` de la landing por debajo de ~1660px).
 */
const benefitCardWidth =
  'mx-auto w-full min-w-0 max-w-[min(100%,20rem)] sm:max-w-[min(100%,23rem)] md:max-w-[min(100%,26.5rem)] lg:max-w-[min(100%,32.5rem)] xl:max-w-[min(100%,46rem)] 2xl:max-w-[min(100%,54rem)]'

/** Item 01: un poco menos de pl; 02–05: ligeramente más. pl crece en cada breakpoint. */
function benefitTextPaddingClass(num) {
  if (num === '01') {
    return 'pl-[clamp(3.5rem,11vw+0.8rem,4.25rem)] sm:pl-20 md:pl-20 lg:pl-24 xl:pl-32 2xl:pl-44'
  }
  return 'pl-[clamp(3.875rem,11.5vw+0.9rem,4.875rem)] sm:pl-22 md:pl-22 lg:pl-28 xl:pl-38 2xl:pl-48'
}

/**
 * Altura mínima sube con el breakpoint (al ancho de tarjeta) para aire al texto y
 * proporción acorde al fondo 1550×375 con `background-size: 100% auto`.
 */
const benefitCardMinH =
  'min-h-[5.5rem] sm:min-h-[6rem] md:min-h-[6.75rem] lg:min-h-[11.5rem] xl:min-h-[12.25rem] 2xl:min-h-[13rem]'

function BenefitCard({ num, title, body }) {
  const padL = benefitTextPaddingClass(num)

  return (
    <article
      className={`relative flex min-w-0 flex-col overflow-hidden rounded-r-[2.5rem] sm:rounded-r-[3rem] ${benefitCardMinH} ${benefitCardWidth}`}
      style={benefitBgStyle(num)}
      aria-labelledby={`benefit-${num}-title`}
    >
      <div
        className={`relative z-10 flex min-h-0 min-w-0 w-full flex-1 flex-col justify-center gap-0.5 break-words pr-2.5 sm:gap-1 sm:py-5 sm:pr-3 md:pr-5 lg:pr-11 xl:pr-16 2xl:pr-24 ${padL}`}
      >
        <h3
          id={`benefit-${num}-title`}
          className="m-0 text-[clamp(0.5rem,0.32rem+0.4vw,0.625rem)] font-extrabold uppercase leading-tight tracking-tight text-brand-green sm:text-[clamp(0.53125rem,0.35rem+0.44vw,0.65625rem)] md:text-[clamp(0.6875rem,0.44rem+0.55vw,0.875rem)] lg:text-[clamp(0.75rem,0.43rem+0.62vw,0.9375rem)] lg:tracking-wide xl:text-[clamp(0.875rem,0.45rem+0.65vw,1.0625rem)] 2xl:text-[clamp(1.0625rem,0.5rem+0.68vw,1.3125rem)]"
        >
          {title}
        </h3>
        <p className="m-0 text-[clamp(0.5rem,0.3rem+0.34vw,0.5625rem)] font-bold uppercase leading-snug tracking-normal text-white sm:text-[clamp(0.53125rem,0.33rem+0.38vw,0.59375rem)] md:text-[clamp(0.6875rem,0.42rem+0.48vw,0.875rem)] lg:text-[clamp(0.6875rem,0.41rem+0.52vw,0.875rem)] lg:tracking-wide xl:text-[clamp(0.8125rem,0.43rem+0.52vw,0.9375rem)] 2xl:text-[clamp(0.9375rem,0.48rem+0.55vw,1.125rem)]">
          {body}
        </p>
      </div>
    </article>
  )
}

export function BenefitsGridSection() {
  const [b1, b2, b3, b4, b5] = BENEFIT_ITEMS

  return (
    <LandingSection
      paddedY={false}
      className="bg-[#ececec] py-12 sm:py-14 lg:py-20"
      contentClassName=""
      aria-labelledby="benefits-section-heading"
    >
      <h2 id="benefits-section-heading" className="sr-only">
        Beneficios del programa
      </h2>

      <div className="grid w-full min-w-0 grid-cols-1 sm:gap-5 md:gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-x-10 lg:gap-y-9 xl:gap-x-12 xl:gap-y-10">
        <div className="flex min-w-0 w-full justify-center lg:col-start-1 lg:row-start-1">
          <BenefitCard num={b1.id} title={b1.title} body={b1.body} /> 
        </div>
        <div className="flex min-w-0 w-full justify-center lg:col-start-2 lg:row-start-1">
          <BenefitCard num={b2.id} title={b2.title} body={b2.body} />
        </div>
        <div className="flex min-w-0 w-full justify-center lg:col-start-1 lg:row-start-2">
          <BenefitCard num={b3.id} title={b3.title} body={b3.body} />
        </div>
        <div className="flex min-w-0 w-full justify-center lg:col-start-2 lg:row-start-2">
          <BenefitCard num={b4.id} title={b4.title} body={b4.body} />
        </div>
        <div className="flex min-w-0 w-full justify-center lg:col-start-1 lg:row-start-3">
          <BenefitCard num={b5.id} title={b5.title} body={b5.body} />
        </div>
        <div className="flex min-w-0 flex-col items-center justify-center gap-0.5 py-4 text-center sm:gap-1 sm:py-6 md:py-7 lg:col-start-2 lg:row-start-3 lg:gap-1 lg:py-10">
          <p className="text-nowrap m-0 text-[clamp(0.9375rem,0.45rem+3.8vw,2.125rem)] font-bold uppercase leading-none tracking-tight text-brand-blue sm:text-[clamp(1rem,0.44rem+4.35vw,2.5rem)] md:text-[clamp(1.0625rem,0.44rem+4vw,2.875rem)] lg:text-[clamp(1.25rem,0.46rem+3.7vw,4.25rem)] xl:text-[clamp(1.5rem,0.48rem+4.05vw,5.25rem)] 2xl:text-[clamp(1.5rem,0.48rem+3vw,5.25rem)]">
            Tu versión bilingüe
          </p>
          <p className="m-0 text-[clamp(1.0625rem,0.44rem+4.85vw,2.5rem)] font-black uppercase leading-none tracking-tight text-brand-promo-orange sm:text-[clamp(1.1875rem,0.42rem+5.4vw,3rem)] md:text-[clamp(1.3125rem,0.43rem+4.9vw,3.5rem)] lg:text-[clamp(1.625rem,0.46rem+4.6vw,5rem)] xl:text-[clamp(2.5rem,0.52rem+5.45vw,6.75rem)] 2xl:text-[clamp(2.625rem,0.52rem+4.15vw,7rem)]">
            ¡Empieza hoy!
          </p>
        </div>
      </div>
    </LandingSection>
  )
}
