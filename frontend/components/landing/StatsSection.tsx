const stats = [
  { value: '98.3%',  label: 'Akurasi URL Phishing',         sub: 'XGBoost Classifier' },
  { value: '96.1%',  label: 'F1-Score Deteksi Fraud Teks',   sub: 'IndoBERT Fine-tuned' },
  { value: '94.7%',  label: 'Akurasi OCR Screenshot',        sub: 'EasyOCR + Preprocessing' },
  { value: '< 2s',   label: 'Waktu Respons Analisis',        sub: 'FastAPI Async' },
]

export default function StatsSection() {
  return (
    <section className="py-16 px-4 border-y border-white/5">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(({ value, label, sub }) => (
            <div key={label} className="text-center">
              <p className="text-4xl font-black gradient-text mb-2">{value}</p>
              <p className="text-sm text-white font-semibold">{label}</p>
              <p className="text-xs text-slate-500 mt-0.5 font-mono">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
