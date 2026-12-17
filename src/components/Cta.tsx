export default function Cta() {
  return (
    <section id="cta">
      <div className="w-full bg-surface-darker flex flex-col justify-center items-center gap-4 md:gap-[2.22vw] px-4 md:px-[2.22vw] py-8 md:py-[4.44vw] overflow-hidden border-3 border-border-subtle rounded-2xl">
        {/* Titles */}
        <div className="w-full flex flex-col gap-3 md:gap-[0.83vw] text-center text-text-main">
          <h2 className="font-bold leading-[1.15] text-[clamp(1.75rem,2.5vw,2.25rem)]">Pronto para jogar os maiores sucessos?</h2>
          <h3 className="leading-relaxed text-[clamp(1rem,1.67vw,1.5rem)]">
            Assine o Hits Games agora e desbloqueie mais de 600 jogos, 10 novidades todo mês e 35% de desconto no plano anual.
          </h3>
        </div>

        {/* Button */}
        <a
          href="#planos"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-button-pink hover:bg-border-highlight active:bg-border-subtle px-8 py-4 font-bold text-text-main transition-colors duration-200"
        >
          <span>Assinar agora</span>
        </a>
      </div>
    </section>
  );
}
