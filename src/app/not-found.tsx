import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-4 font-serif text-[3rem] leading-none md:text-[4.5rem]">Esta página no existe</h1>
      <p className="mt-4 max-w-md text-ink-soft">Puede que el enlace haya cambiado. Te dejamos un par de caminos para seguir explorando.</p>
      <div className="mt-8 flex gap-3">
        <Link href="/favoritos" className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-ivory hover:bg-accent">Favoritos</Link>
        <Link href="/chollos" className="inline-flex h-11 items-center rounded-full border border-ink/15 px-5 text-sm font-medium hover:border-ink">Chollos</Link>
      </div>
    </section>
  );
}
