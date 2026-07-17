import { MapPin, Bike, Cake, Cookie, CupSoda, Utensils } from "lucide-react"
import { ChannelButton } from "@/components/channel-buttons"
import { SectionHeading } from "@/components/section-heading"

/* Banner Almoço Executivo */
export function AlmocoBanner() {
  return (
    <section id="almoco" className="scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto w-full max-w-6xl px-4">
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl bg-chocolate text-background md:grid-cols-2">
          <div className="relative min-h-56 md:min-h-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/almoco.png"
              alt="Prato de almoço executivo com frango grelhado, arroz, feijão e salada"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center gap-4 p-8 md:p-12">
            <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-gold">
              <Utensils className="size-4" aria-hidden="true" />
              Novidade da casa
            </span>
            <h2 className="text-balance font-serif text-3xl leading-tight md:text-4xl">
              Almoço Executivo, todos os dias
            </h2>
            <p className="max-w-sm text-pretty leading-relaxed text-background/80">
              Comida caseira, fresquinha e no ponto certo. Uma pausa deliciosa no meio do
              seu dia — a partir de R$ 35.
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <ChannelButton channel="maps" />
              <ChannelButton channel="whatsapp" productName="Almoço Executivo" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* Seção Festa Completa (Kit Festa) */
const FESTA_ITEMS = [
  { icon: Cake, label: "Bolo" },
  { icon: Cookie, label: "Docinhos" },
  { icon: Utensils, label: "Salgados" },
  { icon: CupSoda, label: "Bebidas" },
]

export function FestaCompleta() {
  return (
    <section id="kits" className="scroll-mt-24 bg-secondary/50 py-14 md:py-20">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <SectionHeading
            eyebrow="Festa completa"
            title="Organize sua festa sem preocupação"
            description="Bolo, salgados, docinhos e bebidas em um só kit. A gente cuida de tudo para você aproveitar cada momento."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            {FESTA_ITEMS.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm"
              >
                <Icon className="size-4 text-primary" aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>
          <div className="mt-8">
            <ChannelButton channel="whatsapp" productName="Kit Festa" />
          </div>
        </div>
        <div className="order-1 overflow-hidden rounded-3xl shadow-lg lg:order-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/kit-festa.png"
            alt="Kit festa completo com bolo, docinhos, salgados e bebidas"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}

/* Seção Cafeteria */
export function CafeteriaSection() {
  return (
    <section id="cafeteria" className="scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl shadow-lg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/cafeteria.png"
            alt="Interior aconchegante da cafeteria com café e fatia de bolo"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
        <div>
          <SectionHeading
            eyebrow="Cafeteria"
            title="Venha tomar um café com a gente"
            description="Um cantinho acolhedor para relaxar, trabalhar ou encontrar quem você ama, sempre com um docinho por perto."
          />
          <div className="mt-8">
            <ChannelButton channel="maps" />
          </div>
        </div>
      </div>
    </section>
  )
}

/* Seção DG Burger */
export function DgBurgerSection() {
  return (
    <section id="dg-burger" className="scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto w-full max-w-6xl px-4">
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl bg-chocolate text-background md:grid-cols-2">
          <div className="flex flex-col justify-center gap-4 p-8 md:p-12">
            <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-gold">
              <Bike className="size-4" aria-hidden="true" />
              DG Burger
            </span>
            <h2 className="text-balance font-serif text-3xl leading-tight md:text-4xl">
              Bateu a fome? Conheça nosso cardápio de hambúrgueres
            </h2>
            <p className="max-w-sm text-pretty leading-relaxed text-background/80">
              Hambúrgueres artesanais, suculentos e no capricho. Peça agora com entrega
              rápida pela nossa loja online.
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <ChannelButton channel="online" />
            </div>
          </div>
          <div className="relative min-h-56 md:min-h-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/dg-burger.png"
              alt="Hambúrguer artesanal com queijo derretido e batatas fritas"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* Faixa de promessa/confiança */
const PROMISES = [
  { icon: Cake, title: "Feito à mão", desc: "Receitas artesanais todos os dias" },
  { icon: Bike, title: "Entrega rápida", desc: "Pela loja online e delivery próprio" },
  { icon: Cookie, title: "Do jeitinho seu", desc: "Encomendas personalizadas" },
  { icon: MapPin, title: "Cafeteria", desc: "Um espaço para viver momentos" },
]

export function PromiseStrip() {
  return (
    <section className="bg-paper py-12">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-4 px-4 md:grid-cols-4 md:gap-6">
        {PROMISES.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex flex-col items-center gap-2 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
              <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h3 className="font-serif text-lg text-foreground">{title}</h3>
            <p className="text-sm text-muted-foreground">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
