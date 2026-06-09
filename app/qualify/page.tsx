import type { Metadata } from 'next'
import QualifyFunnel from '@/components/QualifyFunnel'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Do I Qualify for a Free Website? | Hudson Help Desk',
  description:
    'Answer 4 quick questions to find out if your NYC small business qualifies for a free professional website from Hudson Help Desk.',
}

export default function QualifyPage() {
  return (
    <main>
      <Navbar />
      <QualifyFunnel />
      <Footer />
    </main>
  )
}
