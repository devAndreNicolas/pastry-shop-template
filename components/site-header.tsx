"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { ShoppingBag } from "lucide-react"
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
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex flex-col leading-none">
          <span className="font-serif text-xl text-primary md:text-2xl">
            Divinas
          </span>
          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-caramel">
            Guloseimas
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-5">
          <Link
            href="/sobre"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Sobre nós
          </Link>
          <Link
            href="/pedir"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:brightness-105 active:translate-y-px sm:px-5"
          >
            <ShoppingBag className="size-4" aria-hidden="true" />
            <span className="sm:hidden">Pedir</span>
            <span className="hidden sm:inline">Peça Agora</span>
          </Link>
        </div>
      </div>
    </header>
  )
}
