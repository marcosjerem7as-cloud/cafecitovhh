import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Nunito_Sans } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const nunito = Nunito_Sans({
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Cafecito VH | Café, desayunos y meriendas',
  description:
    'Cafecito VH es el lugar ideal para compartir un buen café, desayunos, meriendas y momentos especiales en un ambiente cálido y acogedor.',
  keywords: [
    'Cafecito VH',
    'cafetería',
    'café',
    'desayunos',
    'meriendas',
    'tortas artesanales',
    'coffee shop',
  ],
  generator: 'v0.app',
  openGraph: {
    title: 'Cafecito VH | Café, desayunos y meriendas',
    description:
      'El lugar ideal para compartir un buen café, desayunos, meriendas y momentos especiales.',
    type: 'website',
    locale: 'es_AR',
    images: ['/images/hero-cafe.png'],
  },
}

export const viewport: Viewport = {
  themeColor: '#5a1a25',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${nunito.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
