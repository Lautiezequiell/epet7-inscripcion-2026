# EPET N°7 · Inscripción 1° Año 2026

Página informativa de requisitos de inscripción (1° año, ciclo 2026) para la EPET N°7 de Jardín América, Misiones. Construida con React + Vite, TailwindCSS, Framer Motion y React Icons.

## Requisitos previos
- Node.js 18+

## Instalación
```bash
npm install
npm install -D tailwindcss postcss autoprefixer
npm install framer-motion react-icons
```

## Ejecutar en desarrollo
```bash
npm run dev
```
Abrí la URL que muestre Vite (por defecto http://localhost:5173).

## Build de producción
```bash
npm run build
npm run preview
```

## Edición de contenido
Los textos y enlaces principales se editan en:
- `src/data/config.json`
  - `title`, `subtitle`
  - `phone`, `hours`, `modalityNote`
  - `mapsUrl`, `pdfPath`
- `src/data/requirements.js` → lista de requisitos.
- `public/requirements.pdf` → archivo descargable.

## Estructura
- `src/components/Header.jsx`
- `src/components/Hero.jsx`
- `src/components/RequisitosList.jsx`
- `src/components/ContactInfo.jsx`
- `src/components/Footer.jsx`
- `src/data/config.json`
- `src/data/requirements.js`

## Estilo y UI
- TailwindCSS (paleta basada en azules, blancos y grises; sombras suaves y transiciones).
- Animaciones con Framer Motion (fade-in y slide-up).
- Accesible y responsive.

## Despliegue
Listo para Netlify o Vercel.
- Netlify: seleccioná el repo, comando de build `npm run build`, directorio de publicación `dist`.
- Vercel: detecta Vite automáticamente.

## Licencias de imágenes
No se usan imágenes de stock pagas. Todo el contenido es local o texto.
