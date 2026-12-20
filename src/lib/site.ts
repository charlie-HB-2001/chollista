export const site = {
  name: "Chollista",
  tagline: "Productos que merecen la pena y ofertas de Amazon, elegidos con criterio.",
  description:
    "Chollista selecciona productos de Amazon España que recomendamos de verdad y ofertas puntuales que merece la pena mirar. Sin ruido, sin precios inventados.",
  /** Dominio público. Defínelo con NEXT_PUBLIC_SITE_URL al publicar. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "es_ES",
};

export const nav = [
  { href: "/", label: "Inicio" },
  { href: "/favoritos", label: "Favoritos" },
  { href: "/chollos", label: "Chollos" },
  { href: "/sobre-nosotros", label: "Sobre nosotros" },
] as const;
