import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'UI from Video — App Router + TS + Supabase',
  description: 'Interactive forms, DL print, Excel export',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
