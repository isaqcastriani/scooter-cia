/** Seções da antiga home do GreatPages (agora em /veiculos-eletricos). */
import { useEffect, useState } from "react";
import { DollarSign, MapPin, ShieldCheck, Star } from "lucide-react";
import catMotos from "@/assets/gp/cat-motos.webp";
import catScooters from "@/assets/gp/cat-scooters.webp";
import catPatinetes from "@/assets/gp/cat-patinetes.webp";
import catBikes from "@/assets/gp/cat-bikes.webp";
import difEconomia from "@/assets/gp/dif-economia.webp";
import difCnh from "@/assets/gp/dif-cnh.webp";
import difShowroom from "@/assets/gp/dif-showroom.webp";
import oficina from "@/assets/gp/oficina.webp";
import c1 from "@/assets/client-1.jpg";
import c2 from "@/assets/client-2.jpg";
import c3 from "@/assets/client-3.jpg";
import c4 from "@/assets/client-4.jpg";
import c5 from "@/assets/client-5.jpg";
import c6 from "@/assets/client-6.jpg";
import c7 from "@/assets/client-7.jpg";
import c8 from "@/assets/client-8.jpg";
import c9 from "@/assets/client-9.jpg";
import { WA } from "@/lib/site";
import { GpDepoHeader, MONT, NavButton } from "./shared";

/* ------------------------------- Categorias ------------------------------- */

const categories = [
  {
    title: "Motos Elétricas",
    text: "Para quem busca performance e substituir o carro no dia a dia com zero emissão.",
    image: catMotos,
    href: WA.categoria("as motos elétricas"),
  },
  {
    title: "Scooters Elétricas",
    text: "A escolha inteligente para a agilidade que o seu dia a dia urbano exige.",
    image: catScooters,
    href: WA.categoria("as Scooters Elétricas"),
  },
  {
    title: "Patinetes Elétricos",
    text: "A combinação perfeita de diversão e praticidade para seus trajetos curtos e momentos de lazer.",
    image: catPatinetes,
    href: WA.categoria("os patinetes elétricos"),
  },
  {
    title: "Bikes Elétricas",
    text: "Explore novos caminhos e vá mais longe, unindo exercício e mobilidade inteligente.",
    image: catBikes,
    href: WA.categoria("as bikes elétricas"),
  },
];

export function GpCategories() {
  return (
    <section id="veiculos" className="bg-[#99cb08] px-6 py-12 md:py-14">
      <h2
        className={`mx-auto max-w-[19rem] text-center text-[1.9rem] leading-tight font-bold text-[#242424] md:max-w-none md:text-[2rem] ${MONT}`}
      >
        Para cada caminho, uma{" "}
        <span className="inline-block rounded-lg bg-white px-2 text-[#99cb08]">
          solução elétrica.
        </span>
      </h2>
      <div className="mx-auto mt-10 grid max-w-[560px] gap-5 sm:max-w-[760px] sm:grid-cols-2 lg:max-w-[1100px] lg:grid-cols-4 lg:gap-5">
        {categories.map((c) => (
          <article
            key={c.title}
            className="group flex flex-col rounded-2xl bg-white p-2.5 pb-6 text-center shadow-[0_10px_30px_-14px_rgba(40,60,0,0.45)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_36px_-14px_rgba(40,60,0,0.55)] md:p-3 md:pb-5"
          >
            <img
              src={c.image}
              alt={c.title}
              loading="lazy"
              decoding="async"
              width={800}
              height={600}
              className="aspect-[17/10] w-full rounded-xl object-cover transition duration-500 group-hover:brightness-105 md:aspect-[14/10]"
            />
            <h3 className="mt-8 text-[1.4rem] font-bold md:mt-4 md:text-[1.15rem]">{c.title}</h3>
            <p className="mx-auto mt-2 mb-1 max-w-[18rem] text-base leading-snug text-[#555] md:mb-5 md:text-[0.82rem]">
              {c.text}
            </p>
            <a
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`mx-4 mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#99cb08] text-base font-semibold text-[#173600] transition hover:bg-[#242424] hover:text-[#b5dd3e] md:mx-3 md:mt-auto md:min-h-10 md:text-[0.82rem] ${MONT}`}
            >
              Quero Saber Mais
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------- Diferenciais ----------------------------- */

const diffs = [
  {
    title: "Economia Real",
    text: "Rode o mês inteiro gastando menos que um cafezinho. Uma carga completa custa apenas R$ 1,00 em média.",
    image: difEconomia,
    icon: DollarSign,
  },
  {
    title: "Sem CNH ou IPVA",
    text: "Liberdade sem burocracia. Modelos autopropelidos que dispensam habilitação e taxas anuais.",
    image: difCnh,
    icon: ShieldCheck,
  },
  {
    title: "Showroom Local",
    text: "Não compre no escuro. Visite nossa loja física em Hortolândia, conheça os modelos e faça um Test Ride hoje mesmo.",
    image: difShowroom,
    icon: MapPin,
  },
];

export function GpDiferenciais() {
  return (
    <section id="diferenciais" className="bg-white px-5 pt-10 pb-16 md:pt-6 md:pb-14">
      <div className="mx-auto max-w-[1000px]">
        <div className="rounded-[1.6rem] bg-[#122c1f] px-6 pt-9 pb-8 text-white md:px-12 md:pt-7 md:pb-12">
          <div className="flex flex-col items-center text-center md:flex-row md:items-end md:justify-between md:text-left">
            <div>
              <span className="inline-block rounded-full border border-white/80 px-4 py-1.5 text-sm md:px-3 md:py-1 md:text-[0.7rem]">
                NOSSOS DIFERENCIAIS
              </span>
              <h2
                className={`mt-6 text-[2rem] leading-tight font-normal md:mt-5 md:text-[2.3rem] ${MONT}`}
              >
                Sua Nova Rotina <br className="hidden md:block" />
                <span className="font-bold text-[#99cb08]">Começa Agora</span>
              </h2>
            </div>
            <div className="mt-6 grid w-full gap-8 md:hidden">
              {diffs.map((d) => (
                <DiffCard key={d.title} {...d} />
              ))}
            </div>
            <a
              href={WA.categoria("as Scooters Elétricas")}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-8 inline-flex min-h-12 items-center rounded-xl bg-white px-6 text-lg font-medium text-[#242424] transition hover:bg-[#99cb08] md:mt-0 md:mb-2 md:min-h-10 md:rounded-lg md:px-3 md:text-sm ${MONT}`}
            >
              Saiba mais ↗
            </a>
          </div>
          <div className="mt-6 hidden gap-5 md:grid md:grid-cols-3">
            {diffs.map((d) => (
              <DiffCard key={d.title} {...d} />
            ))}
          </div>
        </div>
        {/* Rabicho de balão de fala, como no original */}
        <div
          aria-hidden
          className="-mt-px ml-10 h-12 w-44 bg-[#122c1f] [clip-path:polygon(0_0,100%_0,0_100%)] md:ml-0 md:h-10 md:w-28"
        />
      </div>
    </section>
  );
}

function DiffCard({
  title,
  text,
  image,
  icon: Icon,
}: {
  title: string;
  text: string;
  image: string;
  icon: typeof DollarSign;
}) {
  return (
    <article className="relative overflow-hidden rounded-2xl bg-[#b5dd3e] text-left text-[#242424] transition duration-300 hover:-translate-y-1 hover:bg-[#bfe54a]">
      <img
        src={image}
        alt=""
        aria-hidden
        loading="lazy"
        width={212}
        height={200}
        className="h-auto w-[60%] max-w-[13rem] md:w-[56%]"
      />
      <span className="absolute top-12 right-7 flex size-10 items-center justify-center rounded-full bg-[#122c1f] text-[#b5dd3e] md:top-8 md:right-6 md:size-8">
        <Icon className="size-4" />
      </span>
      <div className="px-5 pt-5 pb-8 md:px-3.5 md:pt-4 md:pb-6">
        <h3 className="text-xl font-bold md:text-base">{title}</h3>
        <p className="mt-2 text-[0.95rem] leading-snug text-[#333] md:text-[0.78rem]">{text}</p>
      </div>
    </article>
  );
}

/* ------------------------------- Depoimentos ------------------------------ */

const clients = [
  {
    image: c4,
    badge: "Scooter",
    model: "Scooter X12 HE6",
    name: "João Vinicius",
    city: "Campinas",
  },
  {
    image: c5,
    badge: "Patinete",
    model: "Patinete 08530",
    name: "Rodrigo Valente",
    city: "Cliente verificado",
  },
  {
    image: c6,
    badge: "600W",
    model: "UFO ZE300",
    name: "José Roberto",
    city: "Cliente verificado",
  },
  {
    image: c7,
    badge: "1200W",
    model: "Patinete Z4",
    name: "Danilo Furtado",
    city: "Cliente verificado",
  },
  {
    image: c8,
    badge: "Patinete",
    model: "Patinete 08530",
    name: "Edvaldo Santana",
    city: "Cliente verificado",
  },
  {
    image: c9,
    badge: "Triciclo",
    model: "Triciclo XE11BG",
    name: "Natalino de Sousa",
    city: "Cliente verificado",
  },
  { image: c1, badge: "Bike", model: "Bike MBE R002", name: "Rafael Melo", city: "Campinas" },
  { image: c2, badge: "1000W", model: "Moto UFO JJ01", name: "Rafael Santini", city: "Valinhos" },
  { image: c3, badge: "1000W", model: "Scooter X12 HE6", name: "Caio Siciliano", city: "Paulínia" },
];

export function GpDepoimentos() {
  const [el, setEl] = useState<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);

  const step = () => {
    const first = el?.firstElementChild as HTMLElement | null;
    return (first?.offsetWidth ?? 1) + 16;
  };

  useEffect(() => {
    if (!el) return;
    const onScroll = () => {
      const first = el.firstElementChild as HTMLElement | null;
      setActive(Math.round(el.scrollLeft / ((first?.offsetWidth ?? 1) + 16)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [el]);

  const go = (i: number) => {
    if (!el) return;
    const n = Math.max(0, Math.min(clients.length - 1, i));
    el.scrollTo({ left: n * step(), behavior: "smooth" });
  };

  return (
    <section id="clientes" className="relative bg-[#99cb08] px-5 pt-14 pb-14 md:pt-10">
      <Bump position="top" />
      <div className="relative mx-auto max-w-[900px]">
        <GpDepoHeader avatars={[c4, c1, c2]} />

        <div className="relative mt-8">
          <div
            ref={setEl}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {clients.map((c) => (
              <article
                key={`${c.name}-${c.model}`}
                className="w-full shrink-0 snap-start overflow-hidden rounded-2xl bg-white shadow-[0_4px_14px_rgba(0,0,0,0.15)] sm:w-[calc((100%-2rem)/3)] md:w-[calc((100%-3rem)/4)]"
              >
                <div className="relative">
                  <img
                    src={c.image}
                    alt={`${c.name} com o ${c.model}`}
                    loading="lazy"
                    decoding="async"
                    width={760}
                    height={950}
                    className="aspect-[4/4.4] w-full object-cover"
                  />
                  <span className="absolute bottom-3 left-3 rounded-md bg-[#99cb08] px-2.5 py-1 text-[0.7rem] font-extrabold tracking-[0.12em] text-[#173600] uppercase">
                    {c.badge}
                  </span>
                </div>
                <div className="px-4 pt-3 pb-4 [font-family:Arial,sans-serif]">
                  <p className="text-[0.62rem] tracking-[0.16em] text-[#666] uppercase">
                    Levou para casa
                  </p>
                  <p className="mt-1 text-lg font-bold md:text-[0.95rem]">{c.model}</p>
                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#eee] pt-3">
                    <span>
                      <span className="block text-sm font-bold md:text-xs">{c.name}</span>
                      <span className="block text-xs text-[#777] md:text-[0.62rem]">{c.city}</span>
                    </span>
                    <span className="flex items-center gap-1 rounded-full bg-[#111] px-2.5 py-1 text-xs font-bold text-white">
                      5,0 <Star className="size-3 fill-[#99cb08] text-[#99cb08]" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <NavButton dir="prev" label="Depoimento anterior" onClick={() => go(active - 1)} />
          <NavButton dir="next" label="Próximo depoimento" onClick={() => go(active + 1)} />
        </div>

        <div className="mt-5 flex justify-center gap-1.5">
          {clients.map((c, i) => (
            <button
              key={c.name + c.model}
              type="button"
              onClick={() => go(i)}
              aria-label={`Ir para o depoimento ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${i === active ? "w-6 bg-white/80" : "w-1.5 bg-white/45"}`}
            />
          ))}
        </div>
      </div>
      <Bump position="bottom" />
    </section>
  );
}

/** Bolha lime que avança sobre a seção vizinha (detalhe do layout original). */
export function Bump({
  position,
  color = "bg-[#99cb08]",
}: {
  position: "top" | "bottom";
  color?: string;
}) {
  return (
    <div
      aria-hidden
      className={`absolute left-1/2 z-[1] h-14 w-[48%] max-w-[22rem] -translate-x-1/2 rounded-[50%] ${color} ${position === "top" ? "-top-7" : "-bottom-7"}`}
    />
  );
}

/* --------------------------------- Oficina -------------------------------- */

export function GpOficina() {
  return (
    <section className="bg-white px-6 pt-16 pb-6 md:pt-14">
      <div className="mx-auto grid max-w-[900px] items-center gap-8 md:grid-cols-[1.15fr_1fr] md:gap-10">
        <div className="text-center md:text-left">
          <h2 className={`text-[2rem] leading-tight font-light md:text-[2.4rem] ${MONT}`}>
            Oficina Exclusiva
            <br />
            <span className="font-bold text-[#99cb08]">para Clientes</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#333] md:text-[0.95rem]">
            Compre na Scooter & Cia e tenha acesso à nossa oficina exclusiva,{" "}
            <strong>somente para nossos clientes.</strong> Garantimos peças, técnicos especializados
            e agilidade <strong>para você nunca parar de rodar.</strong>
          </p>
        </div>
        <img
          src={oficina}
          alt="Oficina exclusiva da Scooter & Cia"
          loading="lazy"
          width={446}
          height={304}
          className="aspect-[6/5] w-full rounded-2xl object-cover shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)] md:aspect-[3/2]"
        />
      </div>
    </section>
  );
}
