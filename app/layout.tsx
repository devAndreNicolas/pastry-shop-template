import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { ViewTransition } from 'react'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Divinas Guloseimas — Toda comemoração começa aqui',
  description:
    'Bolos, fatias gourmet, kits festa, salgados e DG Burger. Peça pelo WhatsApp ou pela loja online. Divinas Guloseimas.',
  generator: 'v0.app',
  icons: {
    icon: [{ url: '/divinas-icon.svg', type: 'image/svg+xml' }],
    shortcut: '/divinas-icon.svg',
  },
}

export const viewport: Viewport = {
  themeColor: '#DE8AA3',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${inter.variable} bg-background`}>
      <body className="font-sans antialiased">
        <ViewTransition default="route-crossfade">
          {children}
        </ViewTransition>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
