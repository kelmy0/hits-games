import { ArrowRight } from "lucide-react";
import { cover } from "../assets/convers";

const HERO_COVERS = [
  cover("gow2018", "God of War 2018"),
  cover("gowr", "God of War Ragnarök"),
  cover("tlou1", "The Last of Us Part I"),
  cover("tlou2", "The Last of Us Part II"),
  cover("un4", "Uncharted 4: A Thief's End"),
  cover("un2", "Uncharted 2: Among Thieves"),
  cover("wd2", "Watch Dogs 2"),
  cover("fh6", "Forza Horizon 6"),
  cover("gta5", "Grand Theft Auto V"),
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
                <img
                  src={cover.src}
                  srcSet={cover.srcSet}
                  sizes="(min-width: 768px) 13vw, (min-width: 402px) 106px, 27vw"
                  alt={cover.alt}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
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
                <img
                  src={cover.src}
                  srcSet={cover.srcSet}
                  sizes="(min-width: 768px) 13vw, (min-width: 402px) 106px, 27vw"
                  alt={cover.alt}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
