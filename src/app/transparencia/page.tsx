import type { Metadata } from "next";
import { PageIntro } from "@/components/section-heading";
import { associateTag } from "@/lib/amazon";

export const metadata: Metadata = {
  title: "Transparencia y afiliación",
  description: "Cómo funcionan los enlaces a Amazon en Chollista, de dónde salen los precios y cómo nos financiamos.",
  alternates: { canonical: "/transparencia" },
};

export default function TransparenciaPage() {
  const isAffiliate = associateTag() !== null;

  return (
    <>
      <PageIntro eyebrow="Información" title="Transparencia y afiliación">
        <p>Queremos que sepas en todo momento qué hay detrás de cada enlace y de cada precio que ves en Chollista.</p>
      </PageIntro>

      <article className="container-page max-w-3xl space-y-12 text-[1rem] leading-relaxed text-ink-soft [&_h2]:font-serif [&_h2]:text-[1.9rem] [&_h2]:leading-tight [&_h2]:text-ink">
        <section>
          <h2>Enlaces a Amazon</h2>
          {isAffiliate ? (
            <>
              <p className="mt-3">
                Chollista participa en el Programa de Afiliados de Amazon EU, un programa de publicidad para afiliados
                diseñado para ofrecer a sitios web un modo de obtener comisiones por publicidad, publicitando e incluyendo
                enlaces a Amazon.es.
              </p>
              <p className="mt-3">
                <strong className="font-medium text-ink">Como Afiliado de Amazon, obtenemos ingresos por las compras adscritas que cumplen los requisitos aplicables.</strong>{" "}
                Esto no cambia el precio que pagas.
              </p>
            </>
          ) : (
            <p className="mt-3">
              Por ahora, los botones «Ver en Amazon» llevan a la ficha original del producto en Amazon España, sin ningún
              código de afiliado. Si en el futuro incorporamos enlaces de afiliado propios, lo indicaremos en esta página
              y junto a los enlaces.
            </p>
          )}
          <p className="mt-3">
            Los enlaces a Amazon se marcan como externos y se abren en una pestaña nueva.
          </p>
        </section>

        <section>
          <h2>Relación con Amazon y con las marcas</h2>
          <p className="mt-3">
            Chollista es un proyecto independiente. No está afiliado, patrocinado ni respaldado por Amazon ni por las marcas
            de los productos que aparecen en la web. Amazon y el logotipo de Amazon son marcas registradas de Amazon.com,
            Inc. o de sus afiliados.
          </p>
        </section>

        <section>
          <h2>Precios, descuentos y valoraciones</h2>
          <p className="mt-3">
            Los precios en Amazon cambian con frecuencia. Solo mostramos un precio como actual cuando está comprobado con
            una fuente autorizada. Cuando un precio procede de la publicación original de la oferta, lo indicamos como
            «precio de referencia» junto a su fecha.
          </p>
          <p className="mt-3">
            El precio, la disponibilidad y las condiciones de envío válidos son siempre los que muestra Amazon en el
            momento de la compra.
          </p>
        </section>

        <section>
          <h2>Imágenes y textos</h2>
          <p className="mt-3">
            Las descripciones de los productos son de redacción propia. Solo usaremos imágenes de producto procedentes de
            fuentes autorizadas, como las herramientas oficiales del programa de afiliados de Amazon.
          </p>
        </section>

        <section>
          <h2>Contacto</h2>
          <p className="mt-3">
            Si detectas un enlace roto, un dato incorrecto o quieres proponernos un producto, escríbenos. {/* TODO: añadir correo de contacto */}
            Muy pronto publicaremos aquí una dirección de contacto.
          </p>
        </section>
      </article>
    </>
  );
}
