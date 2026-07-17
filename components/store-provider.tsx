"use client"

import { createContext, use, useCallback, useMemo, useState } from "react"
import type { Product } from "@/lib/products"
import { ProductModal } from "@/components/product-modal"

type StoreContextValue = {
  product: Product | null
  openProduct: (product: Product) => void
  closeProduct: () => void
}

const StoreContext = createContext<StoreContextValue | null>(null)

export function useStore() {
  const ctx = use(StoreContext)
  if (!ctx) {
    throw new Error("useStore deve ser usado dentro de <StoreProvider>")
  }
  return ctx
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [product, setProduct] = useState<Product | null>(null)

  const openProduct = useCallback((p: Product) => setProduct(p), [])
  const closeProduct = useCallback(() => setProduct(null), [])

  const value = useMemo(
    () => ({ product, openProduct, closeProduct }),
    [product, openProduct, closeProduct],
  )

  return (
    <StoreContext value={value}>
      {children}
      <ProductModal product={product} onClose={closeProduct} />
    </StoreContext>
  )
}
