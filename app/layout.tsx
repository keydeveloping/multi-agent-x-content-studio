import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Multi-Agent X Content Studio',
  description: 'Agentic workspace for X/Twitter content research, planning, drafting, polishing, and packaging using MiMo-ready workflows.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
