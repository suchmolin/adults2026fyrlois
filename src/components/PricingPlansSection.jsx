import { LandingSection } from './LandingSection.jsx'
import { getWhatsAppDefaultCtaHref } from '../lib/whatsappPhone.js'

const greenBuyButtonStyle = {
  backgroundImage: "url('/cuadroverde.png')",
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
  backgroundSize: '100% 100%',
}

const blueBuyButtonStyle = {
  backgroundImage: "url('/whatsapp-pill-bg.png')",
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
  backgroundSize: '100% 100%',
}

const blackFontFamily = {
  fontFamily: "'Arial Black', 'Helvetica Neue', Arial, sans-serif",
}

function PlanCard({
  variant = 'immediate',
  title,
  oldPrice,
  mainPrice,
  discount,
  buttonStyle,
}) {
  const isImmediate = variant === 'immediate'

  return (
    <article className="flex min-w-0 flex-col items-center text-center">
      <div className="relative w-full rounded-[1.75rem] border-[5px] border-brand-green px-4 pb-8 pt-3 sm:px-6 sm:pb-10 sm:pt-4 md:px-8">
        <h3
          className="absolute text-nowrap -top-5 left-10 z-10 inline-block self-start bg-neutral-100 px-3 text-left text-[clamp(1.25rem,2vw+0.7rem,2.25rem)] font-black uppercase leading-none tracking-tight text-brand-blue sm:px-4"
          style={blackFontFamily}
        >
          {title}
        </h3>

        <p className="m-0 mt-2 ml-6 text-left text-[clamp(0.95rem,1vw+0.65rem,1.35rem)] font-black uppercase leading-none tracking-wide text-brand-blue">
          Detalle del curso
        </p>

        <p
          className="m-0 mt-4 text-[clamp(2.2rem,4.2vw+1rem,4rem)] font-black uppercase leading-none tracking-tight text-brand-green"
          style={blackFontFamily}
        >
          1 Módulo
        </p>
        <p className="m-0 text-[clamp(0.95rem,1.65vw+0.35rem,1.65rem)] font-extrabold uppercase leading-none tracking-[0.22em] text-brand-blue">
          (3 meses)
        </p>
        
        <p className="m-0 mt-4 text-[clamp(1rem,1.2vw+0.7rem,1.6rem)] font-extrabold uppercase leading-tight tracking-tight text-brand-blue ">
          ANTES <span className="line-through decoration-2 decoration-neutral-300">{oldPrice}</span>
     
        </p>
        <p
          className={`m-0 mt-2 uppercase leading-tight tracking-tight text-brand-blue ${
            isImmediate
              ? 'text-6xl font-black'
              : 'text-2xl font-black'
          }`}
          style={blackFontFamily}
        >
          {mainPrice}
        </p>
      </div>

      <p
        className="m-0 mt-3 text-[clamp(1.3rem,2.2vw+0.65rem,2.35rem)] font-black uppercase leading-none tracking-tight text-brand-promo-yellow"
        style={blackFontFamily}
      >
        {discount}
      </p>

      <div
        className="mt-4 inline-flex min-w-0 max-w-full px-8 py-2 sm:px-10 sm:py-2.5 md:px-12 md:py-3"
        style={buttonStyle}
      >
        <a
          href={getWhatsAppDefaultCtaHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-link inline-flex min-w-0 items-center justify-center px-4 text-[clamp(1rem,1vw+0.7rem,1.3rem)] font-bold italic leading-none text-white"
        >
          Comprar
        </a>
      </div>
    </article>
  )
}

export function PricingPlansSection() {
  return (
    <LandingSection
      paddedY={false}
      className="bg-neutral-100 py-12 sm:py-14 lg:py-20"
      aria-labelledby="pricing-title"
    >
      <div className="mx-auto flex w-full max-w-[70rem] min-w-0 flex-col items-center gap-6 sm:gap-7 md:gap-8 lg:gap-10">
        <header className="flex min-w-0 flex-col items-center gap-3 text-center">
          <h2
            id="pricing-title"
            className="m-0 pb-2 text-[clamp(1.8rem,3.8vw+0.9rem,3.4rem)] font-[950] uppercase leading-none tracking-tight text-brand-blue"
          >
            ¿Cuánto cuesta? <span className="text-brand-green">Hablemos.</span>
          </h2>

          <p className="m-0 text-[clamp(1.05rem,1.4vw+0.65rem,1.65rem)] font-extrabold uppercase leading-tight tracking-wide text-brand-blue">
            Planes flexibles y opciones de pago que se adaptan a ti
          </p>
          <p className="m-0 text-[clamp(0.9rem,1vw+0.6rem,1.35rem)] font-bold uppercase leading-tight tracking-[0.08em] text-neutral-400">
            Recibe el precio exacto y todas las alternativas por WhatsApp en menos de
            10 minutos, sin compromiso
          </p>
        </header>

        <div className="grid w-full min-w-0 grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-8 xl:gap-10">
          <PlanCard
            variant="immediate"
            title="Pago inmediato"
            oldPrice="$1.280,00"
            mainPrice="$768,00"
            discount="40% de descuento"
            buttonStyle={greenBuyButtonStyle}
          />

          <PlanCard
            variant="financed"
            title="Pago financiado"
            oldPrice="3 cuotas de $320 + inscripción de $320"
            mainPrice={
              <>
                <span
                  className="block text-[2.8rem] font-black"
                  style={blackFontFamily}
                >
                  3 cuotas de $240
                </span>
                <span className="mt-1 block text-[clamp(1rem,1.25vw+0.5rem,1.55rem)] font-extrabold">
                  + inscripción de $240
                </span>
              </>
            }
            discount="25% de descuento"
            buttonStyle={blueBuyButtonStyle}
          />
        </div>
      </div>
    </LandingSection>
  )
}
