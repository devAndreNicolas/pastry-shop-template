import {
  Cake,
  CakeSlice,
  IceCreamBowl,
  Croissant,
  PartyPopper,
  Coffee,
  Beef,
  CupSoda,
  Sparkles,
} from "lucide-react"
import { CATEGORIES } from "@/lib/products"

const ICONS = {
  Cake,
  CakeSlice,
  IceCreamBowl,
  Croissant,
  PartyPopper,
  Coffee,
  Beef,
  CupSoda,
  Sparkles,
} as const

export function CategoryGrid() {
  return (
    <section className="bg-paper py-12 md:py-16">
      <div className="mx-auto w-full max-w-6xl px-4">
        <div className="grid grid-cols-4 gap-3 md:grid-cols-8 md:gap-4">
          {CATEGORIES.map((cat) => {
            const Icon = ICONS[cat.icon as keyof typeof ICONS]
            return (
              <a
                key={cat.id}
                href={cat.href}
                className="group flex flex-col items-center gap-2.5 rounded-2xl border border-transparent bg-card p-3 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-border hover:shadow-md md:p-4"
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground md:size-14">
                  <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="text-xs font-medium text-foreground md:text-sm">
                  {cat.label}
                </span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
