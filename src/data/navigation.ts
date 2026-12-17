import { CreditCard, Home, Info, LucideIcon, Megaphone, Phone, Trophy } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "inicio", href: "#inicio", icon: Home },
  { label: "sobre", href: "#sobre", icon: Info },
  { label: "beneficios", href: "#beneficios", icon: Trophy },
  { label: "planos", href: "#planos", icon: CreditCard },
  { label: "depoimentos", href: "#depoimentos", icon: Megaphone },
  { label: "contato", href: "#contato", icon: Phone },
];
