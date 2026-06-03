'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useAuth } from '@/components/providers/AuthProvider'
import { Shield, LogIn, LogOut, LayoutDashboard } from 'lucide-react'
import { toast } from 'sonner'

export default function Navbar() {
  const { user, signInWithGoogle, signOut } = useAuth()

  const handleLogin = async () => {
    try {
      await signInWithGoogle()
      toast.success('Selamat datang di Del-FraudShield AI! 🛡️')
    } catch {
      toast.error('Gagal login. Coba lagi ya.')
    }
  }

  const handleLogout = async () => {
    await signOut()
    toast.info('Kamu berhasil keluar.')
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center shadow-lg shadow-blue-900/50">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg">
              <span className="gradient-text">Del-FraudShield</span>
              <span className="text-blue-400 text-xs ml-1 font-normal">AI</span>
            </span>
          </Link>

          {/* Navigasi & Auth */}
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors px-3 py-2"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
                <div className="flex items-center gap-2">
                  {user.photoURL && (
                    <Image
                      src={user.photoURL}
                      alt={user.displayName || 'User'}
                      width={32}
                      height={32}
                      className="rounded-full ring-2 ring-blue-500/50"
                    />
                  )}
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-red-400 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Keluar
                  </button>
                </div>
              </>
            ) : (
              <button onClick={handleLogin} className="btn-primary flex items-center gap-2 text-sm">
                <LogIn className="w-4 h-4" />
                Masuk dengan Google
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
