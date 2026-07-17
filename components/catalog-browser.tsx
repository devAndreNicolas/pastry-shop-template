"use client"

import { useMemo, useState, useTransition, ViewTransition } from "react"
import {
  CategoryGrid,
  type CategoryFilter,
} from "@/components/category-grid"
import { ProductSection } from "@/components/product-section"
import { CATEGORIES, PRODUCT_SECTIONS } from "@/lib/products"

export function CatalogBrowser() {
  const [activeCategory, setActiveCategory] =
    useState<CategoryFilter>("all")
  const [isPending, startTransition] = useTransition()

  const visibleSections = useMemo(() => {
    if (activeCategory === "all") return PRODUCT_SECTIONS

    const category = CATEGORIES.find((item) => item.id === activeCategory)
    const sectionIds: readonly string[] = category?.sectionIds ?? []

    return PRODUCT_SECTIONS.filter((section) =>
      sectionIds.includes(section.id),
    )
  }, [activeCategory])

  const activeLabel =
    activeCategory === "all"
      ? "Cardápio completo"
      : CATEGORIES.find((item) => item.id === activeCategory)?.label

  function selectCategory(category: CategoryFilter) {
    startTransition(() => {
      setActiveCategory(category)
    })
  }

  return (
    <div id="cardapio" className="scroll-mt-24">
      <CategoryGrid
        activeCategory={activeCategory}
        onSelect={selectCategory}
      />

      <p className="sr-only" aria-live="polite">
        Filtro ativo: {activeLabel}
      </p>

      <ViewTransition
        key={activeCategory}
        name="catalog-content"
        enter="catalog-crossfade"
        exit="catalog-crossfade"
        default="none"
      >
        <div
          id="catalog-results"
          className="scroll-mt-32"
          aria-busy={isPending}
        >
          {visibleSections.map((section) => (
            <ProductSection
              key={section.id}
              id={section.id}
              eyebrow={section.eyebrow}
              title={section.title}
              products={[...section.products]}
            />
          ))}
        </div>
      </ViewTransition>
    </div>
  )
}
