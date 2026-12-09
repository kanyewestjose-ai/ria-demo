import { Reveal, WhatsAppButton } from './ui'

export function FinalCTA() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-forest py-24 text-cream md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-24 size-80 rounded-full border border-lilac/40" />
        <div className="absolute -left-10 -top-10 size-80 rounded-full border border-sage/20" />
        <div className="absolute -bottom-32 -right-20 size-[26rem] rounded-full bg-lilac/25 blur-3xl" />
        <svg viewBox="0 0 400 60" className="absolute bottom-10 left-1/2 w-[28rem] -translate-x-1/2 text-lilac/50" fill="none">
          <path d="M10 10c90 50 290 50 380 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      <Reveal className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-sage">RIA Odontologia Integrada</p>
        <h2 id="cta-title" className="mt-6 font-display text-[2.8rem] font-normal leading-[1.02] sm:text-7xl">
          Seu sorriso merece <em className="text-[#c9b5e6]">cuidado.</em>
        </h2>
        <p className="mx-auto mt-7 max-w-md text-lg leading-relaxed text-cream/80">
          Será um prazer receber você na RIA. Vamos conversar?
        </p>
        <WhatsAppButton variant="light" className="mt-10 sm:px-9">
          Fale conosco pelo WhatsApp
        </WhatsAppButton>
      </Reveal>
    </section>
  )
}
