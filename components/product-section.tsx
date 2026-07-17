import type { Product } from "@/lib/products"
import { ProductCard } from "@/components/product-card"
import { SectionHeading } from "@/components/section-heading"

export function ProductSection({
  id,
  eyebrow,
  title,
  description,
  products,
}: {
  id?: string
  eyebrow?: string
  title: string
  description?: string
  products: Product[]
}) {
  return (
    <section id={id} className="scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto w-full max-w-6xl px-4">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div className="mt-8 grid grid-cols-2 gap-4 md:mt-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
