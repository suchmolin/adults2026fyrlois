import { LandingSection } from './LandingSection.jsx'

const blackFontFamily = {
  fontFamily: "'Arial Black', 'Helvetica Neue', Arial, sans-serif",
}

/** Titulares promo + 25% — móvil muy grande; sigue escalando en sm+ */
const headlinePromo =
  'text-[clamp(1.4rem,6.2vw+0.58rem,2.1rem)] sm:text-[clamp(1.55rem,5.2vw+0.65rem,2.35rem)] md:text-[clamp(1.45rem,3.4vw+0.55rem,2.2rem)] lg:text-[clamp(1.45rem,2.6vw+0.65rem,3.1rem)] xl:text-[clamp(1.65rem,2.2vw+0.8rem,4.25rem)] 2xl:text-[clamp(1.85rem,1.9vw+0.95rem,5.25rem)]'

/** Líneas “para los primeros…” */
const bodyPromo =
  'text-[clamp(0.78rem,2.6vw+0.32rem,0.98rem)] sm:text-[clamp(0.85rem,2.2vw+0.38rem,1.12rem)] md:text-[clamp(0.95rem,1.85vw+0.42rem,1.35rem)] lg:text-[clamp(1.08rem,1.5vw+0.5rem,1.85rem)] xl:text-[clamp(1.2rem,1.25vw+0.58rem,2.45rem)] 2xl:text-[clamp(1.3rem,1.05vw+0.68rem,3.1rem)]'

/** Leyenda cupos */
const cuposLegend =
  'text-[clamp(0.58rem,2vw+0.28rem,0.78rem)] sm:text-[clamp(0.62rem,1.65vw+0.32rem,0.88rem)] md:text-[clamp(0.72rem,1.35vw+0.38rem,1.05rem)] lg:text-[clamp(0.85rem,1.1vw+0.45rem,1.45rem)] xl:text-[clamp(0.95rem,0.95vw+0.52rem,1.85rem)] 2xl:text-[clamp(1.05rem,0.85vw+0.58rem,2.35rem)]'

export function PromoCounterSection() {
  return (
    <LandingSection
      paddedY={false}
      className="bg-white py-8 sm:py-10 lg:py-12"
      contentClassName="px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12"
      aria-labelledby="promo-counter-heading"
    >
      <div className="flex w-full min-w-0 max-w-full flex-col items-stretch gap-6 sm:gap-7 md:flex-row md:items-center md:justify-between md:gap-6 lg:gap-10">
        <div className="flex min-w-0 max-w-full flex-col items-start text-left">
          <h2
            id="promo-counter-heading"
            className={`m-0 font-black uppercase leading-[0.95] tracking-tight text-brand-blue ${headlinePromo}`}
            style={blackFontFamily}
          >
            Promo activa
          </h2>

          <p
            className={`m-0 mt-1.5 max-w-full font-black uppercase leading-[0.95] tracking-tight sm:mt-2 ${headlinePromo}`}
            style={blackFontFamily}
          >
            <span className="text-brand-green">25% off</span>
            <span className="text-brand-blue"> para</span>
          </p>

          <p
            className={`m-0 mt-1.5 max-w-full font-semibold uppercase leading-tight tracking-tight text-brand-blue sm:mt-2 ${bodyPromo}`}
          >
            Para los primeros 100
          </p>
          <p
            className={`m-0 mt-0.5 max-w-full font-semibold uppercase leading-tight tracking-tight text-brand-blue ${bodyPromo}`}
          >
            Alumnos inscritos
          </p>
        </div>

        <div className="flex w-full min-w-0 shrink-0 flex-col items-end md:w-auto md:max-w-[min(100%,22rem)] lg:max-w-[min(100%,34rem)] xl:max-w-[min(100%,42rem)] 2xl:max-w-[min(100%,48rem)]">
          <div className="flex w-full max-w-full flex-row items-end justify-end gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6">
            <img
              src="/0002.png"
              alt="Contador: cupos restantes para la promoción"
              className="h-auto w-auto max-h-[9.5rem] max-w-[min(68%,15rem)] shrink object-contain sm:max-h-[11rem] sm:max-w-[min(70%,17rem)] md:max-h-[13rem] md:max-w-[min(72%,20rem)] lg:max-h-[17rem] lg:max-w-[min(100%,26rem)] xl:max-h-[21rem] xl:max-w-[min(100%,32rem)] 2xl:max-h-[25rem] 2xl:max-w-[36rem]"
              width={1154}
              height={686}
              loading="lazy"
              decoding="async"
            />
            <p
              className={`m-0 shrink-0 self-end text-right font-black uppercase leading-[1.1] tracking-tight text-brand-blue ${cuposLegend}`}
              style={blackFontFamily}
            >
              ¡Cupos
              <br />
              disponibles!
            </p>
          </div>
        </div>
      </div>
    </LandingSection>
  )
}
