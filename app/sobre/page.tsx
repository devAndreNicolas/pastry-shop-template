import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Check, PencilLine, Settings2 } from "lucide-react"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export const metadata: Metadata = {
  title: "Sobre o template",
  description: "Entenda como personalizar este template demonstrativo para uma nova marca.",
}

const STEPS = [
  "Substitua o nome, a descrição e os canais em lib/site.ts.",
  "Troque os quatro itens demonstrativos em lib/products.ts.",
  "Adicione a história real, as fotos autorizadas e a identidade da nova marca.",
]

export default function SobrePage() {
  return (
    <div className="min-h-dvh bg-background">
      <SiteHeader />
      <main>
        <section className="bg-paper">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 py-14 md:py-20 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <PencilLine className="size-3.5" aria-hidden="true" />
                Página demonstrativa
              </span>
              <h1 className="mt-5 text-balance font-serif text-4xl leading-tight md:text-6xl">
                Um espaço pronto para contar <span className="text-primary">uma história verdadeira.</span>
              </h1>
              <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
                Este conteúdo é intencionalmente genérico. Ele mostra a estrutura de uma página
                institucional sem atribuir origem, conquistas ou valores a uma empresa real.
              </p>
            </div>
            <div className="overflow-hidden rounded-[2rem] shadow-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/template/institucional.png"
                alt="Ambiente fictício de confeitaria contemporânea"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="mx-auto w-full max-w-4xl px-4">
            <div className="rounded-3xl border border-border bg-card p-7 shadow-sm md:p-10">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary">
                <Settings2 className="size-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-serif text-3xl md:text-4xl">Como adaptar esta base</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Use esta página para apresentar origem, propósito, processo e diferenciais somente
                depois de receber informações aprovadas pela empresa.
              </p>
              <ul className="mt-7 space-y-4">
                {STEPS.map((step) => (
                  <li key={step} className="flex gap-3 text-foreground/80">
                    <Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:brightness-95"
              >
                Ver a página inicial
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
