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

/** Destino compartilhado dos botões de contato, com a mensagem da campanha. */
export const FORM_HREF = `https://wa.me/${SITE.phoneE164.replace(/\D/g, "")}?text=${encodeURIComponent("Olá. Vim do Google e quero falar com um especialista para escolher o veículo elétrico ideal para mim.")}`;

/** Texto padrão de todos os CTAs. */
export const CTA_LABEL = "Encontrar meu veículo ideal";

/** Webhook do Make que recebe o lead e repassa para o SDR. */
export const LEAD_WEBHOOK = "https://hook.us1.make.celonis.com/1stlolyli9czw9ifogsjrj6pfobkewar";

/** Evento que os cards de categoria disparam para pré-selecionar o veículo no formulário. */
export const PICK_VEHICLE_EVENT = "scooter:pick-vehicle";
