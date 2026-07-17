export type Channel = "whatsapp" | "online" | "maps"

export const SITE = {
  name: "Sua Confeitaria",
  shortName: "Sua",
  descriptor: "Confeitaria",
  tagline: "Um template para apresentar sabores, histórias e encomendas.",
  description:
    "Template demonstrativo para confeitarias, cafeterias e pequenos negócios artesanais.",
  whatsappNumber: "",
  storeUrl: "",
  mapsUrl: "",
  address: "",
  hours: "",
} as const

export const CHANNELS: Record<
  Channel,
  { label: string; cta: string; unavailable: string }
> = {
  whatsapp: {
    label: "WhatsApp",
    cta: "Conversar no WhatsApp",
    unavailable: "WhatsApp não configurado",
  },
  online: {
    label: "Loja online",
    cta: "Acessar loja online",
    unavailable: "Loja não configurada",
  },
  maps: {
    label: "Localização",
    cta: "Ver localização",
    unavailable: "Localização não configurada",
  },
}

export function channelHref(channel: Channel, productName?: string): string | null {
  if (channel === "whatsapp") {
    if (!SITE.whatsappNumber) return null
    const message = productName
      ? `Olá! Gostaria de saber mais sobre: ${productName}.`
      : `Olá! Gostaria de conhecer a ${SITE.name}.`
    return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`
  }

  if (channel === "online") return SITE.storeUrl || null
  if (channel === "maps") return SITE.mapsUrl || null
  return null
}
