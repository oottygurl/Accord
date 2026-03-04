"use client"

import type React from "react"
import { useRef } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { Shield, Zap, Search, LayoutGrid, Lock, ArrowRight } from "lucide-react"

const features = [
  {
    title: "Map Instantly",
    description:
      "Navigate the global compliance maze effortlessly. Determine your exact path in seconds with our global library of standards.",
    icon: <Zap className="w-6 h-6 text-[#FF6A00]" />,
    className: "md:col-span-2 md:row-span-2",
    highlights: ["EU AI Act", "NIST AI RMF", "ISO 42001"],
  },
  {
    title: "Quantify Risk",
    description:
      "Move beyond guesswork with AIVSS numerical scoring and real-time risk gauges.",
    icon: <Shield className="w-6 h-6 text-[#E9E88F]" />,
  },
  {
    title: "Discover Evidence",
    description:
      "RAG Engine scans internal repositories for exact compliance evidence automatically.",
    icon: <Search className="w-6 h-6 text-[#FF6A00]" />,
  },
  {
    title: "Remediate Faster",
    description:
      "Turn static audit findings into active engineering workflows with Kanban management.",
    icon: <LayoutGrid className="w-6 h-6 text-[#E9E88F]" />,
    className: "md:col-span-2",
  },
  {
    title: "Secure the Agentic Architecture",
    description:
      "Actively monitor for next-gen vulnerabilities specifically targeting LLMs and autonomous agents.",
    icon: <Lock className="w-6 h-6 text-[#FF6A00]" />,
  },
]

const FeatureCard = ({
  feature,
  index,
}: {
  feature: typeof features[0]
  index: number
}) => {
  const cardRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { stiffness: 150, damping: 20 }
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), springConfig)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const xPct = (e.clientX - rect.left) / rect.width - 0.5
    const yPct = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(xPct)
    mouseY.set(yPct)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative rounded-[32px] p-8 border border-white/10 bg-[#1A1A1A] 
      flex flex-col justify-between overflow-hidden group transition-all duration-700
      hover:border-[#FF6A00]/50 hover:shadow-[0_0_60px_rgba(255,106,0,0.15)] 
      ${feature.className}`}
    >
      {/* Hover Glow Background */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{
          background: useTransform(
            [mouseX, mouseY],
            ([x, y]) =>
              `radial-gradient(600px circle at ${
                ((x as number) + 0.5) * 100
              }% ${((y as number) + 0.5) * 100}%, rgba(255,106,0,0.15), transparent 40%)`
          ),
        }}
      />

      <div className="relative z-10" style={{ transform: "translateZ(40px)" }}>
        <div className="mb-6 inline-flex items-center justify-center rounded-2xl bg-[#111111] border border-white/10 p-3 group-hover:scale-110 transition-all duration-500">
          {feature.icon}
        </div>

        <h3 className="text-2xl font-semibold text-white mb-4 tracking-tight">
          {feature.title}
        </h3>

        <p className="text-[17px] leading-snug text-zinc-400">
          {feature.description}
        </p>

        {feature.highlights && (
          <div className="mt-6 flex flex-wrap gap-2">
            {feature.highlights.map((h, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-[#111111] rounded-full text-[13px] font-medium border border-white/10 text-[#E9E88F]"
              >
                {h}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Learn More Button */}
      <div className="relative z-10 pt-6">
        <button
          className="group flex items-center gap-2 text-sm font-semibold text-[#FF6A00] 
          hover:text-[#E9E88F] transition-all duration-300"
        >
          Learn more
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
        </button>
      </div>
    </motion.div>
  )
}

export const FeaturesSection = () => {
  return (
    <section
      id="features"
      className="relative py-32 bg-[#111111] text-white overflow-hidden"
    >
      {/* Animated Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[800px] h-[800px] bg-[#FF6A00]/10 blur-[160px] rounded-full top-[-200px] left-[-200px] animate-pulse" />
        <div className="absolute w-[600px] h-[600px] bg-[#E9E88F]/10 blur-[140px] rounded-full bottom-[-200px] right-[-200px] animate-[spin_50s_linear_infinite]" />
      </div>

      {/* Subtle Grid */}
      <div className="absolute inset-0 opacity-5 
      bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),
      linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] 
      bg-[size:70px_70px]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-24">
          <h2 className="text-[44px] md:text-[64px] leading-[1.05] font-semibold tracking-tight mb-8">
            Built for the Speed of <br className="hidden md:block" />
            <span className="bg-gradient-to-r from-[#FF6A00] via-[#E9E88F] to-[#FF6A00] bg-clip-text text-transparent animate-gradient">
              AI Innovation.
            </span>
          </h2>

          <p className="text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            Navigate the global compliance maze effortlessly and turn static
            audit findings into active engineering workflows.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-3 gap-8 auto-rows-[280px]">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}