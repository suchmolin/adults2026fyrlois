import { LandingSection } from './LandingSection.jsx'

const PARTNER_LOGOS = [
  { src: '/civg1.png', alt: 'CIVG — Centro Italo Venezolano de Guayana' },
  { src: '/nestle1.png', alt: 'Nestlé' },
  { src: '/toyota1.png', alt: 'Toyota' },
  { src: '/euro1.png', alt: 'Eurobuilding Hotels' },
  { src: '/rosabela1.png', alt: 'Rosa Bela Hotel & Convention Center' },
]

export function PartnersTrustSection() {
  return (
    <LandingSection
      paddedY={false}
      className="bg-white py-12 sm:py-14 lg:py-20"
      contentClassName="flex flex-col items-center gap-10 sm:gap-12 lg:gap-14"
      aria-labelledby="partners-trust-heading"
    >
      <h2
        id="partners-trust-heading"
        className="max-w-5xl text-balance text-center text-[clamp(0.9375rem,2.5vw+0.5rem,1.125rem)] font-extrabold uppercase leading-snug tracking-[0.2em] text-neutral-400 sm:text-[clamp(1rem,2.2vw+0.52rem,1.25rem)] sm:tracking-[0.22em] md:max-w-none md:whitespace-nowrap md:text-[clamp(0.9375rem,0.95vw+0.58rem,1.2rem)] md:tracking-[0.14em] lg:text-[clamp(1rem,0.85vw+0.62rem,1.3rem)] lg:tracking-[0.16em] xl:text-[clamp(1.0625rem,0.72vw+0.65rem,1.4rem)]"
      >
        Las empresas más grandes confían en nosotros
      </h2>

      <ul className="m-0 flex w-full min-w-0 list-none flex-row flex-wrap items-center justify-center gap-x-10 gap-y-9 p-0 sm:gap-x-12 sm:gap-y-10 md:gap-x-14 md:gap-y-11 lg:gap-x-16 lg:gap-y-12">
        {PARTNER_LOGOS.map(({ src, alt }) => (
          <li key={src} className="flex min-w-0 shrink-0 items-center justify-center">
            <img
              src={src}
              alt={alt}
              className="h-14 w-auto max-h-16 max-w-[min(100%,14rem)] object-contain object-center opacity-80 grayscale sm:h-16 sm:max-h-[4.5rem] sm:max-w-[min(100%,16rem)] md:h-[4.75rem] md:max-h-20 md:max-w-[min(100%,18rem)] lg:h-24 lg:max-h-28 lg:max-w-[min(100%,20rem)] xl:h-28 xl:max-h-32"
              loading="lazy"
              decoding="async"
            />
          </li>
        ))}
      </ul>
    </LandingSection>
  )
}
