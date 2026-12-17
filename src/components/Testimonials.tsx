import { Star } from "lucide-react";
import avatarLucas from "../assets/avatar/lucas.webp";
import avatarMariana from "../assets/avatar/mariana.webp";
import avatarRafael from "../assets/avatar/rafael.webp";

interface TestimonialItem {
  id: string;
  name: string;
  avatarSrc: string;
  rating: number;
  quote: string;
}

const TESTIMONIALS_ITEMS: TestimonialItem[] = [
  {
    id: "lucas-martins",
    name: "Lucas Martins",
    avatarSrc: avatarLucas,
    rating: 5,
    quote:
      "Assinei o plano anual e já aproveitei vários títulos AAA e jogos indies que eu queria testar. Com 10 jogos novos todo mês, sempre tem coisa boa na fila.",
  },
  {
    id: "mariana-rocha",
    name: "Mariana Rocha",
    avatarSrc: avatarMariana,
    rating: 5,
    quote:
      "O catálogo é bem variado e funciona super bem para quem gosta de alternar entre histórias longas e partidas rápidas. Valeu muito a pena pela economia no plano.",
  },
  {
    id: "rafael-costa",
    name: "Rafael Costa",
    avatarSrc: avatarRafael,
    rating: 5,
    quote: "Comecei testando um mês e logo vi que compensava pegar um plano maior. Ter mais de 600 jogos reunidos em um só lugar facilita demais.",
  },
];

export default function Testimonials() {
  return (
    <section id="depoimentos">
      <div className="w-full flex flex-col md:px-[1.39vw] md:pt-[2.78vw] md:pb-[5.56vw] gap-4 md:gap-[1.11vw] py-8 overflow-hidden">
        {/* Titles */}
        <div className="w-full flex flex-col gap-3 md:gap-[0.83vw] text-center">
          <h2 className="font-bold leading-[1.15] text-brand-accent text-[clamp(1.75rem,calc(0.893rem+1.786vw),2.5rem)]">O que dizem nossos jogadores</h2>
          <p className="font-semibold leading-relaxed text-text-main text-[clamp(1rem,calc(0.429rem+1.190vw),1.5rem)]">
            Veja como quem já assina aproveita o catálogo e os lançamentos todos os meses.
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid w-full grid-cols-1 md:grid-cols-3 gap-4 md:gap-[1.67vw] md:px-[1.67vw] py-3 md:py-[1.67vw]">
          {TESTIMONIALS_ITEMS.map(({ id, name, avatarSrc, rating, quote }) => (
            <article key={id} className="flex flex-col items-center gap-3 rounded-2xl bg-surface-card p-6 text-center md:gap-[0.83vw] md:p-[2.22vw]">
              {/* Avatar */}
              <img
                src={avatarSrc}
                alt={`Foto de ${name}`}
                loading="lazy"
                decoding="async"
                className="h-16 w-16 rounded-full object-cover md:h-[6.66vw] md:w-[6.66vw]"
              />

              {/* Name*/}
              <p className="font-bold leading-snug text-text-main text-[clamp(1rem,calc(0.714rem+0.595vw),1.25rem)]">{name}</p>

              {/* Stars */}
              <div role="img" aria-label={`${rating} de 5 estrelas`} className="flex items-center justify-center gap-1 md:gap-[0.28vw]">
                {Array.from({ length: rating }).map((_, index) => (
                  <Star key={index} aria-hidden="true" className="h-4 w-4 fill-feedback-rating text-feedback-rating md:h-[1.11vw] md:w-[1.11vw]" />
                ))}
              </div>

              {/* Testimonial */}
              <blockquote className="w-full font-normal leading-relaxed text-justify text-text-main text-[clamp(1rem,calc(0.857rem+0.298vw),1.125rem)]">
                {quote}
              </blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
