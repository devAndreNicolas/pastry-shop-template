"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { MessageCircle, MapPin, PartyPopper, ShoppingBag } from "lucide-react"
import { channelHref } from "@/components/channel-buttons"
import { cn } from "@/lib/utils"

type CtaConfig = {
  label: string
  href: string
  icon: typeof MessageCircle
  className: string
  external?: boolean
}

const DEFAULT_CTA: CtaConfig = {
  label: "Peça Agora",
  href: "/pedir",
  icon: ShoppingBag,
  className: "bg-primary text-primary-foreground",
}

// Cada seção monitorada define um CTA alinhado à intenção do usuário.
const SECTION_CTA: Record<string, CtaConfig> = {
  bolos: {
    label: "Fazer encomenda",
    href: channelHref("whatsapp", "Bolo personalizado"),
    icon: MessageCircle,
    className: "bg-whatsapp text-white",
    external: true,
  },
  kits: {
    label: "Montar minha festa",
    href: channelHref("whatsapp", "Kit Festa"),
    icon: PartyPopper,
    className: "bg-whatsapp text-white",
    external: true,
  },
  almoco: {
    label: "Ver o almoço",
    href: channelHref("maps"),
    icon: MapPin,
    className: "bg-accent text-accent-foreground",
    external: true,
  },
  cafeteria: {
    label: "Como chegar",
    href: channelHref("maps"),
    icon: MapPin,
    className: "bg-accent text-accent-foreground",
    external: true,
  },
  burgers: {
    label: "Pedir na loja",
    href: channelHref("online"),
    icon: ShoppingBag,
    className: "bg-primary text-primary-foreground",
    external: true,
  },
}

const WATCHED = Object.keys(SECTION_CTA)

export function FloatingCta() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const ratios = useRef<Map<string, number>>(new Map())

  useEffect(() => {
    const els = WATCHED.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    if (els.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.current.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
        }
        let best: string | null = null
        let bestRatio = 0.15 // limiar mínimo para trocar o CTA
        for (const [id, ratio] of ratios.current) {
          if (ratio > bestRatio) {
            bestRatio = ratio
            best = id
          }
        }
        setActiveId(best)
      },
      { threshold: [0, 0.15, 0.35, 0.6, 0.85] },
    )

    for (const el of els) observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const cta = (activeId && SECTION_CTA[activeId]) || DEFAULT_CTA
  const Icon = cta.icon

  const classes = cn(
    "inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold shadow-lg shadow-chocolate/20 transition-all hover:brightness-105 active:translate-y-px",
    cta.className,
  )

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {cta.external ? (
        <a
          key={cta.label}
          href={cta.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(classes, "animate-float-slower")}
        >
          <Icon className="size-[18px]" aria-hidden="true" />
          {cta.label}
        </a>
      ) : (
        <Link key={cta.label} href={cta.href} className={cn(classes, "animate-float-slower")}>
          <Icon className="size-[18px]" aria-hidden="true" />
          {cta.label}
        </Link>
      )}
    </div>
  )
}
