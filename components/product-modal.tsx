"use client"

import { Dialog } from "@base-ui/react/dialog"
import { X, Star, Users, Scale } from "lucide-react"
import { getProductImageSrc, type Product } from "@/lib/products"
import type { Channel } from "@/lib/site"
import { ChannelButton } from "@/components/channel-buttons"

function Stars({ rating = 5, reviews }: { rating?: number; reviews?: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex" aria-label={`Avaliação ${rating} de 5`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className="size-4"
            aria-hidden="true"
            fill={i < Math.round(rating) ? "var(--gold)" : "none"}
            stroke="var(--gold)"
          />
        ))}
      </div>
      {reviews ? (
        <span className="text-sm text-muted-foreground">{reviews} avaliações</span>
      ) : null}
    </div>
  )
}

export function ProductModal({
  product,
  onClose,
}: {
  product: Product | null
  onClose: () => void
}) {
  const open = product !== null

  // Canais alternativos, sem repetir o principal.
  const alternatives = (["whatsapp", "online"] as Channel[]).filter(
    (c) => c !== product?.channel,
  )

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose()
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-chocolate/40 backdrop-blur-sm transition-opacity data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup className="fixed left-1/2 top-1/2 z-50 w-[calc(100vw-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl bg-card shadow-2xl transition-all data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0">
          {product ? (
            <div className="grid max-h-[85vh] grid-cols-1 overflow-y-auto md:grid-cols-[200px_minmax(0,1fr)]">
              <div className="relative flex min-h-[200px] items-center justify-center bg-secondary md:min-h-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getProductImageSrc(product)}
                  alt={product.name}
                  onError={(event) => {
                    event.currentTarget.onerror = null
                    event.currentTarget.src = "/placeholder.svg"
                  }}
                  className="size-[200px] shrink-0 object-cover"
                />
                {product.badge ? (
                  <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow">
                    {product.badge}
                  </span>
                ) : null}
              </div>

              <div className="flex flex-col gap-4 p-6 md:p-7">
                <div>
                  <Dialog.Title className="font-serif text-2xl leading-tight text-foreground">
                    {product.name}
                  </Dialog.Title>
                  <div className="mt-2">
                    <Stars rating={product.rating} reviews={product.reviews} />
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  {product.servings ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="size-4 text-caramel" aria-hidden="true" />
                      {product.servings}
                    </span>
                  ) : null}
                  {product.weight ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Scale className="size-4 text-caramel" aria-hidden="true" />
                      {product.weight}
                    </span>
                  ) : null}
                </div>

                <Dialog.Description className="text-pretty leading-relaxed text-foreground/80">
                  {product.description}
                </Dialog.Description>

                {product.ingredients?.length ? (
                  <ul className="flex flex-wrap gap-2">
                    {product.ingredients.map((ing) => (
                      <li
                        key={ing}
                        className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground"
                      >
                        {ing}
                      </li>
                    ))}
                  </ul>
                ) : null}

                <p className="font-serif text-2xl text-caramel">{product.price}</p>

                <div className="mt-auto flex flex-col gap-3 border-t border-border pt-4">
                  <ChannelButton channel={product.channel} productName={product.name} full />
                  {alternatives.length ? (
                    <div className="flex flex-col gap-2">
                      <span className="text-xs text-muted-foreground">
                        Prefere outro canal?
                      </span>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {alternatives.map((c) => (
                          <ChannelButton
                            key={c}
                            channel={c}
                            productName={product.name}
                            full
                          />
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}

          <Dialog.Close
            aria-label="Fechar"
            className="absolute right-4 top-4 inline-flex size-9 items-center justify-center rounded-full bg-card/80 text-foreground shadow backdrop-blur transition-colors hover:bg-card"
          >
            <X className="size-5" aria-hidden="true" />
          </Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

