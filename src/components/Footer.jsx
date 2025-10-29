export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 text-center text-sm text-gray-500">
        <p className="leading-relaxed">
          © {new Date().getFullYear()} EPET N°7 · Jardín América, Misiones — Todos los derechos reservados
        </p>
      </div>
    </footer>
  )
}
