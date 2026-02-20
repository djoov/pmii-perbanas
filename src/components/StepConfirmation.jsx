import { motion } from 'framer-motion'
import {
    ClipboardCheck,
    User,
    CreditCard,
    BookOpen,
    Phone,
    Mail,
    Instagram,
    Heart,
    Award,
    Edit3,
} from 'lucide-react'

const containerVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { staggerChildren: 0.08, duration: 0.4, ease: 'easeOut' },
    },
    exit: { opacity: 0, x: -50, transition: { duration: 0.3 } },
}

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

function ReviewItem({ icon: Icon, label, value }) {
    return (
        <div className="flex items-start gap-3 py-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-pmii-gold/10 flex items-center justify-center">
                <Icon className="w-4 h-4 text-pmii-gold" />
            </div>
            <div className="min-w-0 flex-1">
                <p className="text-xs text-gray-500 mb-0.5">{label}</p>
                <p className="text-sm text-gray-200 break-words">{value || '-'}</p>
            </div>
        </div>
    )
}

export default function StepConfirmation({ formData, goToStep }) {
    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-6"
        >
            {/* Step Header */}
            <motion.div variants={itemVariants} className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-pmii-gold/10 border border-pmii-gold/20 mb-4">
                    <ClipboardCheck className="w-7 h-7 text-pmii-gold" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Konfirmasi Data</h2>
                <p className="text-gray-400 text-sm">
                    Periksa kembali data kamu sebelum mengirimkan pendaftaran
                </p>
            </motion.div>

            {/* Data Diri Section */}
            <motion.div variants={itemVariants} className="glass rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-pmii-gold flex items-center gap-2">
                        <User className="w-4 h-4" />
                        Data Diri
                    </h3>
                    <button
                        type="button"
                        onClick={() => goToStep(1)}
                        className="text-xs text-gray-400 hover:text-pmii-gold transition-colors flex items-center gap-1 cursor-pointer"
                    >
                        <Edit3 className="w-3 h-3" />
                        Edit
                    </button>
                </div>
                <div className="divide-y divide-white/5">
                    <ReviewItem icon={User} label="Nama Lengkap" value={formData.nama} />
                    <ReviewItem icon={CreditCard} label="NIM" value={formData.nim} />
                    <ReviewItem
                        icon={BookOpen}
                        label="Jurusan"
                        value={formData.jurusan}
                    />
                </div>
            </motion.div>

            {/* Kontak Section */}
            <motion.div variants={itemVariants} className="glass rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-pmii-gold flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        Informasi Kontak
                    </h3>
                    <button
                        type="button"
                        onClick={() => goToStep(2)}
                        className="text-xs text-gray-400 hover:text-pmii-gold transition-colors flex items-center gap-1 cursor-pointer"
                    >
                        <Edit3 className="w-3 h-3" />
                        Edit
                    </button>
                </div>
                <div className="divide-y divide-white/5">
                    <ReviewItem
                        icon={Phone}
                        label="No. WhatsApp"
                        value={formData.whatsapp}
                    />
                    <ReviewItem icon={Mail} label="Email" value={formData.email} />
                    <ReviewItem
                        icon={Instagram}
                        label="Instagram"
                        value={formData.instagram}
                    />
                </div>
            </motion.div>

            {/* Latar Belakang Section */}
            <motion.div variants={itemVariants} className="glass rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-pmii-gold flex items-center gap-2">
                        <Heart className="w-4 h-4" />
                        Latar Belakang
                    </h3>
                    <button
                        type="button"
                        onClick={() => goToStep(3)}
                        className="text-xs text-gray-400 hover:text-pmii-gold transition-colors flex items-center gap-1 cursor-pointer"
                    >
                        <Edit3 className="w-3 h-3" />
                        Edit
                    </button>
                </div>
                <div className="divide-y divide-white/5">
                    <ReviewItem
                        icon={Heart}
                        label="Motivasi Bergabung"
                        value={formData.motivasi}
                    />
                    <ReviewItem
                        icon={Award}
                        label="Pengalaman Organisasi"
                        value={formData.pengalaman}
                    />
                </div>
            </motion.div>

            {/* Disclaimer */}
            <motion.div
                variants={itemVariants}
                className="glass-light rounded-xl p-4 text-center"
            >
                <p className="text-xs text-gray-400 leading-relaxed">
                    Dengan menekan tombol{' '}
                    <span className="text-pmii-gold font-medium">"Kirim Pendaftaran"</span>
                    , kamu menyatakan bahwa data yang diisi adalah benar dan kamu bersedia
                    mengikuti kegiatan MAPABA PMII Perbanas.
                </p>
            </motion.div>
        </motion.div>
    )
}
