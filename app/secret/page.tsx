"use client"

import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { ArrowLeft, Sparkles, Heart } from "lucide-react"

export default function SecretPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-600 to-indigo-700 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", bounce: 0.5, duration: 1 }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 max-w-2xl w-full border-4 border-white/20 shadow-2xl text-center"
        >
          {/* Back Button */}
          <motion.button
            onClick={() => router.push("/")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="absolute top-4 left-4 bg-white/20 hover:bg-white/30 text-white p-2 rounded-lg border-2 border-white/30 transition-colors"
          >
            <ArrowLeft size={20} />
          </motion.button>

          {/* Secret Unlocked Header */}
          <motion.div
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            className="flex items-center justify-center gap-2 mb-6"
          >
            <Sparkles className="text-yellow-300" size={24} />
            <span className="text-yellow-300 font-bold font-mono text-lg">SECRET UNLOCKED!</span>
            <Sparkles className="text-yellow-300" size={24} />
          </motion.div>

          {/* Sebastian's Avatar */}
          <motion.div
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1],
            }}
            transition={{
              rotate: { duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
              scale: { duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
            }}
            className="w-32 h-32 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl mx-auto mb-8 flex items-center justify-center text-6xl border-4 border-yellow-600 shadow-2xl"
          >
            ✨
          </motion.div>

          {/* Sebastian's Name */}
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6 font-mono tracking-wider drop-shadow-lg"
          >
            Sebastian Sylvester
          </motion.h1>

          {/* Main Message */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="bg-gradient-to-r from-white/20 to-white/10 rounded-xl p-6 border-2 border-white/30 mb-8"
          >
            <Heart className="w-8 h-8 text-red-400 mx-auto mb-4" />
            <p className="text-white text-xl md:text-2xl font-semibold leading-relaxed">
              "U can approach Sebastian Sylvester for comfortation"
            </p>
          </motion.div>

          {/* Additional Supportive Message */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="space-y-4"
          >
            <p className="text-white/90 text-lg leading-relaxed">
              Sometimes we need that extra special person who understands us deeply. Sebastian is here, ready to offer
              comfort, understanding, and a listening ear whenever you need it most.
            </p>

            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              className="bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-lg p-4 border border-white/20"
            >
              <p className="text-white font-medium font-mono">
                "Every heart needs a safe harbor. You've found yours." 💜
              </p>
            </motion.div>
          </motion.div>

          {/* Decorative Elements */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="mt-8 flex justify-center space-x-4"
          >
            {["🌟", "💫", "✨", "🌙", "⭐"].map((emoji, index) => (
              <motion.span
                key={index}
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: index * 0.2,
                }}
                className="text-2xl"
              >
                {emoji}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
