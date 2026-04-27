import { LandingSection } from './LandingSection.jsx'

const blackFontFamily = {
  fontFamily: "'Arial Black', 'Helvetica Neue', Arial, sans-serif",
}

/** Esquina inferior derecha menos redondeada (resto tipo “hoja”). */
const sedeImageFrame =
  'overflow-hidden rounded-tl-[clamp(1.25rem,3.5vw,3rem)] rounded-tr-[clamp(1.25rem,3.5vw,3rem)] rounded-bl-[clamp(1.25rem,3.5vw,3rem)] rounded-br-lg'

function SedeCard({ city, src, alt, title, address }) {
  return (
    <article className="flex w-full max-w-[36rem] min-w-0 flex-col items-center text-center lg:max-w-none lg:flex-1 lg:basis-0">
      <h3
        className="m-0 max-w-full text-center text-balance text-[clamp(1.35rem,1.65vw+0.52rem,2.45rem)] font-black uppercase leading-none tracking-wide text-brand-blue"
        style={blackFontFamily}
      >
        {city}
      </h3>
      <div
        className={`mt-[clamp(0.72rem,0.86vw,1.25rem)] aspect-[509/528] w-full max-w-[27rem] lg:mx-auto lg:aspect-square lg:max-w-[min(100%,11.5rem)] ${sedeImageFrame}`}
      >
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
          width={509}
          height={528}
          loading="lazy"
          decoding="async"
        />
      </div>
      <h4
        className="m-0 mt-[clamp(0.64rem,0.9vw,1.25rem)] max-w-full whitespace-nowrap text-[clamp(0.92rem,1.05vw+0.33rem,1.58rem)] font-black uppercase leading-tight tracking-tight text-[#FFB800]"
        style={blackFontFamily}
      >
        {title}
      </h4>
      <p className="m-0 mt-[clamp(0.5rem,0.72vw,1.05rem)] max-w-[27rem] text-[clamp(0.78rem,0.55vw+0.37rem,1.08rem)] font-bold uppercase leading-snug tracking-tight text-brand-blue lg:max-w-none lg:px-1">
        {address}
      </p>
    </article>
  )
}

export function SedesSection() {
  return (
    <LandingSection
      paddedY={false}
      className="bg-white py-12 sm:py-14 lg:py-20"
      aria-labelledby="sedes-title"
    >
      <div className="flex w-full min-w-0 max-w-full flex-col items-center gap-10 sm:gap-12 lg:gap-14">
        <h2
          id="sedes-title"
          className="m-0 max-w-full text-center text-balance text-[clamp(1.5rem,2.2vw+0.68rem,3.15rem)] font-black uppercase leading-none tracking-tight text-brand-blue"
          style={blackFontFamily}
        >
          Sedes principales
        </h2>

        <div className="w-full min-w-0 max-w-full">
          <div className="mx-auto flex w-full min-w-0 max-w-full flex-col items-center gap-12 md:gap-14 lg:flex-row lg:items-start lg:justify-center lg:gap-[clamp(0.65rem,1.2vw,1.75rem)]">
            <SedeCard
              city="Caracas"
              src="/ccct.png"
              alt="Exterior del centro comercial CCCT en Caracas"
              title="CCCT"
              address="Centro Ciudad Comercial Tamanaco, sector Yarey, planta baja, local PB 005."
            />
            <SedeCard
              city="Caracas"
              src="/ucab.png"
              alt="Campus UCAB Montalbán"
              title="UCAB"
              address="UCAB Montalbán, módulo 1, piso 5, oficina A1-53."
            />
            <SedeCard
              city="Barquisimeto"
              src="/nuevasegovia.png"
              alt="Torre y zona de Nueva Segovia en Barquisimeto"
              title="Nueva Segovia"
              address="Multicentro empresarial Crystal Plaza, torre B, 1er piso, local 1-B."
            />
            <SedeCard
              city="Puerto Ordaz"
              src="/altavista.png"
              alt="Centro comercial Alta Vista en Puerto Ordaz"
              title="Alta Vista"
              address="Centro comercial Naraya, piso 1, local 123."
            />
          </div>
        </div>
      </div>
    </LandingSection>
  )
}
