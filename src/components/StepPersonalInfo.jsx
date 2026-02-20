import { motion } from 'framer-motion'
import { User, CreditCard, BookOpen } from 'lucide-react'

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

export default function StepPersonalInfo({ formData, setFormData, errors }) {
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
                    <User className="w-7 h-7 text-pmii-gold" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Data Diri</h2>
                <p className="text-gray-400 text-sm">
                    Lengkapi informasi pribadi kamu sebagai calon anggota PMII
                </p>
            </motion.div>

            {/* Nama Lengkap */}
            <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    Nama Lengkap <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                        type="text"
                        name="nama"
                        value={formData.nama}
                        onChange={handleChange}
                        placeholder="Masukkan nama lengkap"
                        className={`form-input ${errors.nama ? 'error' : ''}`}
                    />
                </div>
                {errors.nama && (
                    <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-400 text-xs mt-1.5 flex items-center gap-1"
                    >
                        <span>⚠</span> {errors.nama}
                    </motion.p>
                )}
            </motion.div>

            {/* NIM */}
            <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    NIM <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                        type="text"
                        name="nim"
                        value={formData.nim}
                        onChange={handleChange}
                        placeholder="Masukkan NIM"
                        className={`form-input ${errors.nim ? 'error' : ''}`}
                    />
                </div>
                {errors.nim && (
                    <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-400 text-xs mt-1.5 flex items-center gap-1"
                    >
                        <span>⚠</span> {errors.nim}
                    </motion.p>
                )}
            </motion.div>

            {/* Jurusan */}
            <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    Jurusan / Program Studi <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                    <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                        type="text"
                        name="jurusan"
                        value={formData.jurusan}
                        onChange={handleChange}
                        placeholder="Contoh: Manajemen, Akuntansi, dll"
                        className={`form-input ${errors.jurusan ? 'error' : ''}`}
                    />
                </div>
                {errors.jurusan && (
                    <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-400 text-xs mt-1.5 flex items-center gap-1"
                    >
                        <span>⚠</span> {errors.jurusan}
                    </motion.p>
                )}
            </motion.div>
        </motion.div>
    )
}
