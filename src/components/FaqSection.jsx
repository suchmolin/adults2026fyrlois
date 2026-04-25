import { LandingSection } from './LandingSection.jsx'

const blackFontFamily = {
  fontFamily: "'Arial Black', 'Helvetica Neue', Arial, sans-serif",
}

const FAQ_ITEMS = [
  {
    question: '¿Cuánto cuesta?',
    answer:
      'Contamos con planes flexibles y opciones de pago adaptadas a ti. Escríbenos por WhatsApp y en menos de 10 minutos recibirás toda la información clara, sin compromiso.',
    accent: 'green',
  },
  {
    question: '¿Cómo son las clases (online vs presencial)?',
    answer:
      'Elige entre modalidad online en vivo o presencial en Caracas, con grupos pequeños y atención personalizada.',
    accent: 'blue',
  },
  {
    question: '¿Qué pasa si no puedo asistir a una clase?',
    answer:
      'Puedes recuperarla cumpliendo con nuestras políticas de reprogramación y disponibilidad.',
    accent: 'green',
  },
  {
    question: '¿En cuánto tiempo voy a ver resultados?',
    answer:
      'La mayoría de nuestros estudiantes nota avances reales en solo 3 meses. En aproximadamente 6 meses, ya podrás dominar tu nivel con mayor seguridad.',
    accent: 'blue',
  },
]

function FaqItem({ question, answer, accent }) {
  const accentColor = accent === 'green' ? 'bg-brand-green' : 'bg-brand-blue'

  return (
    <article
      className={`mx-auto flex h-[6rem] w-[20rem] items-center rounded-[1.2rem] sm:h-[5.3rem] sm:w-[31rem] md:h-[5.7rem] md:w-[44rem] lg:h-[6.2rem] lg:w-[58rem] xl:h-[6.5rem] xl:w-[66rem] ${accentColor}`}
    >
      <div className="mx-auto flex h-full w-[18.8rem] items-center rounded-[1.2rem] bg-[#ececec] px-4 py-2 sm:w-[29.5rem] sm:px-6 sm:py-1 md:w-[42.2rem] md:px-8 md:py-0 lg:w-[56.1rem] lg:px-10 xl:w-[64rem]">
        <div className="flex min-w-0 flex-col items-start">
          <h3
            className="m-0 text-left text-[clamp(0.78rem,0.65vw+0.56rem,1.55rem)] font-black uppercase leading-tight tracking-tight text-brand-blue"
            style={blackFontFamily}
          >
            {question}
          </h3>
          <p className="m-0 mt-1 text-left text-[clamp(0.56rem,0.38vw+0.46rem,1.02rem)] font-bold uppercase leading-tight tracking-tight text-brand-blue">
            {answer}
          </p>
        </div>
      </div>
    </article>
  )
}

export function FaqSection() {
  return (
    <LandingSection
      paddedY={false}
      className="bg-white py-12 sm:py-14 lg:py-20"
      aria-labelledby="faq-title"
    >
      <div className="mx-auto flex w-full min-w-0 max-w-[75rem] flex-col items-center gap-5 sm:gap-6 md:gap-7 lg:gap-8">
        <h2
          id="faq-title"
          className="m-0 text-center text-[clamp(1.5rem,2.5vw+0.7rem,3.8rem)] font-black uppercase leading-none tracking-tight text-brand-blue"
          style={blackFontFamily}
        >
          Preguntas <span className="text-brand-green">frecuentes</span>
        </h2>

        <div className="flex w-full min-w-0 flex-col gap-4 sm:gap-5 md:gap-6 lg:gap-7">
          {FAQ_ITEMS.map((item) => (
            <FaqItem
              key={item.question}
              question={item.question}
              answer={item.answer}
              accent={item.accent}
            />
          ))}
        </div>
      </div>
    </LandingSection>
  )
}
