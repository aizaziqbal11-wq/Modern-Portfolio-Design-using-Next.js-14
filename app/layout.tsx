import type { Metadata } from 'next'
import './globals.css'
import { SmoothScroll } from '@/components/ui/SmoothScroll'
import { CursorGlow } from '@/components/ui/CursorGlow'
import Navbar from '@/components/ui/Navbar'
import ChatBot from '@/components/ui/ChatBot'

export const metadata: Metadata = {
  title: 'Portfolio — Software Engineer | AI & Mobile Developer',
  description: 'Personal portfolio of a Software Engineer specializing in AI, Flutter, Web, and Networking.',
  keywords: ['software engineer', 'AI developer', 'Flutter', 'portfolio', 'web development'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <SmoothScroll>
          <CursorGlow />
          <Navbar />
          {children}
          <ChatBot />
        </SmoothScroll>
      </body>
    </html>
  )
}
