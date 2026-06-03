'use client'

import { useEffect, useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell
} from 'recharts'
import { BarChart3, TrendingUp, ExternalLink, Loader2 } from 'lucide-react'
import { getTrendData, type TrendData } from '@/lib/api'

const COLORS = ['#3b82f6', '#8b5cf6', '#f59e0b', '#10b981', '#ef4444']

export default function TrendMapCard() {
  const [data, setData]       = useState<TrendData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getTrendData()
      .then(setData)
      .catch(() => {
        // Tampilkan data placeholder kalau API belum aktif
        setData([
          { cluster_id: 0, label: 'Penipuan Kurir Palsu',   count: 42, percentage: 35, location_hint: 'Laguboti', recent_cases: 8 },
          { cluster_id: 1, label: 'Phishing Beasiswa',      count: 31, percentage: 26, location_hint: 'Balige',   recent_cases: 5 },
          { cluster_id: 2, label: 'Penipuan Kos-kosan',     count: 24, percentage: 20, location_hint: 'Porsea',   recent_cases: 3 },
          { cluster_id: 3, label: 'Link Kuota Palsu',       count: 14, percentage: 12, location_hint: 'Tobasa',   recent_cases: 6 },
          { cluster_id: 4, label: 'Penipuan Transfer Bank', count:  9, percentage:  7, location_hint: 'Regional', recent_cases: 2 },
        ])
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="glass-card p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-amber-500/20 rounded-lg flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h2 className="font-bold text-white">Del-Scam Mapping</h2>
            <p className="text-xs text-slate-500">Tren Penipuan Real-Time · K-Means Clustering</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-emerald-400">
          <TrendingUp className="w-3.5 h-3.5" />
          Live Data
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="w-8 h-8 text-amber-400 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Grafik Bar */}
          <div className="md:col-span-2">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                <XAxis
                  dataKey="label"
                  tick={{ fill: '#64748b', fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                  interval={0}
                  angle={-20}
                  textAnchor="end"
                  height={50}
                />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
                  labelStyle={{ color: '#e2e8f0', fontWeight: 600, fontSize: 12 }}
                  itemStyle={{ color: '#94a3b8', fontSize: 12 }}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* List detail cluster */}
          <div className="space-y-2">
            {data.map((d, i) => (
              <div key={d.cluster_id} className="flex items-center gap-2 p-2 bg-slate-800/30 rounded-lg">
                <div
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ background: COLORS[i % COLORS.length] }}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-white truncate">{d.label}</p>
                  <p className="text-xs text-slate-500">{d.location_hint} · {d.recent_cases} kasus baru</p>
                </div>
                <span className="text-xs font-bold text-slate-400">{d.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tombol shortcut laporan */}
      <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
        <a
          href="https://patrolisiber.id"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 text-blue-400 px-3 py-1.5 rounded-full transition-colors"
        >
          <ExternalLink className="w-3 h-3" />
          Lapor ke Patrolisiber.id
        </a>
        <a
          href="https://cekrekening.id"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 text-amber-400 px-3 py-1.5 rounded-full transition-colors"
        >
          <ExternalLink className="w-3 h-3" />
          Cek Rekening Penipu
        </a>
      </div>
    </div>
  )
}
