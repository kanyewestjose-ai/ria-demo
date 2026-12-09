import { Baby, HeartHandshake, Smile, Sparkles, Sun } from 'lucide-react'
import { Reveal } from './ui'

const items = [
  { label: 'Ortodontia', Icon: Smile },
  { label: 'Harmonização Orofacial', Icon: Sparkles },
  { label: 'Clareamento Dental', Icon: Sun },
  { label: 'Odontopediatria', Icon: Baby },
  { label: 'Odontologia Adulto', Icon: HeartHandshake },
]

export function ServicesStrip() {
  return (
    <section aria-label="Principais serviços" className="relative bg-forest text-cream">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sage/50 to-transparent"
      />
      <Reveal y={10}>
        <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-4 px-5 py-7 sm:px-8 md:justify-between md:py-8">
          {items.map(({ label, Icon }, i) => (
            <li key={label} className="flex items-center gap-4">
              <span className="flex items-center gap-2.5">
                <Icon className="size-[1.1rem] text-sage" strokeWidth={1.5} aria-hidden="true" />
                <span className="font-display text-lg tracking-wide sm:text-xl">{label}</span>
              </span>
              {i < items.length - 1 && (
                <span aria-hidden="true" className="hidden size-1.5 rotate-45 bg-lilac md:block" />
              )}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
