import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, MapPin, MessageCircle, Settings2, ShoppingBag } from "lucide-react"
import { ChannelButton } from "@/components/channel-buttons"
import type { Channel } from "@/lib/site"

export const metadata: Metadata = {
  title: "Canais de atendimento",
  description: "Exemplo de página para configurar os canais de atendimento da futura marca.",
}

const OPTIONS: { channel: Channel; title: string; description: string; icon: typeof MapPin }[] = [
  {
    channel: "whatsapp",
    title: "WhatsApp",
    description: "Para conversas, encomendas e atendimento personalizado.",
    icon: MessageCircle,
  },
  {
    channel: "online",
    title: "Loja online",
    description: "Para disponibilizar um catálogo com compra direta.",
    icon: ShoppingBag,
  },
  {
    channel: "maps",
    title: "Localização",
    description: "Para orientar visitas a uma loja ou espaço físico.",
    icon: MapPin,
  },
]

export default function PedirPage() {
  return (
    <main className="min-h-dvh bg-paper">
      <div className="mx-auto w-full max-w-5xl px-4 py-10 md:py-16">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Voltar
        </Link>

        <div className="mx-auto mt-8 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            <Settings2 className="size-3.5" aria-hidden="true" />
            Configuração pendente
          </span>
          <h1 className="mt-4 text-balance font-serif text-4xl leading-tight md:text-5xl">
            Conecte os canais da futura marca
          </h1>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            Nenhum link real foi configurado. Preencha os dados em <code className="rounded bg-muted px-1.5 py-0.5 text-sm">lib/site.ts</code>.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {OPTIONS.map(({ channel, title, description, icon: Icon }) => (
            <article key={channel} className="flex flex-col rounded-3xl border border-border bg-card p-6 shadow-sm">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-serif text-2xl">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
              <div className="mt-auto pt-6">
                <ChannelButton channel={channel} full />
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
