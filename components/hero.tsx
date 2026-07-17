import Link from "next/link"
import { ShoppingBag, ArrowDown, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 pb-12 pt-8 md:pb-20 md:pt-14 lg:grid-cols-2">
        {/* Texto */}
        <div className="relative z-10 text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            <Sparkles className="size-3.5 text-accent" aria-hidden="true" />
            Confeitaria & Cafeteria
          </span>

          <h1 className="mt-5 text-balance font-serif text-4xl leading-[1.05] text-foreground md:text-6xl">
            Toda comemoração merece ser{" "}
            <span className="text-primary">inesquecível.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-md text-pretty leading-relaxed text-muted-foreground lg:mx-0">
            Bolos artesanais, fatias gourmet, kits festa, salgados e uma cafeteria
            acolhedora. Peça pelo canal que preferir — WhatsApp, iFood ou loja online.
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row lg:justify-start">
            <Link
              href="/pedir"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:brightness-105 active:translate-y-px"
            >
              <ShoppingBag className="size-4" aria-hidden="true" />
              Fazer meu pedido
            </Link>
            <a
              href="#mais-vendidos"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-primary px-7 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <ArrowDown className="size-4" aria-hidden="true" />
              Ver cardápio
            </a>
          </div>
        </div>

        {/* Composição de imagens */}
        <div className="relative mx-auto h-80 w-full max-w-md md:h-[30rem]">
          <div className="absolute right-2 top-4 aspect-square w-[70%] overflow-hidden rounded-full border-8 border-card shadow-xl animate-float-slow">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://staginganotaai.s3.us-west-2.amazonaws.com/produtos/Divinas%20Guloseimas1774897487856blob"
              alt="Divinas Guloseimas Delivery"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute left-0 top-24 aspect-square w-[38%] overflow-hidden rounded-full border-[6px] border-card shadow-lg animate-float-slower md:top-40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/brownie.png"
              alt="Brownie de chocolate"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute bottom-2 left-8 aspect-square w-[42%] overflow-hidden rounded-full border-[6px] border-card shadow-lg animate-float-slow md:left-12">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/cafe.png"
              alt="Xícara de café com arte no leite"
              className="h-full w-full object-cover"
            />
          </div>
          <Sparkles
            className="absolute right-6 bottom-10 size-8 text-accent animate-float-slower"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  )
}
