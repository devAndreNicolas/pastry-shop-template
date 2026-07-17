import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  Flower2,
  HeartHandshake,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react"
import { FloatingCta } from "@/components/floating-cta"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export const metadata: Metadata = {
  title: "Nossa história — Divinas Guloseimas",
  description:
    "Conheça a história da Divinas Guloseimas: uma jornada de fé, coragem, trabalho e crescimento em Maceió.",
}

const IMPACT = [
  { value: "+33", label: "empregos", description: "diretos e indiretos gerados", icon: HeartHandshake },
  { value: "9 mil", label: "clientes", description: "atendidos todos os meses", icon: Users },
  { value: "+5%", label: "ao mês", description: "de crescimento contínuo", icon: TrendingUp },
]

export default function SobrePage() {
  return (
    <div className="min-h-dvh bg-background">
      <SiteHeader />

      <main>
        <section className="relative overflow-hidden bg-paper">
          <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-secondary/70 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-24 size-80 rounded-full bg-accent/15 blur-3xl" />

          <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 py-14 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <Sparkles className="size-3.5 text-accent" aria-hidden="true" />
                Nossa história
              </span>
              <h1 className="mt-5 max-w-3xl text-balance font-serif text-4xl leading-[1.08] md:text-6xl">
                Onde disseram que nada floresceria,{" "}
                <span className="text-primary">Deus fez florescer.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
                A Divinas Guloseimas nasceu da coragem de acreditar, da força do trabalho e
                de uma fé maior do que qualquer cenário.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-md pb-7 pl-7">
              <div className="overflow-hidden rounded-[2rem] border-8 border-card shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/cafeteria.png"
                  alt="Espaço acolhedor da Divinas Guloseimas"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="absolute bottom-0 left-0 max-w-[15rem] rounded-2xl bg-chocolate p-5 text-background shadow-lg">
                <Flower2 className="size-7 text-gold" strokeWidth={1.6} aria-hidden="true" />
                <p className="mt-3 font-serif text-xl leading-snug">
                  Uma história de fé que continua florescendo.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-10 px-4 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-caramel">
                O começo
              </span>
              <h2 className="mt-3 text-balance font-serif text-3xl leading-tight md:text-4xl">
                Uma rua desacreditada. Uma visão cheia de propósito.
              </h2>
            </div>
            <div className="space-y-5 text-pretty text-lg leading-relaxed text-muted-foreground">
              <p>
                Um dia, disseram:{" "}
                <strong className="font-semibold text-foreground">
                  “Não abra a sua loja nessa rua. Esta é uma rua morta.”
                </strong>
              </p>
              <p>
                Mas, naquele momento, veio ao coração uma palavra que mudou a forma de enxergar
                aquele lugar. Onde alguns viam uma rua sem futuro, nasceu a certeza de que Deus
                poderia fazer surgir vida, oportunidade e alegria.
              </p>
              <p>
                Foi assim que seguimos em frente. Cada receita, cada cliente e cada pessoa que
                passou a fazer parte da equipe se tornou um capítulo dessa história.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-chocolate py-16 text-background md:py-24">
          <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 text-center">
            <Flower2 className="size-10 text-gold" strokeWidth={1.5} aria-hidden="true" />
            <blockquote className="mt-7 text-balance font-serif text-3xl leading-snug md:text-5xl md:leading-tight">
              “O deserto se alegrará, e flores crescerão nas terras secas. Cheio de flores, o
              deserto cantará de alegria. Todos verão a grandeza do Senhor, a grandeza do nosso Deus.”
            </blockquote>
            <p className="mt-7 text-sm font-semibold uppercase tracking-[0.22em] text-gold">
              Inspirado em Isaías 35:1–2
            </p>
          </div>
        </section>

        <section className="bg-secondary/35 py-16 md:py-24">
          <div className="mx-auto w-full max-w-6xl px-4">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-caramel">
                Os frutos de hoje
              </span>
              <h2 className="mt-3 text-balance font-serif text-3xl leading-tight md:text-5xl">
                Crescimento que transforma vidas
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                Muito além dos doces, construímos oportunidades, relacionamentos e uma comunidade
                que cresce com a gente.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
              {IMPACT.map(({ value, label, description, icon: Icon }) => (
                <article
                  key={label}
                  className="rounded-3xl border border-border bg-card p-7 text-center shadow-sm"
                >
                  <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
                    <Icon className="size-6" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <p className="mt-5 font-serif text-5xl text-primary">{value}</p>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">{label}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{description}</p>
                </article>
              ))}
            </div>

            <div className="mx-auto mt-12 max-w-3xl text-center">
              <p className="text-pretty font-serif text-2xl leading-relaxed text-foreground md:text-3xl">
                E seguimos rumo ao crescimento e à melhoria constante, com gratidão por tudo o que
                já floresceu e fé em tudo o que ainda está por vir.
              </p>
              <Link
                href="/pedir"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:brightness-105 active:translate-y-px"
              >
                <ShoppingBag className="size-4" aria-hidden="true" />
                Faça parte da nossa história
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <FloatingCta />
    </div>
  )
}
