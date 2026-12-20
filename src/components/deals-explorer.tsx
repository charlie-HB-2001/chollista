"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import {
  defaultFilters,
  discountOptions,
  filterDeals,
  sortOptions,
  type DealFilterState,
  type FilterableDeal,
  type SortKey,
} from "@/lib/deal-filters";
import type { DealEntry } from "@/lib/repository";
import type { Category } from "@/lib/types";
import { DealCard } from "./deal-card";

type Item = DealEntry & FilterableDeal;

export function DealsExplorer({ deals, categories }: { deals: Item[]; categories: Category[] }) {
  const [filters, setFilters] = useState<DealFilterState>(defaultFilters);
  const [moreOpen, setMoreOpen] = useState(false);
  const results = useMemo(() => filterDeals(deals, filters), [deals, filters]);

  const set = <K extends keyof DealFilterState>(key: K, value: DealFilterState[K]) =>
    setFilters((f) => ({ ...f, [key]: value }));

  const activeCount =
    (filters.category !== "all" ? 1 : 0) + (filters.discount !== "all" ? 1 : 0) + (filters.sort !== "recent" ? 1 : 0);
  const isFiltered = activeCount > 0 || filters.query.trim() !== "";

  const chip = (active: boolean) =>
    `shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${
      active ? "border-ink bg-ink text-ivory" : "border-line bg-paper text-ink-soft hover:border-ink/40 hover:text-ink"
    }`;

  return (
    <div>
      {/* Zona de búsqueda y filtros */}
      <section aria-label="Buscar y filtrar chollos" className="rounded-3xl border border-line bg-paper p-4 shadow-card md:p-6">
        <div className="flex gap-2">
          <label className="relative flex-1">
            <span className="sr-only">¿Qué producto estás buscando?</span>
            <Search size={18} strokeWidth={1.5} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
            <input
              type="search"
              value={filters.query}
              onChange={(e) => set("query", e.target.value)}
              placeholder="¿Qué producto estás buscando?"
              className="h-12 w-full rounded-full border border-line bg-ivory pl-11 pr-4 text-[0.95rem] text-ink placeholder:text-muted focus:border-ink/40 focus:outline-none md:h-14 md:text-base"
              autoComplete="off"
              enterKeyHint="search"
            />
          </label>
          <button
            type="button"
            onClick={() => setMoreOpen((v) => !v)}
            aria-expanded={moreOpen}
            aria-controls="filtros-avanzados"
            className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line bg-ivory text-ink md:hidden"
            aria-label="Ordenar y filtrar por descuento"
          >
            <SlidersHorizontal size={18} strokeWidth={1.5} aria-hidden />
            {activeCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[0.68rem] font-medium text-white">
                {activeCount}
              </span>
            )}
          </button>
        </div>

        {/* Categorías */}
        <div className="mt-4" role="group" aria-label="Filtrar por categoría">
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
            <button type="button" className={chip(filters.category === "all")} aria-pressed={filters.category === "all"} onClick={() => set("category", "all")}>
              Todas las categorías
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                className={chip(filters.category === c.id)}
                aria-pressed={filters.category === c.id}
                onClick={() => set("category", c.id)}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {/* Orden y descuento */}
        <div
          id="filtros-avanzados"
          className={`${moreOpen ? "grid" : "hidden"} mt-4 gap-4 border-t border-line pt-4 md:grid md:grid-cols-[auto_1fr] md:items-center md:gap-8`}
        >
          <label className="flex items-center gap-3 text-sm">
            <span className="shrink-0 text-muted">Ordenar por</span>
            <select
              value={filters.sort}
              onChange={(e) => set("sort", e.target.value as SortKey)}
              className="h-10 flex-1 cursor-pointer rounded-full border border-line bg-ivory px-4 pr-8 text-sm text-ink focus:border-ink/40 focus:outline-none md:flex-none"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>

          <div className="flex flex-col gap-2 text-sm md:flex-row md:items-center md:gap-3" role="group" aria-label="Filtrar por descuento">
            <span className="shrink-0 text-muted">Descuento</span>
            <div className="grid grid-cols-4 rounded-full border border-line bg-ivory p-1 md:inline-grid md:w-auto">
              {discountOptions.map((o) => (
                <button
                  key={o.value}
                  type="button"
                  aria-pressed={filters.discount === o.value}
                  onClick={() => set("discount", o.value)}
                  className={`rounded-full px-2 py-1.5 text-[0.8rem] transition-colors md:px-4 ${
                    filters.discount === o.value ? "bg-ink text-ivory" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {o.label.replace("Más del ", "+")}
                  <span className="sr-only">{o.value !== "all" ? " de descuento" : ""}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Resultados */}
      <div className="mb-6 mt-8 flex items-center justify-between gap-4 text-sm" aria-live="polite">
        <p className="text-muted">
          {results.length === 1 ? "1 chollo" : `${results.length} chollos`}
          {isFiltered && " con estos filtros"}
        </p>
        {isFiltered && (
          <button
            type="button"
            onClick={() => setFilters(defaultFilters)}
            className="inline-flex items-center gap-1.5 text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-accent"
          >
            <X size={14} strokeWidth={1.5} aria-hidden /> Limpiar filtros
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {results.map((d) => (
            <li key={d.id}>
              <DealCard deal={d} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center rounded-3xl border border-dashed border-line px-6 py-16 text-center md:py-24">
          <p className="font-serif text-[2rem] leading-tight">No hemos encontrado productos</p>
          <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-ink-soft">
            Prueba con otras palabras, elige otra categoría o reduce el descuento mínimo.
          </p>
          <button
            type="button"
            onClick={() => setFilters(defaultFilters)}
            className="mt-6 inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-ivory hover:bg-accent"
          >
            Ver todos los chollos
          </button>
        </div>
      )}
    </div>
  );
}
