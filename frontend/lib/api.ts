// lib/api.ts
// Semua fungsi yang berkomunikasi dengan backend FastAPI ada di sini
// Dengan struktur ini, kalau URL API berubah, kamu cukup ganti di satu tempat

import axios from 'axios'

// Base URL diambil dari environment variable
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE,
  timeout: 30000, // 30 detik — karena model AI butuh waktu untuk proses
  headers: {
    'Content-Type': 'application/json',
  },
})

// ==========================================
// TIPE DATA (TypeScript Interface)
// ==========================================

export interface UrlCheckResult {
  url: string
  risk_level: 'SAFE' | 'SUSPICIOUS' | 'DANGER'
  risk_score: number        // 0.0 - 1.0
  features: {
    url_length: number
    has_ip_address: boolean
    num_dots: number
    has_https: boolean
    suspicious_keywords: string[]
    entropy: number
  }
  explanation: string
}

export interface TextAnalysisResult {
  text: string
  fraud_type: string        // contoh: 'penipuan_belanja', 'phishing_akademik'
  confidence: number        // 0.0 - 1.0
  is_fraud: boolean
  manipulative_patterns: string[]
  explanation: string
}

export interface ImageAnalysisResult {
  extracted_text: string
  ocr_confidence: number
  analysis: TextAnalysisResult
}

export interface TrendData {
  cluster_id: number
  label: string             // contoh: 'Penipuan Kurir Paket'
  count: number
  percentage: number
  location_hint: string
  recent_cases: number      // kasus 7 hari terakhir
}

// ==========================================
// FUNGSI API
// ==========================================

/** Cek apakah sebuah URL adalah phishing */
export async function checkUrl(url: string, userId?: string): Promise<UrlCheckResult> {
  const response = await api.post<UrlCheckResult>('/api/check-url', {
    url,
    user_id: userId,
  })
  return response.data
}

/** Analisis teks pesan/SMS apakah mengandung pola penipuan */
export async function analyzeText(text: string, userId?: string): Promise<TextAnalysisResult> {
  const response = await api.post<TextAnalysisResult>('/api/analyze-text', {
    text,
    user_id: userId,
  })
  return response.data
}

/** Upload gambar screenshot untuk dianalisis via OCR + NLP */
export async function analyzeImage(file: File, userId?: string): Promise<ImageAnalysisResult> {
  const formData = new FormData()
  formData.append('file', file)
  if (userId) formData.append('user_id', userId)

  const response = await api.post<ImageAnalysisResult>('/api/analyze-image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return response.data
}

/** Ambil data tren penipuan untuk dashboard */
export async function getTrendData(): Promise<TrendData[]> {
  const response = await api.get<TrendData[]>('/api/trends')
  return response.data
}

/** Kirim laporan penipuan */
export async function submitReport(data: {
  user_id: string
  report_type: string
  description: string
  evidence_url?: string
  evidence_text?: string
}) {
  const response = await api.post('/api/report', data)
  return response.data
}
