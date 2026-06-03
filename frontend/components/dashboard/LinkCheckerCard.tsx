'use client'

import { useState } from 'react'
import { Link2, Loader2, AlertTriangle, CheckCircle, XCircle } from 'lucide-react'
import { checkUrl, type UrlCheckResult } from '@/lib/api'
import { useAuth } from '@/components/providers/AuthProvider'
import { toast } from 'sonner'

export default function LinkCheckerCard() {
  const { user } = useAuth()
  const [url, setUrl]         = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult]   = useState<UrlCheckResult | null>(null)

  const handleCheck = async () => {
    if (!url.trim()) return toast.warning('Masukkan URL terlebih dahulu.')

    setLoading(true)
    setResult(null)
    try {
      const data = await checkUrl(url.trim(), user?.uid)
      setResult(data)
    } catch {
      toast.error('Gagal menganalisis URL. Pastikan backend berjalan.')
    } finally {
      setLoading(false)
    }
  }

  const riskConfig = {
    SAFE:       { icon: CheckCircle,   color: 'text-emerald-400', badge: 'badge-safe',    label: 'AMAN' },
    SUSPICIOUS: { icon: AlertTriangle, color: 'text-amber-400',   badge: 'badge-warning', label: 'MENCURIGAKAN' },
    DANGER:     { icon: XCircle,       color: 'text-red-400',     badge: 'badge-danger',  label: 'BERBAHAYA' },
  }

  return (
    <div className="glass-card p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-violet-500/20 rounded-lg flex items-center justify-center">
          <Link2 className="w-5 h-5 text-violet-400" />
        </div>
        <div>
          <h2 className="font-bold text-white">Del-Link Checker</h2>
          <p className="text-xs text-slate-500">Deteksi URL Phishing · XGBoost</p>
        </div>
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleCheck()}
          placeholder="Tempel URL mencurigakan di sini..."
          className="flex-1 bg-slate-800/50 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-violet-500/50 transition-colors"
        />
        <button
          onClick={handleCheck}
          disabled={loading}
          className="btn-primary bg-violet-600 hover:bg-violet-500 shadow-violet-900/40 text-sm px-4"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Cek'}
        </button>
      </div>

      {/* Hasil Analisis */}
      {result && (() => {
        const cfg = riskConfig[result.risk_level]
        const Icon = cfg.icon
        return (
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-xl">
              <Icon className={`w-8 h-8 ${cfg.color} flex-shrink-0`} />
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${cfg.badge}`}>{cfg.label}</span>
                  <span className="text-xs text-slate-500">Skor risiko: {(result.risk_score * 100).toFixed(1)}%</span>
                </div>
                <p className="text-xs text-slate-400">{result.explanation}</p>
              </div>
            </div>

            {/* Detail Fitur */}
            <details className="group">
              <summary className="cursor-pointer text-xs text-slate-500 hover:text-slate-300 transition-colors">
                Lihat detail fitur teknis →
              </summary>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {Object.entries(result.features).map(([k, v]) => (
                  <div key={k} className="bg-slate-800/30 rounded-lg p-2">
                    <p className="text-xs text-slate-600 font-mono">{k.replace(/_/g, ' ')}</p>
                    <p className="text-xs text-white font-semibold">{String(v)}</p>
                  </div>
                ))}
              </div>
            </details>
          </div>
        )
      })()}
    </div>
  )
}
