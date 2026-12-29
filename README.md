# Antonio J. Monge — Portafolio personal

Sitio personal de **Antonio J. Monge** con dos identidades independientes dentro de una misma aplicación Next.js:

- **Portal principal (`/`)**: split-screen oscuro para elegir identidad.
- **Ingeniería (`/ingenieria`)**: portafolio profesional (proyectos, habilidades, experiencia, formación, CV, contacto).
- **Escritor (`/escritor`)**: portafolio literario (obras, publicaciones, editoriales, biografía, contacto).

## Stack

- Next.js 16 (App Router, Turbopack) + React 19 + TypeScript
- Tailwind CSS v4
- Framer Motion + GSAP (animaciones)
- `next/font` (Playfair Display, Courier Prime, Manrope)
- `lucide-react` y `react-icons`

## Desarrollo local

```bash
npm install
npm run dev
```

Abrir http://localhost:3000

## Scripts

```bash
npm run dev      # servidor de desarrollo
npm run build    # build de producción
npm run start    # servir build de producción
npm run lint     # ESLint
```

## Estructura

```
app/
  (portal)/page.tsx          Portal split-screen
  ingenieria/…               Portafolio de ingeniería
  escritor/…                 Portafolio literario
  layout.tsx                 Root layout (fuentes + metadata)
  globals.css                Tokens y estilos de ambas identidades
  sitemap.ts / robots.ts     SEO
components/
  shared/ ui/ portal/ engineering/ writer/
data/
  site.ts engineering.ts writer.ts
lib/
  navigation.ts seo.ts
public/
  images/ editoriales/ og/
```

## Contenido pendiente

Los datos profesionales que aún no han sido confirmados se muestran con avisos de
"pendiente" y no se publica información ficticia. Ver `data/engineering.ts` y
`data/site.ts`.

## Despliegue

Pensado para Vercel mediante integración con GitHub (rama `main`).
