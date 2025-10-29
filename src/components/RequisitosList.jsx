import { motion } from 'framer-motion'
import { requirements } from '../data/requirements'
import { FaFolderOpen, FaClipboardList, FaIdCard, FaUserGraduate, FaFileMedical, FaCheckCircle, FaTshirt, FaRegFile } from 'react-icons/fa'

const icons = [
  FaFolderOpen,
  FaClipboardList,
  FaUserGraduate,
  FaIdCard,
  FaRegFile,
  FaFileMedical,
  FaCheckCircle,
  FaTshirt,
]

export default function RequisitosList() {
  return (
    <section id="requisitos" className="py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-10 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-gray-900">Documentación requerida</h2>
          <p className="mt-2 text-sm sm:text-base text-gray-600">Presentar toda la documentación en tiempo y forma para asegurar el proceso de inscripción.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {requirements.map((item, idx) => {
            const Icon = icons[idx % icons.length]
            return (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4, boxShadow: '0 20px 40px -20px rgba(17,24,39,0.35)' }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: 'easeOut' }}
                className="group rounded-2xl ring-1 ring-gray-200 p-4 sm:p-5 transition-all duration-300 hover:ring-primary-200 bg-gradient-to-b from-white to-primary-50"
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="relative mt-1 grid h-9 w-9 sm:h-10 sm:w-10 flex-shrink-0 place-items-center rounded-lg bg-gradient-to-br from-primary-100 to-primary-50 text-primary-700 ring-1 ring-primary-200">
                    <Icon className="text-base sm:text-lg" />
                    <span className="pointer-events-none absolute -inset-1 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ boxShadow: '0 0 0 6px rgba(47,116,255,0.08)' }} />
                  </div>
                  <p className="font-medium text-gray-800 leading-snug transition-colors group-hover:text-primary-800 text-sm sm:text-base">{item}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
