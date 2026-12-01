import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Gauge, BatteryCharging } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { catalog, type Product, type ProductGroup } from "@/lib/catalog";
import { WA } from "@/lib/site";

function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-lime/40 hover:shadow-lift">
      <div className="relative aspect-4/5 overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          width={720}
          height={960}
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 78vw"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span className="absolute top-4 left-4 rounded-full bg-lime px-3 py-1.5 text-[0.62rem] font-bold tracking-[0.14em] text-lime-foreground uppercase">
          {product.power}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-base leading-snug font-bold sm:text-lg">{product.name}</h3>

        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
          <li className="flex items-center gap-1.5">
            <Gauge className="size-3.5 shrink-0 text-foreground/60" />
            Vel. máx. {product.speed}
          </li>
          <li className="flex items-center gap-1.5">
            <BatteryCharging className="size-3.5 shrink-0 text-foreground/60" />
            Autonomia {product.range}
          </li>
        </ul>

        <div className="mt-auto border-t border-border pt-4">
          <p className="text-[0.7rem] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
            {product.upTo ? "até 21x de" : "21x de"}
          </p>
          <p className="font-display text-2xl font-bold">R$ {product.installment}</p>
          <p className="mt-0.5 text-sm text-muted-foreground">ou à vista: R$ {product.cash}</p>
        </div>

        <a
          href={WA.testRide(`${product.name} (${product.power})`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-5 text-xs font-bold tracking-[0.1em] text-ink-foreground uppercase transition-all duration-300 hover:bg-lime hover:text-lime-foreground"
        >
          Agendar Test Ride
          <ArrowRight className="size-4 shrink-0" />
        </a>
      </div>
    </article>
  );
}

function GroupCarousel({ group }: { group: ProductGroup }) {
  const [api, setApi] = useState<CarouselApi>();
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  useEffect(() => {
    if (!api) return;
    const sync = () => {
      setCanPrev(api.canScrollPrev());
      setCanNext(api.canScrollNext());
    };
    sync();
    api.on("select", sync);
    api.on("reInit", sync);
    return () => {
      api.off("select", sync);
      api.off("reInit", sync);
    };
  }, [api]);

  const arrow =
    "flex size-11 items-center justify-center rounded-full border border-border bg-card transition-colors hover:border-lime hover:bg-lime hover:text-lime-foreground disabled:pointer-events-none disabled:opacity-35";

  return (
    <div id={group.id} className="reveal scroll-mt-24">
      <div className="flex items-end justify-between gap-4">
        <h3 className="font-display text-xl font-bold sm:text-2xl">
          {group.title}{" "}
          <span className="text-sm font-medium whitespace-nowrap text-muted-foreground">
            ({group.products.length} modelos)
          </span>
        </h3>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => api?.scrollPrev()}
            disabled={!canPrev}
            aria-label={`${group.title}: anterior`}
            className={arrow}
          >
            <ArrowLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => api?.scrollNext()}
            disabled={!canNext}
            aria-label={`${group.title}: próximo`}
            className={arrow}
          >
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>

      <Carousel
        setApi={setApi}
        opts={{ align: "start", containScroll: "trimSnaps" }}
        className="mt-6"
      >
        <CarouselContent className="-ml-4">
          {group.products.map((product) => (
            <CarouselItem
              key={product.name}
              className="basis-[78%] pl-4 sm:basis-[45%] lg:basis-1/3 xl:basis-1/4"
            >
              <ProductCard product={product} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}

export function ProductCatalog() {
  return (
    <section id="catalogo" className="bg-secondary/50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-8">
        <div className="reveal max-w-3xl">
          <span className="text-[0.68rem] font-semibold tracking-[0.22em] text-muted-foreground uppercase">
            Catálogo com preços
          </span>
          <h2 className="mt-4 text-[clamp(1.6rem,5.5vw,2rem)] leading-tight font-bold text-balance sm:text-4xl lg:text-5xl">
            Para cada caminho, uma{" "}
            <span className="relative inline-block">
              solução elétrica
              <span className="absolute inset-x-0 -bottom-1 -z-10 h-2.5 rounded-full bg-lime/45" />
            </span>
          </h2>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base">
            Parcelamento somente no cartão de crédito. Agende seu Test Ride na loja em Hortolândia.
          </p>
        </div>

        <div className="mt-12 space-y-14 md:mt-16 md:space-y-20">
          {catalog.map((group) => (
            <GroupCarousel key={group.id} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}
