import { LandingSection } from './LandingSection.jsx'

const cardBackgroundStyle = {
  backgroundImage: "url('/1.png')",
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
  backgroundSize: '100% 100%',
}

const TESTIMONIALS = [
  {
    text:
      'Gracias a FYR LOIS logré sentirme más segura al hablar inglés. Mi pronunciación y conocimiento han aumentado.',
    highlight: 'Gracias a sus clases didácticas.',
    name: 'Andrea Pita',
    level: 'Estudiante nivel 4',
    avatar: '/foto3.png',
  },
  {
    text:
      'Pasé de no entender nada a tener conversaciones de trabajo en inglés en 5 meses. Los profesores realmente saben enseñar, no solo memorizar.',
    highlight: '',
    name: 'Carlos Méndez',
    level: 'Subió de A2 a B2',
    avatar: '/foto2.png',
  },
  {
    text:
      'Probé app, otros institutos, todo. FYR LOIS fue lo único que realmente me hizo hablar con confianza.',
    highlight: 'Recomiendo 100%.',
    name: 'María Fernández',
    level: 'Profesional',
    avatar: '/foto1.png',
  },
]

function TestimonialCard({ item }) {
  return (
    <article
      className="mx-auto w-full max-w-[22rem] shrink-0 md:w-[26rem] md:max-w-[26rem] lg:w-full lg:max-w-none"
      style={cardBackgroundStyle}
    >
      <div className="flex w-full flex-col px-[clamp(1.75rem,1.85vw+1.1rem,2.65rem)] pb-[clamp(2.25rem,2.6vw+1.45rem,4.35rem)] pt-[clamp(3rem,3.4vw+1.75rem,5.25rem)]">
        <p
          className="m-0 text-[clamp(0.72rem,0.42vw+0.56rem,1.1rem)] font-normal uppercase leading-[1.25] tracking-tight text-brand-blue"
        >
          {item.text}
        </p>

        {item.highlight ? (
          <p
            className="m-0 mt-[clamp(0.35rem,0.65vw,0.75rem)] text-[clamp(0.72rem,0.42vw+0.56rem,1.1rem)] font-normal uppercase leading-[1.25] tracking-tight text-brand-blue"
          >
            {item.highlight}
          </p>
        ) : null}

        <div className="mt-[clamp(1.35rem,1.65vw,2rem)] flex items-center gap-[clamp(0.55rem,0.7vw,0.95rem)]">
          <img
            src={item.avatar}
            alt={item.name}
            className="h-[clamp(2.5rem,2.8vw+1.4rem,4.2rem)] w-[clamp(2.5rem,2.8vw+1.4rem,4.2rem)] rounded-full object-cover"
            width={72}
            height={72}
            loading="lazy"
            decoding="async"
          />
          <div className="flex min-w-0 flex-col">
            <p
              className="m-0 text-[clamp(0.68rem,0.43vw+0.54rem,0.98rem)] font-medium uppercase leading-none tracking-tight text-brand-blue"
            >
              {item.name}
            </p>
            <p
              className="m-0 mt-1 text-[clamp(0.6rem,0.37vw+0.46rem,0.88rem)] font-normal uppercase leading-none tracking-tight text-brand-blue"
            >
              {item.level}
            </p>
            <p className="m-0 mt-1 text-[clamp(0.76rem,0.44vw+0.58rem,1.06rem)] font-normal leading-none text-[#f9c900]">
              ★★★★★
            </p>
          </div>
        </div>
      </div>
    </article>
  )
}

export function TestimonialsSection() {
  return (
    <LandingSection
      paddedY={false}
      className="bg-white py-12 sm:py-14 lg:py-20"
      aria-label="Testimonios de estudiantes"
    >
      <div className="flex w-full min-w-0 max-w-full flex-col gap-8 sm:gap-10 lg:gap-12">
        <div className="grid w-full min-w-0 max-w-full grid-cols-1 justify-items-center gap-5 lg:grid-cols-3 lg:justify-items-stretch lg:gap-6 xl:gap-8">
          {TESTIMONIALS.map((item) => (
            <TestimonialCard key={item.name} item={item} />
          ))}
        </div>
      </div>
    </LandingSection>
  )
}
