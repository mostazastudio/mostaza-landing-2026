# Product Requirements Document (PRD): Mostaza Studio Landing

## 1. Project Overview
**Goal:** Proveer una presencia digital rápida, moderna y sobria que comunique eficazmente los servicios de Growth y Marketing Digital de Mostaza Studio, orientada a la captura de leads vía WhatsApp sin fricciones.
**Tech Stack:**
- **Framework:** Next.js (App Router)
- **Lenguaje:** JavaScript / JSX (Estrictamente NO TypeScript)
- **Estilos:** Tailwind CSS
- **Componentes UI:** Shadcn/UI (versión JS)
- **Animaciones:** Framer Motion (para efectos de scroll y hover sutiles)
- **Despliegue:** Vercel

**Anti-Goals:** Sin panel de administración (CMS), sin base de datos, sin autenticación, sin pasarelas de pago y sin multi-idioma.

## 2. User Flows (Happy Path)
1. **Aterrizaje (Hero):** El usuario entra y visualiza la propuesta de valor ("Crece tu negocio con el medio digital") y un botón primario de CTA.
2. **Descubrimiento (Scroll):** El usuario baja para conocer los "Servicios para generar crecimiento" presentados en un grid de tarjetas (Cards).
3. **Conexión (Filosofía):** El usuario lee la filosofía de la empresa ("Crecer hasta ser el mas grande del huerto").
4. **Validación (Metodología y Stats):** El usuario revisa la metodología de crecimiento y visualiza los indicadores clave de experiencia (13+ años, 30+ clientes, etc.).
5. **Conversión (CTA):** El usuario hace clic en "Contactar asesor", lo que abre directamente WhatsApp con un mensaje pre-configurado.

## 3. Data Model (Content Structure)
Toda la información debe estar centralizada. Opencode debe crear un archivo `constants/content.js` con la siguiente estructura (hardcoded):

    // Archivo: constants/content.js
    export const content = {
      hero: {
        title: "Crece tu negocio con el medio digital",
        subtitle: "Ayudamos a las empresas a generar retornos rentables, escalables y sostenibles de sus inversiones en marketing digital.",
        cta: "Contactar asesor"
      },
      services: {
        title: "Servicios para generar crecimiento",
        subtitle: "Cada uno de nuestros servicios está enfocado en ayudar a tu empresa a generar más resultados, en el menor tiempo y con el menor recurso posible.",
        items: [
          { title: "Consultoría en Marketing y Growth Digital", description: "Diseñamos, guiamos y supervisamos las estrategias de marketing digital de tu empresa..." },
          { title: "Analítica y Medición Digital", description: "Diseñamos e implementamos sistemas y píxeles de medición digital..." },
          { title: "Capacitación y Cursos", description: "Realizamos capacitaciones y cursos a la medida..." },
          { title: "Data Science y Machine Learning", description: "Partiendo de un objetivo de negocio a mejorar podemos crear modelos de ML..." },
          { title: "Producción Web", description: "Apalancados en nuestra red de aliados podemos diseñar y desarrollar los portales..." },
          { title: "\"Bodyguard\" Digital", description: "Asesores externos que ayuden a prevenir decisiones o inversiones inadecuadas." }
        ]
      },
      philosophy: {
        quote: "Es la más pequeña de todas las semillas, pero se convierte en la planta más grande del huerto; crece hasta llegar a ser un árbol y vienen los pájaros y hacen nidos en las ramas.",
        verse: "Mateo 13:32 NTV",
        vision: "Eso es lo que buscamos lograr con nuestros clientes. Un crecimiento que los convierta en los referentes en sus sectores e industrias y que de ellos se genere abundancia y prosperidad."
      },
      methodology: {
        title: "Una metodología de crecimiento de negocio y de equipo",
        subtitle: "Nuestro objetivo no es solo los resultados de negocio, sino que ademas, en el proceso, tu empresa aprenda el 'know how' digital y no dependas mas de terceros.",
        steps: [
          { title: "Medición e Informes", description: "Implementamos sistemas de medición digital..." },
          { title: "Analítica de datos", description: "Realizamos análisis para identificar patrones y tendencias..." },
          { title: "Diseño de experimentos y estrategias", description: "Diseñamos propuestas de acciones y tácticas digitales..." },
          { title: "Producción de experimentos", description: "Acompañamos a los equipos encargados de producir los elementos..." },
          { title: "Ejecución de los experimentos", description: "Acompañamos a los encargados en la implementación..." },
          { title: "Optimización de resultados", description: "Con base a los resultados de los experimentos, se aterrizan los aprendizajes..." }
        ]
      },
      stats: [
        { value: "13+", label: "Años de experiencia" },
        { value: "30+", label: "Clientes que hemos ayudado a crecer." },
        { value: "90+", label: "Empresas y equipos capacitados." },
        { value: "4+", label: "USD Millones de inversión manejados." }
      ],
      footerCta: {
        title: "Siembra hoy tu crecimiento",
        subtitle: "El paso mas importante es iniciar. Caminaremos juntos para lograr tus metas en el menor tiempo e inversion posible.",
        cta: "Contactar asesor"
      },
      contact: {
        whatsappUrl: "https://wa.me/573045733399?text=Hola%20Mostaza%20Studio%2C%20quiero%20crecer%20mi%20negocio"
      }
    };

## 4. Technical Architecture
### Folder Structure Recommendation (Next.js App Router JS)
    /
    ├── app/
    │   ├── globals.css
    │   ├── layout.jsx
    │   └── page.jsx
    ├── components/
    │   ├── ui/ (Shadcn components)
    │   ├── Hero.jsx
    │   ├── Services.jsx
    │   ├── Philosophy.jsx
    │   ├── Methodology.jsx
    │   ├── Stats.jsx
    │   └── CallToAction.jsx
    ├── constants/
    │   └── content.js
    ├── lib/
    │   └── utils.js (Tailwind merge utils)

## 5. UI/Design Rules
- **Color Palette (Tailwind Config):**
  - Primary: `#003262` (Azul profundo)
  - Accent: `#FDB515` (Mostaza)
  - Backgrounds: Blancos y grises ultraclaros (`#F9FAFB`, `#FFFFFF`).
- **Style:** Sobrio, minimalista, limpio. Modo Claro por defecto.
- **Components:** Uso extensivo de **Cards** simples con bordes muy sutiles o sombras suaves. Sin acordeones.
- **Animations:** Animaciones suaves de *fade-in* al hacer scroll (usando `framer-motion` `whileInView`).

## 6. Implementation Steps (Opencode Context)
**Nota para Opencode:** Ejecuta estos pasos de forma secuencial y asegúrate de que todo el código generado sea en `.js`/`.jsx`.

- **Step 1: Setup & Config**
  - Inicializar Next.js con App Router (JavaScript).
  - Instalar Tailwind CSS y configurar los colores personalizados en `tailwind.config.js` (`primary: '#003262'`, `accent: '#FDB515'`).
  - Instalar `framer-motion` y `lucide-react`.
  - Crear el archivo `constants/content.js` y poblarlo con el modelo de datos.
  - Preparar layout.jsx para incluir el script placeholder de Google Analytics (`G-XXXXXXXXXX`).

- **Step 2: Core UI Components**
  - Instalar las dependencias base de Shadcn/UI (botón, tarjeta) adaptadas a JS.
  - Crear un botón de contacto genérico que lea la URL de WhatsApp del archivo de constantes.

- **Step 3: Section Implementation (Page Assembly)**
  - Construir `<Hero />` con un layout limpio y el botón de CTA.
  - Construir `<Services />` iterando sobre el array de servicios usando un CSS Grid de Cards.
  - Construir `<Philosophy />` destacando la cita de forma elegante con el color de acento.
  - Construir `<Methodology />` iterando sobre los pasos, usando Cards.
  - Construir `<Stats />` usando una banda horizontal con los 4 indicadores.
  - Construir `<CallToAction />` en la parte inferior para el cierre.

- **Step 4: Final Polish**
  - Integrar todos los componentes en `app/page.jsx`.
  - Asegurar la responsividad en móviles (Tailwind `md:`, `lg:` clases).
  - Envolver las Cards y secciones en componentes simples de `framer-motion` para que aparezcan suavemente al hacer scroll.