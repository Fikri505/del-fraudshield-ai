import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/components/providers/AuthProvider'
import { Toaster } from 'sonner'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Del-FraudShield AI | Securing Digital Ecosystem',
  description:
    'Platform deteksi siber-fraud berbasis AI untuk ekosistem akademik IT Del dan masyarakat sekitar Tobasa–Laguboti. Powered by IndoBERT & MarBisuk Intellect.',
  keywords: ['fraud detection', 'phishing', 'IT Del', 'AI', 'cybersecurity', 'IndoBERT'],
  openGraph: {
    title: 'Del-FraudShield AI',
    description: 'Securing the Digital Ecosystem with MarBisuk Intellect.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${inter.className} bg-slate-950 text-white antialiased`}>
        {/* AuthProvider membungkus seluruh app agar context auth tersedia di mana saja */}
        <AuthProvider>
          {children}
          {/* Toaster untuk notifikasi pop-up yang elegan */}
          <Toaster
            position="top-right"
            theme="dark"
            richColors
            closeButton
          />
        </AuthProvider>
      </body>
    </html>
  )
}
