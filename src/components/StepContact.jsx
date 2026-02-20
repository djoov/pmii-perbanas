import { motion } from 'framer-motion'
import { Phone, Mail, Instagram } from 'lucide-react'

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

export default function StepContact({ formData, setFormData, errors }) {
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
                    <Phone className="w-7 h-7 text-pmii-gold" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Informasi Kontak</h2>
                <p className="text-gray-400 text-sm">
                    Masukkan informasi kontak agar panitia dapat menghubungi kamu
                </p>
            </motion.div>

            {/* No. WhatsApp */}
            <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    No. WhatsApp <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                        type="tel"
                        name="whatsapp"
                        value={formData.whatsapp}
                        onChange={handleChange}
                        placeholder="08xxxxxxxxxx"
                        className={`form-input ${errors.whatsapp ? 'error' : ''}`}
                    />
                </div>
                {errors.whatsapp && (
                    <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-400 text-xs mt-1.5 flex items-center gap-1"
                    >
                        <span>⚠</span> {errors.whatsapp}
                    </motion.p>
                )}
            </motion.div>

            {/* Email */}
            <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="nama@email.com"
                        className={`form-input ${errors.email ? 'error' : ''}`}
                    />
                </div>
                {errors.email && (
                    <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-400 text-xs mt-1.5 flex items-center gap-1"
                    >
                        <span>⚠</span> {errors.email}
                    </motion.p>
                )}
            </motion.div>

            {/* Instagram */}
            <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    Akun Instagram <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                    <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                        type="text"
                        name="instagram"
                        value={formData.instagram}
                        onChange={handleChange}
                        placeholder="@username"
                        className={`form-input ${errors.instagram ? 'error' : ''}`}
                    />
                </div>
                {errors.instagram && (
                    <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-400 text-xs mt-1.5 flex items-center gap-1"
                    >
                        <span>⚠</span> {errors.instagram}
                    </motion.p>
                )}
            </motion.div>
        </motion.div>
    )
}
