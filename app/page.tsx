import { StoreProvider } from "@/components/store-provider"
import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { CatalogBrowser } from "@/components/catalog-browser"
import { FloatingCta } from "@/components/floating-cta"
import { SiteFooter } from "@/components/site-footer"

export default function HomePage() {
  return (
    <StoreProvider>
      <SiteHeader />
      <main>
        <Hero />
        <CatalogBrowser />
      </main>
      <SiteFooter />
      <FloatingCta />
    </StoreProvider>
  )
}
