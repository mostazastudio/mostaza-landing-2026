import { legal } from "@/constants/legal";

export function LegalHeader({ title, subtitle }) {
  return (
    <section className="bg-primary px-6 py-16 pt-24 md:py-20 md:pt-28">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-4 text-3xl font-bold leading-tight text-white md:text-4xl">
          {title}
        </h1>
        <p className="text-base leading-relaxed text-white/80 md:text-lg">
          {subtitle}
        </p>
        <p className="mt-6 text-sm text-accent">
          Última actualización: {legal.updatedAt.es} · Last updated:{" "}
          {legal.updatedAt.en}
        </p>
      </div>
    </section>
  );
}

const prose = [
  "[&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-primary",
  // El primer título va pegado al encabezado azul, sin el margen de separación.
  "[&_h2:first-child]:mt-0",
  "[&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-primary",
  "[&_p]:mb-4 [&_p]:text-base [&_p]:leading-relaxed [&_p]:text-gray-700",
  "[&_ul]:mb-6 [&_ul]:list-disc [&_ul]:pl-6",
  "[&_ol]:mb-6 [&_ol]:list-decimal [&_ol]:pl-6",
  "[&_li]:mb-2 [&_li]:text-base [&_li]:leading-relaxed [&_li]:text-gray-700",
  // Las URLs largas de la lista de revocación tienen que poder partirse en móvil.
  "[&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2 [&_a]:transition-colors [&_a]:break-words hover:[&_a]:text-primary/70",
  "[&_strong]:font-semibold [&_strong]:text-primary",
].join(" ");

export function LegalBody({ children }) {
  return (
    <section className="bg-white px-6 py-16">
      <div className={`mx-auto max-w-3xl ${prose}`}>{children}</div>
    </section>
  );
}

/** Bloque de idioma: marca el idioma real del texto para lectores y buscadores. */
export function LangBlock({ lang, children }) {
  return (
    <div lang={lang} className="break-words">
      {children}
    </div>
  );
}

/** Separador entre la versión en español y la versión en inglés. */
export function LangDivider({ label }) {
  return (
    <div className="my-16 flex items-center gap-4">
      <span className="h-px flex-1 bg-primary/15" />
      <span className="text-xs font-semibold uppercase tracking-widest text-primary/50">
        {label}
      </span>
      <span className="h-px flex-1 bg-primary/15" />
    </div>
  );
}

/** Tabla de rutas para revocar el acceso en cada plataforma. */
export function RevokeList({ lang = "es" }) {
  return (
    <ul>
      {legal.revoke.map((item) => (
        <li key={item.platform}>
          <strong>{item.platform}:</strong> {lang === "es" ? item.es : item.en}{" "}
          <a href={item.url} target="_blank" rel="noopener noreferrer">
            {item.url}
          </a>
        </li>
      ))}
    </ul>
  );
}
