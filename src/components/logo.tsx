import Image from "next/image";
import Link from "next/link";
import logoMark from "../../public/logo-mark.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-2.5 ${className}`} aria-label="Chollista, ir al inicio">
      <Image src={logoMark} alt="" width={34} height={34} priority className="h-8 w-8 md:h-[34px] md:w-[34px]" />
      <span className="font-serif text-[1.65rem] leading-none tracking-[-0.01em] text-ink">Chollista</span>
    </Link>
  );
}
