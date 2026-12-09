import { ClipboardList, MessageCircleHeart, Stethoscope } from 'lucide-react'
import { Eyebrow, Reveal, WhatsAppButton } from './ui'

const steps = [
  {
    n: '01',
    title: 'Converse conosco',
    text: 'Entre em contato pelo WhatsApp e conte o que você procura.',
    Icon: MessageCircleHeart,
  },
  {
    n: '02',
    title: 'Avaliação',
    text: 'Conheça suas necessidades e receba uma avaliação odontológica.',
    Icon: Stethoscope,
  },
  {
    n: '03',
    title: 'Plano de tratamento',
    text: 'Converse sobre as possibilidades de cuidado indicadas para você.',
    Icon: ClipboardList,
  },
]

export function AppointmentSteps() {
  return (
    <section id="atendimento" aria-labelledby="atendimento-title" className="relative overflow-hidden bg-sage/25 py-24 md:py-32">
      <div aria-hidden="true" className="grain absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">Como funciona o atendimento</Eyebrow>
          <h2 id="atendimento-title" className="mt-5 font-display text-[2.5rem] font-normal leading-[1.05] text-forest sm:text-6xl">
            Seu cuidado começa com <em className="text-lilac">uma conversa.</em>
          </h2>
        </Reveal>

        <ol className="relative mt-16 grid gap-6 md:grid-cols-3 md:gap-8">
          <span
            aria-hidden="true"
            className="absolute left-[16%] right-[16%] top-[3.25rem] hidden border-t border-dashed border-forest/30 md:block"
          />
          {steps.map(({ n, title, text, Icon }, i) => (
            <li key={n}>
              <Reveal delay={i * 0.12} className="h-full">
                <div className="relative h-full rounded-[2rem] bg-cream/90 p-8 text-center shadow-[0_24px_50px_-38px_rgba(47,74,58,0.6)] transition-transform duration-500 hover:-translate-y-1">
                  <span className="relative mx-auto grid size-[4.5rem] place-items-center rounded-full bg-forest text-cream ring-8 ring-sage/40">
                    <Icon className="size-7" strokeWidth={1.4} aria-hidden="true" />
                  </span>
                  <p className="mt-6 font-display text-sm font-semibold tracking-[0.3em] text-lilac-deep">{n}</p>
                  <h3 className="mt-2 font-display text-[1.75rem] text-forest">{title}</h3>
                  <p className="mx-auto mt-3 max-w-xs leading-relaxed text-charcoal/75">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="mt-14 text-center">
          <WhatsAppButton className="sm:px-9">Quero conversar com a RIA</WhatsAppButton>
        </Reveal>
      </div>
    </section>
  )
}
