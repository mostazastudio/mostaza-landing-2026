export const legal = {
  company: {
    name: "Mostaza Studio S.A.S.",
    country: "Colombia",
    site: "https://www.mostaza.com.co",
    siteLabel: "mostaza.com.co",
    email: "mperalta@mostaza.com.co",
  },
  updatedAt: {
    iso: "2026-12-02",
    es: "2 de diciembre de 2026",
    en: "December 2, 2026",
  },
  pages: [
    { href: "/privacidad", label: "Política de privacidad" },
    { href: "/terminos", label: "Términos y condiciones" },
    { href: "/eliminacion-de-datos", label: "Eliminación de datos" },
  ],
  // Rutas para revocar el acceso de aplicaciones conectadas en cada plataforma.
  revoke: [
    {
      platform: "Facebook",
      url: "https://www.facebook.com/settings?tab=applications",
      es: "Configuración y privacidad → Configuración → Aplicaciones y sitios web.",
      en: "Settings & privacy → Settings → Apps and websites.",
    },
    {
      platform: "Instagram",
      url: "https://www.instagram.com/accounts/manage_access/",
      es: "Configuración → Apps y sitios web → Activos.",
      en: "Settings → Apps and websites → Active.",
    },
    {
      platform: "Google / YouTube",
      url: "https://myaccount.google.com/permissions",
      es: "Cuenta de Google → Seguridad → Tus conexiones a aplicaciones y servicios de terceros.",
      en: "Google Account → Security → Your connections to third-party apps and services.",
    },
    {
      platform: "TikTok",
      url: "https://www.tiktok.com/setting",
      es: "Configuración y privacidad → Seguridad y permisos → Administrar permisos de aplicaciones.",
      en: "Settings and privacy → Security and permissions → Manage app permissions.",
    },
    {
      platform: "X",
      url: "https://x.com/settings/connected_apps",
      es: "Configuración y privacidad → Seguridad y acceso a la cuenta → Aplicaciones y sesiones.",
      en: "Settings and privacy → Security and account access → Apps and sessions.",
    },
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/psettings/permitted-services",
      es: "Configuración y privacidad → Preferencias de la cuenta → Otras aplicaciones → Servicios permitidos.",
      en: "Settings & Privacy → Account preferences → Other applications → Permitted services.",
    },
  ],
};
