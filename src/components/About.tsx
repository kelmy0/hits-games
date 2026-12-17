import haloInfiniteImg from "/src/assets/grid/hi.webp";
import tlou1Img from "/src/assets/grid/tlou1.webp";
import un4Img from "/src/assets/grid/un4.webp";
import fh6Img from "/src/assets/grid/fh6.webp";
import rdr2Img from "/src/assets/grid/rdr2.webp";
import gowrImg from "/src/assets/grid/gowr.webp";
import rcraImg from "/src/assets/grid/rcra.webp";
import tlou2Img from "/src/assets/grid/tlou2.webp";
import farCry3Img from "/src/assets/grid/fc3.webp";
import { ComponentType } from "react";
import { Flame, Gamepad2, Shield } from "lucide-react";

interface AboutCover {
  id: string;
  src: string;
  alt: string;
}

interface AboutHighlight {
  id: string;
  icon: ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

const ABOUT_COVERS: AboutCover[] = [
  { id: "halo-infinite", src: haloInfiniteImg, alt: "Halo Infinite" },
  { id: "tlou1", src: tlou1Img, alt: "The Last of Us Part I" },
  { id: "un4", src: un4Img, alt: "Uncharted 4: A Thief's End" },
  { id: "fh6", src: fh6Img, alt: "Forza Horizon 6" },
  { id: "rdr2", src: rdr2Img, alt: "Red Dead Redemption II" },
  { id: "gowr", src: gowrImg, alt: "God of War Ragnarök" },
  { id: "ratchet-rift-apart", src: rcraImg, alt: "Ratchet & Clank: Em Uma Outra Dimensão" },
  { id: "tlou2", src: tlou2Img, alt: "The Last of Us Part II" },
  { id: "far-cry-3", src: farCry3Img, alt: "Far Cry 3" },
];

const ABOUT_HIGHLIGHTS: AboutHighlight[] = [
  {
    id: "catalog-size",
    icon: Gamepad2,
    title: "+600 Jogos:",
    description: "De indies a grandes franquias.",
  },
  {
    id: "monthly-updates",
    icon: Flame,
    title: "10 Novidades/mês:",
    description: "Catálogo atualizado constantemente.",
  },
  {
    id: "all-profiles",
    icon: Shield,
    title: "Para todos os perfis:",
    description: "Classificação indicativa de Livre a 18 anos.",
  },
];

export default function About() {
  return (
    <section id="sobre">
      <div
        className="w-full flex flex-col md:flex-row gap-6 md:gap-[3.33vw] 
        justify-center items-center bg-surface-dark rounded-[20px] border-[3px] 
        border-border-subtle px-4 py-8 md:px-[2.78vw] md:py-[5.56vw]"
      >
        {/* Grid 3x3 */}
        <div className="w-full flex gap-2.5 justify-center">
          <div className="w-full p-4 rounded-2xl grid grid-cols-3 gap-4 md:gap-[1.11vw] bg-border-subtle">
            {ABOUT_COVERS.map((cover) => (
              <div key={cover.id} className="aspect-square overflow-hidden rounded-2xl bg-surface-dark">
                <img src={cover.src} alt={cover.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Texts and highlight */}
        <div className="w-full flex flex-col gap-4 md:gap-0 justify-items-start md:justify-evenly items-start md:self-stretch">
          <h2 className="font-bold leading-[1.15] text-text-main text-[clamp(1.75rem,calc(0.893rem+1.786vw),2.5rem)] self-center">
            Um catálogo gigante sempre à sua disposição.
          </h2>

          <p className="leading-relaxed text-text-main text-[clamp(1rem,calc(0.714rem+0.595vw),1.25rem)] text-justify">
            O Hits Games nasceu para simplificar a forma como você joga. Com uma assinatura ativa, você garante acesso imediato a uma biblioteca com mais de 600
            jogos que vão desde produções independentes criativas até os maiores títulos AAA do mercado. Todo mês, 10 novos jogos entram no catálogo para você nunca
            ficar sem o que jogar.
          </p>

          <ul className="flex flex-col gap-4 md:contents">
            {ABOUT_HIGHLIGHTS.map(({ id, icon: Icon, title, description }) => (
              <li key={id} className="flex items-start gap-3 md:gap-[0.83vw] md:self-stretch">
                <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-text-main md:h-[1.39vw] md:w-[1.39vw]" />
                <p className="leading-snug text-text-main text-[clamp(1rem,calc(0.857rem+0.298vw),1.125rem)]">
                  <span className="font-semibold text-text-main">{title}</span> <span className="text-text-main/90">{description}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
