import { StoreProvider } from "@/components/store-provider"
import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { CategoryGrid } from "@/components/category-grid"
import { ProductSection } from "@/components/product-section"
import {
  AlmocoBanner,
  FestaCompleta,
  CafeteriaSection,
  DgBurgerSection,
  PromiseStrip,
} from "@/components/feature-sections"
import { FloatingCta } from "@/components/floating-cta"
import { SiteFooter } from "@/components/site-footer"
import { BESTSELLERS, BOLOS, FATIAS, SOBREMESAS, SALGADOS } from "@/lib/products"

export default function HomePage() {
  return (
    <StoreProvider>
      <SiteHeader />
      <main>
        <Hero />
        <CategoryGrid />

        <ProductSection
          id="mais-vendidos"
          eyebrow="Os queridinhos"
          title="Mais vendidos"
          description="Os favoritos da casa, aprovados por quem já provou. Toque em um produto para ver os detalhes e escolher como pedir."
          products={BESTSELLERS}
        />

        <ProductSection
          id="bolos"
          eyebrow="Aniversários"
          title="Bolos para comemorar"
          description="Bolos artesanais feitos sob encomenda, do tamanho e sabor que a sua festa merece."
          products={BOLOS}
        />

        <FestaCompleta />

        <ProductSection
          id="fatias"
          eyebrow="Café da tarde"
          title="Fatias premium"
          description="Uma fatia de felicidade para o seu dia. Perfeitas para acompanhar o café."
          products={FATIAS}
        />

        <ProductSection
          id="sobremesas"
          eyebrow="Para adoçar"
          title="Sobremesas irresistíveis"
          description="Pudim, banoffee, cookies e muito mais. Compre online e receba onde estiver."
          products={SOBREMESAS}
        />

        <AlmocoBanner />

        <ProductSection
          id="cafe"
          eyebrow="Lanches"
          title="Hora do café"
          description="Salgados fresquinhos para o lanche da tarde ou aquele encontro especial."
          products={SALGADOS}
        />

        <CafeteriaSection />
        <DgBurgerSection />
        <PromiseStrip />
      </main>
      <SiteFooter />
      <FloatingCta />
    </StoreProvider>
  )
}
