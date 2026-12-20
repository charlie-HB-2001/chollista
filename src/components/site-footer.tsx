import Link from "next/link";
import { associateTag } from "@/lib/amazon";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-paper">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            Seleccionamos productos de Amazon España que recomendamos de verdad y ofertas que merece la pena mirar.
          </p>
        </div>
        <div>
          <p className="eyebrow">Explorar</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link className="text-ink-soft hover:text-ink" href="/favoritos">Favoritos</Link></li>
            <li><Link className="text-ink-soft hover:text-ink" href="/chollos">Chollos</Link></li>
            <li><Link className="text-ink-soft hover:text-ink" href="/sobre-nosotros">Sobre nosotros</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow">Información</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link className="text-ink-soft hover:text-ink" href="/transparencia">Transparencia y afiliación</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-6 text-xs leading-relaxed text-muted md:flex-row md:justify-between">
          <p>
            {associateTag()
              ? "Como Afiliado de Amazon, Chollista obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables."
              : "Chollista es un proyecto independiente y no está afiliado, patrocinado ni respaldado por Amazon."}
          </p>
          <p>Los precios y la disponibilidad pueden cambiar. Consulta siempre el precio final en Amazon.</p>
        </div>
      </div>
    </footer>
  );
}
