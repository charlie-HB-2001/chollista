import Image from "next/image";
import type { Product } from "@/lib/types";
import { categoryById } from "@/data/categories";
import { CategoryIcon, categoryTone } from "./category-icon";

const categoryName = Object.fromEntries(Object.entries(categoryById).map(([k, v]) => [k, v.name]));

/**
 * Imagen del producto. Si aún no hay imagen autorizada (API de Amazon o SiteStripe),
 * muestra una composición tipográfica sobria en lugar de una foto.
 */
export function ProductVisual({
  product,
  aspect = "aspect-[16/10] sm:aspect-[4/3]",
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  children,
}: {
  product: Product;
  aspect?: string;
  sizes?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={`relative overflow-hidden ${aspect} ${categoryTone[product.categoryId]}`}>
      {product.image ? (
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes={sizes}
          className="object-contain p-6 mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <CategoryIcon id={product.categoryId} size={20} className="absolute left-5 top-5 text-ink/40" />
          <div aria-hidden className="absolute inset-x-10 top-1/2 h-px -translate-y-[2.4rem] bg-ink/10" />
          <div aria-hidden className="absolute inset-x-10 top-1/2 h-px translate-y-[2.4rem] bg-ink/10" />
          <p className="text-center font-serif text-[2.1rem] italic leading-none tracking-[-0.01em] text-ink/70 transition-transform duration-500 group-hover:scale-[1.03]">
            {product.brand ?? categoryName[product.categoryId]}
          </p>
        </div>
      )}
      {children}
    </div>
  );
}
