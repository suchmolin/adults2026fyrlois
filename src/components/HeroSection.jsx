import { getWhatsAppDefaultCtaHref } from '../lib/whatsappPhone.js'
import {
  landingMaxWidthBox,
  landingOverflow,
  landingSectionHx,
} from '../lib/landingLayout.js'

const bluePanelStyle = {
  backgroundImage: "url('/cuadroazul.png')",
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
  backgroundSize: '100% 100%',
}

const greenCtaStyle = {
  backgroundImage: "url('/cuadroverde.png')",
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
  backgroundSize: '100% 100%',
}

/** Sombra legible sobre foto + panel; muy leve en el borde del glifo */
const heroTextShadow =
  '[text-shadow:0_1px_2px_rgba(0,0,0,0.55),0_2px_8px_rgba(0,0,0,0.35)]'

/** Título blanco: móvil grande; escala en sm / md / lg */
const heroTitleWhite =
  'text-[clamp(1.375rem,4.8vw+0.75rem,1.875rem)] sm:text-[clamp(1.5rem,4.2vw+0.65rem,1.95rem)] md:text-[clamp(1.45rem,4.2vw+0.55rem,2.25rem)] lg:text-[clamp(1.65rem,4.8vw+0.65rem,2.875rem)]'

/** “en 6 meses”: móvil muy destacado */
const heroSixMonthsSize =
  'text-[clamp(1.875rem,8.5vw+0.55rem,2.75rem)] sm:text-[clamp(2rem,7.5vw+0.7rem,2.85rem)] md:text-[clamp(2.1rem,6.8vw+0.85rem,3.35rem)] lg:text-[clamp(2.5rem,7.2vw+1rem,4.125rem)]'

const heroSixMonthsFx =
  '[-webkit-text-stroke:0.02em_rgba(0,26,58,0.22)] sm:[-webkit-text-stroke:0.035em_rgba(0,26,58,0.28)] [text-shadow:0_1px_2px_rgba(0,0,0,0.5),0_2px_6px_rgba(0,0,0,0.3)] sm:[text-shadow:0_1px_2px_rgba(0,0,0,0.55),0_2px_8px_rgba(0,0,0,0.35),0_3px_14px_rgba(0,0,0,0.28),0.02em_0_0_currentColor,-0.02em_0_0_currentColor,0_0.02em_0_currentColor,0_-0.02em_0_currentColor]'

/** Bloque promos (GRATIS / +25%) */
const heroPromoText =
  'text-[clamp(1.125rem,3.6vw+0.58rem,1.45rem)] sm:text-[clamp(1.1875rem,3.25vw+0.52rem,1.5rem)] md:text-[clamp(1.125rem,3.2vw+0.55rem,1.55rem)] lg:text-[clamp(1.2rem,3.5vw+0.6rem,1.875rem)]'

/** Ubicación (amarillo / blanco) — permite partir palabras largas */
const heroLocationText =
  'text-[clamp(1.0625rem,3.25vw+0.55rem,1.35rem)] sm:text-[clamp(1.125rem,3.05vw+0.52rem,1.45rem)] md:text-[clamp(1.0625rem,2.9vw+0.5rem,1.45rem)] lg:text-[clamp(1.125rem,3.1vw+0.55rem,1.75rem)]'

export function HeroSection() {
  return (
    <section
      className={`relative w-full min-w-0 ${landingOverflow}`}
      aria-labelledby="adults-hero-heading"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/fotochico.png')" }}
        aria-hidden
      />

      <div
        className={`relative z-10 flex min-h-[min(88dvh,640px)] flex-col justify-center py-14 sm:min-h-[min(84dvh,700px)] sm:py-16 md:py-[4.5rem] lg:min-h-[min(80dvh,760px)] lg:py-20 xl:min-h-[min(78dvh,820px)] ${landingMaxWidthBox} ${landingSectionHx}`}
      >
        <div className="flex w-full max-w-full min-w-0 justify-center lg:justify-start">
          <div
            className="inline-flex w-full min-w-0 max-w-full shrink-0 overflow-hidden rounded-xl px-4 py-10 sm:max-w-[min(100%,24rem)] sm:rounded-2xl sm:px-5 sm:py-14 md:max-w-[min(100%,27rem)] md:px-7 md:py-16 lg:max-w-[min(100%,30rem)] lg:px-9 lg:py-20 xl:max-w-[min(100%,32rem)] xl:py-24"
            style={bluePanelStyle}
          >
            <div
              className={`flex w-full min-w-0 max-w-full flex-col gap-3.5 break-words [overflow-wrap:anywhere] text-pretty sm:gap-4 md:gap-5 ${heroTextShadow}`}
            >
              <h2
                id="adults-hero-heading"
                className="m-0 min-w-0 max-w-full font-bold uppercase leading-none tracking-tight text-white"
              >
                <span className={`block leading-none ${heroTitleWhite}`}>
                  Habla inglés
                </span>
                <span className={`mt-0 block leading-none ${heroTitleWhite}`}>
                  con confianza
                </span>
                <span
                  className={`mt-1.5 block font-black uppercase leading-[0.95] text-brand-green [paint-order:stroke_fill] sm:mt-2 ${heroSixMonthsSize} ${heroSixMonthsFx}`}
                >
                  en 6 meses
                </span>
              </h2>

              <div className="flex min-w-0 max-w-full flex-col gap-2 sm:gap-2.5">
                <p
                  className={`m-0 min-w-0 max-w-full text-left leading-[1.18] ${heroPromoText}`}
                >
                  <span className="font-bold text-brand-promo-orange">
                    ¡Clases de prueba GRATIS! <span className='text-brand-green'>+</span>
                  </span>{' '}
                  <span className="font-normal text-white">
                    Aprovecha un 25% OFF por lo que queda de abril.
                  </span>
                </p>

                <hr
                  className="m-0 w-full min-w-0 border-0 border-t-2 border-brand-green opacity-95"
                  aria-hidden
                />

                <div className="flex min-w-0 max-w-full flex-col gap-1 sm:gap-px">
                  <p
                    className={`m-0 min-w-0 max-w-full text-left font-bold leading-[1.15] text-brand-promo-orange ${heroLocationText}`}
                  >
                    Clases online o presenciales
                  </p>
                  <p
                    className={`m-0 min-w-0 max-w-full text-left font-normal leading-[1.15] text-white ${heroLocationText}`}
                  >
                    en Caracas con profesores certificados.
                  </p>
                </div>

                <div className="flex min-w-0 max-w-full justify-center pt-1 sm:pt-2">
                  <div
                    className="inline-flex max-w-full min-w-0 shrink-0 px-4 py-3 sm:px-8 sm:py-4 md:px-10 md:py-5 lg:px-12 lg:py-6"
                    style={greenCtaStyle}
                  >
                    <a
                      href={getWhatsAppDefaultCtaHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`whatsapp-link inline-flex min-w-0 max-w-full items-center justify-center px-1 text-center text-[clamp(1.0625rem,3.4vw+0.58rem,1.35rem)] font-bold italic leading-snug tracking-tight text-white max-[380px]:whitespace-normal max-[380px]:text-balance sm:text-[clamp(1.0625rem,2.65vw+0.55rem,1.3rem)] sm:leading-tight sm:whitespace-nowrap ${heroTextShadow}`}
                    >
                      ¡Reservar mi clase gratis!
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
