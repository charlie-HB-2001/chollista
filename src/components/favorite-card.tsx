import type { FavoriteEntry } from "@/lib/repository";
import { AmazonButton } from "./amazon-button";
import { ProductVisual } from "./product-visual";

export function FavoriteCard({ item, showCategory = true }: { item: FavoriteEntry; showCategory?: boolean }) {
  const { product, category } = item;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-card transition-shadow duration-300 hover:shadow-card-hover">
      <ProductVisual product={product} />
      <div className="flex flex-1 flex-col p-5 md:p-6">
        {showCategory && <p className="eyebrow">{category.name}</p>}
        <h3 className="mt-2 font-serif text-[1.45rem] leading-tight text-ink">
          {product.brand && <span className="sr-only">{product.brand} · </span>}
          {product.name}
        </h3>
        <p className="mt-2.5 text-[0.92rem] leading-relaxed text-ink-soft">{product.description}</p>
        <div className="mt-auto pt-6">
          <AmazonButton product={product} variant="outline" className="w-full" />
        </div>
      </div>
    </article>
  );
}
