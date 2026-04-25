import { LandingSection } from './LandingSection.jsx'

export function WhyVideoSection() {
  return (
    <LandingSection
      paddedY={false}
      className="bg-white py-12 sm:py-14 lg:py-20"
      contentClassName=""
      aria-labelledby="why-video-heading"
    >
      <div className="flex w-full min-w-0 max-w-full flex-col items-center gap-10 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:items-center lg:gap-8 xl:gap-10">
        <div className="flex w-full min-w-0 max-w-full shrink-0 flex-col items-center lg:min-w-0 lg:items-start">
          <h2
            id="why-video-heading"
            className="m-0 flex w-full min-w-0 max-w-full flex-col items-center font-black uppercase leading-none tracking-tight text-brand-blue lg:items-start"
          >
            <span className="block whitespace-nowrap text-center text-[clamp(2.25rem,7.5vw+1rem,3.75rem)] sm:text-[clamp(2.75rem,6.5vw+1.1rem,4.25rem)] md:text-[clamp(3rem,5.5vw+1.25rem,4.75rem)] lg:text-left lg:text-[clamp(3.25rem,4vw+1.5rem,5rem)]">
              ¿Por qué
            </span>
            <span className="mt-1 inline-flex max-w-full min-w-0 items-center justify-center rounded-lg bg-brand-green px-6 py-0 text-center leading-none text-[clamp(2.35rem,7.5vw+1rem,3.75rem)] font-black tracking-tight text-white sm:mt-1 sm:rounded-xl sm:px-7 sm:py-0 sm:text-[clamp(2.75rem,7vw+1.1rem,4.5rem)] md:rounded-2xl md:px-8 md:py-0 md:text-[clamp(3.15rem,6.2vw+1.15rem,5.25rem)] lg:justify-start lg:rounded-3xl lg:px-9 lg:py-0 lg:text-[clamp(3.5rem,5.25vw+1.25rem,6rem)] xl:rounded-4xl xl:text-[clamp(3.75rem,4.5vw+1.4rem,6.75rem)]">
              FYR LOIS?
            </span>
          </h2>
        </div>

        <div className="w-full min-w-0 max-w-full lg:min-w-0">
          <div
            className="flex aspect-video w-full min-w-0 max-w-full items-center justify-center rounded-2xl bg-neutral-400 shadow-inner sm:rounded-3xl"
            aria-label="Espacio reservado para video en proporción 16:9"
          >
            <span className="select-none text-center text-sm font-semibold uppercase tracking-[0.55em] text-white sm:text-base md:text-lg">
              V&nbsp;I&nbsp;D&nbsp;E&nbsp;O
            </span>
          </div>
        </div>
      </div>
    </LandingSection>
  )
}
