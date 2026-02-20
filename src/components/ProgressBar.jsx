import { motion } from 'framer-motion'
import { User, Phone, FileText, CheckCircle } from 'lucide-react'

const steps = [
    { label: 'Data Diri', icon: User },
    { label: 'Kontak', icon: Phone },
    { label: 'Latar Belakang', icon: FileText },
    { label: 'Konfirmasi', icon: CheckCircle },
]

export default function ProgressBar({ currentStep }) {
    return (
        <div className="w-full px-2 sm:px-0">
            <div className="flex items-center justify-between relative">
                {/* Connecting line background */}
                <div className="absolute top-5 left-0 right-0 h-[2px] bg-white/10 mx-8 sm:mx-10" />

                {/* Animated progress line */}
                <motion.div
                    className="absolute top-5 left-0 h-[2px] mx-8 sm:mx-10"
                    style={{
                        background: 'linear-gradient(90deg, #FFCC00, #FFD633)',
                    }}
                    initial={{ width: '0%' }}
                    animate={{
                        width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`,
                    }}
                    transition={{ duration: 0.5, ease: 'easeInOut' }}
                />

                {steps.map((step, index) => {
                    const stepNum = index + 1
                    const isCompleted = currentStep > stepNum
                    const isActive = currentStep === stepNum
                    const Icon = step.icon

                    return (
                        <div key={index} className="flex flex-col items-center relative z-10">
                            <motion.div
                                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${isCompleted
                                        ? 'bg-pmii-gold text-pmii-blue-dark'
                                        : isActive
                                            ? 'bg-pmii-gold/20 text-pmii-gold border-2 border-pmii-gold'
                                            : 'bg-white/5 text-gray-500 border border-white/10'
                                    }`}
                                animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                {isCompleted ? (
                                    <CheckCircle className="w-5 h-5" />
                                ) : (
                                    <Icon className="w-4 h-4" />
                                )}
                            </motion.div>
                            <span
                                className={`mt-2 text-[10px] sm:text-xs font-medium transition-colors duration-300 ${isCompleted || isActive ? 'text-pmii-gold' : 'text-gray-500'
                                    }`}
                            >
                                {step.label}
                            </span>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
