"use client"

import { Star } from "lucide-react"
import { getProductImageSrc, type Product } from "@/lib/products"
import { useStore } from "@/components/store-provider"

export function ProductCard({ product }: { product: Product }) {
  const { openProduct } = useStore()

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={getProductImageSrc(product)}
          alt={product.name}
          onError={(event) => {
            event.currentTarget.onerror = null
            event.currentTarget.src = "/placeholder.svg"
          }}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
        />
        {product.badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow">
            {product.badge}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-serif text-lg leading-tight text-foreground">{product.name}</h3>

        {product.rating ? (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star
              className="size-3.5"
              fill="var(--gold)"
              stroke="var(--gold)"
              aria-hidden="true"
            />
            <span className="font-medium text-foreground">{product.rating.toFixed(1)}</span>
            {product.reviews ? <span>({product.reviews})</span> : null}
          </div>
        ) : null}

        <p className="mt-auto font-serif text-xl text-caramel">{product.price}</p>

        <button
          type="button"
          onClick={() => openProduct(product)}
          className="mt-2 inline-flex items-center justify-center rounded-full border border-primary px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Ver detalhes
        </button>
      </div>
    </article>
  )
}

