import type { Metadata } from "next"
import Link from "next/link"
import { MessageCircle, Bike, ShoppingBag, ArrowLeft, Check } from "lucide-react"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Como você deseja pedir? — Divinas Guloseimas",
  description:
    "Escolha o canal mais conveniente para fazer o seu pedido: WhatsApp, iFood ou loja online.",
}

const OPTIONS = [
  {
    label: "WhatsApp",
    desc: "Pedido personalizado, bolos e encomendas com atendimento direto.",
    href: SITE.whatsapp,
    icon: MessageCircle,
    accent: "bg-whatsapp text-white",
    highlights: ["Bolos sob orçamento", "Kits festa", "Atendimento humano"],
  },
  {
    label: "iFood",
    desc: "Entrega rápida para matar a vontade na hora, incluindo o DG Burger.",
    href: SITE.ifood,
    icon: Bike,
    accent: "bg-ifood text-white",
    highlights: ["Entrega rápida", "DG Burger", "Pagamento no app"],
  },
  {
    label: "Loja Online",
    desc: "Compre diretamente pelo catálogo, no seu ritmo.",
    href: SITE.instagram,
    icon: ShoppingBag,
    accent: "bg-primary text-primary-foreground",
    highlights: ["Fatias e doces", "Sobremesas", "Compra rápida"],
  },
]

export default function PedirPage() {
  return (
    <main className="bg-paper min-h-dvh">
      <div className="mx-auto w-full max-w-5xl px-4 py-10 md:py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Voltar
        </Link>

        <div className="mx-auto mt-8 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Divinas Guloseimas
          </span>
          <h1 className="mt-4 text-balance font-serif text-4xl leading-tight text-foreground md:text-5xl">
            Como você deseja pedir?
          </h1>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            Escolha o canal mais conveniente para você. Cada um foi pensado para um tipo de
            pedido.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {OPTIONS.map(({ label, desc, href, icon: Icon, accent, highlights }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-3xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <span
                className={`inline-flex size-14 items-center justify-center rounded-2xl ${accent}`}
              >
                <Icon className="size-7" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-serif text-2xl text-foreground">{label}</h2>
              <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                {desc}
              </p>
              <ul className="mt-4 flex flex-col gap-2">
                {highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-sm text-foreground/80">
                    <Check className="size-4 text-accent" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
              <span className="mt-6 inline-flex items-center justify-center rounded-full border border-primary px-4 py-2.5 text-sm font-semibold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                Escolher {label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </main>
  )
}
