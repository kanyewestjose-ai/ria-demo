import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Plus } from 'lucide-react'
import { useId, useState } from 'react'
import { Eyebrow, Reveal, WhatsAppButton } from './ui'

const faqs = [
  {
    q: 'Quais tipos de aparelho ortodôntico a RIA oferece?',
    a: 'A clínica oferece aparelho fixo, ortopédico e invisível. A indicação depende da avaliação de cada caso.',
  },
  {
    q: 'Como funciona o clareamento dental?',
    a: 'O clareamento deve ser avaliado e orientado por um profissional, considerando as características e necessidades de cada paciente.',
  },
  {
    q: 'A RIA realiza harmonização facial?',
    a: 'Sim. Entre os serviços oferecidos estão Harmonização Orofacial e Botox.',
  },
  {
    q: 'A clínica atende crianças?',
    a: 'Sim. A RIA oferece atendimento odontológico infantil, além de atendimento para adultos e idosos.',
  },
  {
    q: 'Como posso agendar uma consulta?',
    a: 'Entre em contato pelo WhatsApp da clínica para conversar sobre o atendimento.',
  },
  {
    q: 'Onde fica a RIA Odontologia Integrada?',
    a: 'Rua Itapeva, 90, Sala 301, Passo da Areia, Porto Alegre — RS.',
  },
]

function Item({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId()
  const reduce = useReducedMotion()
  return (
    <li className="border-b border-brown/15">
      <h3>
        <button
          type="button"
          id={`${id}-btn`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="group flex w-full items-center justify-between gap-6 py-6 text-left"
        >
          <span className={`font-display text-xl leading-snug transition-colors sm:text-2xl ${open ? 'text-lilac-deep' : 'text-forest group-hover:text-lilac-deep'}`}>
            {q}
          </span>
          <span
            className={`grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
              open ? 'rotate-45 border-lilac bg-lilac text-white' : 'border-brown/25 text-forest group-hover:border-lilac'
            }`}
          >
            <Plus className="size-4" aria-hidden="true" />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-btn`}
            initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={reduce ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-7 pr-14 leading-relaxed text-charcoal/75">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="duvidas" aria-labelledby="duvidas-title" className="relative bg-white/55 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Eyebrow>Perguntas frequentes</Eyebrow>
            <h2 id="duvidas-title" className="mt-5 font-display text-[2.5rem] font-normal leading-[1.05] text-forest sm:text-[3.4rem]">
              Ficou com <em className="text-lilac">alguma dúvida?</em>
            </h2>
            <p className="mt-6 max-w-sm leading-relaxed text-charcoal/75">
              Se a sua pergunta não estiver aqui, é só chamar a RIA no WhatsApp.
            </p>
            <WhatsAppButton variant="outline" className="mt-8">
              Tirar dúvidas
            </WhatsAppButton>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7 lg:col-start-6" delay={0.1}>
          <ul className="border-t border-brown/15">
            {faqs.map((f, i) => (
              <Item key={f.q} q={f.q} a={f.a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
