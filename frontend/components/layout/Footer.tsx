import { Shield } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 px-4">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-blue-500" />
          <div>
            <p className="text-sm font-bold"><span className="gradient-text">Del-FraudShield AI</span></p>
            <p className="text-xs text-slate-600">Securing the Digital Ecosystem with MarBisuk Intellect</p>
          </div>
        </div>
        <div className="text-xs text-slate-600 space-y-0.5">
          <p>Dibuat untuk GEMASTIK 2026 · Divisi III: Penambangan Data</p>
          <p>Institut Teknologi Del · Laguboti, Tobasa, Sumatera Utara</p>
        </div>
      </div>
    </footer>
  )
}
