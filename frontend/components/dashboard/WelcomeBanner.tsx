import type { User } from 'firebase/auth'
import Image from 'next/image'
import { Shield, Sparkles } from 'lucide-react'

export default function WelcomeBanner({ user }: { user: User }) {
  const isDelEmail = user.email?.endsWith('@student.del.ac.id') ||
                     user.email?.endsWith('@del.ac.id')
  const hour = new Date().getHours()
  const greeting =
    hour < 11 ? 'Selamat pagi' :
    hour < 15 ? 'Selamat siang' :
    hour < 18 ? 'Selamat sore' : 'Selamat malam'

  return (
    <div className="glass-card p-5 flex items-center justify-between gap-4 overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute right-0 top-0 w-48 h-48 bg-blue-600/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />

      <div className="flex items-center gap-4">
        {user.photoURL && (
          <Image
            src={user.photoURL}
            alt={user.displayName || 'User'}
            width={52}
            height={52}
            className="rounded-full ring-2 ring-blue-500 flex-shrink-0"
          />
        )}
        <div>
          <p className="text-slate-400 text-sm">
            {greeting},{' '}
            <span className="text-white font-semibold">{user.displayName?.split(' ')[0]}</span> 👋
          </p>
          <p className="text-xs text-slate-500 mt-0.5">{user.email}</p>
          {isDelEmail && (
            <span className="inline-flex items-center gap-1 mt-1.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs px-2 py-0.5 rounded-full">
              <Shield className="w-3 h-3" /> Verified IT Del Student
            </span>
          )}
        </div>
      </div>

      <div className="hidden sm:flex items-center gap-2 text-right">
        <Sparkles className="w-4 h-4 text-amber-400" />
        <div>
          <p className="text-xs text-slate-500">Mode Aktif</p>
          <p className="text-sm font-bold text-amber-400">MarBisuk Guard</p>
        </div>
      </div>
    </div>
  )
}
