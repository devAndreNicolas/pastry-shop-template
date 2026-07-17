import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { ViewTransition } from "react"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Sua Confeitaria — Template demonstrativo",
    template: "%s — Sua Confeitaria",
  },
  description:
    "Template fictício e personalizável para confeitarias, cafeterias e negócios artesanais.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
  },
}

export const viewport: Viewport = {
  themeColor: "#B86445",
  colorScheme: "light",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${inter.variable} bg-background`}>
      <body className="font-sans antialiased">
        <ViewTransition default="route-crossfade">{children}</ViewTransition>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
