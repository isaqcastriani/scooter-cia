const items = [
  {
    icon: "💰",
    title: "Sua carteira mais cheia",
    text: "Imagine o fim do gasto com gasolina, IPVA e manutenções caras. Uma carga completa custa em média R$ 1,00: você sente a diferença no bolso todos os meses.",
  },
  {
    icon: "📄",
    title: "Sua rotina mais fácil",
    text: "Chega de burocracia. Nossos modelos autopropelidos dispensam CNH e emplacamento. É só carregar em qualquer tomada, como seu celular, e acelerar.",
  },
  {
    icon: "🌱",
    title: "Sua consciência mais leve",
    text: "Redescubra a cidade sem ruído e sem poluição. Veículos 100% elétricos são a sua contribuição para um futuro mais limpo.",
  },
  {
    icon: "🏪",
    title: "Showroom local",
    text: "Não compre no escuro. Visite nossa loja física em Hortolândia, conheça os modelos e faça um Test Ride.",
  },
];

/** "Sua nova rotina começa agora": benefícios da mobilidade elétrica. */
export function Benefits() {
  return (
    <section id="beneficios" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-8">
        <div className="reveal max-w-3xl">
          <span className="text-[0.68rem] font-semibold tracking-[0.22em] text-muted-foreground uppercase">
            Nossos diferenciais
          </span>
          <h2 className="mt-4 text-[clamp(1.6rem,5.5vw,2rem)] leading-tight font-bold text-balance sm:text-4xl lg:text-5xl">
            Sua nova rotina{" "}
            <span className="relative inline-block">
              começa agora
              <span className="absolute inset-x-0 -bottom-1 -z-10 h-2.5 rounded-full bg-lime/45" />
            </span>
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 md:mt-14 lg:grid-cols-4">
          {items.map((item, i) => (
            <div
              key={item.title}
              className="reveal rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-7"
              style={{ transitionDelay: `${(i % 4) * 70}ms` }}
            >
              <span
                aria-hidden
                className="flex size-12 items-center justify-center rounded-2xl bg-lime/20 text-2xl"
              >
                {item.icon}
              </span>
              <h3 className="mt-5 font-display text-lg leading-snug font-bold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
