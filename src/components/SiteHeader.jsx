import { getWhatsAppDefaultCtaHref } from '../lib/whatsappPhone.js'
import {
  landingHeaderPad,
  landingMaxWidthInner,
  landingOverflow,
} from '../lib/landingLayout.js'

const whatsappPillStyle = {
  backgroundImage: "url('/whatsapp-pill-bg.png')",
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
  backgroundSize: '100% 100%',
}

export function SiteHeader() {
  return (
    <header
      className={`w-full min-w-0 bg-white ${landingOverflow} ${landingHeaderPad}`}
    >
      <div
        className={`${landingMaxWidthInner} md:px-20 flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5 md:gap-6 lg:gap-7 xl:gap-8 2xl:gap-10`}
      >
        <a href="/" className="inline-flex max-w-full shrink-0 self-center sm:self-auto">
          <img
            src="/logoFyrlois.png"
            alt="Fyrlois"
            className="h-16 w-auto max-w-[min(100%,260px)] object-contain object-center sm:h-20 sm:max-w-[min(100%,300px)] md:h-24 md:max-w-[min(100%,340px)] lg:h-28 lg:max-w-[min(100%,380px)] xl:h-32 xl:max-w-[min(100%,420px)] 2xl:h-36 2xl:max-w-[min(100%,460px)] min-[1800px]:h-[9.5rem] min-[1800px]:max-w-[min(100%,480px)]"
            width={320}
            height={86}
            decoding="async"
          />
        </a>

        <div className="flex justify-center sm:justify-end">
          <div
            className="inline-flex min-w-0 max-w-full shrink-0 px-5 py-2 sm:px-8 sm:py-2.5 md:px-9 md:py-3 lg:px-11 lg:py-4 xl:px-[3.25rem] xl:py-[1.125rem] 2xl:px-[3.75rem] 2xl:py-5 min-[1800px]:px-[4.25rem] min-[1800px]:py-[1.375rem]"
            style={whatsappPillStyle}
          >
            <a
              href={getWhatsAppDefaultCtaHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-link flex min-h-[3rem] min-w-0 max-w-full items-center justify-center gap-2.5 px-1 text-center text-white transition-[filter,transform] hover:brightness-[1.08] active:scale-[0.99] sm:min-h-[3.25rem] sm:gap-3 md:gap-3.5 lg:min-h-[3.5rem] lg:gap-4 xl:min-h-[3.75rem] xl:gap-[1.125rem] 2xl:min-h-16 2xl:gap-5 min-[1800px]:min-h-[4.25rem] min-[1800px]:gap-6"
            >
              <img
                src="/ws.png"
                alt=""
                className="h-10 w-10 shrink-0 object-contain sm:h-11 sm:w-11 md:h-12 md:w-12 lg:h-[3.25rem] lg:w-[3.25rem] xl:h-14 xl:w-14 2xl:h-[4rem] 2xl:w-[4rem] min-[1800px]:h-[4.25rem] min-[1800px]:w-[4.25rem]"
                width={48}
                height={48}
                decoding="async"
                aria-hidden
              />
              <span className="max-w-[min(100%,16rem)] text-[clamp(0.875rem,2.2vw+0.35rem,1.0625rem)] font-bold italic leading-tight tracking-tight sm:max-w-none sm:text-left sm:text-[clamp(0.9375rem,1.1vw+0.65rem,1.125rem)] md:text-[clamp(1rem,1vw+0.7rem,1.1875rem)] lg:text-[clamp(1.0625rem,0.85vw+0.72rem,1.3125rem)] xl:text-[clamp(1.125rem,0.75vw+0.78rem,1.4375rem)] 2xl:text-[clamp(1.1875rem,0.65vw+0.85rem,1.625rem)] min-[1800px]:text-[clamp(1.25rem,0.5vw+0.95rem,1.75rem)]">
                Contáctanos vía WhatsApp
              </span>
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
