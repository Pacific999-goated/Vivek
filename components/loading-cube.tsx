"use client"

import { motion } from "framer-motion"

export function LoadingCube() {
  return (
    <div className="fixed inset-0 bg-gradient-to-b from-sky-400 via-sky-300 to-green-400 flex items-center justify-center">
      <div className="text-center">
        <motion.div
          animate={{
            rotateX: [0, 360],
            rotateY: [0, 360],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          className="w-16 h-16 mb-8 mx-auto"
          style={{ perspective: "1000px" }}
        >
          <div className="w-full h-full bg-gradient-to-br from-green-500 to-green-700 border-4 border-green-800 rounded-lg shadow-xl" />
        </motion.div>

        <motion.h2
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
          className="text-2xl font-bold text-white font-mono tracking-wider drop-shadow-lg"
        >
          Loading MineVivek...
        </motion.h2>

        <motion.div
          animate={{ width: ["0%", "100%", "0%"] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="h-1 bg-white/50 rounded-full mt-4 mx-auto max-w-xs"
        />
      </div>
    </div>
  )
}
