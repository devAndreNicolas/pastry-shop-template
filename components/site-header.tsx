"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Menu, X, ShoppingBag } from "lucide-react"
import { cn } from "@/lib/utils"

const NAV = [
  { label: "Bolos", href: "#bolos" },
  { label: "Fatias", href: "#fatias" },
  { label: "Doces", href: "#sobremesas" },
  { label: "Kits Festa", href: "#kits" },
  { label: "Cafeteria", href: "#cafeteria" },
  { label: "DG Burger", href: "#dg-burger" },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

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
          <span className="font-serif text-xl text-primary md:text-2xl">Divinas</span>
          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-caramel">
            Guloseimas
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Categorias">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/pedir"
            className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:brightness-105 active:translate-y-px sm:inline-flex"
          >
            <ShoppingBag className="size-4" aria-hidden="true" />
            Peça Agora
          </Link>
          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-border bg-background/95 backdrop-blur-md lg:hidden">
          <nav className="mx-auto flex w-full max-w-6xl flex-col px-4 py-2" aria-label="Categorias">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-border/60 py-3 text-sm font-medium text-foreground/80 last:border-0 hover:text-primary"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/pedir"
              onClick={() => setOpen(false)}
              className="mt-3 mb-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              <ShoppingBag className="size-4" aria-hidden="true" />
              Peça Agora
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
