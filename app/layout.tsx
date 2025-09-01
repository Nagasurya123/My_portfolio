import type { Metadata } from 'next'
import '../styles/globals.css'
import './globals.css'

export const metadata: Metadata = {
  title: 'My Portfolio',
  description: 'Created by Nagasurya, a software engineer and web developer.',
  generator: 'Next.js',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}