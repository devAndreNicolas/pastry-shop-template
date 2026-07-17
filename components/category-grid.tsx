"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import {
  Beef,
  Cake,
  CakeSlice,
  ChevronLeft,
  ChevronRight,
  Croissant,
  CupSoda,
  IceCreamBowl,
  LayoutGrid,
  PartyPopper,
  Sparkles,
} from "lucide-react"
import { CATEGORIES } from "@/lib/products"
import { cn } from "@/lib/utils"

const ICONS = {
  Beef,
  Cake,
  CakeSlice,
  Croissant,
  CupSoda,
  IceCreamBowl,
  PartyPopper,
  Sparkles,
} as const

export type CategoryFilter = "all" | (typeof CATEGORIES)[number]["id"]

export function CategoryGrid({
  activeCategory,
  onSelect,
}: {
  activeCategory: CategoryFilter
  onSelect: (category: CategoryFilter) => void
}) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const options = [
    { id: "all" as const, label: "Cardápio completo", icon: LayoutGrid },
    ...CATEGORIES.map((category) => ({
      id: category.id,
      label: category.label,
      icon: ICONS[category.icon],
    })),
  ]

  const updateScrollState = useCallback(() => {
    const scroller = scrollerRef.current
    if (!scroller) return

    const maxScrollLeft = scroller.scrollWidth - scroller.clientWidth
    setCanScrollLeft(scroller.scrollLeft > 2)
    setCanScrollRight(scroller.scrollLeft < maxScrollLeft - 2)
  }, [])

  useEffect(() => {
    updateScrollState()
    window.addEventListener("resize", updateScrollState)
    return () => window.removeEventListener("resize", updateScrollState)
  }, [updateScrollState])

  function scrollCategories(direction: -1 | 1) {
    const scroller = scrollerRef.current
    if (!scroller) return

    scroller.scrollBy({
      left: direction * Math.max(160, scroller.clientWidth * 0.65),
      behavior: "smooth",
    })
  }

  return (
    <section
      className="sticky top-[65px] z-30 border-y border-border bg-paper/95 py-3 backdrop-blur-md md:py-4"
      aria-label="Filtros do cardápio"
    >
      <div className="mx-auto w-full max-w-6xl px-4">
        <div className="relative">
          <button
            type="button"
            aria-label="Ver categorias anteriores"
            disabled={!canScrollLeft}
            onClick={() => scrollCategories(-1)}
            className="absolute left-0 top-1/2 z-10 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-primary shadow-md transition disabled:cursor-default disabled:opacity-35 md:hidden"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>

          <div
            ref={scrollerRef}
            onScroll={updateScrollState}
            className="flex gap-2 overflow-x-auto px-11 pb-1 [scrollbar-width:none] md:flex-wrap md:justify-center md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {options.map(({ id, label, icon: Icon }) => {
              const active = activeCategory === id

              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelect(id)}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all",
                    active
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-border bg-card text-foreground/80 hover:border-primary/50 hover:text-primary",
                  )}
                >
                  <Icon className="size-4" strokeWidth={1.9} aria-hidden="true" />
                  {label}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            aria-label="Ver próximas categorias"
            disabled={!canScrollRight}
            onClick={() => scrollCategories(1)}
            className="absolute right-0 top-1/2 z-10 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-primary shadow-md transition disabled:cursor-default disabled:opacity-35 md:hidden"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
