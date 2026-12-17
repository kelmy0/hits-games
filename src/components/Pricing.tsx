import { Check } from "lucide-react";

interface PricingPlan {
  id: string;
  name: string;
  descriptionBefore?: string;
  savingsHighlight?: string;
  descriptionAfter: string;
  price: string;
  features: string[];
  ctaLabel: string;
  featured?: boolean;
}

const PRICING_PLANS: PricingPlan[] = [
  {
    id: "mensal",
    name: "Mensal",
    descriptionAfter: "Com o plano mensal você já tem acesso a todo o catálogo disponível. Renova a cada 30 dias.",
    price: "R$ 45,00",
    features: ["Acesso a +600 jogos", "10 jogos novos todo mês", "De Indies a títulos AAA"],
    ctaLabel: "Assinar 1 mês",
  },
  {
    id: "trimestral",
    name: "Trimestral",
    descriptionBefore: "Com o plano trimestral você ",
    savingsHighlight: "economiza 7%",
    descriptionAfter: ". Renova a cada 90 dias.",
    price: "R$ 124,99",
    features: ["todos os do plano anterior"],
    ctaLabel: "Assinar 3 meses",
  },
  {
    id: "semestral",
    name: "Semestral",
    descriptionBefore: "Com o plano semestral você ",
    savingsHighlight: "economiza 15%",
    descriptionAfter: ". Renova a cada 180 dias.",
    price: "R$ 229,99",
    features: ["todos os do plano anterior"],
    ctaLabel: "Assinar 6 meses",
  },
  {
    id: "anual",
    name: "Anual",
    descriptionBefore: "Com o plano anual você ",
    savingsHighlight: "economiza 35%",
    descriptionAfter: " e aproveita as melhores ofertas possíveis. Renova a cada ano.",
    price: "R$ 399,99",
    features: ["todos os do plano anterior", "3 meses bônus na primeira vez"],
    ctaLabel: "Assinar 1 ano",
    featured: true,
  },
];

export default function Pricing() {
  return (
    <section id="planos" className="w-full">
      <div className="flex w-full flex-col items-center gap-8 p-10 md:gap-[2.22vw] md:p[2.78vw]">
        {/* Titles */}
        <div className="flex flex-col items-center gap-2 text-center md:gap-[0.83vw]">
          <h2 className="font-bold leading-[1.15] text-brand-accent text-[clamp(1.75rem,2.5vw,2.5rem)]">Escolha o plano ideal para você</h2>
          <h3 className="font-semibold leading-relaxed text-text-main text-[clamp(1rem,1.66vw,1.5rem)]">
            Acesso ilimitado aos mais de 600 jogos e aos 10 lançamentos mensais enquanto sua assinatura estiver ativa.
          </h3>
        </div>

        {/* Grid */}
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-[1.11vw] md:p-[0.55vw]">
          {PRICING_PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`flex flex-col justify-between gap-4 rounded-lg border-3 p-6 md:gap-[1.11vw] md:p-[1.67vw] ${
                plan.featured ? "border-border-highlight bg-surface-card" : "border-border-subtle bg-surface-darker"
              }`}
            >
              <div className="flex flex-col gap-4 md:gap-[1.11vw]">
                <h3 className="font-semibold text-text-main text-[clamp(1.125rem,1.52vw,1.5rem)]">{plan.name}</h3>

                <p className="leading-relaxed text-text-main text-[clamp(0.875rem,1.25vw,1.25rem)]">
                  {plan.descriptionBefore}
                  {plan.savingsHighlight && <span className="font-semibold text-feedback-success">{plan.savingsHighlight}</span>}
                  {plan.descriptionAfter}
                </p>

                <p className="font-bold text-text-main text-[clamp(1.375rem,1.66vw,1.75rem)]">{plan.price}</p>

                <div className="flex flex-col gap-2 md:gap-[0.56vw]">
                  <p className="font-semibold text-text-main text-[clamp(1rem,1.25vw,1.25rem)]">Benefícios do plano</p>

                  <ul className="flex flex-col gap-2 md:gap-[0.56vw]">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-text-main text-[clamp(0.875rem,1.11vw,1.125rem)] md:gap-[0.56vw]">
                        <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-text-main md:h-[1.11vw] md:w-[1.11vw]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Button */}
              <a
                href="#contato"
                className={`inline-flex w-full items-center justify-center text-text-main border-2 hover:border-2 active:border-2 hover:bg-border-highlight active:bg-border-subtle hover:border-brand-accent active:border-brand-accent rounded-lg px-4 py-3 text-center transition-opacity duration-200 hover:opacity-90 active:opacity-75 md:px-[1.11vw] md:py-[0.76vw] text-[clamp(0.875rem,0.97vw,1rem)] ${
                  plan.featured ? "border-transparent bg-brand-accent-dark font-bold" : "border-brand-accent bg-transparent font-medium"
                }`}
              >
                {plan.ctaLabel}
              </a>
            </article>
          ))}
        </div>

        {/* Footnote */}
        <p className="text-center text-text-main text-[clamp(0.75rem,0.9vw,0.875rem)]">Nota: Você terá acesso aos jogos enquanto sua assinatura estiver ativa.</p>
      </div>
    </section>
  );
}
