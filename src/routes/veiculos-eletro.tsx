import { createFileRoute } from "@tanstack/react-router";
import heroBg from "@/assets/gp/home-hero-bg.webp";
import heroRider from "@/assets/gp/eletro-hero-rider.webp";
import {
  GpFaq,
  GpFinalCta,
  GpFooter,
  GpHero,
  GpPage,
  GpTrustBar,
  GpWhatsapp,
  gpFontLinks,
} from "@/components/gp/shared";
import { GpCatalog, GpDepoEletro, GpRotina } from "@/components/gp/eletro";
import { SITE, WA } from "@/lib/site";

const url = `${SITE.url}veiculos-eletro`;
const title = "Veículos Elétricos | Liberdade, Economia e Mobilidade Inteligente";
const description =
  "Seu veículo elétrico em até 21x no cartão de crédito e com frete grátis para Campinas e região. Motos, scooters, patinetes e bikes elétricas com Test Ride na loja em Hortolândia.";

/** Antiga lp.scooterecia.com.br/veiculos-eletro do GreatPages. */
export const Route = createFileRoute("/veiculos-eletro")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:url", content: url },
      { property: "og:image", content: `${SITE.url}og-image.jpg` },
    ],
    links: [{ rel: "canonical", href: url }, ...gpFontLinks],
  }),
  component: VeiculosEletro,
});

function VeiculosEletro() {
  return (
    <GpPage>
      <GpHero
        bg={heroBg}
        rider={heroRider}
        riderAlt="Cliente pilotando uma scooter elétrica da Scooter & Cia"
        cta={{ label: "Garantir parcelamento", href: "#catalogo" }}
      >
        <h1 className="text-[1.6rem] leading-[1.15] font-normal md:text-[2.1rem]">
          Seu veículo elétrico em até{" "}
          <strong className="font-bold text-[#7fa806]">21X no cartão de crédito</strong> e com{" "}
          <strong className="font-bold text-[#7fa806]">FRETE GRÁTIS</strong> para Campinas e região
        </h1>
        <p className={`mt-6 text-lg leading-snug md:mt-4 md:text-[0.95rem]`}>
          Liberdade do Trânsito e do Combustível
          <br />
          <em className="font-bold text-[#7a1010]">(Parcelamento somente no cartão de crédito.)</em>
        </p>
      </GpHero>
      <GpTrustBar />
      <GpCatalog />
      <GpRotina />
      <GpDepoEletro />
      <GpFaq />
      <GpFinalCta href={WA.youtube} />
      <GpFooter />
      <GpWhatsapp href={WA.youtube} />
    </GpPage>
  );
}
