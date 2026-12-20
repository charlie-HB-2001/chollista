import { describe, expect, it } from "vitest";
import { buildSearchText, defaultFilters, filterDeals, type FilterableDeal } from "@/lib/deal-filters";
import { getDeals } from "@/lib/repository";

const items = getDeals().map((d) => ({
  id: d.id,
  categoryId: d.categoryId,
  publishedAt: d.publishedAt,
  price: d.pricing.price,
  discountPercent: d.pricing.discountPercent,
  searchText: buildSearchText([d.headline, d.product.name, d.product.brand, d.product.description, d.summary, ...d.highlights, ...(d.product.keywords ?? [])]),
})) satisfies (FilterableDeal & { id: string })[];

const ids = (r: { id: string }[]) => r.map((x) => x.id);

describe("filterDeals", () => {
  it("ordena por más recientes por defecto", () => {
    expect(ids(filterDeals(items, defaultFilters))).toEqual([
      "deal-2026-12-20-mizon-colageno",
      "deal-2026-12-14-little-live-pets-mango",
      "deal-2026-12-14-tapo-c200",
    ]);
  });

  it("busca por nombre, sin tildes ni mayúsculas", () => {
    expect(ids(filterDeals(items, { ...defaultFilters, query: "CAMARA" }))).toEqual(["deal-2026-12-14-tapo-c200"]);
  });

  it("busca por marca y por palabras de la descripción", () => {
    expect(ids(filterDeals(items, { ...defaultFilters, query: "mizon" }))).toEqual(["deal-2026-12-20-mizon-colageno"]);
    expect(ids(filterDeals(items, { ...defaultFilters, query: "colágeno marino" }))).toEqual(["deal-2026-12-20-mizon-colageno"]);
  });

  it("combina categoría, búsqueda y orden", () => {
    const r = filterDeals(items, { query: "cámara", category: "tecnologia", sort: "discount", discount: "all" });
    expect(ids(r)).toEqual(["deal-2026-12-14-tapo-c200"]);
    expect(filterDeals(items, { query: "cámara", category: "belleza", sort: "recent", discount: "all" })).toHaveLength(0);
  });

  it("filtra por descuento mínimo", () => {
    expect(filterDeals(items, { ...defaultFilters, discount: "50" }).map((d) => d.discountPercent)).toEqual([59]);
    expect(filterDeals(items, { ...defaultFilters, discount: "30" })).toHaveLength(3);
  });

  it("ordena por descuento y por precio", () => {
    expect(filterDeals(items, { ...defaultFilters, sort: "discount" }).map((d) => d.discountPercent)).toEqual([59, 42, 38]);
    expect(filterDeals(items, { ...defaultFilters, sort: "price-asc" }).map((d) => d.price)).toEqual([12.43, 24.95, 28.73]);
    expect(filterDeals(items, { ...defaultFilters, sort: "price-desc" }).map((d) => d.price)).toEqual([28.73, 24.95, 12.43]);
  });
});
