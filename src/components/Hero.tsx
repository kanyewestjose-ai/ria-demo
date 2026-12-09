import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { IMG } from '../data'
import { WhatsAppButton } from './ui'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const reduce = useReducedMotion()
  const enter = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease },
        }

  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* organic background shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 top-10 size-[34rem] rounded-full bg-sage/25 blur-3xl md:-right-10" />
        <div className="absolute -left-40 bottom-0 size-[26rem] rounded-full bg-lilac/10 blur-3xl" />
        <div className="grain absolute inset-0 opacity-60" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-8 sm:px-8 md:pt-12 lg:grid-cols-12 lg:gap-8 lg:pb-28 lg:pt-14">
        {/* text */}
        <div className="order-2 lg:order-1 lg:col-span-6 lg:pr-6">
          <motion.p
            {...enter(0.1)}
            className="flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-brown"
          >
            <span aria-hidden="true" className="h-px w-10 bg-brown/50" />
            RIA Odontologia Integrada
          </motion.p>

          <motion.h1
            {...enter(0.2)}
            id="hero-title"
            className="mt-6 font-display text-[3.1rem] font-normal leading-[0.98] tracking-[-0.01em] text-forest sm:text-[4.2rem] xl:text-[5.4rem]"
          >
            Transformo sorrisos e <em className="font-normal text-lilac">auto estima!</em>
          </motion.h1>

          <motion.p {...enter(0.32)} className="mt-7 max-w-lg text-[1.05rem] leading-relaxed text-charcoal/80 sm:text-lg">
            Um espaço pensado para acolher você, com cuidado, atenção e tratamentos odontológicos que respeitam sua
            individualidade.
          </motion.p>

          <motion.p {...enter(0.4)} className="mt-6 flex items-center gap-3 font-display text-2xl italic text-brown">
            <svg aria-hidden="true" viewBox="0 0 40 16" className="h-4 w-10 text-sage" fill="none">
              <path d="M2 4c6 9 30 9 36 0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
            Aqui você se sente em casa.
          </motion.p>

          <motion.div {...enter(0.5)} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <WhatsAppButton className="sm:px-8">Agendar pelo WhatsApp</WhatsAppButton>
            <a
              href="#tratamentos"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold text-forest transition-colors hover:text-lilac-deep"
            >
              Conheça os tratamentos
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        {/* photo */}
        <div className="relative order-1 lg:order-2 lg:col-span-6">
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease }}
            className="relative mx-auto w-[86%] max-w-[30rem] sm:w-[70%] lg:ml-auto lg:mr-6 lg:w-[88%]"
          >
            {/* offset arch outline */}
            <div
              aria-hidden="true"
              className="absolute -right-4 -top-4 bottom-6 left-6 rounded-t-[50%_40%] rounded-b-[2.5rem] border border-lilac/40 sm:-right-6 sm:-top-6"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[50%_40%] rounded-b-[2.5rem] bg-sage/30 shadow-[0_40px_80px_-40px_rgba(47,74,58,0.55)]">
              <img
                src={IMG('02-dra-rafaela-consultorio.webp')}
                alt="Dra. Rafaela Farias sorrindo, de jaleco, na recepção da RIA Odontologia Integrada, com o logo da clínica na parede ao fundo"
                width={1080}
                height={1440}
                fetchPriority="high"
                className="size-full object-cover object-[52%_42%]"
              />
            </div>

            {/* sage leaf accent */}
            <svg
              aria-hidden="true"
              viewBox="0 0 80 80"
              className="absolute -left-8 top-[18%] hidden size-20 text-sage sm:block"
              fill="currentColor"
            >
              <path d="M10 70C10 35 35 10 70 10c0 35-25 60-60 60z" opacity=".85" />
              <path d="M14 66L62 18" stroke="#F7F3EE" strokeWidth="1.5" />
            </svg>

            {/* floating identity card */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.7, ease }}
              className="absolute -bottom-6 left-1/2 flex w-max -translate-x-1/2 items-center gap-3 rounded-full bg-white/90 py-2 pl-2 pr-5 shadow-[0_18px_40px_-18px_rgba(43,43,43,0.45)] backdrop-blur sm:-left-10 sm:translate-x-0 lg:-left-14"
            >
              <img
                src={IMG('01-perfil.webp')}
                alt=""
                width={150}
                height={150}
                className="size-11 rounded-full object-cover ring-2 ring-sage"
              />
              <span className="leading-tight">
                <span className="block font-display text-lg font-semibold text-forest">Dra. Rafaela Farias</span>
                <span className="block text-[0.7rem] font-medium tracking-wider text-brown">CRO/RS 32849</span>
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
