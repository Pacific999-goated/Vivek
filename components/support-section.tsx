"use client"

import { motion } from "framer-motion"
import { Heart } from "lucide-react"

const friends = [
  {
    name: "V",
    color: "emerald",
    bgColor: "bg-emerald-500",
    borderColor: "border-emerald-700",
    description: "Always ready to listen and share good vibes",
    emoji: "💚",
    message: "V is here for you whenever you need support!",
  },
  {
    name: "Alister",
    color: "blue",
    bgColor: "bg-blue-500",
    borderColor: "border-blue-700",
    description: "Your reliable friend who's got your back",
    emoji: "💎",
    message: "Alister cares about you and wants to help!",
  },
  {
    name: "Judy",
    color: "red",
    bgColor: "bg-red-500",
    borderColor: "border-red-700",
    description: "Brings warmth and understanding to every conversation",
    emoji: "❤️",
    message: "Judy is always ready to offer comfort and support!",
  },
]

export function SupportSection() {
  return (
    <motion.section
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.5, duration: 0.8 }}
      className="max-w-6xl mx-auto"
    >
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white mb-4 font-mono tracking-wider drop-shadow-lg">
          Your Support Squad 🛡️
        </h2>
        <p className="text-white/90 text-lg">
          These amazing people are here for you, ready to help whenever you need it
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {friends.map((friend, index) => (
          <motion.div
            key={friend.name}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              delay: 2 + index * 0.2,
              duration: 0.6,
              type: "spring",
              bounce: 0.4,
            }}
            whileHover={{
              scale: 1.05,
              y: -10,
              transition: { duration: 0.2 },
            }}
            className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border-4 border-white/20 shadow-xl"
          >
            <div className="text-center mb-6">
              <motion.div
                whileHover={{
                  rotate: [0, -10, 10, -10, 0],
                  transition: { duration: 0.5 },
                }}
                className={`w-20 h-20 ${friend.bgColor} rounded-lg mx-auto mb-4 flex items-center justify-center text-4xl border-4 ${friend.borderColor} shadow-lg`}
              >
                {friend.emoji}
              </motion.div>
              <h3 className="text-2xl font-bold text-white font-mono tracking-wider">{friend.name}</h3>
              <p className="text-white/80 text-sm mt-2">{friend.description}</p>
            </div>

            <div className="bg-white/20 rounded-lg p-4 border-2 border-white/30">
              <p className="text-white/90 text-center font-medium">{friend.message}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="text-center mt-12 p-6 bg-white/10 backdrop-blur-sm rounded-xl border-2 border-white/20"
      >
        <Heart className="w-8 h-8 text-red-400 mx-auto mb-3" />
        <p className="text-white/90 text-lg font-medium">
          Remember: Reaching out is a sign of strength, not weakness. Your friends want to help because they care about
          you! 💪
        </p>
        <p className="text-white/70 text-sm mt-3 font-mono">💡 Hint: Try the classic cheat code... ↑↑↓↓←→←→BA</p>
      </motion.div>
    </motion.section>
  )
}
