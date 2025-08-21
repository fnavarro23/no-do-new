import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap'
})

export const metadata: Metadata = {
  title: 'NO-DOS | Ropa Urbana y Streetwear Exclusiva',
  description: 'Descubre NO-DOS, la marca de ropa urbana que fusiona creatividad, rebeldía y autenticidad. Ediciones limitadas inspiradas en la cultura callejera.',
  keywords: 'streetwear, ropa urbana, moda joven, edición limitada, NO-DOS, cultura urbana',
  authors: [{ name: 'NO-DOS' }],
  openGraph: {
    title: 'NO-DOS | Ropa Urbana y Streetwear Exclusiva',
    description: 'No sigas las reglas. Sé NO-DOS. Ropa urbana exclusiva inspirada en la cultura callejera.',
    type: 'website',
    locale: 'es_ES',
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
