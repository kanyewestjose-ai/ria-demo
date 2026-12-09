import { MapPin } from 'lucide-react'
import {
  ADDRESS_LINE_1,
  ADDRESS_LINE_2,
  INSTAGRAM_CLINIC,
  INSTAGRAM_DRA,
  MAPS_URL,
  NAV_LINKS,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from '../data'
import { InstagramIcon, Logo, WhatsAppIcon } from './ui'

const linkCls = 'inline-flex items-center gap-2.5 py-1 text-cream/80 transition-colors hover:text-cream'

export function Footer() {
  return (
    <footer className="bg-[#243a2d] pb-28 pt-16 text-sm text-cream/75 sm:pb-16">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-6 font-display text-xl italic text-cream">O consultório onde você se sente em casa.</p>
          <p className="mt-6 leading-relaxed">
            <span className="block font-semibold text-cream">RIA Odontologia Integrada</span>
            Dra. Rafaela Farias
          </p>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-sage">Contato</h2>
          <ul className="mt-5 space-y-2">
            <li>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
                <WhatsAppIcon className="size-4 text-sage" />
                {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>
              <a href={INSTAGRAM_DRA.url} target="_blank" rel="noopener noreferrer" className={linkCls}>
                <InstagramIcon className="size-4 text-sage" />
                {INSTAGRAM_DRA.handle}
              </a>
            </li>
            <li>
              <a href={INSTAGRAM_CLINIC.url} target="_blank" rel="noopener noreferrer" className={linkCls}>
                <InstagramIcon className="size-4 text-sage" />
                {INSTAGRAM_CLINIC.handle}
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-sage">Endereço</h2>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="mt-5 flex gap-2.5 leading-relaxed text-cream/80 transition-colors hover:text-cream">
            <MapPin className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden="true" />
            <span>
              {ADDRESS_LINE_1}
              <br />
              {ADDRESS_LINE_2}
            </span>
          </a>
        </div>

        <nav aria-label="Links do rodapé" className="lg:col-span-2">
          <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-sage">Navegue</h2>
          <ul className="mt-5 space-y-1">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={linkCls}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 border-t border-cream/15 pt-8 text-xs leading-relaxed text-cream/60 md:flex-row md:items-center md:justify-between">
          <p>
            Responsável técnica: Dra. Rafaela Farias — CRO/RS 32849
            <span className="mx-2 hidden md:inline" aria-hidden="true">·</span>
            <br className="md:hidden" />
            EPAO/RS 7376
          </p>
          <p className="rounded-full border border-cream/20 px-3 py-1 text-[0.68rem] uppercase tracking-[0.18em] text-cream/70">
            Site demonstrativo — não é o site oficial
          </p>
        </div>
      </div>
    </footer>
  )
}
