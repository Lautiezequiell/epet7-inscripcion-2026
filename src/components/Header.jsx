import { useState } from 'react'
import { HiBars3, HiXMark } from 'react-icons/hi2'
import config from '../data/config.json'
export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-200">
      <div className="w-full px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3 text-gray-900">
          <div className="h-10 w-10 grid place-items-center">
            <img src="/epet7logo.png" alt="EPET N°7" className="h-8 w-8 object-contain" />
          </div>
          <div className="leading-tight">
            <p className="font-extrabold tracking-tight">EPET N°7</p>
            <p className="text-xs text-gray-500">Jardín América · Misiones</p>
          </div>
        </div>
        <nav className="hidden sm:flex items-center gap-6 text-sm text-gray-600">
          <a href="#requisitos" className="hover:text-primary-700 transition-colors">Requisitos</a>
          <a href="#contacto" className="hover:text-primary-700 transition-colors">Contacto</a>
          <a href={config.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-primary-700 transition-colors">Ubicación</a>
        </nav>
        <button aria-label="Abrir menú" className="sm:hidden inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100" onClick={() => setOpen(!open)}>
          {open ? <HiXMark className="h-6 w-6" /> : <HiBars3 className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <div className="sm:hidden border-t border-gray-200 bg-white/90">
          <nav className="px-6 py-3 flex flex-col gap-3 text-sm text-gray-700">
            <a href="#requisitos" onClick={() => setOpen(false)} className="hover:text-primary-700">Requisitos</a>
            <a href="#contacto" onClick={() => setOpen(false)} className="hover:text-primary-700">Contacto</a>
            <a href={config.mapsUrl} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className="hover:text-primary-700">Ubicación</a>
          </nav>
        </div>
      )}
    </header>
  );
}
