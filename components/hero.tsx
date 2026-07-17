import Link from "next/link"
import { ArrowDown, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-paper">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 pb-14 pt-10 md:pb-20 md:pt-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            <Sparkles className="size-3.5 text-accent" aria-hidden="true" />
            Template demonstrativo
          </span>
          <h1 className="mt-5 text-balance font-serif text-4xl leading-[1.05] md:text-6xl">
            Apresente o seu trabalho com <span className="text-primary">clareza e personalidade.</span>
          </h1>
          <p className="mt-5 max-w-lg text-pretty leading-relaxed text-muted-foreground">
            Uma base fictícia para confeitarias, cafeterias e negócios artesanais. Troque a
            identidade, a copy, as imagens e os canais para criar a sua próxima proposta.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#vitrine"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:brightness-95"
            >
              <ArrowDown className="size-4" aria-hidden="true" />
              Ver exemplo de vitrine
            </a>
            <Link
              href="/sobre"
              className="inline-flex items-center justify-center rounded-full border border-primary px-7 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Conhecer a estrutura
            </Link>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] shadow-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/template/hero.png"
            alt="Composição fictícia de confeitaria artesanal"
            className="aspect-[3/2] w-full object-cover"
          />
          <span className="absolute bottom-4 right-4 rounded-full bg-background/90 px-4 py-2 text-xs font-semibold text-foreground backdrop-blur">
            Imagem demonstrativa
          </span>
        </div>
      </div>
    </section>
  )
}
