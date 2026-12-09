import { INSTAGRAM_CLINIC } from '../data'
import { Eyebrow, InstagramIcon, Reveal, Stars } from './ui'

export function Reviews() {
  return (
    <section id="avaliacoes" aria-labelledby="avaliacoes-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-white px-6 py-16 text-center shadow-[0_30px_70px_-45px_rgba(47,74,58,0.55)] ring-1 ring-brown/5 sm:px-14">
            <div aria-hidden="true" className="absolute -left-16 -top-16 size-56 rounded-full bg-lilac/10" />
            <div aria-hidden="true" className="absolute -bottom-20 -right-10 size-64 rounded-full bg-sage/25" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 font-display text-[10rem] leading-none text-lilac/10"
            >
              “
            </span>

            <div className="relative">
              <Eyebrow className="justify-center">Avaliações</Eyebrow>
              <h2 id="avaliacoes-title" className="mt-5 font-display text-[2.4rem] font-normal leading-[1.05] text-forest sm:text-[3.4rem]">
                Acolhimento que faz <em className="text-lilac">a diferença.</em>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[1.05rem] leading-relaxed text-charcoal/75">
                A experiência de cada paciente é parte importante da história da RIA.
              </p>

              <div className="mt-10 flex justify-center text-lilac">
                <Stars className="size-7 sm:size-8" />
              </div>

              <a
                href={INSTAGRAM_CLINIC.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-10 inline-flex min-h-12 items-center gap-2.5 rounded-full border border-forest/20 px-6 py-3 text-sm font-semibold text-forest transition-all duration-300 hover:-translate-y-0.5 hover:border-forest hover:bg-forest hover:text-cream"
              >
                <InstagramIcon className="size-5" />
                Acompanhe a RIA no Instagram
                <span className="sr-only"> (abre o Instagram da clínica em nova aba)</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
