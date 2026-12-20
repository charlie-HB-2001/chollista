import type { Metadata } from "next";
import { DealsExplorer } from "@/components/deals-explorer";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/section-heading";
import { categoryById, dealFilterCategories } from "@/data/categories";
import { amazonProductUrl } from "@/lib/amazon";
import { buildSearchText } from "@/lib/deal-filters";
import { getDeals } from "@/lib/repository";

export const metadata: Metadata = {
  title: "Chollos de Amazon España: ofertas seleccionadas",
  description:
    "Ofertas de Amazon España seleccionadas a mano, con buscador y filtros por categoría, precio y descuento. Siempre con la fecha de publicación.",
  alternates: { canonical: "/chollos" },
  openGraph: { title: "Chollos · Chollista", url: "/chollos" },
};

export default function ChollosPage() {
  const deals = getDeals().map((d) => ({
    ...d,
    searchText: buildSearchText([
      d.headline,
      d.product.name,
      d.product.brand,
      d.product.description,
      d.summary,
      ...d.highlights,
      ...(d.product.keywords ?? []),
      d.category.name,
    ]),
    price: d.pricing.price,
    discountPercent: d.pricing.discountPercent,
  }));
  const categories = dealFilterCategories.map((id) => categoryById[id]);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Chollos de Chollista",
          numberOfItems: deals.length,
          itemListElement: deals.map((d, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: d.headline,
            ...(amazonProductUrl(d.product.asin, null) ? { url: amazonProductUrl(d.product.asin, null) } : {}),
          })),
        }}
      />
      <PageIntro eyebrow="Chollos" title="Chollos de Amazon">
        <p>
          Ofertas puntuales seleccionadas a mano. Busca, filtra y ordena; el precio final es siempre el que muestre Amazon
          en el momento de la compra.
        </p>
      </PageIntro>
      <div className="container-page">
        <DealsExplorer deals={deals} categories={categories} />
      </div>
    </>
  );
}
