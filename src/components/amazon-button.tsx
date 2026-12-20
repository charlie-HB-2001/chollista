import { ArrowUpRight, Clock } from "lucide-react";
import { amazonLinkRel, amazonProductUrl } from "@/lib/amazon";
import type { Product } from "@/lib/types";

export function AmazonButton({
  product,
  label = "Ver en Amazon",
  variant = "solid",
  className = "",
}: {
  product: Product;
  label?: string;
  variant?: "solid" | "outline";
  className?: string;
}) {
  const href = amazonProductUrl(product.asin);
  const base =
    "inline-flex h-11 items-center justify-center gap-1.5 rounded-full px-5 text-sm font-medium transition-colors";

  if (!href) {
    return (
      <span
        className={`${base} cursor-not-allowed border border-dashed border-line text-muted ${className}`}
        title="Estamos verificando el enlace original de este producto."
      >
        <Clock size={15} strokeWidth={1.5} aria-hidden />
        Enlace pendiente de revisión
      </span>
    );
  }

  const styles =
    variant === "solid"
      ? "bg-ink text-ivory hover:bg-accent"
      : "border border-ink/15 text-ink hover:border-ink hover:bg-ink hover:text-ivory";

  return (
    <a
      href={href}
      target="_blank"
      rel={amazonLinkRel()}
      className={`${base} ${styles} ${className}`}
      aria-label={`${label}: ${product.name} (se abre en una pestaña nueva)`}
    >
      {label}
      <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden />
    </a>
  );
}
