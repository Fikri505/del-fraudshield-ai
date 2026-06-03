'use client'

import { useAuth } from '@/components/providers/AuthProvider'
import { toast } from 'sonner'
import { Shield, Zap, Brain, ArrowRight, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'

const highlights = [
  'Deteksi URL Phishing Real-Time',
  'Analisis Teks NLP (IndoBERT)',
  'OCR Screenshot Penipuan',
  'Dashboard Tren Siber-Fraud',
]

export default function HeroSection() {
  const { signInWithGoogle } = useAuth()

  const handleStart = async () => {
    try {
      await signInWithGoogle()
      toast.success('Selamat datang! 🛡️ Kamu kini terlindungi.')
    } catch {
      toast.error('Gagal masuk. Pastikan popup tidak diblokir.')
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 pt-20 overflow-hidden">
      {/* Background grid decoration */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e3a8a0a_1px,transparent_1px),linear-gradient(to_bottom,#1e3a8a0a_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      {/* Glow effect di tengah */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-700/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm px-4 py-1.5 rounded-full mb-6"
        >
          <Zap className="w-3.5 h-3.5" />
          GEMASTIK 2026 · Divisi III: Penambangan Data
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-6 leading-tight"
        >
          <span className="text-white">Del-Fraud</span>
          <span className="gradient-text">Shield AI</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          Platform deteksi siber-fraud berbasis kecerdasan buatan untuk melindungi
          ekosistem digital kampus{' '}
          <span className="text-blue-400 font-semibold">IT Del</span> dan masyarakat
          sekitar{' '}
          <span className="text-amber-400 font-semibold">Tobasa–Laguboti</span>.
        </motion.p>

        {/* Feature highlights */}
        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-10"
        >
          {highlights.map((h) => (
            <li key={h} className="flex items-center gap-1.5 text-sm text-slate-400">
              <CheckCircle className="w-4 h-4 text-emerald-500" />
              {h}
            </li>
          ))}
        </motion.ul>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={handleStart}
            className="btn-primary flex items-center gap-2 text-base px-8 py-3"
          >
            <Shield className="w-5 h-5" />
            Mulai Sekarang — Gratis
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href="#features"
            className="text-slate-400 hover:text-white text-sm flex items-center gap-1.5 transition-colors"
          >
            <Brain className="w-4 h-4" />
            Pelajari Teknologinya
          </a>
        </motion.div>

        {/* Tagline IT Del */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-xs text-slate-600"
        >
          Securing the Digital Ecosystem with{' '}
          <span className="text-blue-600 font-semibold">MarBisuk Intellect</span>
          {' '}· Karya Tim IT Del untuk Indonesia
        </motion.p>
      </div>
    </section>
  )
}
