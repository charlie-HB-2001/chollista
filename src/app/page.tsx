import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DealCard } from "@/components/deal-card";
import { FavoriteCard } from "@/components/favorite-card";
import { SectionHeading } from "@/components/section-heading";
import { JsonLd } from "@/components/json-ld";
import { getDeals, getFavorites, getFeaturedFavorites, getFavoritesByCategory, getLatestDeals } from "@/lib/repository";
import { site } from "@/lib/site";
import logoMark from "../../public/logo-mark.png";

export const metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const featured = getFeaturedFavorites(8);
  const latest = getLatestDeals(3);
  const favCount = getFavorites().length;
  const dealCount = getDeals().length;
  const groups = getFavoritesByCategory();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: site.name,
          url: site.url,
          logo: `${site.url}/logo-mark.png`,
        }}
      />

      {/* Presentación */}
      <section className="relative overflow-hidden">
        <div className="container-page relative grid items-center gap-12 pb-16 pt-12 md:grid-cols-[1.25fr_1fr] md:pb-24 md:pt-20">
          <div>
            <p className="eyebrow">Amazon España, con criterio</p>
            <h1 className="mt-5 font-serif text-[2.75rem] leading-[0.98] tracking-[-0.02em] sm:text-[4rem] md:text-[5.2rem]">
              Lo que merece la pena,
              <br />
              <em className="text-accent">y cuándo comprarlo.</em>
            </h1>
            <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink-soft md:text-lg">
              Una selección de productos que recomendamos de verdad y las ofertas que vale la pena mirar. Sin ruido,
              sin precios inventados.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/favoritos" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-[0.95rem] font-medium text-ivory transition-colors hover:bg-accent">
                Ver Favoritos <ArrowRight size={17} strokeWidth={1.5} aria-hidden />
              </Link>
              <Link href="/chollos" className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-ink/15 px-6 text-[0.95rem] font-medium text-ink transition-colors hover:border-ink">
                Ver Chollos
              </Link>
            </div>
          </div>

          <div aria-hidden className="relative hidden aspect-square md:block">
            <div className="absolute inset-[6%] rounded-full bg-sand" />
            <div className="absolute inset-[18%] rounded-full border border-line" />
            <Image src={logoMark} alt="" className="absolute inset-[24%] h-[52%] w-[52%] opacity-95" priority />
            <div className="absolute bottom-[8%] left-0 rounded-2xl border border-line bg-paper/90 px-5 py-4 shadow-card backdrop-blur">
              <p className="font-serif text-4xl leading-none">{favCount}</p>
              <p className="mt-1 text-xs text-muted">favoritos seleccionados</p>
            </div>
            <div className="absolute right-0 top-[10%] rounded-2xl border border-line bg-paper/90 px-5 py-4 shadow-card backdrop-blur">
              <p className="font-serif text-4xl leading-none">{groups.length}</p>
              <p className="mt-1 text-xs text-muted">categorías</p>
            </div>
          </div>
        </div>
      </section>

      {/* Accesos destacados */}
      <section className="container-page grid gap-4 md:grid-cols-2 md:gap-6">
        <Link href="/favoritos" className="group relative isolate flex min-h-[17rem] flex-col justify-between overflow-hidden rounded-3xl bg-ink p-7 text-ivory md:min-h-[21rem] md:p-10">
          <div className="flex items-center justify-between">
            <p className="eyebrow !text-ivory/60">Sección</p>
            <span className="text-sm tabular-nums text-ivory/60">{favCount} productos</span>
          </div>
          <div>
            <h2 className="font-serif text-[3rem] leading-none md:text-[4rem]">Favoritos</h2>
            <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-ivory/75">
              Los productos que usamos y recomendamos, ordenados por categoría. Una lista que se cuida, no que se llena.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
              Explorar favoritos
              <ArrowRight size={16} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
          </div>
          <div aria-hidden className="pointer-events-none absolute -z-10 -right-10 -top-10 h-56 w-56 rounded-full border border-ivory/10" />
          <div aria-hidden className="pointer-events-none absolute -z-10 -right-2 -top-2 h-40 w-40 rounded-full border border-accent/40" />
        </Link>

        <Link href="/chollos" className="group relative isolate flex min-h-[17rem] flex-col justify-between overflow-hidden rounded-3xl border border-line bg-paper p-7 shadow-card transition-shadow hover:shadow-card-hover md:min-h-[21rem] md:p-10">
          <div className="flex items-center justify-between">
            <p className="eyebrow">Sección</p>
            <span className="text-sm tabular-nums text-muted">{dealCount} ofertas recientes</span>
          </div>
          <div>
            <h2 className="font-serif text-[3rem] leading-none md:text-[4rem]">Chollos</h2>
            <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-ink-soft">
              Ofertas puntuales con buscador y filtros por categoría, precio y descuento. Siempre con la fecha a la vista.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink">
              Ver los últimos chollos
              <ArrowRight size={16} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
          </div>
          <div aria-hidden className="pointer-events-none absolute -z-10 -right-12 -top-12 h-56 w-56 rounded-full bg-accent-soft" />
        </Link>
      </section>

      {/* Selección de favoritos */}
      <section className="container-page mt-24 md:mt-32">
        <SectionHeading
          eyebrow="Selección"
          title="Algunos de nuestros favoritos"
          description="Productos que repetimos y que recomendaríamos a cualquiera de casa."
          href="/favoritos"
          linkLabel="Ver todos los favoritos"
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {featured.map((f) => (
            <li key={f.id}>
              <FavoriteCard item={f} />
            </li>
          ))}
        </ul>
      </section>

      {/* Últimos chollos */}
      <section className="mt-24 bg-sand/60 py-20 md:mt-32 md:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Recién publicados"
            title="Últimos chollos"
            description="Precios de referencia según la fuente original. Compruébalos siempre en Amazon antes de comprar."
            href="/chollos"
            linkLabel="Buscar en todos los chollos"
          />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {latest.map((d) => (
              <li key={d.id}>
                <DealCard deal={d} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Cómo elegimos */}
      <section className="container-page mt-24 md:mt-32">
        <div className="grid gap-10 border-t border-line pt-12 md:grid-cols-[1fr_2fr] md:gap-16">
          <h2 className="font-serif text-[2.2rem] leading-[1.05] md:text-[2.8rem]">Cómo elegimos</h2>
          <dl className="grid gap-8 sm:grid-cols-3">
            {[
              ["Selección propia", "Solo publicamos productos que conocemos o que cumplen lo que prometen."],
              ["Datos honestos", "No inventamos precios, descuentos ni valoraciones. Si un dato no está verificado, lo decimos."],
              ["Enlace directo", "Cada botón lleva a la ficha original del producto en Amazon España."],
            ].map(([t, d], i) => (
              <div key={t}>
                <dt className="flex items-baseline gap-3">
                  <span className="font-serif text-lg text-accent">0{i + 1}</span>
                  <span className="font-medium">{t}</span>
                </dt>
                <dd className="mt-2 text-[0.92rem] leading-relaxed text-ink-soft">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
