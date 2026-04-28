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

/** Sombra legible sobre foto + panel */
const heroTextShadow =
  '[text-shadow:0_1px_2px_rgba(0,0,0,0.55),0_2px_8px_rgba(0,0,0,0.35)]'

const heroLineOrange =
  'text-[clamp(1.55rem,5vw+0.68rem,2.25rem)] sm:text-[clamp(1.7rem,4.35vw+0.62rem,2.5rem)] md:text-[clamp(1.85rem,3.75vw+0.58rem,2.75rem)]'

const heroLineWhiteHead =
  'text-[clamp(1.2rem,3.65vw+0.55rem,1.75rem)] sm:text-[clamp(1.28rem,3.2vw+0.5rem,1.95rem)] md:text-[clamp(1.35rem,2.75vw+0.48rem,2.2rem)] lg:text-[clamp(1.45rem,2.4vw+0.55rem,2.45rem)]'

const heroBodyMid =
  'text-[clamp(1.08rem,3.15vw+0.52rem,1.55rem)] sm:text-[clamp(1.14rem,2.65vw+0.52rem,1.68rem)] md:text-[clamp(1.2rem,2.2vw+0.5rem,1.82rem)]'

const heroMethodLine =
  'text-[clamp(1.02rem,2.9vw+0.48rem,1.48rem)] sm:text-[clamp(1.08rem,2.4vw+0.48rem,1.58rem)] md:text-[clamp(1.12rem,2vw+0.46rem,1.68rem)]'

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
        className={`relative z-10 flex min-h-[min(70dvh,480px)] flex-col justify-center py-8 sm:min-h-[min(84dvh,700px)] sm:py-16 md:min-h-[min(82dvh,720px)] md:py-[4.5rem] lg:min-h-[min(80dvh,760px)] lg:py-20 xl:min-h-[min(78dvh,820px)] ${landingMaxWidthBox} ${landingSectionHx}`}
      >
        <div className="flex w-full max-w-full min-w-0 justify-center lg:justify-start">
          <div
            className="inline-flex w-full min-w-0 max-w-full shrink-0 overflow-hidden rounded-xl px-10 py-8 sm:max-w-[min(100%,26rem)] sm:rounded-2xl sm:px-8 sm:py-14 md:max-w-[min(100%,28rem)] md:px-10 md:py-16 lg:max-w-[min(100%,30rem)] lg:px-12 lg:py-20 xl:max-w-[min(100%,32rem)] xl:px-14 xl:py-24"
            style={bluePanelStyle}
          >
            <div
              className={`flex w-full min-w-0 max-w-full flex-col gap-3 break-words [overflow-wrap:anywhere] text-pretty sm:gap-4 md:gap-5 ${heroTextShadow}`}
            >
              <h2
                id="adults-hero-heading"
                className="m-0 min-w-0 max-w-full font-bold uppercase leading-[1.08] tracking-tight"
              >
                <span
                  className={`block text-brand-promo-orange ${heroLineOrange}`}
                >
                  Empieza ahora
                </span>
                <span
                  className={`mt-1.5 block text-white sm:mt-2 ${heroLineWhiteHead}`}
                >
                  Y lleva tu inglés al siguiente nivel en 3 meses
                </span>
              </h2>

              <div className="flex min-w-0 max-w-full flex-col gap-0">
                <p
                  className={`m-0 min-w-0 max-w-full text-left font-semibold leading-[1.15] text-white ${heroBodyMid}`}
                >
                  Aprende con clases en vivo
                </p>
                <p
                  className={`m-0 min-w-0 max-w-full text-left font-semibold leading-[1.15] text-brand-green ${heroBodyMid}`}
                >
                  y guía de profesores reales
                </p>

                <hr
                  className="m-0 mt-2 w-full min-w-0 border-0 border-t-2 border-brand-promo-orange opacity-95"
                  aria-hidden
                />

                <div className="mt-2 flex min-w-0 max-w-full flex-col gap-0 leading-[1.12]">
                  <p
                    className={`m-0 min-w-0 max-w-full text-left font-bold leading-[1.12] text-white ${heroMethodLine}`}
                  >
                    Método Fyr Lois con
                  </p>
                  <p
                    className={`m-0 min-w-0 max-w-full text-left font-bold leading-[1.12] text-white ${heroMethodLine}`}
                  >
                    27 años de experiencia
                  </p>
                </div>

                <div className="flex min-w-0 max-w-full justify-center pt-2 sm:pt-3">
                  <div
                    className="inline-flex max-w-full min-w-0 shrink-0 px-4 py-3 sm:px-8 sm:py-4 md:px-10 md:py-5 lg:px-12 lg:py-6"
                    style={greenCtaStyle}
                  >
                    <a
                      href={getWhatsAppDefaultCtaHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`whatsapp-link inline-flex min-w-0 max-w-full items-center justify-center px-1 text-center text-[clamp(0.95rem,2.9vw+0.5rem,1.25rem)] font-bold italic leading-snug tracking-tight text-white max-[380px]:whitespace-normal max-[380px]:text-balance sm:text-[clamp(1rem,2.4vw+0.48rem,1.2rem)] sm:leading-tight sm:whitespace-nowrap ${heroTextShadow}`}
                    >
                      Agenda tu nivelación GRATIS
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
