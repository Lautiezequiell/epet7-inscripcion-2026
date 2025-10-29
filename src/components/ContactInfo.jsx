import { motion } from 'framer-motion'
import { FaPhoneAlt, FaMapMarkerAlt, FaClock, FaInfoCircle } from 'react-icons/fa'
import config from '../data/config.json'

export default function ContactInfo() {
  return (
    <section id="contacto" className="bg-white/60 backdrop-blur py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-6 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4, boxShadow: '0 20px 40px -20px rgba(17,24,39,0.35)' }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            viewport={{ once: true }}
            className="group rounded-2xl bg-white ring-1 ring-gray-200 p-6 transition-all duration-300 hover:ring-primary-200"
          >
            <div className="flex items-start gap-4">
              <div className="relative grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-primary-100 to-primary-50 text-primary-700 ring-1 ring-primary-200">
                <FaPhoneAlt />
                <span className="pointer-events-none absolute -inset-1 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ boxShadow: '0 0 0 6px rgba(47,116,255,0.08)' }} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Teléfono</p>
                <a href={`tel:${config.phone.replace(/[^+\d]/g, '')}`} className="mt-1 block font-semibold text-gray-800 transition-colors group-hover:text-primary-700">
                  {config.phone}
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4, boxShadow: '0 20px 40px -20px rgba(17,24,39,0.35)' }}
            transition={{ duration: 0.35, ease: 'easeOut', delay: 0.05 }}
            viewport={{ once: true }}
            className="group rounded-2xl bg-white ring-1 ring-gray-200 p-6 transition-all duration-300 hover:ring-primary-200"
          >
            <div className="flex items-start gap-4">
              <div className="relative grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-primary-100 to-primary-50 text-primary-700 ring-1 ring-primary-200">
                <FaClock />
                <span className="pointer-events-none absolute -inset-1 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ boxShadow: '0 0 0 6px rgba(47,116,255,0.08)' }} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Horarios de atención</p>
                <p className="mt-1 font-semibold text-gray-800">{config.hours}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4, boxShadow: '0 20px 40px -20px rgba(17,24,39,0.35)' }}
            transition={{ duration: 0.35, ease: 'easeOut', delay: 0.1 }}
            viewport={{ once: true }}
            className="group rounded-2xl bg-white ring-1 ring-gray-200 p-6 transition-all duration-300 hover:ring-primary-200"
          >
            <div className="flex items-start gap-4">
              <div className="relative grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-primary-100 to-primary-50 text-primary-700 ring-1 ring-primary-200">
                <FaMapMarkerAlt />
                <span className="pointer-events-none absolute -inset-1 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ boxShadow: '0 0 0 6px rgba(47,116,255,0.08)' }} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Ubicación</p>
                <a href={config.mapsUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 font-semibold text-white shadow-soft transition-all duration-300 ease-smooth hover:bg-primary-700 hover:shadow-card focus:outline-none focus:ring-4 focus:ring-primary-200">
                  Ver ubicación
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          id="ubicacion"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="mt-6 rounded-xl border border-primary-200 bg-primary-50 p-5 text-primary-800 shadow-soft"
        >
          <div className="flex items-start gap-3">
            <FaInfoCircle className="mt-1" />
            <p className="font-medium">{config.modalityNote}</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
