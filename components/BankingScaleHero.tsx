"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

type StatItem = {
  value: string
  description: string
  delay: number
}

type DataPoint = {
  id: number
  left: number
  top: number
  height: number
  direction: "up" | "down"
  delay: number
}

const stats: StatItem[] = [
  { value: "1B+", description: "Messages analyzed\ndaily", delay: 0 },
  { value: "99.9%", description: "Accuracy in tone\ndetection", delay: 0.2 },
  { value: "50+", description: "Languages supported\nworldwide", delay: 0.4 },
  { value: "1000+", description: "Organizations using\nAuralink", delay: 0.6 },
]

const generateDataPoints = (): DataPoint[] => {
  const points: DataPoint[] = []
  const baseLeft = 1
  const spacing = 32

  for (let i = 0; i < 50; i++) {
    const direction = i % 2 === 0 ? "down" : "up"
    const height = Math.floor(Math.random() * 120) + 88
    const top =
      direction === "down"
        ? Math.random() * 150 + 250
        : Math.random() * 100 - 80

    points.push({
      id: i,
      left: baseLeft + i * spacing,
      top,
      height,
      direction,
      delay: i * 0.035,
    })
  }

  return points
}

export const BankingScaleHero = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [dataPoints] = useState<DataPoint[]>(generateDataPoints())

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="w-full overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">
      <div className="mx-auto max-w-7xl px-8 py-28">
        <div className="grid grid-cols-12 gap-10">

          {/* LEFT CONTENT */}
          <div className="col-span-12 md:col-span-6 relative z-10">

            <span className="inline-block text-xs uppercase tracking-widest text-blue-400 mb-8">
              Trusted at scale
            </span>

            <h2 className="text-5xl font-light leading-tight tracking-tight mb-6">
              Analyzing billions of conversations daily{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                for the world’s most sophisticated enterprises.
              </span>
            </h2>

            <p className="text-lg text-slate-400 mb-8 max-w-lg">
              As the intelligence layer for modern communication, we provide
              real-time insights and emotional detection through our advanced
              AI-powered platform.
            </p>

            <button className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 transition-all duration-300 shadow-lg shadow-blue-500/20">
              Learn about our platform
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* RIGHT VISUAL GRAPH */}
          <div className="col-span-12 md:col-span-6 relative">
            <div className="relative w-full h-[420px]">

              {dataPoints.map((point) => (
                <motion.div
                  key={point.id}
                  initial={{ opacity: 0, height: 0 }}
                  animate={
                    isVisible
                      ? { opacity: 1, height: point.height }
                      : {}
                  }
                  transition={{
                    duration: 1.8,
                    delay: point.delay,
                    ease: [0.5, 0, 0.01, 1],
                  }}
                  className="absolute w-1.5 rounded-full"
                  style={{
                    left: `${point.left}px`,
                    top: `${point.top}px`,
                    background:
                      "linear-gradient(to top, #3b82f6, #8b5cf6)",
                    boxShadow: "0 0 12px rgba(99,102,241,0.6)",
                  }}
                />
              ))}

            </div>
          </div>

          {/* STATS */}
          <div className="col-span-12 mt-16">
            <div className="grid grid-cols-12 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="col-span-6 md:col-span-3">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{
                      duration: 1.2,
                      delay: stat.delay,
                    }}
                  >
                    <span className="text-3xl font-semibold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                      {stat.value}
                    </span>
                    <p className="text-sm text-slate-400 whitespace-pre-line mt-2">
                      {stat.description}
                    </p>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}