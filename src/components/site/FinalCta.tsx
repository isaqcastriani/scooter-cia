import { ArrowRight, MapPin } from "lucide-react";
import logo from "@/assets/logo.svg";
import { AGENCY_URL, CTA_LABEL, FORM_HREF, PRIVACY_URL, SITE } from "@/lib/site";

export function FinalCta() {
  return (
    <section id="contato" className="surface-ink relative overflow-hidden">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -top-24 right-1/4 size-[20rem] rounded-full bg-lime/10 blur-3xl md:size-[28rem]" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-5 md:px-8 md:py-28 lg:py-32">
        <div className="reveal mx-auto max-w-3xl text-center">
          <span className="glass-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[0.64rem] font-semibold tracking-[0.16em] text-ink-foreground/80 uppercase sm:text-[0.66rem]">
            <MapPin className="size-3.5 shrink-0 text-lime" />
            {SITE.city} / {SITE.state}
          </span>
          <h2 className="mt-6 text-[clamp(1.6rem,5.5vw,2rem)] leading-tight font-bold text-balance text-ink-foreground uppercase sm:text-4xl lg:text-5xl">
            Escolha seu modelo com <span className="text-gradient-lime">condições facilitadas</span>
          </h2>
          <p className="mt-5 text-base text-ink-foreground/70 sm:text-lg">
            Até 21x no cartão ou 5% OFF à vista.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4 md:mt-9">
            <a
              href={FORM_HREF}
              className="group inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-lime px-8 text-[0.8rem] font-bold tracking-[0.08em] text-lime-foreground uppercase transition-all duration-300 hover:brightness-105 hover:shadow-[var(--shadow-lime)] sm:w-auto sm:px-9 sm:text-sm sm:tracking-[0.1em]"
            >
              {CTA_LABEL}
              <ArrowRight className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <footer className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-ink-foreground/10 pt-8 text-center md:mt-20 md:flex-row md:text-left">
          <img
            src={logo}
            alt="Scooter & Cia"
            width={1858}
            height={651}
            loading="lazy"
            className="h-10 w-auto"
          />
          <div className="flex flex-col items-center gap-2 md:items-end">
            <p className="text-xs text-ink-foreground/50">
              Veículos elétricos • Loja física em {SITE.city}/{SITE.state}
            </p>
            <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-ink-foreground/40">
              <span>
                © {new Date().getFullYear()} {SITE.name}. Todos os direitos reservados.
              </span>
              <a
                href={PRIVACY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:text-lime hover:underline"
              >
                Política de privacidade
              </a>
              <a
                href={AGENCY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:text-lime hover:underline"
              >
                Desenvolvido por Amaral &amp; Co
              </a>
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}
