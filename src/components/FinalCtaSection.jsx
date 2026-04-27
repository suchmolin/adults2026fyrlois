import { getWhatsAppDefaultCtaHref } from '../lib/whatsappPhone.js'

const blueButtonStyle = {
  backgroundImage: "url('/whatsapp-pill-bg.png')",
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
  backgroundSize: '100% 100%',
}

export function FinalCtaSection() {
  return (
    <section className="w-full min-w-0 bg-white" aria-labelledby="final-cta-title">
      <div className="mx-auto w-full min-w-0 max-w-[120rem] px-4 pb-8 pt-6 sm:px-6 sm:pb-10 sm:pt-8 lg:px-10 lg:pb-12 lg:pt-10 xl:px-12">
        <h2
          id="final-cta-title"
          className="m-0 text-center text-[clamp(1.65rem,2.6vw+0.8rem,3.5rem)] font-black uppercase leading-none tracking-tight text-brand-blue"
        >
          ¿Listo para empezar a hablar inglés?
        </h2>
      </div>

      <div className="w-full min-w-0 bg-[#ececec] px-4 py-5 sm:px-6 sm:py-6 lg:px-10 lg:py-8 xl:px-12">
        <div className="mx-auto flex w-full min-w-0 max-w-[72rem] flex-col items-center gap-4 sm:gap-5 lg:gap-6">
          <p className="m-0 text-center text-[clamp(1.15rem,1.35vw+0.72rem,2.2rem)] font-black uppercase leading-tight tracking-tight text-brand-blue">
            Agenda tu clase gratis ahora
            <br />
            respondemos en menos de 10 minutos.
          </p>

        </div>
      </div>
      <div className='flex justify-center py-10'>

          <div
            className="inline-flex min-w-0 max-w-full px-6 py-2 sm:px-9 sm:py-2.5 md:px-12 md:py-3 lg:px-14"
            style={blueButtonStyle}
            >
            <a
              href={getWhatsAppDefaultCtaHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-link inline-flex min-w-0 items-center justify-center gap-2.5 px-2 text-[clamp(1rem,0.9vw+0.72rem,1.6rem)] font-bold italic leading-none tracking-tight text-white transition-[filter,transform] hover:brightness-[1.08] active:scale-[0.99]"
              >
              <img
                src="/ws.png"
                alt=""
                className="h-7 w-7 shrink-0 object-contain sm:h-8 sm:w-8 lg:h-9 lg:w-9"
                width={36}
                height={36}
                aria-hidden
                />
              Empezar mi clase gratis
            </a>
          </div>
                </div>
    </section>
  )
}
