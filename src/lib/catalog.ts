/** Catálogo da página /veiculos-eletro (preços e fichas migrados do GreatPages). */
import x12he6 from "@/assets/produtos/x12-he6.webp";
import bolinX13 from "@/assets/produtos/bolin-x13.webp";
import mbe08350 from "@/assets/produtos/mbe08350.webp";
import bolin1822 from "@/assets/produtos/bolin-1822.webp";
import ufoZe300 from "@/assets/produtos/ufo-ze300.webp";
import bolin1994 from "@/assets/produtos/bolin-1994.webp";
import mbe6400 from "@/assets/produtos/mbe6400.webp";
import mbe6300 from "@/assets/produtos/mbe6300.webp";
import z4 from "@/assets/produtos/z4.webp";
import pmpe1030 from "@/assets/produtos/pmpe-1030.webp";
import ledC8530 from "@/assets/produtos/led-c8530.webp";
import p08530 from "@/assets/produtos/08530.webp";
import ufoDk401 from "@/assets/produtos/ufo-dk401.webp";
import mpe9045 from "@/assets/produtos/mpe9045.webp";
import mpe9051 from "@/assets/produtos/mpe-9051.webp";

export type Product = {
  name: string;
  power: string;
  image: string;
  speed: string;
  range: string;
  /** Valor de cada uma das 21 parcelas no cartão. */
  installment: string;
  /** Exibe "até 21x" em vez de "21x". */
  upTo?: boolean;
  cash: string;
};

export type ProductGroup = { id: string; title: string; products: Product[] };

export const catalog: ProductGroup[] = [
  {
    id: "motos",
    title: "Motos e Scooters Elétricas",
    products: [
      {
        name: "Scooter Elétrica X12 - HE6",
        power: "1000W",
        image: x12he6,
        speed: "32km/h",
        range: "50 a 70km",
        installment: "556,40",
        cash: "9.490,00",
      },
      {
        name: "Scooter Elétrica BOLIN-X13",
        power: "1000W",
        image: bolinX13,
        speed: "32km/h",
        range: "até 60km",
        installment: "497,77",
        cash: "8.490,00",
      },
      {
        name: "Moto Elétrica MBE08350",
        power: "800W",
        image: mbe08350,
        speed: "32km/h",
        range: "50km",
        installment: "368,78",
        upTo: true,
        cash: "6.290,00",
      },
      {
        name: "Moto Elétrica BOLIN-1822",
        power: "800W",
        image: bolin1822,
        speed: "32km/h",
        range: "até 50km",
        installment: "316,01",
        upTo: true,
        cash: "5.390,00",
      },
      {
        name: "Moto Elétrica UFO-ZE300",
        power: "600W",
        image: ufoZe300,
        speed: "32km/h",
        range: "até 50km",
        installment: "293,09",
        upTo: true,
        cash: "4.999,00",
      },
      {
        name: "Moto Elétrica BOLIN-1994",
        power: "800W",
        image: bolin1994,
        speed: "32km/h",
        range: "até 50km",
        installment: "290,22",
        upTo: true,
        cash: "4.950,00",
      },
      {
        name: "Moto Elétrica MBE6400",
        power: "600W",
        image: mbe6400,
        speed: "32km/h",
        range: "40km",
        installment: "274,97",
        upTo: true,
        cash: "4.690,00",
      },
      {
        name: "Moto Elétrica MBE6300",
        power: "600W",
        image: mbe6300,
        speed: "30km/h",
        range: "50km",
        installment: "234,46",
        upTo: true,
        cash: "3.999,00",
      },
    ],
  },
  {
    id: "patinetes",
    title: "Patinetes Elétricos",
    products: [
      {
        name: "Patinete Elétrico Z4",
        power: "1200W",
        image: z4,
        speed: "65km/h",
        range: "até 50km",
        installment: "327,74",
        upTo: true,
        cash: "5.590,00",
      },
      {
        name: "Patinete Elétrico PMPE-1030",
        power: "450W",
        image: pmpe1030,
        speed: "30km/h",
        range: "até 28km",
        installment: "131,86",
        upTo: true,
        cash: "2.249,00",
      },
      {
        name: "Patinete Elétrico LED C8530",
        power: "500W",
        image: ledC8530,
        speed: "30km/h",
        range: "até 26km",
        installment: "128,93",
        upTo: true,
        cash: "2.199,00",
      },
      {
        name: "Patinete Elétrico 08530",
        power: "500W",
        image: p08530,
        speed: "30km/h",
        range: "até 26km",
        installment: "110,81",
        upTo: true,
        cash: "1.890,00",
      },
    ],
  },
  {
    id: "bikes",
    title: "Bikes Elétricas",
    products: [
      {
        name: "Bike Elétrica UFO-DK401",
        power: "750W",
        image: ufoDk401,
        speed: "32km/h",
        range: "até 55km",
        installment: "391,06",
        upTo: true,
        cash: "6.670,00",
      },
      {
        name: "Bike Elétrica MPE9045",
        power: "1000W",
        image: mpe9045,
        speed: "32km/h",
        range: "até 50km",
        installment: "380,51",
        upTo: true,
        cash: "6.490,00",
      },
      {
        name: "Bike Elétrica MPE-9051",
        power: "1000W",
        image: mpe9051,
        speed: "32km/h",
        range: "até 50km",
        installment: "380,51",
        upTo: true,
        cash: "6.490,00",
      },
    ],
  },
];
