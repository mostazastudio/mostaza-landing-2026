"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import ContactButton from "@/components/ContactButton";

const links = [
  { label: "Servicios", href: "#servicios" },
  { label: "Filosofía", href: "#filosofia" },
  { label: "Metodología", href: "#metodologia" },
  { label: "Trayectoria", href: "#trayectoria" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // Fuera de la home no hay secciones a las que hacer scroll: los anchors
  // tienen que navegar a la home primero.
  const isHome = pathname === "/";

  const handleClick = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const navLinkProps = (href) =>
    isHome
      ? {
          href,
          onClick: (e) => {
            e.preventDefault();
            handleClick(href);
          },
        }
      : { href: `/${href}`, onClick: () => setOpen(false) };

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-primary">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {isHome ? (
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              const el = document.querySelector("#hero");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <Image
              src="/logo_mostaza.svg"
              alt="Mostaza Studio"
              width={160}
              height={40}
              className="h-14 w-auto"
              priority
            />
          </a>
        ) : (
          <Link href="/">
            <Image
              src="/logo_mostaza.svg"
              alt="Mostaza Studio"
              width={160}
              height={40}
              className="h-14 w-auto"
              priority
            />
          </Link>
        )}

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              {...navLinkProps(link.href)}
              className="text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <ContactButton size="sm" className="bg-accent text-primary hover:bg-accent/90" />
        </div>

        <button
          className="text-white md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-primary px-6 pb-6 pt-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                {...navLinkProps(link.href)}
                className="text-sm font-medium text-white/70 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <ContactButton size="sm" className="mt-2 bg-accent text-primary hover:bg-accent/90" />
          </div>
        </div>
      )}
    </nav>
  );
}
