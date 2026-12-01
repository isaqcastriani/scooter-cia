import { CreditCard, ShieldCheck, Truck } from "lucide-react";

const items = [
  { icon: CreditCard, title: "Pague em até 21x no cartão", note: "Não parcelamos no boleto" },
  { icon: Truck, title: "Frete grátis", note: "Em Hortolândia e região" },
  { icon: ShieldCheck, title: "Garantia de 1 ano", note: "Suporte local pelo WhatsApp" },
];

/** Faixa com as condições de compra, logo abaixo do topo. */
export function TrustBar() {
  return (
    <div className="bg-ink-deep">
      <ul className="mx-auto grid max-w-7xl gap-px px-4 sm:grid-cols-3 sm:px-5 md:px-8">
        {items.map(({ icon: Icon, title, note }) => (
          <li
            key={title}
            className="flex items-center gap-3.5 border-b border-ink-foreground/8 py-4 last:border-b-0 sm:justify-center sm:border-b-0 sm:py-6"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-lime/12 text-lime">
              <Icon className="size-5" />
            </span>
            <span>
              <span className="block font-display text-sm font-bold text-ink-foreground">
                {title}
              </span>
              <span className="block text-xs text-ink-foreground/55">{note}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
