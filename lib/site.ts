// Links e informações de contato da Divinas Guloseimas.
// Substitua pelos dados reais da loja quando disponíveis.

export const WHATSAPP_NUMBER = "5511999999999"

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const SITE = {
  name: "Divinas Guloseimas",
  tagline: "Toda comemoração começa aqui.",
  whatsapp: whatsappLink("Olá! Gostaria de fazer um pedido na Divinas Guloseimas."),
  ifood: "https://www.ifood.com.br",
  instagram: "https://www.instagram.com",
  maps: "https://maps.google.com/?q=Divinas+Guloseimas",
  address: "Rua das Delícias, 123 — Centro",
  hours: "Seg a Sáb, 9h às 20h",
} as const

export type Channel = "whatsapp" | "online" | "ifood" | "maps"

export const CHANNELS: Record<
  Channel,
  { label: string; cta: string; color: string }
> = {
  whatsapp: { label: "WhatsApp", cta: "Pedir no WhatsApp", color: "whatsapp" },
  online: { label: "Loja Online", cta: "Comprar Online", color: "primary" },
  ifood: { label: "iFood", cta: "Ver no iFood", color: "ifood" },
  maps: { label: "Como chegar", cta: "Como chegar", color: "accent" },
}
