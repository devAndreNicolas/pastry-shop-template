import Link from "next/link"
import { LayoutTemplate } from "lucide-react"
import { SITE } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="bg-chocolate text-background">
      <div className="mx-auto w-full max-w-6xl px-4 py-14">
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-background/10 text-gold">
            <LayoutTemplate className="size-6" aria-hidden="true" />
          </span>
          <span className="font-serif text-3xl">{SITE.name}</span>
          <p className="max-w-lg text-pretty leading-relaxed text-background/70">{SITE.tagline}</p>
          <div className="flex gap-5 text-sm font-semibold">
            <Link href="/" className="hover:text-gold">Início</Link>
            <Link href="/sobre" className="hover:text-gold">Sobre o template</Link>
            <Link href="/pedir" className="hover:text-gold">Canais</Link>
          </div>
        </div>
        <div className="mt-10 border-t border-background/15 pt-6 text-center text-sm text-background/55">
          <p>Conteúdo, produtos, valores e imagens meramente demonstrativos.</p>
          <p className="mt-2">© {new Date().getFullYear()} {SITE.name}. Personalize antes de publicar.</p>
        </div>
      </div>
    </footer>
  )
}
