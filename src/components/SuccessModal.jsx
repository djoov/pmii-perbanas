import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, MessageCircle, PartyPopper, Sparkles } from 'lucide-react'

// Confetti component
function Confetti() {
    const colors = ['#FFCC00', '#FFD633', '#003366', '#004d99', '#ffffff', '#E6B800']
    const pieces = Array.from({ length: 40 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 2}s`,
        duration: `${2 + Math.random() * 3}s`,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: `${6 + Math.random() * 8}px`,
        rotation: `${Math.random() * 360}deg`,
    }))

    return (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
            {pieces.map((piece) => (
                <div
                    key={piece.id}
                    className="confetti-piece"
                    style={{
                        left: piece.left,
                        backgroundColor: piece.color,
                        width: piece.size,
                        height: piece.size,
                        animationDelay: piece.delay,
                        animationDuration: piece.duration,
                        transform: `rotate(${piece.rotation})`,
                    }}
                />
            ))}
        </div>
    )
}

// Animated checkmark SVG
function AnimatedCheckmark() {
    return (
        <div className="relative w-24 h-24 mx-auto mb-6">
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-full bg-pmii-gold/20 blur-xl" />
            <svg
                className="relative w-24 h-24"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <circle
                    className="circle-animated"
                    cx="50"
                    cy="50"
                    r="45"
                    stroke="#FFCC00"
                    strokeWidth="3"
                    fill="none"
                />
                <path
                    className="checkmark-animated"
                    d="M30 52 L44 66 L70 36"
                    stroke="#FFCC00"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                />
            </svg>
        </div>
    )
}

export default function SuccessModal({ isOpen, onReset }) {
    const [showConfetti, setShowConfetti] = useState(false)

    // WhatsApp group link placeholder
    const WHATSAPP_GROUP_LINK = 'https://chat.whatsapp.com/PLACEHOLDER_GROUP_LINK'

    useEffect(() => {
        if (isOpen) {
            setShowConfetti(true)
            const timer = setTimeout(() => setShowConfetti(false), 5000)
            return () => clearTimeout(timer)
        }
    }, [isOpen])

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {showConfetti && <Confetti />}

                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 flex items-center justify-center p-4"
                    >
                        {/* Modal */}
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0, y: 30 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.8, opacity: 0, y: 30 }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            className="glass rounded-3xl p-8 max-w-md w-full text-center relative overflow-hidden"
                        >
                            {/* Background decoration */}
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pmii-blue via-pmii-gold to-pmii-blue" />

                            {/* Sparkles */}
                            <motion.div
                                className="absolute top-6 right-6"
                                animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                <Sparkles className="w-6 h-6 text-pmii-gold/40" />
                            </motion.div>
                            <motion.div
                                className="absolute top-10 left-8"
                                animate={{ rotate: [0, -15, 15, 0], scale: [1, 1.3, 1] }}
                                transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                            >
                                <PartyPopper className="w-5 h-5 text-pmii-gold/30" />
                            </motion.div>

                            {/* Animated Checkmark */}
                            <AnimatedCheckmark />

                            {/* Title */}
                            <motion.h2
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="text-2xl sm:text-3xl font-bold text-white mb-3"
                            >
                                Pendaftaran Berhasil! 🎉
                            </motion.h2>

                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 }}
                                className="text-gray-400 text-sm mb-8 leading-relaxed"
                            >
                                Selamat! Data pendaftaranmu telah berhasil dikirim.
                                <br />
                                Silakan bergabung ke grup WhatsApp untuk informasi selanjutnya.
                            </motion.p>

                            {/* WhatsApp Button */}
                            <motion.a
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7 }}
                                href={WHATSAPP_GROUP_LINK}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 bg-green-600 hover:bg-green-500 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-green-600/25 mb-4"
                            >
                                <MessageCircle className="w-5 h-5" />
                                Join WhatsApp Group
                            </motion.a>

                            {/* Register Again */}
                            <motion.button
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.9 }}
                                onClick={onReset}
                                className="text-sm text-gray-500 hover:text-pmii-gold transition-colors cursor-pointer"
                            >
                                Daftar lagi untuk orang lain →
                            </motion.button>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
