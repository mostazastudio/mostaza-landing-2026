import { legal } from "@/constants/legal";

const base = "https://www.mostaza.com.co";

export default function sitemap() {
  const lastModified = new Date(legal.updatedAt.iso);

  return [
    {
      url: base,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...legal.pages.map((page) => ({
      url: `${base}${page.href}`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.5,
    })),
  ];
}
