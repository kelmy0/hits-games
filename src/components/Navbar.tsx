import { CreditCard, Home, Info, LucideIcon, Megaphone, Menu, Phone, Trophy } from "lucide-react";
import { useEffect, useState } from "react";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

const NAV_ITEMS: NavItem[] = [
  { label: "inicio", href: "#inicio", icon: Home },
  { label: "sobre", href: "#sobre", icon: Info },
  { label: "beneficios", href: "#beneficios", icon: Trophy },
  { label: "planos", href: "#planos", icon: CreditCard },
  { label: "depoimentos", href: "#depoimentos", icon: Megaphone },
  { label: "contato", href: "#contato", icon: Phone },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isAnimatingIn, setIsAnimatingIn] = useState<boolean>(false);

  const openMenu = () => {
    setIsOpen(true);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsAnimatingIn(true);
      });
    });
  };

  const closeMenu = () => {
    setIsAnimatingIn(false);
    setTimeout(() => {
      setIsOpen(false);
    }, 300);
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 bg-surface-card text-text-main">
      <div className="mx-auto flex items-center justify-between px-6 py-4">
        <a href="#inicio" className="text-lg font-bold tracking-wider uppercase hover:text-text-muted active:text-link-active">
          HITS GAMES
        </a>

        {/* Desktop Nav*/}
        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-6 text-sm">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-text-main font-semibold transition-colors duration-200 hover:text-text-muted active:text-link-active"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Hamburger Button (Mobile) */}
        <button
          type="button"
          onClick={openMenu}
          aria-label="Abrir menu"
          className="md:hidden rounded-lg border border-text-main/30 p-2 text-text-main transition-colors duration-200 hover:text-text-muted cursor-pointer active:text-link-active"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile Hamburger Menu */}
      {isOpen && (
        <div
          onClick={closeMenu}
          className={`fixed inset-0 z-50 flex justify-end bg-black/50 transition-opacity duration-300 ease-out md:hidden ${
            isAnimatingIn ? "opacity-100" : "opacity-0"
          }`}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className={`flex h-full w-full max-w-sm flex-col justify-between bg-surface-card p-6 transition-transform duration-300 ease-out ${
              isAnimatingIn ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div>
              <div className="flex items-center justify-between border-b border-text-main/30 pb-4">
                <span className="text-base font-bold tracking-wider uppercase">MENU</span>
                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Fechar menu"
                  className="p-1 text-text-main cursor-pointer transition-colors duration-200 hover:text-text-muted active:text-link-active"
                >
                  <Menu className="h-6 w-6" />
                </button>
              </div>

              <nav aria-label="Menu mobile" className="mt-6 flex flex-col gap-3">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={closeMenu}
                      className="flex items-center justify-between font-semibold border-b border-text-main/25 py-3 text-lg text-text-main transition-colors duration-200 hover:text-text-muted active:text-link-active"
                    >
                      <span>{item.label}</span>
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </nav>
            </div>

            <p className="border-t border-text-main/30 pt-4 text-center text-xs text-text-main/80">© 2026 Hits Games. Todos os direitos reservados</p>
          </aside>
        </div>
      )}
    </header>
  );
}
