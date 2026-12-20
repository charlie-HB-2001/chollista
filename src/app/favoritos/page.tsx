import type { Metadata } from "next";
import { CategoryIcon } from "@/components/category-icon";
import { FavoriteCard } from "@/components/favorite-card";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/section-heading";
import { amazonProductUrl } from "@/lib/amazon";
import { getFavorites, getFavoritesByCategory } from "@/lib/repository";

export const metadata: Metadata = {
  title: "Favoritos de Amazon: productos que recomendamos",
  description:
    "Nuestra selección de productos favoritos de Amazon España: tecnología, hogar, cocina, belleza, cuidado personal, básicos de casa y familia.",
  alternates: { canonical: "/favoritos" },
  openGraph: { title: "Favoritos · Chollista", url: "/favoritos" },
};

export default function FavoritosPage() {
  const groups = getFavoritesByCategory();
  const all = getFavorites();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Favoritos de Chollista",
          numberOfItems: all.length,
          itemListElement: all.map((f, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: f.product.brand ? `${f.product.brand} ${f.product.name}` : f.product.name,
            ...(amazonProductUrl(f.product.asin, null) ? { url: amazonProductUrl(f.product.asin, null) } : {}),
          })),
        }}
      />
      <PageIntro eyebrow={`Favoritos · ${all.length} productos`} title="Nuestros favoritos">
        <p>
          Productos que usamos, repetimos y recomendamos. Sin prisas ni cuentas atrás: una selección pensada para durar,
          organizada por categorías.
        </p>
      </PageIntro>

      {/* Índice de categorías */}
      <nav aria-label="Categorías de favoritos" className="sticky top-16 z-30 border-y border-line bg-ivory/90 backdrop-blur-md md:top-20">
        <ul className="container-page no-scrollbar flex gap-1 overflow-x-auto py-3">
          {groups.map(({ category, items }) => (
            <li key={category.id} className="shrink-0">
              <a
                href={`#${category.id}`}
                className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm text-ink-soft transition-colors hover:bg-sand hover:text-ink"
              >
                <CategoryIcon id={category.id} size={15} strokeWidth={1.5} />
                {category.name}
                <span className="text-xs tabular-nums text-muted">{items.length}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-page">
        {groups.map(({ category, items }) => (
          <section key={category.id} id={category.id} aria-labelledby={`h-${category.id}`} className="pt-16 md:pt-20">
            <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 id={`h-${category.id}`} className="font-serif text-[2.2rem] leading-none md:text-[2.8rem]">
                  {category.name}
                </h2>
                <p className="mt-2 text-[0.95rem] text-ink-soft">{category.description}</p>
              </div>
              <p className="text-sm tabular-nums text-muted">{items.length} productos</p>
            </div>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {items.map((f) => (
                <li key={f.id}>
                  <FavoriteCard item={f} showCategory={false} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
