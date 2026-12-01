/** Dados de contato e conversão da Scooter & Cia. */

export const SITE = {
  name: "Scooter & Cia",
  city: "Hortolândia",
  state: "SP",
  region: "Hortolândia e região",
  phoneLabel: "(19) 99643-6481",
  phoneE164: "+5519996436481",
  url: "https://lp.scooterecia.com.br/",
} as const;

/** Link do WhatsApp da loja com a mensagem já preenchida. */
export function waLink(message: string) {
  return `https://wa.me/${SITE.phoneE164.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

/** Destino compartilhado dos botões de contato, com a mensagem da campanha. */
export const FORM_HREF = waLink(
  "Olá. Vim do Google e quero falar com um especialista para escolher o veículo elétrico ideal para mim.",
);

/**
 * Mensagens dos botões específicos, as mesmas das páginas antigas (GreatPages),
 * para o atendimento continuar reconhecendo de onde veio cada contato.
 */
export const WA = {
  locomocao: waLink(
    "Olá. Vim do Google e quero tirar algumas dúvidas sobre Mobilidade Elétrica. Minha necessidade hoje é para [economia financeira; trabalho; mobilidade sem CNH; etc]",
  ),
  presente: waLink(
    "Olá. Vim do Google e busco um presente tecnológico. O presente será para meu [filho; parente; etc]. Gostaria de analisar as opções.",
  ),
  categoria: (nome: string) =>
    waLink(
      `Olá. Vim do Google e gostaria de receber mais informações sobre ${nome} da Scooter & Cia.\n\n`,
    ),
  /** Botões "Agendar Test Ride" do catálogo (/veiculos-eletro). */
  testRide: (produto: string) =>
    waLink(
      `Olá. Vim do youtube e gostaria de receber mais informações sobre os produtos da Scooter & Cia. Tenho interesse no ${produto} e quero agendar um Test Ride.`,
    ),
  /** Botão flutuante do catálogo. */
  catalogo: waLink(
    "Olá. Vim do youtube e gostaria de receber mais informações sobre os produtos da Scooter & Cia.",
  ),
} as const;

export const PRIVACY_URL = "https://lp.v4amaral.com.br/politica-de-privacidade";
export const AGENCY_URL =
  "https://unidade.v4company.com/agencia-de-marketing/sumare/amaral-e-associados";

/** Texto padrão de todos os CTAs. */
export const CTA_LABEL = "Encontrar meu veículo ideal";

/** Webhook do Make que recebe o lead e repassa para o SDR. */
export const LEAD_WEBHOOK = "https://hook.us1.make.celonis.com/1stlolyli9czw9ifogsjrj6pfobkewar";

/** Evento que os cards de categoria disparam para pré-selecionar o veículo no formulário. */
export const PICK_VEHICLE_EVENT = "scooter:pick-vehicle";
