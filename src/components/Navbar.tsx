import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV_ITEMS } from "../data/navigation";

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
        <a href="#inicio" className="text-lg font-bold tracking-wider uppercase">
          HITS GAMES
        </a>

        {/* Desktop Nav*/}
        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-6 text-sm">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="font-semibold transition-colors duration-200">
              {item.label}
            </a>
          ))}
        </nav>

        {/* Hamburger Button (Mobile) */}
        <button
          type="button"
          onClick={openMenu}
          aria-label="Abrir menu"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="md:hidden rounded-lg border border-text-main/30 p-2 text-text-main transition-colors duration-200 hover:text-text-muted cursor-pointer active:text-link-active"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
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
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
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
                  <X aria-hidden="true" className="h-8 w-8" />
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
                      className="flex items-center justify-between font-semibold border-b border-text-main/25 py-3 text-lg transition-colors duration-200"
                    >
                      <span>{item.label}</span>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </a>
                  );
                })}
              </nav>
            </div>

            <p className="border-t border-text-main/30 pt-4 text-center text-sm text-text-main">© 2026 Hits Games. Todos os direitos reservados</p>
          </aside>
        </div>
      )}
    </header>
  );
}
