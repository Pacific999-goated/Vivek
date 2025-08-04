"use client"

import { motion } from "framer-motion"

export function VoxelBanner() {
  const letters = "MINEVIVEK".split("")

  return (
    <div className="text-center mb-16">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1, type: "spring", bounce: 0.5 }}
        className="inline-block"
      >
        <h1 className="text-6xl md:text-8xl font-bold mb-4 font-mono tracking-wider">
          {letters.map((letter, index) => (
            <motion.span
              key={index}
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                delay: index * 0.1,
                duration: 0.5,
                type: "spring",
                bounce: 0.6,
              }}
              className="inline-block text-white drop-shadow-lg hover:text-yellow-300 transition-colors cursor-default"
              whileHover={{
                scale: 1.1,
                rotate: [-5, 5, -5, 0],
                transition: { duration: 0.3 },
              }}
            >
              {letter}
            </motion.span>
          ))}
        </h1>
      </motion.div>

      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        transition={{ delay: 1, duration: 1 }}
        className="h-2 bg-gradient-to-r from-green-600 via-blue-500 to-purple-600 rounded-full mx-auto max-w-md"
      />
    </div>
  )
}
