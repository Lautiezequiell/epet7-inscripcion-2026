import { motion } from 'framer-motion'
import config from '../data/config.json'

export default function Hero() {
  const container = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  }
  const fadeUp = (delay = 0) => ({
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut', delay } },
  })
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 to-white">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -right-32 h-72 w-72 rounded-full bg-primary-200/40 blur-3xl" />
        <div className="absolute top-1/3 -left-24 h-64 w-64 rounded-full bg-primary-100/50 blur-3xl" />
        {/* Subtle tech grid */}
        <div
          className="absolute inset-0 opacity-[0.10]"
          aria-hidden="true"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(47,116,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(47,116,255,0.12) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            backgroundPosition: 'center',
          }}
        />
      </div>
      <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20 md:py-24">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="text-center"
        >
          <motion.h1 variants={fadeUp(0)} className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
            {config.title}
          </motion.h1>
          <motion.p
            variants={fadeUp(0.05)}
            className="mt-2 text-base sm:text-lg font-semibold text-primary-700 relative inline-block after:mx-auto after:mt-3 after:block after:h-1 after:w-20 after:rounded-full after:bg-primary-600/80 after:shadow-soft"
          >
            {config.subtitle}
          </motion.p>
          <motion.p variants={fadeUp(0.1)} className="mx-auto mt-5 max-w-2xl text-sm sm:text-base text-gray-600">
            Requisitos de inscripción para el ciclo lectivo 2026. Seguí esta guía y asegurate de presentar la documentación necesaria a tiempo.
          </motion.p>
          <motion.div variants={fadeUp(0.15)} className="mt-7 sm:mt-8 flex items-center justify-center">
            <a
              href="#requisitos"
              className="btn-primary bg-white text-primary-700 ring-1 ring-primary-200 hover:bg-primary-50 hover:scale-[1.02] focus-visible:shadow-[0_0_0_8px_rgba(47,116,255,0.12)]"
              aria-label="Ver requisitos de inscripción"
            >
              Ver requisitos
            </a>
          </motion.div>
        </motion.div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white/80 to-transparent" />
    </section>
  )
}
