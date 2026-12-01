import { ArrowRight } from "lucide-react";
import diaADia from "@/assets/eletro/objetivo-dia-a-dia.webp";
import presente from "@/assets/eletro/objetivo-presente.webp";
import { WA } from "@/lib/site";

const options = [
  {
    eyebrow: "Para o seu dia a dia",
    text: "Busca mais agilidade, economia e uma forma inteligente de se mover pela cidade? Encontre o veículo elétrico que vai transformar sua rotina.",
    cta: "Ver soluções para locomoção",
    href: WA.locomocao,
    image: diaADia,
    alt: "Cliente pilotando uma scooter elétrica na rua",
    w: 1100,
    h: 700,
  },
  {
    eyebrow: "Para presentear e divertir",
    text: "Procura o presente perfeito que une tecnologia, diversão e segurança para seus filhos? Conheça os modelos que são a alegria da garotada.",
    cta: "Ver opções de presente",
    href: WA.presente,
    image: presente,
    alt: "Criança andando de patinete elétrico no parque",
    w: 1000,
    h: 1000,
  },
];

/** "Comece por aqui: qual seu objetivo?" com os dois caminhos de atendimento. */
export function Objetivo() {
  return (
    <section id="objetivo" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-8">
        <div className="reveal max-w-3xl">
          <span className="text-[0.68rem] font-semibold tracking-[0.22em] text-muted-foreground uppercase">
            Comece por aqui
          </span>
          <h2 className="mt-4 text-[clamp(1.6rem,5.5vw,2rem)] leading-tight font-bold text-balance sm:text-4xl lg:text-5xl">
            Qual é o seu objetivo?
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:gap-5 md:mt-14 md:grid-cols-2">
          {options.map((o, i) => (
            <a
              key={o.eyebrow}
              href={o.href}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal group relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-3xl bg-ink p-6 sm:min-h-[30rem] sm:p-8"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <img
                src={o.image}
                alt={o.alt}
                loading="lazy"
                decoding="async"
                width={o.w}
                height={o.h}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink via-ink/60 to-ink/0" />
              <div className="relative">
                <h3 className="font-display text-2xl font-bold text-ink-foreground sm:text-3xl">
                  {o.eyebrow}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-foreground/80 sm:text-base">
                  {o.text}
                </p>
                <span className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-lime px-6 text-xs font-bold tracking-[0.1em] text-lime-foreground uppercase transition-all duration-300 group-hover:brightness-105 sm:w-fit">
                  {o.cta}
                  <ArrowRight className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
