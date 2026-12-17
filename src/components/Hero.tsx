import { ArrowRight } from "lucide-react";
import gow2018 from "/src/assets/grid/gow2018.webp";
import gowr from "/src/assets/grid/gowr.webp";
import tlou1 from "/src/assets/grid/tlou1.webp";
import tlou2 from "/src/assets/grid/tlou2.webp";
import un4 from "/src/assets/grid/un4.webp";
import un2 from "/src/assets/grid/un2.webp";
import wd2 from "/src/assets/grid/wd2.webp";
import fh6 from "/src/assets/grid/fh6.webp";
import gta5 from "/src/assets/grid/gta5.webp";

interface HeroCover {
  id: string;
  src: string;
  alt: string;
}

const HERO_COVERS: HeroCover[] = [
  { id: "gow2018", src: gow2018, alt: "God of War 2018" },
  { id: "gowr", src: gowr, alt: "God of war Ragnarök" },
  { id: "tlou1", src: tlou1, alt: "The Last of Us Part I" },
  { id: "tlou2", src: tlou2, alt: "The Last of Us Part II" },
  { id: "un4", src: un4, alt: "Uncharted 4: A Thief's End" },
  { id: "un2", src: un2, alt: "Uncharted 2: Among Thieves" },
  { id: "wd2", src: wd2, alt: "Watch Dogs 2" },
  { id: "fh6", src: fh6, alt: "Forza Horizon 6" },
  { id: "gta5", src: gta5, alt: "Grand Theft Auto V" },
];

export default function Hero() {
  return (
    <section id="inicio">
      {/* ==================== MOBILE (< md) ==================== */}
      <div className="relative flex w-full flex-col items-center gap-6 overflow-hidden rounded-2xl bg-surface-dark px-4 py-8 md:hidden">
        <div aria-hidden="true" className="hero-gradient-mobile pointer-events-none absolute inset-0 z-10" />

        {/* title + desc */}
        <div className="z-20 flex w-full flex-col gap-2 p-0">
          <h1 className="text-[2rem] font-bold leading-tight text-text-main">
            Os maiores sucessos em <span className="text-brand-accent">um único lugar</span>
          </h1>

          <p className="leading-relaxed text-text-main">
            Jogue mais de 600 títulos — dos indies aclamados aos grandes lançamentos AAA — com 10 novos jogos adicionados todo mês. Tudo em uma única assinatura.
          </p>
        </div>

        {/* grid */}
        <div className="relative z-0 flex w-full items-center justify-center overflow-hidden rounded-xl p-0 h-[72vw] max-h-72.5">
          <div className="mx-auto grid h-[87.06vw] w-[87.06vw] rotate-15 max-h-87.5 max-w-87.5 shrink-0 grid-cols-3 grid-rows-3 gap-4 p-0">
            {HERO_COVERS.map((cover) => (
              <div key={cover.id} className="overflow-hidden rounded-xl bg-surface-card">
                <img src={cover.src} alt={cover.alt} loading="eager" decoding="async" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* button + text */}
        <div className="z-20 flex w-full flex-col items-center text-center gap-4 p-0">
          <a
            href="#planos"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-primary px-8 py-4 font-bold text-text-main transition-colors duration-200 hover:bg-surface-card active:bg-bg-ends"
          >
            <span>Explorar planos</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <p className="text-base text-text-main">A partir de R$ 45/mês • 35% de desconto no plano anual</p>
        </div>
      </div>

      {/* ==================== DESKTOP (md+) ==================== */}
      <div className="relative hidden w-full overflow-hidden rounded-2xl bg-surface-dark md:flex md:flex-row md:items-stretch md:gap-[1.67vw] md:pl-[5.56vw] md:pr-0">
        {/* left side */}
        <div aria-hidden="true" className="hero-gradient-desktop pointer-events-none absolute inset-0 z-10" />

        <div className="z-20 flex flex-1 flex-col justify-center gap-[2.78vw] md:min-h-[26.04vw] md:py-[3.33vw]">
          <div className="flex flex-col gap-[1.11vw]">
            <h1 className="font-bold leading-[1.12] text-text-main text-[clamp(2rem,calc(0.857rem+2.381vw),3rem)]">
              Os maiores sucessos em <span className="text-brand-accent">um único lugar</span>
            </h1>

            <p className="max-w-[34ch] leading-relaxed text-text-main font-normal text-[clamp(1rem,calc(0.714rem+0.595vw),1.25rem)]">
              Jogue mais de 600 títulos — dos indies aclamados aos grandes lançamentos AAA — com 10 novos jogos adicionados todo mês. Tudo em uma única assinatura.
            </p>
          </div>

          <div className="flex flex-col items-start gap-[0.69vw]">
            <a
              href="#planos"
              className="font-bold inline-flex items-center justify-center gap-2 rounded-lg bg-brand-primary px-[2.22vw] py-[1.11vw] text-[clamp(1rem,calc(0.714rem+0.595vw),1.25rem)] text-text-main transition-colors duration-200 hover:bg-surface-card active:bg-bg-ends"
            >
              <span>Explorar planos</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <p className="text-[clamp(1rem,calc(0.857rem+0.298vw),1.125rem)] text-text-main font-normal">A partir de R$ 45/mês • 35% de desconto no plano anual</p>
          </div>
        </div>

        {/* Right side */}
        <div className="relative flex-1 md:min-h-[29.42vw]">
          {/* Ellipse */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[-1.53vw] top-1/2 z-0 h-[52.08vw] w-[52.08vw] translate-y-[-58%] rounded-full bg-border-highlight blur-[13.89vw]"
          />

          {/* Grid */}
          <div className="absolute left-0 top-1/2 z-10 grid h-[41.67vw] w-[41.67vw] translate-y-[-56%] rotate-15 grid-cols-3 grid-rows-3 gap-[1.11vw] p-0 opacity-50">
            {HERO_COVERS.map((cover) => (
              <div key={cover.id} className="overflow-hidden rounded-xl bg-surface-card">
                <img src={cover.src} alt={cover.alt} loading="eager" decoding="async" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
