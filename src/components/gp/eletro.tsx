/** Seções da antiga /veiculos-eletro do GreatPages. */
import { useState } from "react";
import { DollarSign, Smile, SmilePlus } from "lucide-react";
import d1 from "@/assets/gp/depo-card-1.webp";
import d2 from "@/assets/gp/depo-card-2.webp";
import d3 from "@/assets/gp/depo-card-3.webp";
import d4 from "@/assets/gp/depo-card-4.webp";
import f1 from "@/assets/gp/depo-foto-1.webp";
import f2 from "@/assets/gp/depo-foto-2.webp";
import f3 from "@/assets/gp/depo-foto-3.webp";
import f4 from "@/assets/gp/depo-foto-4.webp";
import f5 from "@/assets/gp/depo-foto-5.webp";
import f6 from "@/assets/gp/depo-foto-6.webp";
import c1 from "@/assets/client-1.jpg";
import c2 from "@/assets/client-2.jpg";
import c4 from "@/assets/client-4.jpg";
import { catalog, type Product, type ProductGroup } from "@/lib/catalog";
import { WA } from "@/lib/site";
import { Bump } from "./home";
import { GpDepoHeader, MONT, NavButton, useTrack } from "./shared";

/* -------------------------------- Catálogo -------------------------------- */

function ProductCard({ p }: { p: Product }) {
  const [active, setActive] = useState(false);
  const title = `${p.name} | ${p.power}`;
  return (
    <div
      role="button"
      tabIndex={0}
      aria-expanded={active}
      aria-label={`${p.name}, ver oferta`}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) return;
        setActive((v) => !v);
      }}
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).closest("a")) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setActive((v) => !v);
        }
      }}
      className="group relative h-[270px] w-[min(330px,calc(100vw-60px))] shrink-0 cursor-pointer snap-start overflow-hidden rounded-xl bg-white shadow-[0_4px_15px_rgba(0,0,0,0.1)] transition-transform duration-300 outline-none hover:-translate-y-1 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#99cb08] md:h-[285px] md:w-[400px]"
    >
      <img
        src={p.image}
        alt={p.name}
        loading="lazy"
        decoding="async"
        width={720}
        height={960}
        className={`pointer-events-none h-full w-full object-cover transition-transform duration-500 ${active ? "scale-110" : ""}`}
      />
      <div
        className={`absolute inset-x-0 bottom-0 z-[1] bg-linear-to-t from-black/95 to-transparent p-5 text-center text-white transition-opacity duration-300 ${active ? "pointer-events-none opacity-0" : ""}`}
      >
        <h3 className="text-base leading-[1.15] font-black tracking-[0.5px] uppercase [text-shadow:0_2px_4px_rgba(0,0,0,0.9)] md:text-[22px]">
          {title}
        </h3>
        <p className="mt-1 animate-pulse text-xs font-extrabold tracking-[0.5px] text-[#99cb08] uppercase md:text-sm">
          ⚡ Clique para ver oferta
        </p>
      </div>
      <div
        className={`absolute inset-0 z-[2] flex flex-col items-center justify-center bg-black/90 px-4 py-2.5 text-center text-white transition-all duration-300 md:px-5 ${active ? "visible translate-y-0 opacity-100" : "invisible translate-y-5 opacity-0"}`}
      >
        <h3 className="text-[17px] leading-tight font-bold uppercase md:text-[19px]">{title}</h3>
        <p className="mt-1 text-xs leading-tight font-light text-[#e0e0e0] md:text-sm">
          Vel. Máx: {p.speed} • Autonomia: {p.range}
        </p>
        <div className="my-1.5 flex flex-col items-center gap-1 md:my-3">
          <p className="text-[15px] leading-tight font-black text-[#99cb08] uppercase [text-shadow:0_2px_6px_rgba(0,0,0,0.8)] md:text-[22px]">
            {p.upTo ? "até " : ""}21x de R$ {p.installment}
          </p>
          <p className="text-xs text-[#ccc] md:text-[13px]">ou à vista: R$ {p.cash}</p>
        </div>
        <a
          href={WA.youtube}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={active ? 0 : -1}
          className="mt-1 inline-block rounded-full bg-white px-[18px] py-[7px] text-xs font-bold text-black uppercase shadow-[0_4px_6px_rgba(0,0,0,0.3)] transition hover:scale-105 hover:bg-[#99cb08] md:px-6 md:py-2 md:text-sm"
        >
          Agendar Test Ride
        </a>
      </div>
    </div>
  );
}

function GroupCarousel({ group }: { group: ProductGroup }) {
  const track = useTrack();
  return (
    <div id={group.id}>
      <h3
        className={`mx-auto w-fit max-w-[calc(100%-2rem)] rounded-full bg-[#242424] px-7 py-2.5 text-center text-[1.15rem] leading-tight font-bold tracking-[0.16em] text-white uppercase shadow-[0_8px_20px_-10px_rgba(0,0,0,0.6)] md:px-9 md:text-[1.05rem] ${MONT}`}
      >
        {group.title}
      </h3>
      <div className="px-3 pt-5 pb-10 md:pt-6 md:pb-12">
        <div className="relative mx-auto max-w-[1100px] rounded-2xl bg-white shadow-[0_18px_40px_-20px_rgba(40,60,0,0.55)]">
          {/* Esmaecido das bordas, só no desktop (como no original) */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-[5] hidden w-20 rounded-l-xl bg-linear-to-r from-white from-15% to-transparent md:block" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-[5] hidden w-20 rounded-r-xl bg-linear-to-l from-white from-15% to-transparent md:block" />
          <div
            ref={track.ref}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-0 py-5 [scrollbar-width:none] md:px-10 [&::-webkit-scrollbar]:hidden"
          >
            {group.products.map((p) => (
              <ProductCard key={p.name} p={p} />
            ))}
          </div>
          <NavButton
            dir="prev"
            label={`${group.title}: anterior`}
            onClick={track.prev}
            className="z-[100]"
          />
          <NavButton
            dir="next"
            label={`${group.title}: próximo`}
            onClick={track.next}
            className="z-[100]"
          />
        </div>
      </div>
    </div>
  );
}

export function GpCatalog() {
  return (
    <section id="catalogo" className="bg-[#99cb08] pt-8 md:pt-10">
      <h2
        className={`mx-auto max-w-[20rem] px-4 text-center text-[1.75rem] leading-tight font-bold text-[#242424] md:max-w-none md:text-[2.4rem] ${MONT}`}
      >
        Para cada caminho, uma <span className="text-white">solução elétrica</span>
      </h2>
      <div className="mt-6 md:mt-8">
        {catalog.map((g) => (
          <GroupCarousel key={g.id} group={g} />
        ))}
      </div>
    </section>
  );
}

/* ---------------------------- Sua nova rotina ----------------------------- */

const rotina = [
  {
    icon: DollarSign,
    title: "Sua Carteira Mais Cheia",
    text: "Imagine o fim do gasto com gasolina, IPVA e manutenções caras. Com a mobilidade elétrica, você sente a diferença no bolso todos os meses.",
  },
  {
    icon: Smile,
    title: "Sua Consciência Mais Leve",
    text: "Redescubra a cidade sem ruído e sem poluição. Nossos veículos 100% elétricos são a sua contribuição para um futuro mais limpo e um planeta mais saudável.",
  },
  {
    icon: SmilePlus,
    title: "Sua Rotina Mais Fácil",
    text: "Chega de burocracia. Nossos modelos selecionados dispensam CNH e emplacamento. É só carregar em qualquer tomada, como seu celular, e acelerar para sua nova rotina.",
  },
];

export function GpRotina() {
  return (
    <section className="bg-[#242424] px-6 pt-12 pb-16 md:pt-10 md:pb-16">
      <h2
        className={`mx-auto max-w-[19rem] text-center text-[2rem] leading-tight font-bold text-[#99cb08] md:max-w-none md:text-[2.4rem] ${MONT}`}
      >
        Sua Nova Rotina Começa Agora
      </h2>
      <div className="mx-auto mt-8 grid max-w-[560px] gap-5 md:max-w-[1000px] md:grid-cols-3 md:gap-6">
        {rotina.map(({ icon: Icon, title, text }) => (
          <article
            key={title}
            className="rounded-2xl bg-white px-6 py-7 text-center transition duration-300 hover:-translate-y-1 md:px-6 md:py-6 md:text-left"
          >
            <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#99cb08]/15 md:mx-0 md:size-12">
              <Icon className="size-8 stroke-[2.2] text-[#7fa806] md:size-7" />
            </span>
            <h3 className="mt-4 text-xl font-bold text-[#7fa806] md:text-[1.15rem] md:leading-tight">
              {title}
            </h3>
            <p className="mt-3 text-base leading-snug text-[#444] md:text-[0.8rem]">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------- Depoimentos ------------------------------ */

const cards = [d1, d2, d3, d4];
const fotos = [f1, f2, f3, f4, f5, f6];

export function GpDepoEletro() {
  const track = useTrack();
  return (
    <section id="clientes" className="relative bg-[#99cb08] px-5 pt-12 pb-12 md:pt-12">
      <Bump position="top" />
      <div className="relative mx-auto max-w-[900px]">
        <GpDepoHeader avatars={[c4, c1, c2]} />

        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-3.5">
          {cards.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`Depoimento de cliente ${i + 1} da Scooter & Cia`}
              loading="lazy"
              width={254}
              height={428}
              className="w-full rounded-2xl shadow-[0_10px_24px_-12px_rgba(0,0,0,0.35)] transition duration-300 hover:-translate-y-1"
            />
          ))}
        </div>

        <div className="relative mt-4">
          <div
            ref={track.ref}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {fotos.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`Cliente ${i + 1} na loja da Scooter & Cia`}
                loading="lazy"
                width={225}
                height={300}
                className="aspect-[3/4] w-[calc((100%-1.25rem)/2)] shrink-0 snap-start rounded-xl bg-white object-cover md:w-[calc((100%-2.5rem)/3)] md:max-h-[19.5rem]"
              />
            ))}
          </div>
          <NavButton dir="prev" label="Foto anterior" onClick={track.prev} />
          <NavButton dir="next" label="Próxima foto" onClick={track.next} />
        </div>
      </div>
    </section>
  );
}
