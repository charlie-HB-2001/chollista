import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Sobre nosotros",
  description: "Quiénes somos y cómo seleccionamos los productos y las ofertas de Amazon España que publicamos en Chollista.",
  alternates: { canonical: "/sobre-nosotros" },
};

const principles = [
  {
    title: "Elegimos menos, pero mejor",
    text: "Preferimos una lista corta de productos que funcionan a un escaparate infinito. Cada favorito tiene un motivo para estar aquí.",
  },
  {
    title: "No inventamos datos",
    text: "No publicamos precios, descuentos ni valoraciones que no podamos respaldar. Cuando un dato procede de una fuente sin verificar, lo indicamos junto al producto.",
  },
  {
    title: "Te llevamos a la ficha original",
    text: "Cada botón abre la página del producto en Amazon España, en una pestaña nueva, para que compruebes precio, disponibilidad y condiciones.",
  },
  {
    title: "Somos transparentes",
    text: "Si en algún momento ganamos una comisión por una compra, lo explicamos con claridad. No cambia lo que pagas ni lo que recomendamos.",
  },
];

export default function SobreNosotrosPage() {
  return (
    <>
      <PageIntro eyebrow="Sobre nosotros" title={<>Descubrir lo bueno <em className="text-accent">lleva tiempo.</em></>}>
        <p>
          Chollista nace para ahorrarte ese tiempo. Revisamos productos y ofertas de Amazon España y nos quedamos solo con
          lo que de verdad merece la pena, explicado con claridad y sin ruido.
        </p>
      </PageIntro>

      <section className="container-page">
        <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
          {principles.map((p, i) => (
            <div key={p.title} className="bg-paper p-7 md:p-10">
              <span className="font-serif text-xl text-accent">0{i + 1}</span>
              <h2 className="mt-3 font-serif text-[1.8rem] leading-tight">{p.title}</h2>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page mt-20 grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
        <h2 className="font-serif text-[2.2rem] leading-[1.05] md:text-[2.8rem]">Dos formas de explorar</h2>
        <div className="space-y-6 text-[1rem] leading-relaxed text-ink-soft">
          <p>
            <Link href="/favoritos" className="font-medium text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-accent">Favoritos</Link>{" "}
            es nuestra selección permanente: productos que recomendaríamos aunque no estuvieran rebajados.
          </p>
          <p>
            <Link href="/chollos" className="font-medium text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-accent">Chollos</Link>{" "}
            recoge ofertas puntuales, con su fecha de publicación. Los precios cambian rápido, así que siempre te
            recomendamos comprobarlos en Amazon antes de comprar.
          </p>
          <p>
            Chollista es un proyecto independiente. No tenemos ninguna relación oficial con Amazon y no estamos
            patrocinados por las marcas que aparecen en la web.{" "}
            <Link href="/transparencia" className="text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-accent">Más sobre transparencia y afiliación</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
