import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Spontex | Premium Cellulose Sponge Manufacturer - B2B International',
  description: 'Leading European manufacturer of high-quality cellulose sponges since 1932. B2B wholesale, custom manufacturing, private labeling, ISO 9001 & ISO 14001 certified.',
  keywords: 'cellulose sponge, B2B sponge supplier, Spontex, sponge manufacturer, European factory, wholesale sponges, custom sponges, private label sponges',
  robots: 'index, follow',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased bg-white text-neutral-800`}>
        {children}
      </body>
    </html>
  )
}
