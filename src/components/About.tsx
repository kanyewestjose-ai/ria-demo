import { IMG } from '../data'
import { Eyebrow, Reveal } from './ui'

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="relative py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="relative lg:col-span-5">
          <div className="relative mx-auto max-w-md">
            <div aria-hidden="true" className="absolute -bottom-5 -left-5 h-3/4 w-3/4 rounded-[2.5rem] bg-sage/40" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] rounded-tr-[9rem] shadow-[0_30px_70px_-35px_rgba(47,74,58,0.6)]">
              <img
                src={IMG('03-dra-rafaela-ensaio.webp')}
                alt="Retrato da Dra. Rafaela Farias sorrindo, de camisa branca, em ensaio fotográfico"
                width={1019}
                height={1080}
                loading="lazy"
                className="size-full object-cover object-[64%_center]"
              />
            </div>
            <p className="absolute -right-2 bottom-10 rounded-2xl bg-cream px-5 py-3 font-display text-lg italic text-lilac-deep shadow-[0_16px_40px_-20px_rgba(43,43,43,0.45)] sm:-right-8">
              Dra. Rafaela Farias
            </p>
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <Eyebrow>Sobre a Dra. Rafaela</Eyebrow>
            <h2 id="sobre-title" className="mt-5 font-display text-[2.6rem] font-normal leading-[1.05] text-forest sm:text-6xl">
              Prazer, sou a <em className="text-lilac">Dra. Rafaela.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 space-y-5 text-[1.05rem] leading-relaxed text-charcoal/80">
              <p className="font-display text-2xl leading-snug text-forest">
                Por trás da RIA existe um sonho que ganhou forma e se transformou em um espaço de cuidado e acolhimento.
              </p>
              <p>
                Recém-formada, decidi dar vida a esse projeto e, em janeiro de 2026, realizei um dos meus maiores sonhos: a
                RIA ODONTOLOGIA.
              </p>
              <p>Cada detalhe foi pensado para acolher, cuidar e transformar experiências.</p>
              <p>
                Mais do que um consultório, a RIA representa o desejo de oferecer um atendimento próximo, humanizado e
                atento às necessidades de cada pessoa.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 flex items-center gap-5 rounded-3xl border border-lilac/25 bg-white/60 p-5 sm:p-6">
              <span className="relative grid size-14 shrink-0 place-items-center rounded-full bg-lilac text-cream">
                <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-lilac/30 [animation-duration:3s]" />
                <span className="relative font-display text-lg font-semibold">2026</span>
              </span>
              <p>
                <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-brown">Janeiro de 2026</span>
                <span className="mt-1 block font-display text-2xl text-forest">O início de um sonho.</span>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
