"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { VoxelBanner } from "@/components/voxel-banner"
import { SupportSection } from "@/components/support-section"
import { LoadingCube } from "@/components/loading-cube"
import { useKonamiCode } from "@/hooks/use-konami-code"

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()
  const konamiActivated = useKonamiCode()

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (konamiActivated) {
      router.push("/secret")
    }
  }, [konamiActivated, router])

  if (isLoading) {
    return <LoadingCube />
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-400 via-sky-300 to-green-400 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-16 h-16 bg-white/20 rounded-sm"
          animate={{
            x: [0, 100, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-32 right-20 w-12 h-12 bg-white/15 rounded-sm"
          animate={{
            x: [0, -80, 0],
            y: [0, -15, 0],
          }}
          transition={{
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>

      <main className="relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="container mx-auto px-4 py-8"
        >
          <VoxelBanner />

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 font-mono tracking-wider drop-shadow-lg">
              Hey Vivek! 🌟
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Sometimes the world feels a bit overwhelming, and that's totally okay. You've got amazing friends who care
              about you and want to help. Don't hesitate to reach out - you're never alone in this adventure!
            </p>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
              <div className="bg-green-600 hover:bg-green-500 text-white font-bold py-4 px-8 rounded-lg shadow-lg border-4 border-green-800 font-mono text-lg transition-colors cursor-pointer">
                🤝 Your Support Squad is Below! 🤝
              </div>
            </motion.div>
          </motion.div>

          <SupportSection />
        </motion.div>
      </main>
    </div>
  )
}
