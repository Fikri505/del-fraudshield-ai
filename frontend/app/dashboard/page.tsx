'use client'

import { useAuth } from '@/components/providers/AuthProvider'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import LinkCheckerCard from '@/components/dashboard/LinkCheckerCard'
import ChatbotCard from '@/components/dashboard/ChatbotCard'
import ImageAnalyzerCard from '@/components/dashboard/ImageAnalyzerCard'
import TrendMapCard from '@/components/dashboard/TrendMapCard'
import WelcomeBanner from '@/components/dashboard/WelcomeBanner'

// Halaman Dashboard — hanya bisa diakses setelah login
export default function DashboardPage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  // Guard: kalau belum login, tendang ke halaman utama
  useEffect(() => {
    if (!loading && !user) {
      router.push('/')
    }
  }, [user, loading, router])

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 p-4 md:p-6">
        {/* Banner sambutan dengan nama user */}
        <WelcomeBanner user={user} />

        {/* Grid layout 2 kolom di layar besar */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pilar 2: Del-Link Checker */}
          <LinkCheckerCard />

          {/* Pilar 3: Bisuk-Chatbot */}
          <ChatbotCard />
        </div>

        {/* Image Analyzer — lebar penuh */}
        <ImageAnalyzerCard />

        {/* Pilar 4: Tren Penipuan */}
        <TrendMapCard />
      </div>
    </DashboardLayout>
  )
}
