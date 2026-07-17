import { StoreProvider } from "@/components/store-provider"
import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { CategoryGrid } from "@/components/category-grid"
import { ProductSection } from "@/components/product-section"
import { FloatingCta } from "@/components/floating-cta"
import { SiteFooter } from "@/components/site-footer"
import { PRODUCT_SECTIONS } from "@/lib/products"

export default function HomePage() {
  return (
    <StoreProvider>
      <SiteHeader />
      <main>
        <Hero />
        <CategoryGrid />
        {PRODUCT_SECTIONS.map((section) => (
          <ProductSection
            key={section.id}
            id={section.id}
            eyebrow={section.eyebrow}
            title={section.title}
            products={[...section.products]}
          />
        ))}
      </main>
      <SiteFooter />
      <FloatingCta />
    </StoreProvider>
  )
}
