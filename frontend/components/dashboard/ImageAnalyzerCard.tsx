'use client'

import { useState, useRef, useCallback } from 'react'
import { Image, Upload, Loader2, FileImage, X } from 'lucide-react'
import { analyzeImage, type ImageAnalysisResult } from '@/lib/api'
import { useAuth } from '@/components/providers/AuthProvider'
import { toast } from 'sonner'

export default function ImageAnalyzerCard() {
  const { user }                   = useAuth()
  const fileInputRef               = useRef<HTMLInputElement>(null)
  const [preview, setPreview]      = useState<string | null>(null)
  const [file, setFile]            = useState<File | null>(null)
  const [loading, setLoading]      = useState(false)
  const [result, setResult]        = useState<ImageAnalysisResult | null>(null)

  const handleFile = useCallback((f: File) => {
    if (!f.type.startsWith('image/')) return toast.error('File harus berupa gambar.')
    if (f.size > 5 * 1024 * 1024) return toast.error('Ukuran file maksimal 5MB.')
    setFile(f)
    setResult(null)
    const reader = new FileReader()
    reader.onload = (e) => setPreview(e.target?.result as string)
    reader.readAsDataURL(f)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      const f = e.dataTransfer.files[0]
      if (f) handleFile(f)
    },
    [handleFile]
  )

  const handleAnalyze = async () => {
    if (!file) return
    setLoading(true)
    try {
      const data = await analyzeImage(file, user?.uid)
      setResult(data)
    } catch {
      toast.error('Gagal menganalisis gambar. Coba lagi.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="glass-card p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-pink-500/20 rounded-lg flex items-center justify-center">
          <Image className="w-5 h-5 text-pink-400" />
        </div>
        <div>
          <h2 className="font-bold text-white">Visual Analyzer</h2>
          <p className="text-xs text-slate-500">Analisis Screenshot · EasyOCR + IndoBERT</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Drop zone */}
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => fileInputRef.current?.click()}
          className="relative border-2 border-dashed border-white/10 hover:border-pink-500/40 rounded-xl p-6 text-center cursor-pointer transition-colors group min-h-[180px] flex flex-col items-center justify-center"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          />
          {preview ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={preview} alt="Preview" className="max-h-36 rounded-lg object-contain" />
              <button
                onClick={(e) => { e.stopPropagation(); setPreview(null); setFile(null); setResult(null) }}
                className="absolute top-2 right-2 w-6 h-6 bg-slate-700 rounded-full flex items-center justify-center text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </>
          ) : (
            <>
              <Upload className="w-8 h-8 text-slate-600 mb-2 group-hover:text-pink-400 transition-colors" />
              <p className="text-sm text-slate-500">
                Drag & drop atau <span className="text-pink-400">klik untuk upload</span>
              </p>
              <p className="text-xs text-slate-600 mt-1">PNG, JPG, WEBP · Maks 5MB</p>
            </>
          )}
        </div>

        {/* Hasil */}
        <div className="flex flex-col justify-between">
          {result ? (
            <div className="space-y-3">
              <div>
                <p className="text-xs text-slate-500 mb-1">Teks Terekstrak (OCR):</p>
                <div className="bg-slate-800/50 rounded-lg p-3 max-h-24 overflow-y-auto">
                  <p className="text-xs text-slate-300 font-mono whitespace-pre-wrap">
                    {result.extracted_text || '(Tidak ada teks terdeteksi)'}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Hasil Deteksi:</p>
                <div
                  className={`p-3 rounded-lg text-sm font-semibold ${
                    result.analysis.is_fraud
                      ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                      : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  }`}
                >
                  {result.analysis.is_fraud ? '⚠️ Indikasi Penipuan Terdeteksi' : '✅ Tidak ada indikasi penipuan'}
                  <p className="text-xs font-normal mt-1 opacity-80">{result.analysis.explanation}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <FileImage className="w-10 h-10 text-slate-700 mb-2" />
              <p className="text-sm text-slate-500">Upload gambar untuk mulai analisis</p>
            </div>
          )}

          <button
            onClick={handleAnalyze}
            disabled={!file || loading}
            className="mt-4 btn-primary bg-pink-600 hover:bg-pink-500 shadow-pink-900/40 w-full flex items-center justify-center gap-2"
          >
            {loading ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Menganalisis...</>
            ) : (
              'Analisis Gambar'
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
