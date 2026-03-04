"use client"

import React, { useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion"
import { Shield, Zap, Search, LayoutGrid, Lock, ArrowRight } from "lucide-react"

// extended list of features for the dedicated page
const pageFeatures = [
  ...[ // reuse the original five from FeaturesSection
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
  ],
  // additional features for the standalone page
  {
    title: "Interactive Pop‑up Cards",
    description:
      "Click any card to open a detailed pop‑up with richer information and examples.",
    icon: <ArrowRight className="w-6 h-6 text-[#E9E88F]" />,
  },
  {
    title: "Fluid Animations",
    description:
      "Every element animates into view, keeping the experience dynamic and engaging.",
    icon: <Zap className="w-6 h-6 text-[#E9E88F]" />,
  },
  {
    title: "Customizable Workflows",
    description:
      "Tailor the platform to your team with drag‑and‑drop automation and templates.",
    icon: <LayoutGrid className="w-6 h-6 text-[#FF6A00]" />,
  },
]

interface FeatureType {
  title: string
  description: string
  icon: React.ReactNode
  className?: string
  highlights?: string[]
}

const FeatureCard = ({
  feature,
  index,
  onClick,
}: {
  feature: FeatureType
  index: number
  onClick?: () => void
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
      onClick={onClick}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        cursor: onClick ? "pointer" : undefined,
      }}
      className={`relative rounded-[32px] p-8 border border-white/10 bg-[#1A1A1A] 
      flex flex-col justify-between overflow-hidden group transition-all duration-700
      hover:border-[#FF6A00]/50 hover:shadow-[0_0_60px_rgba(255,106,0,0.15)] 
      ${feature.className ?? ""}`}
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

export const FeaturesPage = () => {
  const [selected, setSelected] = useState<FeatureType | null>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const router = useRouter()

  const moreItems = [
    {
      title: "Deep Dive Tutorials",
      summary: "Step-by-step guided walkthroughs with live examples.",
      content:
        "Follow interactive tutorials that take you through advanced use cases, complete with code snippets and animations.",
    },
    {
      title: "Community Plugins",
      summary: "Extend Accord with plugins built by our community.",
      content:
        "Browse and install plugins submitted by other users, or contribute your own to enhance functionality.",
    },
    {
      title: "API Playground",
      summary: "Experiment with our API directly in the browser.",
      content:
        "Use the live sandbox to make requests, see responses, and prototype integrations without leaving the page.",
    },
  ]

  return (
    <section className="relative py-32 bg-[#111111] text-white min-h-screen">
      {/* background glows reused from section */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[800px] h-[800px] bg-[#FF6A00]/10 blur-[160px] rounded-full top-[-200px] left-[-200px] animate-pulse" />
        <div className="absolute w-[600px] h-[600px] bg-[#E9E88F]/10 blur-[140px] rounded-full bottom-[-200px] right-[-200px] animate-[spin_50s_linear_infinite]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex justify-start mb-8">
          <button
            onClick={() => router.push("/")}
            className="text-[#FF6A00] hover:text-[#E9E88F] font-medium text-sm flex items-center gap-1"
          >
            ← Home
          </button>
        </div>
        <div className="text-center mb-24">
          <h1 className="text-[44px] md:text-[64px] font-semibold leading-tight tracking-tight">
            Built for Intelligent Defense
          </h1>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            AI-powered security infrastructure engineered to detect, analyze, and neutralize threats in real time — at enterprise scale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-3 gap-8 auto-rows-[280px]">
          {pageFeatures.map((feature, idx) => (
            <FeatureCard
              key={idx}
              feature={feature}
              index={idx}
              onClick={() => setSelected(feature)}
            />
          ))}
        </div>
      </div>

      {/* additional interactive field */}
      <div className="mt-20 max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="text-3xl font-semibold text-white mb-8 text-center">
          Explore More
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {moreItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative rounded-xl p-6 bg-[#1A1A1A] border border-white/20 hover:border-[#FF6A00]/50 transition-all duration-500"
            >
              <h3 className="text-xl font-semibold text-white mb-4">
                {item.title}
              </h3>
              <p className="text-zinc-400 mb-6">
                {item.summary}
              </p>
              <button
                className="px-4 py-2 bg-[#FF6A00] text-black rounded-md font-medium hover:bg-[#E9E88F] transition-colors"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              >
                {openIndex === idx ? "Hide details" : "Learn more"}
              </button>

              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={
                  openIndex === idx
                    ? { height: "auto", opacity: 1 }
                    : { height: 0, opacity: 0 }
                }
                transition={{ duration: 0.3 }}
                className="overflow-hidden mt-4 text-zinc-300"
              >
                {item.content}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal/Pop-up */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-[#1A1A1A] rounded-2xl p-10 max-w-lg w-full relative"
              initial={{ y: 50, scale: 0.9 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 50, scale: 0.9 }}
            >
              <button
                className="absolute top-4 right-4 text-zinc-400 hover:text-white"
                onClick={() => setSelected(null)}
              >
                ×
              </button>
              <h2 className="text-3xl font-bold mb-4">{selected.title}</h2>
              <p className="text-zinc-300 mb-4">{selected.description}</p>
              {selected.highlights && (
                <div className="flex flex-wrap gap-2">
                  {selected.highlights.map((h, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-[#111111] rounded-full text-[13px] font-medium border border-white/10 text-[#E9E88F]"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
