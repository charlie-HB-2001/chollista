import { Check } from "lucide-react";
import { formatDate, formatPrice } from "@/lib/format";
import type { DealEntry } from "@/lib/repository";
import { AmazonButton } from "./amazon-button";
import { ProductVisual } from "./product-visual";

export function DealCard({ deal }: { deal: DealEntry }) {
  const { product, category, pricing, rating } = deal;
  const verified = pricing.verifiedAt !== null;
  const hasPrice = pricing.price !== null;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-card transition-shadow duration-300 hover:shadow-card-hover">
      <ProductVisual product={product} aspect="aspect-[16/9] sm:aspect-[16/11]">
        {pricing.discountPercent !== null && (
          <span className="absolute right-4 top-4 rounded-full bg-ink px-3 py-1.5 text-[0.8rem] font-medium tabular-nums tracking-tight text-ivory">
            −{pricing.discountPercent} %
          </span>
        )}
      </ProductVisual>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="rounded-full bg-accent-soft px-2.5 py-1 font-medium text-accent">{category.name}</span>
          <time dateTime={deal.publishedAt} className="text-muted">
            {formatDate(deal.publishedAt)}
          </time>
        </div>

        <h3 className="mt-4 font-serif text-[1.5rem] leading-tight text-ink">{deal.headline}</h3>
        <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-soft">{deal.summary}</p>

        <ul className="mt-4 space-y-1.5 text-[0.85rem] text-ink-soft">
          {deal.highlights.slice(0, 3).map((h) => (
            <li key={h} className="flex gap-2">
              <Check size={15} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent" aria-hidden />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          {hasPrice && (
            <div className="mb-4 border-t border-line pt-4">
              <div className="flex items-baseline gap-3">
                <span className="text-[1.6rem] font-medium tabular-nums tracking-tight text-ink">
                  {formatPrice(pricing.price!)}
                </span>
                {pricing.previousPrice !== null && (
                  <span className="text-sm tabular-nums text-muted line-through decoration-muted/60">
                    {formatPrice(pricing.previousPrice)}
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                {verified ? (
                  <>Precio comprobado el {formatDate(pricing.verifiedAt!)}.</>
                ) : (
                  <>
                    Precio de referencia del {formatDate(pricing.observedAt)}, pendiente de actualizar.
                    Consulta el precio actual en Amazon.
                  </>
                )}
              </p>
              {rating && rating.verifiedAt && (
                <p className="mt-1 text-xs text-muted">
                  Valoración {rating.value.toLocaleString("es-ES")}/5 ({rating.count.toLocaleString("es-ES")} opiniones)
                </p>
              )}
            </div>
          )}
          <AmazonButton product={product} label="Ver oferta en Amazon" className="w-full" />
        </div>
      </div>
    </article>
  );
}
