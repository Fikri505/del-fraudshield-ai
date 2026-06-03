'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Shield, Link2, MessageSquare, Image, BarChart3,
  FileText, Settings, ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'
import Navbar from './Navbar'

const sidebarLinks = [
  { href: '/dashboard',           icon: BarChart3,      label: 'Overview',        desc: 'Ringkasan & tren' },
  { href: '/dashboard/link',      icon: Link2,          label: 'Link Checker',    desc: 'Deteksi URL phishing' },
  { href: '/dashboard/chat',      icon: MessageSquare,  label: 'Bisuk-Chatbot',   desc: 'Analisis teks penipuan' },
  { href: '/dashboard/image',     icon: Image,          label: 'Visual Analyzer', desc: 'Analisis screenshot' },
  { href: '/dashboard/report',    icon: FileText,       label: 'Laporan',         desc: 'Riwayat & pelaporan' },
  { href: '/dashboard/settings',  icon: Settings,       label: 'Pengaturan',      desc: 'Profil & preferensi' },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <div className="flex pt-16">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col w-64 min-h-[calc(100vh-4rem)] bg-slate-900/50 border-r border-white/5 sticky top-16">
          <div className="p-4">
            <div className="flex items-center gap-2 px-3 py-2 mb-2">
              <Shield className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Menu Utama</span>
            </div>
            <nav className="space-y-1">
              {sidebarLinks.map(({ href, icon: Icon, label, desc }) => {
                const isActive = pathname === href
                return (
                  <Link
                    key={href}
                    href={href}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group',
                      isActive
                        ? 'bg-blue-600/20 text-blue-400 border border-blue-500/20'
                        : 'text-slate-400 hover:bg-white/5 hover:text-white'
                    )}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium">{label}</p>
                      <p className="text-xs text-slate-500 truncate">{desc}</p>
                    </div>
                    {isActive && <ChevronRight className="w-3.5 h-3.5 ml-auto text-blue-400" />}
                  </Link>
                )
              })}
            </nav>
          </div>

          {/* Badge MarBisuk di bawah sidebar */}
          <div className="mt-auto p-4">
            <div className="glass-card p-3 text-center">
              <p className="text-xs text-slate-500">Powered by</p>
              <p className="text-sm font-bold gradient-text">MarBisuk Intellect</p>
              <p className="text-xs text-slate-600 mt-0.5">IT Del © 2025</p>
            </div>
          </div>
        </aside>

        {/* Konten utama */}
        <main className="flex-1 min-w-0 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
