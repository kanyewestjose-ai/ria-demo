import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAV_LINKS } from '../data'
import { Logo, WhatsAppButton } from './ui'

export function DemoNotice() {
  return (
    <div className="bg-forest text-cream/85" role="note">
      <p className="mx-auto max-w-7xl px-5 py-1.5 text-center text-[0.7rem] font-medium tracking-[0.18em] uppercase">
        <span aria-hidden="true" className="mr-2 inline-block size-1.5 -translate-y-px rounded-full bg-sage align-middle" />
        Site demo — não é o site oficial
      </p>
    </div>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-500 ${
        scrolled || open ? 'bg-cream/90 shadow-[0_1px_0_rgba(122,90,58,0.12)] backdrop-blur-md' : 'bg-cream'
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" aria-label="RIA Odontologia Integrada — início" className="rounded-md">
          <Logo />
        </a>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="relative py-2 text-sm font-medium text-charcoal/80 transition-colors hover:text-lilac-deep after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-lilac after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <WhatsAppButton className="!min-h-11 !px-5 text-sm">Agendar</WhatsAppButton>
        </div>

        <button
          type="button"
          className="-mr-2 grid size-12 place-items-center rounded-full text-forest transition-colors hover:bg-sage/25 lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-cream px-5 pb-10 pt-4 lg:hidden"
          >
            <nav aria-label="Navegação mobile">
              <ul className="divide-y divide-brown/10 border-y border-brown/10">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between py-4 font-display text-2xl text-forest"
                    >
                      {l.label}
                      <span aria-hidden="true" className="text-base text-lilac">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <WhatsAppButton className="mt-8 w-full">Agendar pelo WhatsApp</WhatsAppButton>
            <p className="mt-6 text-center font-display text-lg italic text-brown">Aqui você se sente em casa.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
