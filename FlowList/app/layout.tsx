import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'FlowList - Anonymous Club & Bar Reviews',
  description: 'Rate and discover the best clubs and bars anonymously. No accounts needed, just honest reviews from real people.',
  keywords: 'clubs, bars, nightlife, reviews, anonymous, ratings, nightlife discovery',
  authors: [{ name: 'FlowList Team' }],
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
  openGraph: {
    title: 'FlowList - Anonymous Club & Bar Reviews',
    description: 'Rate and discover the best clubs and bars anonymously.',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
          {children}
        </div>
      </body>
    </html>
  )
}
