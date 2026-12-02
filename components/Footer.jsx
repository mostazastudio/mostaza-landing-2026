import Image from "next/image";
import Link from "next/link";
import { legal } from "@/constants/legal";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-primary px-6 py-12 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Link href="/">
            <Image
              src="/logo_mostaza.svg"
              alt="Mostaza Studio"
              width={160}
              height={40}
              className="h-12 w-auto"
            />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            {legal.company.name} — Consultoría en marketing y growth digital.
          </p>
        </div>

        <nav aria-label="Enlaces legales">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-accent">
            Legal
          </h2>
          <ul className="flex flex-col gap-3">
            {legal.pages.map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-accent">
            Contacto
          </h2>
          <a
            href={`mailto:${legal.company.email}`}
            className="text-sm text-white/70 transition-colors hover:text-white"
          >
            {legal.company.email}
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-white/10 pt-6">
        <p className="text-xs text-white/50">
          © {year} {legal.company.name} Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
