import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  ArrowLeft,
  Send,
  Loader2,
  Shield,
  AlertTriangle,
} from 'lucide-react'

import ProgressBar from './components/ProgressBar'
import StepPersonalInfo from './components/StepPersonalInfo'
import StepContact from './components/StepContact'
import StepBackground from './components/StepBackground'
import StepConfirmation from './components/StepConfirmation'
import SuccessModal from './components/SuccessModal'

// ═══════════════════════════════════════════════════════════
// 🔧 CONFIGURATION — Ganti URL ini dengan Google Apps Script
// ═══════════════════════════════════════════════════════════
const API_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxeN5jZzJdfZqDNFkbvQ-EyuJBFrdOa-EW9dfkSkqT2PH_RmDY7swgmU9MKjPReWRU/exec'

const TOTAL_STEPS = 4
const STORAGE_KEY = 'mapaba_form_draft'

const initialFormData = {
  nama: '',
  nim: '',
  jurusan: '',
  whatsapp: '',
  email: '',
  instagram: '',
  motivasi: '',
  pengalaman: '',
}

export default function App() {
  // ─── Load saved draft from localStorage ─────────────
  const loadSavedDraft = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        return {
          formData: { ...initialFormData, ...parsed.formData },
          currentStep: parsed.currentStep || 1,
        }
      }
    } catch (e) {
      console.warn('Failed to load saved draft:', e)
    }
    return { formData: initialFormData, currentStep: 1 }
  }

  const savedDraft = loadSavedDraft()

  const [currentStep, setCurrentStep] = useState(savedDraft.currentStep)
  const [formData, setFormData] = useState(savedDraft.formData)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [duplicateError, setDuplicateError] = useState('')
  const [hasDraft, setHasDraft] = useState(!!localStorage.getItem(STORAGE_KEY))

  // ─── Auto-save to localStorage ─────────────────────
  useEffect(() => {
    // Only save if there's actual data filled in
    const hasData = Object.values(formData).some((v) => v.trim() !== '')
    if (hasData && !showSuccess) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ formData, currentStep })
      )
      setHasDraft(true)
    }
  }, [formData, currentStep, showSuccess])

  // ─── Clear draft ───────────────────────────────────
  const clearDraft = () => {
    localStorage.removeItem(STORAGE_KEY)
    setHasDraft(false)
  }

  // ─── Validation ────────────────────────────────────────
  const validateStep = useCallback(
    (step) => {
      const newErrors = {}

      if (step === 1) {
        if (!formData.nama.trim()) newErrors.nama = 'Nama lengkap wajib diisi'
        if (!formData.nim.trim()) newErrors.nim = 'NIM wajib diisi'
        if (!formData.jurusan.trim())
          newErrors.jurusan = 'Jurusan wajib diisi'
      }

      if (step === 2) {
        if (!formData.whatsapp.trim())
          newErrors.whatsapp = 'Nomor WhatsApp wajib diisi'
        else if (!/^08\d{8,13}$/.test(formData.whatsapp.trim()))
          newErrors.whatsapp = 'Format nomor tidak valid (contoh: 08xxxxxxxxxx)'
        if (!formData.email.trim()) newErrors.email = 'Email wajib diisi'
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()))
          newErrors.email = 'Format email tidak valid'
        if (!formData.instagram.trim())
          newErrors.instagram = 'Akun Instagram wajib diisi'
      }

      if (step === 3) {
        if (!formData.motivasi.trim())
          newErrors.motivasi = 'Motivasi wajib diisi'
        else if (formData.motivasi.trim().length < 20)
          newErrors.motivasi = 'Motivasi minimal 20 karakter'
        if (!formData.pengalaman.trim())
          newErrors.pengalaman = 'Pengalaman organisasi wajib diisi'
      }

      setErrors(newErrors)
      return Object.keys(newErrors).length === 0
    },
    [formData]
  )

  // ─── Navigation ────────────────────────────────────────
  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, TOTAL_STEPS))
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const prevStep = () => {
    setErrors({})
    setCurrentStep((prev) => Math.max(prev - 1, 1))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goToStep = (step) => {
    setErrors({})
    setCurrentStep(step)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // ─── NIM Duplicate Check ───────────────────────────────
  const checkDuplicateNIM = async (nim) => {
    try {
      const url = `${API_ENDPOINT}?action=checkNIM&nim=${encodeURIComponent(nim.trim())}`
      const response = await fetch(url)
      const data = await response.json()
      return data.exists === true
    } catch (error) {
      console.warn('Duplicate check failed, proceeding anyway:', error)
      // If check fails (e.g. network issue), allow submission
      return false
    }
  }

  // ─── Submit ────────────────────────────────────────────
  const handleSubmit = async () => {
    setIsSubmitting(true)
    setDuplicateError('')

    try {
      // Step 1: Check for duplicate NIM
      const isDuplicate = await checkDuplicateNIM(formData.nim)
      if (isDuplicate) {
        setDuplicateError(
          `NIM ${formData.nim} sudah terdaftar. Jika merasa belum mendaftar, hubungi panitia.`
        )
        setIsSubmitting(false)
        return
      }

      // Step 2: Submit the form
      await fetch(API_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          timestamp: new Date().toISOString(),
        }),
      })

      // Clear saved draft on success
      clearDraft()
      setShowSuccess(true)
    } catch (error) {
      console.error('Submission error:', error)
      alert(
        'Terjadi kesalahan saat mengirim data. Silakan coba lagi atau hubungi panitia.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  // ─── Reset ─────────────────────────────────────────────
  const handleReset = () => {
    setFormData(initialFormData)
    setCurrentStep(1)
    setShowSuccess(false)
    setErrors({})
    setDuplicateError('')
    clearDraft()
  }

  // ─── Step Renderer ─────────────────────────────────────
  const renderStep = () => {
    const props = { formData, setFormData, errors }

    switch (currentStep) {
      case 1:
        return <StepPersonalInfo key="step1" {...props} />
      case 2:
        return <StepContact key="step2" {...props} />
      case 3:
        return <StepBackground key="step3" {...props} />
      case 4:
        return <StepConfirmation key="step4" formData={formData} goToStep={goToStep} />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen animated-bg text-white relative overflow-hidden">
      {/* Background Orbs */}
      <div className="orb w-[500px] h-[500px] bg-pmii-blue top-[-150px] left-[-150px]" />
      <div className="orb w-[400px] h-[400px] bg-pmii-gold bottom-[-100px] right-[-100px] opacity-10" />
      <div className="orb w-[300px] h-[300px] bg-pmii-blue-light top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2" />

      {/* Main Container */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center py-8 px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          {/* Logo / Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
            <Shield className="w-4 h-4 text-pmii-gold" />
            <span className="text-xs font-medium text-pmii-gold tracking-wider uppercase">
              PMII Perbanas
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold mb-2">
            <span className="bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent">
              Pendaftaran
            </span>{' '}
            <span className="bg-gradient-to-r from-pmii-gold to-pmii-gold-light bg-clip-text text-transparent">
              MAPABA
            </span>
          </h1>
          <p className="text-gray-400 text-sm max-w-md mx-auto">
            Masa Penerimaan Anggota Baru — PMII Komisariat Perbanas
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-lg"
        >
          {/* Progress Bar */}
          <div className="mb-8">
            <ProgressBar currentStep={currentStep} />
          </div>

          {/* Saved Draft Banner */}
          <AnimatePresence>
            {hasDraft && currentStep === 1 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="glass-light rounded-2xl p-4 mb-4 flex items-center justify-between"
              >
                <p className="text-xs text-gray-400">
                  📝 <span className="text-pmii-gold">Draft tersimpan</span> — melanjutkan dari data sebelumnya
                </p>
                <button
                  onClick={() => { handleReset() }}
                  className="text-xs text-red-400 hover:text-red-300 transition-colors cursor-pointer whitespace-nowrap ml-3"
                >
                  Hapus
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Glass Card */}
          <div className="glass rounded-3xl p-6 sm:p-8 glow-gold">
            {/* Duplicate Error Banner */}
            <AnimatePresence>
              {duplicateError && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start gap-3"
                >
                  <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-red-400 font-medium">Pendaftaran Duplikat</p>
                    <p className="text-xs text-red-400/70 mt-1">{duplicateError}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Step Content */}
            <AnimatePresence mode="wait">
              {renderStep()}
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5">
              {/* Back Button */}
              {currentStep > 1 ? (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  type="button"
                  onClick={prevStep}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Kembali
                </motion.button>
              ) : (
                <div />
              )}

              {/* Next / Submit Button */}
              {currentStep < TOTAL_STEPS ? (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={nextStep}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-pmii-gold to-pmii-gold-light text-pmii-blue-dark hover:shadow-lg hover:shadow-pmii-gold/25 transition-all duration-300 cursor-pointer"
                >
                  Lanjut
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-pmii-gold to-pmii-gold-light text-pmii-blue-dark hover:shadow-lg hover:shadow-pmii-gold/25 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Kirim Pendaftaran
                    </>
                  )}
                </motion.button>
              )}
            </div>
          </div>

          {/* Footer */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center text-xs text-gray-600 mt-6"
          >
            © 2026 PMII Komisariat Perbanas. All rights reserved.
          </motion.p>
        </motion.div>
      </div>

      {/* Success Modal */}
      <SuccessModal isOpen={showSuccess} onReset={handleReset} />
    </div>
  )
}
