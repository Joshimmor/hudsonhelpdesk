import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hudson Help Desk | NYC IT Services for Small Business',
  description: 'Professional IT services for restaurants and retail shops in New York City. Camera systems, Wi-Fi, networking, computers, databases and custom software. Book a free consultation.',
  keywords: 'IT services NYC, small business IT, camera installation NYC, wifi setup NYC, computer services New York',
  openGraph: {
    title: 'Hudson Help Desk | NYC IT Services for Small Business',
    description: 'Friendly, reliable tech support for NYC restaurants and retail. Book a free consultation today.',
    url: 'https://hudsonhelpdesk.com',
    siteName: 'Hudson Help Desk',
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
