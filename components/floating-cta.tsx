"use client"

import Link from "next/link"
import { Settings2 } from "lucide-react"

export function FloatingCta() {
  return (
    <div className="fixed bottom-5 right-5 z-40">
      <Link
        href="/pedir"
        className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-chocolate/20 transition-all hover:brightness-95 active:translate-y-px"
      >
        <Settings2 className="size-[18px]" aria-hidden="true" />
        Ver canais
      </Link>
    </div>
  )
}
