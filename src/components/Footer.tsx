import { Mail, Phone } from "lucide-react";
import { ReactNode } from "react";

interface NavItem {
  label: string;
  href: string;
}

interface SocialItem {
  id: string;
  name: string;
  href: string;
  icon: ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { label: "inicio", href: "#inicio" },
  { label: "sobre", href: "#sobre" },
  { label: "beneficios", href: "#beneficios" },
  { label: "planos", href: "#planos" },
  { label: "depoimentos", href: "#depoimentos" },
];

const SOCIAL_ITEMS: SocialItem[] = [
  {
    id: "instagram",
    name: "Instagram",
    href: "https://instagram.com/kelmy0",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-full w-full" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: "x",
    name: "X",
    href: "https://x.com/kelmy_0",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    id: "github",
    name: "GitHub",
    href: "https://github.com/kelmy0",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    ),
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    href: "https://linkedin.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer id="footer">
      <div className="flex w-full flex-col items-center justify-center gap-4 overflow-hidden bg-surface-footer px-4 py-10 text-text-main md:gap-[3.33vw] md:px-[4.44vw] md:py-[4.44vw]">
        {/* Top */}
        <div className="flex w-full flex-col gap-6 py-4 text-center md:flex-row md:justify-between md:px-[2.22vw] md:py-[1.11vw]">
          {/* Brand (desktop) */}
          <div className="hidden w-full flex-col items-start gap-[0.56vw] text-left md:flex">
            <a href="#inicio" className="font-bold text-[clamp(1.25rem,calc(0.964rem+0.595vw),1.5rem)] ">
              Hits Games
            </a>
            <p className="text-text-main/90 text-[clamp(1rem,calc(0.857rem+0.298vw),1.125rem)]">Os maiores sucessos em um único lugar.</p>
          </div>

          {/* Footer nav */}
          <div className="flex w-full flex-col items-center gap-3 text-center md:gap-[1.11vw]">
            <h2 className="font-bold uppercase tracking-wide text-[clamp(1.25rem,calc(0.964rem+0.595vw),1.5rem)]">Navegação</h2>
            <nav aria-label="Navegação do rodapé" className="flex flex-col gap-3 md:gap-[1.11vw]">
              {NAV_ITEMS.map((item) => (
                <a key={item.href} href={item.href} className="capitalize underline text-[clamp(1rem,calc(0.857rem+0.298vw),1.25rem)] ">
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div id="contato" className="flex w-full flex-col items-center gap-3 md:gap-[1.11vw]">
            <h2 className="font-bold uppercase tracking-wide text-[clamp(1.25rem,calc(0.964rem+0.595vw),1.5rem)]">Contato</h2>
            <div className="flex flex-col items-center gap-3 text-center md:gap-[1.11vw]">
              <div className="flex items-center gap-3">
                <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-text-main md:h-5 md:w-5" />
                <a href="mailto:contato@hitsgames.com.br" className="underline text-[clamp(1rem,calc(0.857rem+0.298vw),1.25rem)] ">
                  contato@hitsgames.com.br
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-text-main md:h-5 md:w-5" />
                <a href="tel:+5548123457432" className="underline text-[clamp(1rem,calc(0.857rem+0.298vw),1.25rem)] ">
                  +55 48 123457432
                </a>
              </div>

              {/* Social links */}
              <div className="flex items-center justify-center gap-4 pt-1 md:gap-[1.11vw] md:pt-[0.28vw]">
                {SOCIAL_ITEMS.map(({ id, name, href, icon }) => (
                  <a
                    key={id}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={name}
                    className="flex h-6 w-6 items-center justify-center text-text-main transition-opacity duration-200 hover:opacity-75 md:h-[clamp(1.75rem,calc(1.464rem+0.595vw),2.25rem)] md:w-[clamp(1.75rem,calc(1.464rem+0.595vw),2.25rem)]"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex w-full flex-col gap-6 border-t-2 border-text-main pt-5 text-center md:flex-row-reverse md:items-center md:justify-between md:px-[2.22vw] md:pt-[2.22vw] md:text-start">
          {/* Legal links */}
          <div className="flex w-full items-center justify-center gap-3 p-3 text-[clamp(1rem,calc(0.857rem+0.298vw),1.25rem)] md:justify-end md:gap-[1.11vw] md:p-[0.83vw]">
            <a href="#politica-de-privacidade" className="border-r border-text-main pe-4 underline transition-colors duration-200  md:pe-[1.11vw]">
              Políticas de privacidade
            </a>
            <a href="#termos-de-uso" className="pe-4 underline transition-colors duration-200  md:pe-[1.11vw]">
              Termos de uso
            </a>
          </div>

          <span className="w-full font-semibold text-[clamp(1rem,calc(0.857rem+0.298vw),1.25rem)]">© 2026 Hits Games. Todos os direitos reservados</span>
        </div>
      </div>
    </footer>
  );
}
