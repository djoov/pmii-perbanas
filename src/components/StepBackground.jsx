import { motion } from 'framer-motion'
import { Heart, Award } from 'lucide-react'

const containerVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { staggerChildren: 0.1, duration: 0.4, ease: 'easeOut' },
    },
    exit: { opacity: 0, x: -50, transition: { duration: 0.3 } },
}

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export default function StepBackground({ formData, setFormData, errors }) {
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-6"
        >
            {/* Step Header */}
            <motion.div variants={itemVariants} className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-pmii-gold/10 border border-pmii-gold/20 mb-4">
                    <Heart className="w-7 h-7 text-pmii-gold" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Latar Belakang</h2>
                <p className="text-gray-400 text-sm">
                    Ceritakan motivasi dan pengalaman organisasimu
                </p>
            </motion.div>

            {/* Motivasi */}
            <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    Motivasi Bergabung PMII <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                    <textarea
                        name="motivasi"
                        value={formData.motivasi}
                        onChange={handleChange}
                        placeholder="Ceritakan alasanmu ingin bergabung dengan PMII Perbanas..."
                        className={`form-textarea ${errors.motivasi ? 'error' : ''}`}
                        rows={4}
                    />
                </div>
                <div className="flex justify-between items-center mt-1.5">
                    {errors.motivasi ? (
                        <motion.p
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-400 text-xs flex items-center gap-1"
                        >
                            <span>⚠</span> {errors.motivasi}
                        </motion.p>
                    ) : (
                        <span />
                    )}
                    <span className="text-xs text-gray-500">
                        {formData.motivasi.length}/500
                    </span>
                </div>
            </motion.div>

            {/* Pengalaman Organisasi */}
            <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    Pengalaman Organisasi <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                    <textarea
                        name="pengalaman"
                        value={formData.pengalaman}
                        onChange={handleChange}
                        placeholder="Sebutkan pengalaman organisasimu (jika belum ada, tulis 'Belum ada')..."
                        className={`form-textarea ${errors.pengalaman ? 'error' : ''}`}
                        rows={4}
                    />
                </div>
                <div className="flex justify-between items-center mt-1.5">
                    {errors.pengalaman ? (
                        <motion.p
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-red-400 text-xs flex items-center gap-1"
                        >
                            <span>⚠</span> {errors.pengalaman}
                        </motion.p>
                    ) : (
                        <span />
                    )}
                    <span className="text-xs text-gray-500">
                        {formData.pengalaman.length}/500
                    </span>
                </div>
            </motion.div>

            {/* Tip box */}
            <motion.div
                variants={itemVariants}
                className="glass-light rounded-xl p-4 flex items-start gap-3"
            >
                <Award className="w-5 h-5 text-pmii-gold mt-0.5 flex-shrink-0" />
                <p className="text-xs text-gray-400 leading-relaxed">
                    <span className="text-pmii-gold font-medium">Tips:</span> Jangan
                    khawatir jika belum punya pengalaman organisasi. PMII adalah tempat
                    terbaik untuk memulai perjalanan organisasimu!
                </p>
            </motion.div>
        </motion.div>
    )
}
