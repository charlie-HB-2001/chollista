import { Baby, Cpu, CookingPot, Droplets, Package, ShoppingBasket, Sparkles, Wind } from "lucide-react";
import type { CategoryId } from "@/lib/types";

const icons: Record<CategoryId, typeof Cpu> = {
  tecnologia: Cpu,
  "limpieza-hogar": Sparkles,
  cocina: CookingPot,
  belleza: Droplets,
  "cuidado-personal": Wind,
  "basicos-casa": ShoppingBasket,
  "ninos-familia": Baby,
  otros: Package,
};

export function CategoryIcon({ id, size = 20, strokeWidth = 1.25, className }: { id: CategoryId; size?: number; strokeWidth?: number; className?: string }) {
  const Icon = icons[id];
  return <Icon size={size} strokeWidth={strokeWidth} className={className} aria-hidden />;
}

export const categoryTone: Record<CategoryId, string> = {
  tecnologia: "bg-tone-2",
  "limpieza-hogar": "bg-tone-3",
  cocina: "bg-tone-1",
  belleza: "bg-tone-4",
  "cuidado-personal": "bg-tone-5",
  "basicos-casa": "bg-tone-6",
  "ninos-familia": "bg-tone-7",
  otros: "bg-tone-8",
};
