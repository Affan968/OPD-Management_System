import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: 'CareSRE – AI-Powered OPD Flow Management',
  description: 'Smarter Queues. Fairer Care. Faster Access. Intelligent queue management for outpatient departments.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-white">
      <body className="antialiased bg-white text-gray-900">
        <header className="border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-teal-600 rounded-md flex items-center justify-center text-white font-bold">
                C
              </div>
              <span className="font-semibold text-lg text-gray-900">CareSRE</span>
            </Link>
            <nav className="flex items-center gap-8">
              <Link href="/" className="text-sm font-medium text-teal-600 hover:text-teal-700">Home</Link>
              <Link href="/patient/book" className="text-sm text-gray-600 hover:text-gray-900">Patient Portal</Link>
              <Link href="/doctor/dashboard" className="text-sm text-gray-600 hover:text-gray-900">Admin Dashboard</Link>
              <Link href="/doctor/login" className="text-sm text-gray-600 hover:text-gray-900">Doctor Portal</Link>
              <Link href="/display" className="text-sm text-gray-600 hover:text-gray-900">Display Board</Link>
            </nav>
          </div>
        </header>
        <main className="bg-white">
          {children}
        </main>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
