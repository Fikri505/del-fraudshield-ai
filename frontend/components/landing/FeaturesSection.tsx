import { Shield, Link2, MessageSquare, BarChart3 } from 'lucide-react'

const features = [
  {
    icon:  Shield,
    color: 'from-blue-500 to-blue-600',
    title: 'Secure Gate',
    subtitle: 'Login & Dashboard Pribadi',
    desc:
      'Masuk aman menggunakan akun Google. Seluruh riwayat pengecekan dan laporan tersimpan khusus di akunmu.',
  },
  {
    icon:  Link2,
    color: 'from-violet-500 to-violet-600',
    title: 'Del-Link Checker',
    subtitle: 'Deteksi URL Phishing',
    desc:
      'Tempel link mencurigakan, sistem akan menganalisis 30+ fitur leksikal secara real-time menggunakan XGBoost untuk menentukan tingkat risiko.',
  },
  {
    icon:  MessageSquare,
    color: 'from-emerald-500 to-emerald-600',
    title: 'Bisuk-Chatbot',
    subtitle: 'Analisis Teks & Foto (Multimodal)',
    desc:
      'Copy-paste pesan penipuan atau unggah screenshot. IndoBERT dan EasyOCR bekerja bersama mendeteksi pola social engineering dalam bahasa Indonesia.',
  },
  {
    icon:  BarChart3,
    color: 'from-amber-500 to-amber-600',
    title: 'Del-Scam Mapping',
    subtitle: 'Dashboard Tren Penipuan',
    desc:
      'Visualisasi klaster penipuan terbaru di area Tobasa–Laguboti berbasis K-Means Clustering. Laporan langsung terhubung ke patrolisiber.id.',
  },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            4 Pilar Perlindungan Digital
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Setiap fitur dirancang berdasarkan teknik Data Mining yang telah teruji secara akademis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map(({ icon: Icon, color, title, subtitle, desc }) => (
            <div
              key={title}
              className="glass-card p-6 hover:border-white/20 transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 shadow-lg`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
              <p className="text-xs text-slate-500 mb-3 font-mono">{subtitle}</p>
              <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
