import { MapPin, MessageCircle, ShoppingBag } from "lucide-react"
import { CHANNELS, channelHref, type Channel } from "@/lib/site"
import { cn } from "@/lib/utils"

const ICONS: Record<Channel, typeof MessageCircle> = {
  whatsapp: MessageCircle,
  online: ShoppingBag,
  maps: MapPin,
}

const STYLES: Record<Channel, string> = {
  whatsapp: "bg-primary text-primary-foreground",
  online: "bg-primary text-primary-foreground",
  maps: "bg-accent text-accent-foreground",
}

export { channelHref }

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
  const href = channelHref(channel, productName)
  const copy = CHANNELS[channel]

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold shadow-sm transition-all",
    href ? STYLES[channel] + " hover:brightness-95 active:translate-y-px" : "cursor-not-allowed bg-muted text-muted-foreground",
    full && "w-full",
    className,
  )

  if (!href) {
    return (
      <span className={classes} aria-disabled="true" title="Configure este canal em lib/site.ts">
        <Icon className="size-[18px]" aria-hidden="true" />
        {copy.unavailable}
      </span>
    )
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      <Icon className="size-[18px]" aria-hidden="true" />
      {copy.cta}
    </a>
  )
}
