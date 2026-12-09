import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { WHATSAPP_URL } from '../data'

export function WhatsAppIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.37 9.37 0 0 1-1.44-5.01c0-5.19 4.23-9.42 9.43-9.42 2.52 0 4.88.98 6.66 2.76a9.35 9.35 0 0 1 2.76 6.67c0 5.2-4.23 9.42-9.42 9.42m8.02-17.44A11.26 11.26 0 0 0 12.05.75C5.8.75.71 5.84.71 12.09c0 2 .52 3.95 1.52 5.66L.61 23.25l5.63-1.48a11.3 11.3 0 0 0 5.8 1.48h.01c6.25 0 11.34-5.09 11.34-11.34 0-3.03-1.18-5.88-3.32-8.02" />
    </svg>
  )
}

export function InstagramIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

type Variant = 'primary' | 'light' | 'outline'

const variants: Record<Variant, string> = {
  primary:
    'bg-lilac text-white shadow-[0_10px_30px_-12px_rgba(138,107,181,0.8)] hover:bg-lilac-deep hover:shadow-[0_14px_34px_-12px_rgba(111,83,154,0.9)]',
  light: 'bg-cream text-forest hover:bg-white shadow-[0_10px_30px_-14px_rgba(0,0,0,0.45)]',
  outline: 'border border-lilac/40 text-lilac-deep hover:border-lilac hover:bg-lilac/5',
}

export function WhatsAppButton({
  children,
  variant = 'primary',
  className = '',
  icon = true,
}: {
  children: ReactNode
  variant?: Variant
  className?: string
  icon?: boolean
}) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3 text-[0.95rem] font-semibold tracking-wide transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] ${variants[variant]} ${className}`}
    >
      {icon && <WhatsAppIcon className="size-[1.15rem] transition-transform duration-300 group-hover:rotate-[-8deg]" />}
      <span>{children}</span>
      <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
    </a>
  )
}

export function Reveal({
  children,
  delay = 0,
  className = '',
  y = 24,
}: {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-brown ${className}`}>
      <span aria-hidden="true" className="h-px w-8 bg-brown/50" />
      {children}
    </p>
  )
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-end gap-2 leading-none">
      <span className={`font-display text-[2.1rem] font-semibold tracking-tight ${light ? 'text-cream' : 'text-lilac'}`}>
        Ri<span className={light ? 'text-sage' : 'text-sage'}>a</span>
      </span>
      <span
        className={`mb-[0.42rem] text-[0.6rem] font-semibold uppercase tracking-[0.22em] ${light ? 'text-cream/70' : 'text-brown'}`}
      >
        odontologia
        <br />
        integrada
      </span>
    </span>
  )
}

export function Stars({ className = 'size-5' }: { className?: string }) {
  return (
    <span className="flex gap-1.5" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M12 2.8l2.75 5.82 6.37.78-4.69 4.38 1.2 6.3L12 17.02 6.37 20.08l1.2-6.3-4.69-4.38 6.37-.78z" />
        </svg>
      ))}
    </span>
  )
}
