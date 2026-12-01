import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { TrustBar } from "@/components/site/TrustBar";
import { Objetivo } from "@/components/site/Objetivo";
import { ProductCatalog } from "@/components/site/ProductCatalog";
import { Categories } from "@/components/site/Categories";
import { Differentials } from "@/components/site/Differentials";
import { Benefits } from "@/components/site/Benefits";
import { Testimonials } from "@/components/site/Testimonials";
import { Faq } from "@/components/site/Faq";
import { FinalCta } from "@/components/site/FinalCta";
import { WhatsappFab } from "@/components/site/WhatsappFab";
import { useReveal } from "@/hooks/use-reveal";
import { catalog } from "@/lib/catalog";
import { SITE, WA } from "@/lib/site";
import heroRider from "@/assets/hero-rider.webp";

const url = `${SITE.url}veiculos-eletro`;
const title = "Veículos Elétricos em até 21x e Frete Grátis | Scooter & Cia";
const description =
  "Motos, scooters, patinetes e bikes elétricas com preço, autonomia e velocidade. Até 21x no cartão, frete grátis para Campinas e região e garantia de 1 ano. Loja em Hortolândia/SP.";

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
      { property: "og:site_name", content: SITE.name },
      { property: "og:image", content: `${SITE.url}og-image.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [
      { rel: "canonical", href: url },
      { rel: "preload", href: heroRider, as: "image", type: "image/webp" },
    ],
  }),
  component: VeiculosEletro,
});

/** Lista de produtos com preço para o Google. */
const structuredData = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Veículos elétricos da Scooter & Cia",
  itemListElement: catalog
    .flatMap((g) => g.products)
    .map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: `${p.name} ${p.power}`,
        brand: { "@type": "Brand", name: SITE.name },
        offers: {
          "@type": "Offer",
          priceCurrency: "BRL",
          price: p.cash.replace(/\./g, "").replace(",", "."),
          availability: "https://schema.org/InStock",
          url,
        },
      },
    })),
};

function VeiculosEletro() {
  useReveal();

  return (
    <main className="min-h-screen overflow-x-clip bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Header />
      <Hero
        title={
          <>
            Seu veículo elétrico em até <span className="text-gradient-lime">21x no cartão</span> e
            com frete grátis
          </>
        }
        subtitle="Para Campinas e região. Liberdade do trânsito e do combustível."
        offer={
          <>
            <span className="font-display font-bold text-lime">
              Parcelamento somente no cartão de crédito.
            </span>{" "}
            Veja os modelos com preço e agende seu Test Ride na loja em Hortolândia.
          </>
        }
        cta={{ label: "Garantir parcelamento", href: "#catalogo" }}
      />
      <TrustBar />
      <ProductCatalog />
      <Objetivo />
      <Categories />
      <Benefits />
      <Differentials />
      <Testimonials />
      <Faq />
      <FinalCta />
      <WhatsappFab href={WA.catalogo} />
    </main>
  );
}
