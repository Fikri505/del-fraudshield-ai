# 🛡️ Del-FraudShield AI

> **Tagline:** *Securing the Digital Ecosystem with MarBisuk Intellect.*

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.111-009688?logo=fastapi)](https://fastapi.tiangolo.com)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?logo=postgresql)](https://postgresql.org)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000?logo=vercel)](https://vercel.com)

---

## 📌 Deskripsi Proyek

**Del-FraudShield AI** adalah platform deteksi penipuan siber (cyber-fraud) berbasis kecerdasan buatan yang dirancang khusus untuk melindungi ekosistem digital kampus **IT Del** dan masyarakat sekitar wilayah Tobasa–Laguboti, Sumatera Utara.

Proyek ini dibuat untuk kompetisi **GEMASTIK Divisi III: Penambangan Data** dengan judul makalah ilmiah:

> *"Penerapan Multimodal Data Mining Berbasis IndoBERT dan Hybrid Feature Classification untuk Deteksi Dini Siber-Fraud pada Ekosistem Akademik dan Masyarakat"*

---

## ✨ Fitur Utama (4 Pilar)

| Pilar | Nama Fitur | Deskripsi |
|---|---|---|
| 1 | **Secure Gate** | Login Google Auth + Personal Dashboard riwayat pengecekan |
| 2 | **Del-Link Checker** | Deteksi URL phishing dengan XGBoost + Feature Engineering |
| 3 | **Bisuk-Chatbot & Visual Analyzer** | Analisis teks NLP (IndoBERT) + OCR screenshot penipuan |
| 4 | **Del-Scam Mapping** | Dashboard tren penipuan K-Means Clustering + shortcut pelaporan |

---

## 🧰 Tech Stack

**Frontend:**
- Next.js 15 (App Router, TypeScript)
- Tailwind CSS + shadcn/ui
- Firebase Authentication (Google OAuth)
- Recharts (visualisasi grafik)

**Backend:**
- FastAPI (Python 3.10+)
- PostgreSQL + SQLAlchemy ORM
- Alembic (migrasi database)

**AI / Data Science:**
- IndoBERT (Hugging Face Transformers)
- XGBoost + Scikit-Learn
- EasyOCR
- Pandas + NumPy
- Scikit-Learn K-Means Clustering

---

## 📁 Struktur Proyek

```
del-fraudshield-ai/
├── frontend/          # Next.js App (deploy ke Vercel)
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── ...
├── backend/           # FastAPI App
│   ├── app/
│   ├── models/
│   ├── routers/
│   └── ...
├── ai_pipeline/       # Notebook training + model
│   ├── notebooks/
│   └── trained_models/
└── docs/              # Dokumentasi & diagram
```

---

## 🚀 Quick Start (Lokal)

### 1. Clone Repository
```bash
git clone https://github.com/Fikri505/del-fraudshield-ai.git
cd del-fraudshield-ai
```

### 2. Setup Frontend
```bash
cd frontend
npm install
cp .env.example .env.local
# Isi variabel di .env.local
npm run dev
```

### 3. Setup Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Isi variabel di .env
uvicorn app.main:app --reload
```

---

## 👥 Tim

| Peran | Fokus |
|---|---|
| Person 1 – Data Scientist | IndoBERT fine-tuning, XGBoost, OCR pipeline, evaluasi F1-Score |
| Person 2 – Backend Engineer | FastAPI, PostgreSQL, Google Auth integration, deployment model |
| Person 3 – Frontend/UI-UX | Desain Figma, React/Tailwind, dashboard grafik, integrasi API |

---

## 🙏 Nilai IT Del yang Diemban

- **MarBisuk** (Bijak & Cerdas) → AI untuk deteksi fraud secara cerdas
- **MarRoha** (Semangat) → Semangat melindungi masyarakat digital
- **MarTuhan** (Beriman) → Membangun teknologi dengan tanggung jawab moral

---

*Made with ❤️ by Tim Del-FraudShield — Institut Teknologi Del*
