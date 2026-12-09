import { Check, Clock3, ShieldCheck } from 'lucide-react'
import type { ReactNode } from 'react'
import { IMG } from '../data'
import { Eyebrow, Reveal, WhatsAppButton } from './ui'

type Treatment = {
  title: string
  description: string
  details?: string[]
  media: ReactNode
}

function Photo({ src, alt, position = 'center' }: { src: string; alt: string; position?: string }) {
  return (
    <img
      src={IMG(src)}
      alt={alt}
      loading="lazy"
      style={{ objectPosition: position }}
      className="size-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
    />
  )
}

function GraphicProsthesis() {
  return (
    <div className="relative grid size-full place-items-center overflow-hidden bg-forest" role="img" aria-label="Composição gráfica abstrata em verde e lilás">
      <svg aria-hidden="true" viewBox="0 0 400 300" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice">
        <circle cx="320" cy="40" r="120" fill="#A8C3A0" opacity=".16" />
        <circle cx="70" cy="270" r="90" fill="#8A6BB5" opacity=".28" />
        <path d="M60 170c50-70 230-70 280 0" fill="none" stroke="#A8C3A0" strokeWidth="1.4" opacity=".7" />
        <path d="M90 185c40-48 180-48 220 0" fill="none" stroke="#F7F3EE" strokeWidth="1" opacity=".35" />
        <path d="M120 198c30-26 130-26 160 0" fill="none" stroke="#8A6BB5" strokeWidth="1.4" opacity=".9" />
      </svg>
      <span className="relative grid size-20 place-items-center rounded-full border border-sage/50 bg-forest/60 text-sage backdrop-blur-sm transition-transform duration-700 group-hover:scale-105">
        <ShieldCheck className="size-8" strokeWidth={1.2} aria-hidden="true" />
      </span>
    </div>
  )
}

function GraphicUrgency() {
  return (
    <div className="relative grid size-full place-items-center overflow-hidden bg-[#ece5f3]" role="img" aria-label="Composição gráfica minimalista em lilás e verde">
      <svg aria-hidden="true" viewBox="0 0 400 300" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice">
        <circle cx="200" cy="150" r="118" fill="none" stroke="#8A6BB5" strokeWidth="1" opacity=".35" />
        <circle cx="200" cy="150" r="88" fill="none" stroke="#8A6BB5" strokeWidth="1" opacity=".55" />
        <circle cx="200" cy="150" r="58" fill="#F7F3EE" />
        <path d="M30 260C90 210 120 250 170 230" fill="none" stroke="#A8C3A0" strokeWidth="2" strokeLinecap="round" />
        <circle cx="345" cy="62" r="34" fill="#A8C3A0" opacity=".45" />
      </svg>
      <Clock3 className="relative size-9 text-lilac-deep transition-transform duration-700 group-hover:rotate-12" strokeWidth={1.3} aria-hidden="true" />
    </div>
  )
}

const treatments: Treatment[] = [
  {
    title: 'Ortodontia',
    description: 'Cuidados com o alinhamento dos dentes e a harmonia do sorriso.',
    details: ['Aparelho fixo', 'Aparelho ortopédico', 'Aparelho invisível'],
    media: (
      <Photo
        src="05-ortodontia-card.webp"
        alt="Dra. Rafaela Farias sorrindo e segurando ligaduras coloridas de aparelho ortodôntico"
        position="50% 20%"
      />
    ),
  },
  {
    title: 'Harmonização Orofacial',
    description: 'Procedimentos de harmonização facial com atenção à naturalidade e à individualidade.',
    details: ['Harmonização Orofacial', 'Botox'],
    media: (
      <Photo
        src="06-harmonizacao-card.webp"
        alt="Fotografia em perfil de rosto e lábios, ilustrando o cuidado em harmonização orofacial"
        position="50% 55%"
      />
    ),
  },
  {
    title: 'Odontopediatria',
    description: 'Atendimento odontológico infantil com acolhimento, cuidado e atenção às necessidades de cada criança.',
    media: (
      <Photo
        src="07-odontopediatria-card.webp"
        alt="Dra. Rafaela Farias sentada no chão de um estúdio claro, sorrindo"
        position="50% 18%"
      />
    ),
  },
  {
    title: 'Clareamento Dental',
    description: 'Cuidados voltados à estética do sorriso, respeitando as características individuais.',
    media: (
      <Photo
        src="08-clareamento.webp"
        alt="Dra. Rafaela Farias tomando café em uma caneca da RIA"
        position="50% 44%"
      />
    ),
  },
  {
    title: 'Próteses e Placa de Bruxismo',
    description: 'Alternativas de cuidado para diferentes necessidades odontológicas.',
    media: <GraphicProsthesis />,
  },
  {
    title: 'Atendimentos de Urgência',
    description: 'Atendimento para situações que precisam de atenção odontológica.',
    media: <GraphicUrgency />,
  },
]

const others = [
  'Limpeza profissional completa',
  'Tratamentos restauradores em resina',
  'Extrações simples',
  'Tratamento de periodontite',
  'Odontologia para adultos e idosos',
]

export function Treatments() {
  return (
    <section id="tratamentos" aria-labelledby="tratamentos-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>Tratamentos</Eyebrow>
            <h2 id="tratamentos-title" className="mt-5 font-display text-[2.5rem] font-normal leading-[1.05] text-forest sm:text-6xl">
              Cuidado completo para o <em className="text-lilac">seu sorriso.</em>
            </h2>
          </div>
          <p className="text-[1.05rem] leading-relaxed text-charcoal/75 lg:col-span-5 lg:pb-2">
            Cada pessoa tem necessidades únicas. Conheça os tratamentos oferecidos pela RIA.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {treatments.map((t, i) => (
            <li key={t.title} className="flex">
              <Reveal delay={(i % 3) * 0.08} className="flex w-full">
                <article className="group flex w-full flex-col overflow-hidden rounded-[2rem] bg-white shadow-[0_1px_0_rgba(122,90,58,0.08),0_24px_50px_-36px_rgba(47,74,58,0.5)] ring-1 ring-brown/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_1px_0_rgba(122,90,58,0.08),0_40px_70px_-40px_rgba(47,74,58,0.6)]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-sage/20">
                    {t.media}
                    <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 font-display text-sm font-semibold text-forest backdrop-blur">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-display text-[1.75rem] font-normal leading-tight text-forest">{t.title}</h3>
                    <p className="mt-3 leading-relaxed text-charcoal/75">{t.description}</p>
                    {t.details && (
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {t.details.map((d) => (
                          <li key={d} className="rounded-full bg-sage/25 px-3 py-1 text-xs font-semibold text-forest">
                            {d}
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="mt-auto pt-7">
                      <WhatsAppButton variant="outline" className="w-full !min-h-11 text-sm">
                        Consultar pelo WhatsApp
                      </WhatsAppButton>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          <div className="mt-16 grid gap-8 rounded-[2rem] border border-brown/10 bg-white/60 p-8 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <h3 className="font-display text-3xl text-forest">Também na RIA</h3>
              <p className="mt-2 text-sm text-charcoal/70">Outros cuidados oferecidos pela clínica.</p>
            </div>
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:col-span-8">
              {others.map((o) => (
                <li key={o} className="flex items-start gap-3 text-charcoal/85">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-lilac/15 text-lilac-deep">
                    <Check className="size-3.5" strokeWidth={2.4} aria-hidden="true" />
                  </span>
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
