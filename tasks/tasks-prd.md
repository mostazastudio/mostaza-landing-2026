## Relevant Files

- `package.json` — Configuración del proyecto Next.js, dependencias (framer-motion, lucide-react, tailwind, shadcn/ui).
- `tailwind.config.js` — Configuración de colores personalizados (`primary: #003262`, `accent: #FDB515`) y breakpoints.
- `constants/content.js` — Archivo central con toda la data hardcoded (hero, services, philosophy, methodology, stats, footerCta, contact).
- `lib/utils.js` — Utilidades compartidas (cn/twMerge para Tailwind + shadcn/ui).
- `components/ui/button.jsx` — Componente Button de shadcn/ui adaptado a JS.
- `components/ui/card.jsx` — Componente Card de shadcn/ui adaptado a JS.
- `components/ContactButton.jsx` — Botón de CTA reutilizable que abre WhatsApp con el mensaje pre-configurado.
- `components/Hero.jsx` — Sección Hero con propuesta de valor y CTA.
- `components/Services.jsx` — Grid de tarjetas de servicios.
- `components/Philosophy.jsx` — Sección con cita bíblica y visión de la empresa.
- `components/Methodology.jsx` — Pasos de la metodología de crecimiento en Cards.
- `components/Stats.jsx` — Banda horizontal con indicadores (13+, 30+, 90+, 4+).
- `components/CallToAction.jsx` — Sección inferior de cierre con CTA a WhatsApp.
- `components/ScrollReveal.jsx` — Wrapper de Framer Motion para animaciones fade-in al hacer scroll.
- `app/globals.css` — Estilos globales y directivas de Tailwind CSS.
- `app/layout.jsx` — Layout raíz con metadata, fuentes, y script de Google Analytics.
- `app/page.jsx` — Página principal que ensambla todos los componentes de sección.

## Tasks

- [x] 1.0 Setup y Configuración del Proyecto
  - [x] 1.1 Inicializar Next.js con App Router en JavaScript.
  - [x] 1.2 Instalar dependencias adicionales: `framer-motion`, `lucide-react`, `clsx`, `tailwind-merge`.
  - [x] 1.3 Configurar colores personalizados en `app/globals.css` vía `@theme inline` (primary: `#003262`, accent: `#FDB515`).
  - [x] 1.4 Instalar dependencias base de shadcn/ui: `npx shadcn@latest init` (JS, sin TS) y `npx shadcn@latest add button card`.
  - [x] 1.5 Crear archivo `lib/utils.js` con la función `cn` usando `clsx` y `tailwind-merge`.
  - [x] 1.6 Configurar `app/layout.js` con metadata del sitio (title, description) y placeholder del script de Google Analytics (`G-XXXXXXXXXX`).

- [x] 2.0 Contenido y Constantes
  - [x] 2.1 Crear `constants/content.js` con los objetos `hero`, `services`, `philosophy`, `methodology`, `stats`, `footerCta` y `contact` usando exactamente los textos del PRD.
  - [x] 2.2 Verificar que el objeto `services.items` tenga los 6 servicios con su título y descripción.
  - [x] 2.3 Verificar que el objeto `methodology.steps` tenga los 6 pasos con su título y descripción.
  - [x] 2.4 Verificar que el array `stats` tenga los 4 indicadores con sus valores y labels.
  - [x] 2.5 Verificar que `contact.whatsappUrl` contenga el número y mensaje pre-configurado del PRD.

- [x] 3.0 Componentes UI Base
  - [x] 3.1 Revisar y adaptar `components/ui/button.jsx` generado por shadcn/ui para asegurar compatibilidad JS (sin TypeScript).
  - [x] 3.2 Revisar y adaptar `components/ui/card.jsx` generado por shadcn/ui.
  - [x] 3.3 Crear `components/ContactButton.jsx` — Botón reutilizable que lee `content.contact.whatsappUrl` de las constantes y abre WhatsApp en nueva pestaña.
  - [x] 3.4 Crear `components/ScrollReveal.jsx` — Wrapper con `framer-motion` (`motion.div` + `whileInView` + `viewport={{ once: true }}`) para fade-in al scroll.

- [x] 4.0 Componentes de Sección
  - [x] 4.1 Construir `components/Hero.jsx` — Layout centrado con título, subtítulo y ContactButton. Fondo primario, texto blanco.
  - [x] 4.2 Construir `components/Services.jsx` — Título, subtítulo, CSS Grid de Cards con ScrollReveal.
  - [x] 4.3 Construir `components/Philosophy.jsx` — Cita destacada en itálica con color accent, versículo y visión.
  - [x] 4.4 Construir `components/Methodology.jsx` — Título, subtítulo, Cards numeradas con ScrollReveal.
  - [x] 4.5 Construir `components/Stats.jsx` — Banda horizontal con 4 indicadores, fondo primario.
  - [x] 4.6 Construir `components/CallToAction.jsx` — Sección final con CTA a WhatsApp.

- [x] 5.0 Ensamblaje Final y Pulido
  - [x] 5.1 Integrar todos los componentes en `app/page.js` en el orden del user flow del PRD.
  - [x] 5.2 Revisar y limpiar `app/globals.css` — Removido dark mode, solo modo claro.
  - [x] 5.3 Verificar responsividad móvil en todos los componentes con breakpoints `sm:`, `md:`, `lg:`.
  - [x] 5.4 Ajustar animaciones Framer Motion con `viewport={{ once: true, margin: "-100px" }}`.
  - [x] 5.5 Verificar que los botones de CTA apuntan al link de WhatsApp.
  - [x] 5.6 Ejecutar `npm run build` — Compilación exitosa sin errores.

## Notes

- Todo el código debe ser en `.js`/`.jsx` (estrictamente NO TypeScript).
- Los componentes de shadcn/ui generados por el CLI vienen en TypeScript por defecto — deben ser convertidos manualmente a JS eliminando anotaciones de tipo.
- El estilo debe ser sobrio, minimalista, con modo claro únicamente.
- Las animaciones deben ser sutiles (fade-in al scroll), sin excesos.
- La paleta de colores: primary `#003262`, accent `#FDB515`, fondos blancos y grises ultraclaros.
