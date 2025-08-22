import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Your Name - Fullstack Developer',
  description: 'Fullstack Developer specializing in modern web technologies',
  keywords: 'fullstack developer, react, nextjs, typescript',
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Your Name - Fullstack Developer',
    description: 'Fullstack Developer specializing in modern web technologies',
    type: 'website',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}