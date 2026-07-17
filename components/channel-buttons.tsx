import { MessageCircle, ShoppingBag, Bike, MapPin } from "lucide-react"
import { SITE, CHANNELS, whatsappLink, type Channel } from "@/lib/site"
import { cn } from "@/lib/utils"

const ICONS: Record<Channel, typeof MessageCircle> = {
  whatsapp: MessageCircle,
  online: ShoppingBag,
  ifood: Bike,
  maps: MapPin,
}

const STYLES: Record<Channel, string> = {
  whatsapp: "bg-whatsapp text-white hover:brightness-95",
  online: "bg-primary text-primary-foreground hover:brightness-105",
  ifood: "bg-ifood text-white hover:brightness-95",
  maps: "bg-accent text-accent-foreground hover:brightness-95",
}

export function channelHref(channel: Channel, productName?: string) {
  switch (channel) {
    case "whatsapp":
      return whatsappLink(
        productName
          ? `Olá! Tenho interesse em: ${productName}. Poderia me passar mais informações?`
          : "Olá! Gostaria de fazer um pedido na Divinas Guloseimas.",
      )
    case "online":
      return SITE.instagram // loja online (placeholder)
    case "ifood":
      return SITE.ifood
    case "maps":
      return SITE.maps
    default:
      return "#"
  }
}

export function ChannelButton({
  channel,
  productName,
  className,
  full,
}: {
  channel: Channel
  productName?: string
  className?: string
  full?: boolean
}) {
  const Icon = ICONS[channel]
  const { cta } = CHANNELS[channel]
  return (
    <a
      href={channelHref(channel, productName)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold shadow-sm transition-all active:translate-y-px",
        STYLES[channel],
        full && "w-full",
        className,
      )}
    >
      <Icon className="size-[18px]" aria-hidden="true" />
      {cta}
    </a>
  )
}
