import { motion, useReducedMotion } from 'motion/react'
import { WHATSAPP_URL } from '../data'
import { WhatsAppIcon } from './ui'

export function WhatsAppFloat() {
  const reduce = useReducedMotion()
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com a RIA pelo WhatsApp (abre em nova aba)"
      initial={reduce ? false : { opacity: 0, y: 24, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className="group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-50 flex items-center gap-2 rounded-full bg-whatsapp p-3.5 text-white shadow-[0_12px_30px_-10px_rgba(18,140,70,0.65)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-10px_rgba(18,140,70,0.8)] sm:bottom-6 sm:right-6 sm:pr-5"
    >
      <WhatsAppIcon className="size-7" />
      <span className="hidden text-sm font-semibold text-[#0b3d22] sm:inline">WhatsApp</span>
    </motion.a>
  )
}
