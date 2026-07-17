import Link from "next/link"
import { MapPin, MessageCircle, ShoppingBag } from "lucide-react"
import { SITE } from "@/lib/site"

const CONTACT_LINKS = [
  { label: "Como chegar", href: SITE.maps, icon: MapPin },
  { label: "WhatsApp", href: SITE.whatsapp, icon: MessageCircle },
  { label: "Loja Online", href: SITE.store, icon: ShoppingBag },
]

export function SiteFooter() {
  return (
    <footer className="bg-chocolate text-background">
      <div className="mx-auto w-full max-w-6xl px-4 py-14">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="font-serif text-3xl text-rose-soft">Divinas Guloseimas</span>
          <p className="max-w-md text-pretty leading-relaxed text-background/70">
            Toda comemoração começa aqui. Feito à mão, com carinho, para adoçar os seus
            melhores momentos.
          </p>
          <Link
            href="/sobre"
            className="mt-1 text-sm font-semibold text-rose-soft underline-offset-4 transition-colors hover:text-background hover:underline"
          >
            Conheça a nossa história
          </Link>
        </div>

        <div className="mx-auto mt-8 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
          {CONTACT_LINKS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 rounded-2xl border border-background/15 bg-background/5 px-4 py-4 text-sm font-medium transition-colors hover:bg-background/10"
            >
              <Icon className="size-5 text-gold" aria-hidden="true" />
              {label}
            </a>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-1 border-t border-background/15 pt-6 text-center text-sm text-background/60">
          <p>{SITE.address}</p>
          <p>{SITE.hours}</p>
          <p className="mt-2">
            © {new Date().getFullYear()} Divinas Guloseimas. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
