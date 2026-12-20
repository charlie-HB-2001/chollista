import { normalize } from "./format";
import type { CategoryId } from "./types";

export type SortKey = "recent" | "discount" | "price-asc" | "price-desc";
export type DiscountKey = "all" | "20" | "30" | "50";

export interface DealFilterState {
  query: string;
  category: CategoryId | "all";
  sort: SortKey;
  discount: DiscountKey;
}

export const defaultFilters: DealFilterState = { query: "", category: "all", sort: "recent", discount: "all" };

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: "recent", label: "Más recientes" },
  { value: "discount", label: "Mayor descuento" },
  { value: "price-asc", label: "Menor precio" },
  { value: "price-desc", label: "Mayor precio" },
];

export const discountOptions: { value: DiscountKey; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "20", label: "Más del 20 %" },
  { value: "30", label: "Más del 30 %" },
  { value: "50", label: "Más del 50 %" },
];

/** Forma mínima que necesita el filtro (desacoplada del modelo completo). */
export interface FilterableDeal {
  categoryId: CategoryId;
  publishedAt: string;
  searchText: string;
  price: number | null;
  discountPercent: number | null;
}

export function buildSearchText(parts: (string | null | undefined)[]): string {
  return normalize(parts.filter(Boolean).join(" "));
}

export function filterDeals<T extends FilterableDeal>(items: T[], f: DealFilterState): T[] {
  const terms = normalize(f.query).split(/\s+/).filter(Boolean);
  const minDiscount = f.discount === "all" ? null : Number(f.discount);

  const out = items.filter((d) => {
    if (f.category !== "all" && d.categoryId !== f.category) return false;
    if (minDiscount !== null && (d.discountPercent ?? -1) <= minDiscount) return false;
    return terms.every((t) => d.searchText.includes(t));
  });

  // Los elementos sin dato van siempre al final.
  const nullsLast = (a: number | null, b: number | null, dir: 1 | -1) => {
    if (a === null && b === null) return 0;
    if (a === null) return 1;
    if (b === null) return -1;
    return (a - b) * dir;
  };

  const byRecent = (a: T, b: T) => b.publishedAt.localeCompare(a.publishedAt);
  const sorters: Record<SortKey, (a: T, b: T) => number> = {
    recent: byRecent,
    discount: (a, b) => nullsLast(a.discountPercent, b.discountPercent, -1) || byRecent(a, b),
    "price-asc": (a, b) => nullsLast(a.price, b.price, 1) || byRecent(a, b),
    "price-desc": (a, b) => nullsLast(a.price, b.price, -1) || byRecent(a, b),
  };
  return [...out].sort(sorters[f.sort]);
}
