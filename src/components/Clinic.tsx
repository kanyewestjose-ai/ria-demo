import { MapPin } from 'lucide-react'
import { ADDRESS_LINE_1, ADDRESS_LINE_2, IMG, MAPS_URL } from '../data'
import { Eyebrow, Reveal, WhatsAppButton } from './ui'

export function Clinic() {
  return (
    <section id="consultorio" aria-labelledby="consultorio-title" className="relative overflow-hidden bg-white/55 py-24 md:py-32">
      <div aria-hidden="true" className="absolute -right-32 top-1/3 size-[28rem] rounded-full bg-lilac/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow>O consultório</Eyebrow>
            <h2 id="consultorio-title" className="mt-5 font-display text-[2.5rem] font-normal leading-[1.05] text-forest sm:text-[3.4rem]">
              O consultório onde você se sente <em className="text-lilac">em casa.</em>
            </h2>
            <p className="mt-7 max-w-md text-[1.05rem] leading-relaxed text-charcoal/80">
              Um ambiente pensado nos detalhes para que sua experiência seja leve, confortável e acolhedora.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <blockquote className="mt-10 border-l-2 border-sage pl-6 font-display text-3xl italic leading-snug text-brown">
              Aqui você se sente em casa.
            </blockquote>
          </Reveal>

          <Reveal delay={0.2}>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 flex items-start gap-4 rounded-3xl bg-cream p-5 transition-colors hover:bg-sage/20"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-forest text-cream transition-transform duration-300 group-hover:-translate-y-0.5">
                <MapPin className="size-5" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <span className="text-sm leading-relaxed text-charcoal/85">
                <span className="block font-semibold text-forest">{ADDRESS_LINE_1}</span>
                {ADDRESS_LINE_2}
                <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.18em] text-lilac-deep">
                  Ver no mapa <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (abre o Google Maps em nova aba)</span>
                </span>
              </span>
            </a>
            <WhatsAppButton variant="outline" className="mt-6">
              Agendar uma visita
            </WhatsAppButton>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7" delay={0.1}>
          <figure className="relative mx-auto max-w-2xl lg:mr-0">
            <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[3rem] border border-sage/60 sm:-inset-5"
            />
            <div className="relative overflow-hidden rounded-[2.5rem] shadow-[0_40px_80px_-40px_rgba(47,74,58,0.6)]">
              <img
                src={IMG('04-consultorio-recepcao.webp')}
                alt="Recepção da RIA: banco verde com almofadas, quadro de uma árvore em tons de roxo e o logo RIA na parede, com o texto “O consultório onde você se sente em casa”"
                width={1042}
                height={1080}
                loading="lazy"
                className="h-auto w-full"
              />
            </div>
            </div>
            <figcaption className="mt-9 text-center text-xs font-medium uppercase tracking-[0.22em] text-brown/80">
              Recepção da RIA · Passo da Areia, Porto Alegre
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
