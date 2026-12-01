/**
 * Seções no visual das páginas antigas do GreatPages (lime #99CB08, Montserrat + Open Sans),
 * usadas pelas rotas /veiculos-eletricos e /veiculos-eletro.
 */
import { useState, type ReactNode } from "react";
import { CreditCard, DollarSign, Minus, Plus, Truck } from "lucide-react";
import logo from "@/assets/logo.svg";
import amaral from "@/assets/gp/amaral-co.webp";
import { AGENCY_URL, PRIVACY_URL } from "@/lib/site";

export const MONT = "[font-family:Montserrat,sans-serif]";
export const OPEN = "[font-family:'Open_Sans',sans-serif]";

/** Fontes das páginas antigas, para o head das rotas. */
export const gpFontLinks = [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" as const },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&family=Open+Sans:ital,wght@0,300;0,400;0,600;0,700;0,800;1,700&display=swap",
  },
];

export function GpPage({ children }: { children: ReactNode }) {
  return (
    <main
      className={`min-h-screen overflow-x-clip bg-white text-[#242424] [--font-display:'Open_Sans',sans-serif] ${OPEN}`}
    >
      {children}
    </main>
  );
}

/* ---------------------------------- Hero --------------------------------- */

export function GpHero({
  bg,
  rider,
  riderAlt,
  children,
  cta,
}: {
  bg: string;
  rider: string;
  riderAlt: string;
  children: ReactNode;
  cta: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden bg-[#f4f4f4]">
      <img
        src={bg}
        alt=""
        aria-hidden
        width={1920}
        height={1000}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.16]"
      />
      <div className="relative mx-auto grid max-w-[1100px] items-center gap-6 px-5 pt-10 md:grid-cols-[1.1fr_1fr] md:gap-4 md:px-8 md:pt-12">
        <div className="text-center md:pb-14 md:text-left">
          <img
            src={logo}
            alt="Scooter & Cia"
            width={1858}
            height={651}
            className="mx-auto h-14 w-auto md:mx-0 md:h-[3.2rem]"
          />
          <div className="mt-7 md:mt-8">{children}</div>
          <a
            href={cta.href}
            {...(cta.href.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className={`mt-7 inline-flex min-h-14 w-full max-w-[22rem] items-center justify-center rounded-lg bg-[#99cb08] px-6 text-center text-base font-semibold text-[#173600] uppercase transition hover:brightness-105 md:mt-8 md:min-h-12 md:w-auto md:text-sm ${MONT}`}
          >
            {cta.label}
          </a>
        </div>
        <img
          src={rider}
          alt={riderAlt}
          width={660}
          height={600}
          fetchPriority="high"
          className="mx-auto -mb-1 w-[88%] max-w-[26rem] self-end md:w-full md:max-w-[30rem]"
        />
      </div>
    </section>
  );
}

/* ------------------------------- Faixa escura ------------------------------ */

const trust = [
  { icon: CreditCard, title: "Pague em até 21x no cartão", note: "(Não parcelamos no boleto)" },
  { icon: Truck, title: "Frete Grátis", note: "Em hortolândia e região" },
  { icon: DollarSign, title: "Garantia de 1 ano", note: "" },
];

export function GpTrustBar() {
  return (
    <div className="bg-[#1d1d1d] text-white">
      <ul className="mx-auto grid max-w-[1100px] gap-7 px-5 py-9 md:grid-cols-3 md:gap-4 md:px-8 md:py-7">
        {trust.map(({ icon: Icon, title, note }) => (
          <li
            key={title}
            className="flex flex-col items-center gap-2 text-center md:flex-row md:justify-center md:gap-3 md:text-left"
          >
            <Icon className="size-9 shrink-0 stroke-[1.4] md:size-7" />
            <span>
              <span className="block text-lg font-bold md:text-sm">{title}</span>
              {note && <span className="block text-sm md:text-[0.68rem]">{note}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------------------------- FAQ ---------------------------------- */

export const gpFaqs = [
  {
    q: "Precisa de CNH ou emplacamento?",
    a: "A maioria dos nossos modelos se enquadra na legislação de veículos autopropelidos, não exigindo CNH nem emplacamento. É a liberdade que você buscava, sem burocracia.",
  },
  {
    q: "Qual a autonomia da bateria?",
    a: "A autonomia varia por modelo, mas todas são projetadas para os desafios do dia a dia. Você poderá rodar por horas com uma única carga, que custa centavos e pode ser feita em qualquer tomada comum.",
  },
  {
    q: "Posso andar na chuva?",
    a: "Sim! Nossos veículos são projetados com proteção contra respingos e chuva leve, garantindo seu funcionamento seguro em diferentes condições climáticas.",
  },
  {
    q: "Como funciona a garantia e o suporte?",
    a: "Oferecemos garantia de fábrica completa para todos os veículos. Além disso, por sermos uma empresa local, você conta com nosso suporte direto e especializado via WhatsApp para qualquer dúvida ou necessidade.",
  },
  {
    q: "Consigo pagar parcelado? Quais são as formas de pagamento?",
    a: "Sim, você pode adquirir todos os nossos produtos parcelados em até 21x no cartão de crédito. Entre em contato conosco e consulte as condições.",
  },
  {
    q: "Consigo ver e testar o produto antes de adquirir?",
    a: 'Sim. Você pode visitar a nossa sede em Hortolândia - SP, ver os nossos produtos de perto, realizar o "Test Ride", e concluir seu pagamento com toda a segurança e conforto. Também negociamos a entrega para a região. Entre em contato e agende a sua visita!',
  },
];

export function GpFaq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-white px-5 py-14 md:py-16">
      <h2
        className={`mx-auto max-w-[20rem] text-center text-[1.9rem] leading-tight font-bold md:max-w-none md:text-[2.4rem] ${MONT}`}
      >
        Perguntas que todo mundo faz
      </h2>
      <div className="mx-auto mt-8 flex max-w-[1100px] flex-col gap-2.5 md:px-3">
        {gpFaqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div
              key={f.q}
              className={`rounded-md transition-colors ${isOpen ? "bg-[#a2d50a] text-[#242424]" : "bg-[#343434] text-white"}`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center gap-3 px-5 py-4 text-left text-base font-bold md:px-4 md:py-3 md:text-[0.95rem]"
              >
                {isOpen ? (
                  <Minus className="size-4 shrink-0" />
                ) : (
                  <Plus className="size-4 shrink-0" />
                )}
                {f.q}
              </button>
              {isOpen && (
                <p className="px-5 pb-5 text-sm leading-relaxed md:px-4 md:pb-4 md:text-[0.85rem]">
                  {f.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------- Chamada final ----------------------------- */

export function GpFinalCta({ href }: { href: string }) {
  return (
    <section className="bg-[#99cb08] px-6 py-14 text-center md:py-12">
      <h2
        className={`mx-auto max-w-[17rem] text-[1.9rem] leading-tight font-bold text-[#242424] sm:max-w-none md:text-[2.4rem] ${MONT}`}
      >
        Pronto para transformar sua rotina?
      </h2>
      <p className="mx-auto mt-5 max-w-[34rem] text-base text-[#333] md:mt-3 md:text-lg">
        O caminho para uma vida com mais liberdade, economia e tempo para o que importa começa com
        uma simples conversa. Fale com nossos especialistas.
      </p>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-8 inline-flex min-h-14 w-full max-w-[21rem] items-center justify-center rounded-lg bg-[#242424] px-8 text-lg font-semibold text-[#99cb08] transition hover:bg-black md:mt-6 md:min-h-12 md:w-auto md:text-base ${MONT}`}
      >
        Descubra Sua Solução Ideal
      </a>
    </section>
  );
}

/* --------------------------------- Rodapé --------------------------------- */

export function GpFooter() {
  return (
    <footer className="bg-[#272727] px-6 py-10 text-white md:py-6">
      <div className="mx-auto flex max-w-[900px] flex-col items-center gap-7 text-center md:flex-row md:justify-between md:gap-4">
        <a
          href={PRIVACY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-bold hover:text-[#99cb08] md:order-1"
        >
          Política de privacidade
        </a>
        <a
          href={AGENCY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="md:order-3"
          aria-label="Desenvolvido por Amaral & Co"
        >
          <img src={amaral} alt="Desenvolvido por Amaral & Co" width={138} height={53} />
        </a>
        <p className="text-xs md:order-2">Copyright © 2025 - Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

/* ------------------------------ WhatsApp fixo ------------------------------ */

export function GpWhatsapp({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Scooter & Cia no WhatsApp"
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex size-14 items-center justify-center rounded-full bg-[#00c800] text-white shadow-[0_0_0_6px_rgba(0,200,0,0.25),0_6px_16px_rgba(0,0,0,0.3)] transition hover:bg-[#009600] md:right-6 md:bottom-6"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-7">
        <path d="M20.52 3.48A11.9 11.9 0 0 0 12.05 0C5.47 0 .12 5.35.12 11.93c0 2.1.55 4.15 1.59 5.96L0 24l6.26-1.64a11.9 11.9 0 0 0 5.79 1.48h.01C18.63 23.84 24 18.49 24 11.91c0-3.18-1.24-6.17-3.48-8.43ZM12.05 21.83a9.86 9.86 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.89 9.89 0 0 1-1.52-5.29c0-5.47 4.45-9.92 9.92-9.92a9.87 9.87 0 0 1 7.02 2.91 9.85 9.85 0 0 1 2.9 7.02c0 5.47-4.45 9.89-9.96 9.89Zm5.44-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.08.15.2 2.09 3.19 5.07 4.47.71.31 1.27.49 1.71.63.72.23 1.37.2 1.88.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.34Z" />
      </svg>
    </a>
  );
}

/* ------------------------- Cabeçalho de depoimentos ------------------------ */

export function GpDepoHeader({ avatars }: { avatars: string[] }) {
  return (
    <div className="flex flex-col items-center gap-5 text-center md:flex-row md:items-end md:justify-between md:text-left">
      <div>
        <span className="inline-block rounded-full border border-[#242424] px-5 py-1.5 text-sm text-[#242424] md:px-3 md:py-1 md:text-[0.7rem]">
          DEPOIMENTOS
        </span>
        <h2
          className={`mt-5 text-[1.75rem] leading-tight font-bold text-[#242424] md:mt-4 md:text-[2rem] ${MONT}`}
        >
          A Opinião de Quem Já
          <br />
          <span className="mt-1 inline-block rounded-lg bg-white px-2.5 text-[#99cb08]">
            Acelerou a Rotina
          </span>
        </h2>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex -space-x-3">
          {avatars.map((a) => (
            <img
              key={a}
              src={a}
              alt=""
              aria-hidden
              width={44}
              height={44}
              className="size-11 rounded-full border-2 border-[#99cb08] object-cover"
            />
          ))}
        </div>
        <p className="max-w-[11rem] text-left text-[0.7rem] leading-snug text-white">
          Histórias reais de quem trocou a rotina por mobilidade elétrica
        </p>
      </div>
    </div>
  );
}

/* ------------------------- Trilho com setas (carrossel) -------------------- */

export function useTrack() {
  const [el, setEl] = useState<HTMLDivElement | null>(null);
  const scroll = (dir: 1 | -1) => {
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: dir * ((first?.offsetWidth ?? 300) + 20), behavior: "smooth" });
  };
  return { ref: setEl, prev: () => scroll(-1), next: () => scroll(1) };
}

export function NavButton({
  dir,
  onClick,
  label,
  className = "",
}: {
  dir: "prev" | "next";
  onClick: () => void;
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`absolute top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#e0e0e0] bg-white text-lg text-[#333] shadow-[0_4px_12px_rgba(0,0,0,0.2)] transition hover:border-[#99cb08] hover:bg-[#99cb08] hover:text-white md:size-12 md:text-2xl ${dir === "prev" ? "left-1 md:left-3" : "right-1 md:right-3"} ${className}`}
    >
      {dir === "prev" ? "❮" : "❯"}
    </button>
  );
}
