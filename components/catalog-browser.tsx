import { ProductSection } from "@/components/product-section"
import { PRODUCTS } from "@/lib/products"

export function CatalogBrowser() {
  return (
    <div id="vitrine" className="scroll-mt-24">
      <ProductSection
        id="produtos"
        eyebrow="Conteúdo demonstrativo"
        title="Uma vitrine simples para os seus produtos"
        description="Os itens, valores e descrições abaixo são fictícios. Substitua-os pelo catálogo da marca quando reutilizar este template."
        products={PRODUCTS}
      />
    </div>
  )
}
