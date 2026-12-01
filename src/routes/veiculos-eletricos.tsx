import { createFileRoute } from "@tanstack/react-router";
import heroBg from "@/assets/gp/home-hero-bg.webp";
import heroRider from "@/assets/gp/home-hero-rider.webp";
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
import { GpCategories, GpDepoimentos, GpDiferenciais, GpOficina } from "@/components/gp/home";
import { SITE, WA } from "@/lib/site";

const url = `${SITE.url}veiculos-eletricos`;
const title = "Veículos Elétricos | Liberdade, Economia e Mobilidade Inteligente";
const description =
  "Descubra como transformar sua rotina com veículos 100% elétricos. Economize com combustível e manutenção, ganhe agilidade no trânsito e contribua para um futuro sustentável. Modelos de motos, scooters, bikes e patinetes para cada estilo de vida.";

/** Antiga home do GreatPages (lp.scooterecia.com.br), sem as informações da inauguração. */
export const Route = createFileRoute("/veiculos-eletricos")({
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
  component: VeiculosEletricos,
});

function VeiculosEletricos() {
  return (
    <GpPage>
      <GpHero
        bg={heroBg}
        rider={heroRider}
        riderAlt="Cliente pilotando uma scooter elétrica da Scooter & Cia"
        cta={{ label: "Garantir parcelamento", href: WA.geral }}
      >
        <h1 className="text-[1.6rem] leading-snug font-normal md:text-[2.1rem] md:leading-[1.15]">
          Sua scooter em <strong className="font-bold text-[#99cb08]">até 21x, com 5% OFF</strong> à
          vista e <strong className="font-bold">Test Ride</strong> na nossa loja em Hortolândia!
        </h1>
        <p className="mx-auto mt-6 max-w-[21rem] text-lg leading-snug md:mx-0 md:mt-4 md:max-w-[26rem] md:text-[0.95rem]">
          Conquiste a liberdade do <strong>trânsito e do combustível.</strong> Venha fazer o Test
          Ride e saia rodando no mesmo dia!
        </p>
      </GpHero>
      <GpTrustBar />
      <GpCategories />
      <GpDiferenciais />
      <GpDepoimentos />
      <GpOficina />
      <GpFaq />
      <GpFinalCta href={WA.geral} />
      <GpFooter />
      <GpWhatsapp href={WA.geral} />
    </GpPage>
  );
}
