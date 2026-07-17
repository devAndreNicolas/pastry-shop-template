import { MapPin, MessageCircle, Bike, Camera } from "lucide-react"
import { SITE } from "@/lib/site"

const CONTACT_LINKS = [
  { label: "Como chegar", href: SITE.maps, icon: MapPin },
  { label: "WhatsApp", href: SITE.whatsapp, icon: MessageCircle },
  { label: "iFood", href: SITE.ifood, icon: Bike },
  { label: "Instagram", href: SITE.instagram, icon: Camera },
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
        </div>

        <div className="mx-auto mt-8 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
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
