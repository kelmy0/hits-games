import { BadgePercent, CreditCard, Flame, Gamepad2, Trophy, Users } from "lucide-react";
import { ComponentType } from "react";

interface BenefitItem {
  id: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  description: string;
}

const BENEFITS_ITEMS: BenefitItem[] = [
  {
    id: "library-600",
    icon: Gamepad2,
    title: "Mais de 600 jogos",
    description: "Uma biblioteca completa com títulos para todos os estilos, prontos para você jogar quando quiser.",
  },
  {
    id: "new-monthly",
    icon: Flame,
    title: "10 novos jogos por mês",
    description: "Todo mês adicionamos 10 novidades ao catálogo para você sempre ter algo novo para explorar.",
  },
  {
    id: "indies-aaa",
    icon: Trophy,
    title: "De Indies a Triple A",
    description: "Jogue desde pérolas independentes até as maiores superproduções (AAA) do mercado.",
  },
  {
    id: "custom-plans",
    icon: CreditCard,
    title: "Planos sob medida",
    description: "Escolha entre planos de 1, 3, 6 ou 12 meses, com total liberdade enquanto sua assinatura estiver ativa.",
  },
  {
    id: "discount-bonus",
    icon: BadgePercent,
    title: "35% OFF + 3 meses bônus",
    description: "Garanta 35% de desconto no plano de 1 ano e ganhe mais 3 meses extras na sua primeira assinatura anual.",
  },
  {
    id: "age-rating",
    icon: Users,
    title: "Classificação Livre a 18 anos",
    description: "Opções para toda a família ou para quem busca experiências intensas, sempre com indicação clara de faixa etária.",
  },
];

export default function Benefits() {
  return (
    <section id="beneficios">
      <div className="w-full flex flex-col items-center overflow-hidden gap-4 md:gap-[2.22vw] px-0 md:px-[6.94vw] py-4 md:pt-[5.56vw] md:pb-[2.78vw]">
        {/* Titles */}
        <div className="w-full flex flex-col gap-4 items-center">
          <h2 className="font-bold leading-[1.15] text-brand-accent text-[clamp(1.75rem,calc(0.893rem+1.786vw),2.5rem)] text-center">
            Por que assinar o Hits Games?
          </h2>
          <p className="font-semibold text-text-main text-[clamp(1rem,calc(0.429rem+1.190vw),1.5rem)] text-center">
            Tudo o que você precisa para jogar sem limites, em uma única assinatura.
          </p>
        </div>
        {/* Cards */}
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-[1.67vw]">
          {BENEFITS_ITEMS.map(({ id, icon: Icon, title, description }) => (
            <article key={id} className="flex flex-col items-center gap-4 rounded-lg bg-surface-card p-6 text-center md:gap-[1.11vw] md:p-[1.66vw] justify-between">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-text-main md:h-[13.05vw] md:w-[13.05vw]">
                <Icon aria-hidden="true" strokeWidth={0.5} className="h-20 w-20 text-surface-card md:h-[11vw] md:w-[11vw]" />
              </div>
              <h3 className="font-semibold leading-snug text-text-main text-[clamp(1.25rem,calc(0.964rem+0.595vw),1.5rem)]">{title}</h3>
              <p className="text-justify leading-relaxed text-text-main text-[clamp(1rem,calc(0.714rem+0.595vw),1.25rem)]">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
