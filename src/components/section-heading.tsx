import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  linkLabel,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="mt-3 font-serif text-[2.2rem] leading-[1.05] tracking-[-0.01em] md:text-[2.8rem]">{title}</h2>
        {description && <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">{description}</p>}
      </div>
      {href && (
        <Link href={href} className="group inline-flex items-center gap-2 text-sm font-medium text-ink">
          <span className="border-b border-ink/20 pb-0.5 transition-colors group-hover:border-accent">{linkLabel}</span>
          <ArrowRight size={16} strokeWidth={1.5} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
      )}
    </div>
  );
}

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="container-page pb-10 pt-12 md:pb-14 md:pt-20">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-4 max-w-4xl font-serif text-[2.9rem] leading-[1] tracking-[-0.015em] md:text-[4.6rem]">{title}</h1>
      {children && <div className="mt-5 max-w-2xl text-[1.02rem] leading-relaxed text-ink-soft md:text-lg">{children}</div>}
    </section>
  );
}
