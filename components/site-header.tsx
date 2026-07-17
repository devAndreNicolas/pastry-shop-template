"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { LayoutTemplate } from "lucide-react"
import { SITE } from "@/lib/site"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-all",
        scrolled ? "border-b border-border bg-background/90 backdrop-blur-md" : "bg-background",
      )}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <LayoutTemplate className="size-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-xl text-foreground md:text-2xl">{SITE.shortName}</span>
            <span className="text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-primary">
              {SITE.descriptor}
            </span>
          </span>
        </Link>

        <nav className="flex items-center gap-3 sm:gap-5" aria-label="Navegação principal">
          <Link href="/sobre" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Sobre
          </Link>
          <Link
            href="/pedir"
            className="rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-95 sm:px-5"
          >
            Configurar canais
          </Link>
        </nav>
      </div>
    </header>
  )
}
