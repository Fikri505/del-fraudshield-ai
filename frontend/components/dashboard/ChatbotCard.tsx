'use client'

import { useState } from 'react'
import { MessageSquare, Send, Loader2, Bot, User } from 'lucide-react'
import { analyzeText, type TextAnalysisResult } from '@/lib/api'
import { useAuth } from '@/components/providers/AuthProvider'
import { toast } from 'sonner'

interface Message {
  role: 'user' | 'bot'
  content: string
  result?: TextAnalysisResult
}

export default function ChatbotCard() {
  const { user }                 = useAuth()
  const [input, setInput]        = useState('')
  const [messages, setMessages]  = useState<Message[]>([
    {
      role: 'bot',
      content:
        'Halo! Saya Bisuk 👋 — asisten deteksi penipuan AI dari IT Del. Copy-paste pesan, SMS, atau WhatsApp yang kamu curigai ke sini. Aku akan analisis pola social engineering-nya menggunakan IndoBERT.',
    },
  ])
  const [loading, setLoading] = useState(false)

  const handleSend = async () => {
    if (!input.trim()) return

    const userMsg: Message = { role: 'user', content: input }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const result = await analyzeText(input.trim(), user?.uid)
      const botReply: Message = {
        role: 'bot',
        content: result.is_fraud
          ? `⚠️ **Terdeteksi penipuan!** Tipe: _${result.fraud_type.replace(/_/g, ' ')}_\n\n${result.explanation}`
          : `✅ Pesan ini tampak **aman** berdasarkan analisis saya.\n\n${result.explanation}`,
        result,
      }
      setMessages((prev) => [...prev, botReply])
    } catch {
      toast.error('Bisuk-Chatbot tidak bisa diakses saat ini.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="glass-card flex flex-col h-96">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-white/5">
        <div className="w-9 h-9 bg-emerald-500/20 rounded-lg flex items-center justify-center">
          <MessageSquare className="w-5 h-5 text-emerald-400" />
        </div>
        <div>
          <h2 className="font-bold text-white">Bisuk-Chatbot</h2>
          <p className="text-xs text-slate-500">Analisis Teks NLP · IndoBERT</p>
        </div>
      </div>

      {/* Percakapan */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex items-start gap-2.5 ${
              msg.role === 'user' ? 'flex-row-reverse' : ''
            }`}
          >
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
                msg.role === 'bot'
                  ? 'bg-emerald-500/20 text-emerald-400'
                  : 'bg-blue-500/20 text-blue-400'
              }`}
            >
              {msg.role === 'bot' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
            </div>
            <div
              className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'bot'
                  ? 'bg-slate-800 text-slate-200'
                  : 'bg-blue-600/30 text-white ml-auto'
              }`}
            >
              {msg.content}
              {msg.result && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {msg.result.manipulative_patterns.map((p) => (
                    <span
                      key={p}
                      className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full border border-red-500/20"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <Loader2 className="w-4 h-4 animate-spin" />
            Bisuk sedang menganalisis...
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-3 border-t border-white/5 flex gap-2">
        <textarea
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              handleSend()
            }
          }}
          placeholder="Tempel pesan penipuan di sini..."
          className="flex-1 resize-none bg-slate-800/50 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 transition-colors"
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          className="btn-primary bg-emerald-600 hover:bg-emerald-500 shadow-emerald-900/40 aspect-square p-2 flex items-center justify-center"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
