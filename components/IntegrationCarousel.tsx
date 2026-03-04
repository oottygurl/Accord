"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { CheckCircle2, Shield, AlertTriangle, Zap } from "lucide-react"

type IntegrationApp = {
  name: string
  logo: string
}

type IntegrationCarouselProps = {
  buttonText?: string
  buttonHref?: string
  title?: string
  subtitle?: string
  topRowApps?: IntegrationApp[]
  bottomRowApps?: IntegrationApp[]
}

const StatCard = ({
  number,
  label,
  delay,
}: {
  number: string
  label: string
  delay: number
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="text-center"
    >
      <div className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent mb-2">
        {number}
      </div>
      <div className="text-zinc-300 text-sm">{label}</div>
    </motion.div>
  )
}

const BenefitCard = ({
  icon: Icon,
  title,
  description,
  delay,
}: {
  icon: React.ComponentType<{ className: string }>
  title: string
  description: string
  delay: number
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-orange-400/50 transition-all duration-300 backdrop-blur-sm"
    >
      <Icon className="w-8 h-8 text-orange-400 mb-4" />
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-zinc-400 text-sm">{description}</p>
    </motion.div>
  )
}

export const IntegrationCarousel = ({
  buttonText = "Explore Features",
  buttonHref = "#",
  title = "Secure the Agentic Architecture.",
  subtitle = "Compliance is your baseline; cyber resilience is your goal. Risknox Accord actively monitors the horizon for next-generation vulnerabilities specifically targeting LLMs and autonomous agents.",
  topRowApps = [],
  bottomRowApps = [],
}: IntegrationCarouselProps) => {
  const topRowRef = useRef<HTMLDivElement>(null)
  const bottomRowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let topAnimationId: number
    let bottomAnimationId: number
    let topPosition = 0
    let bottomPosition = 0

    const animateTopRow = () => {
      if (topRowRef.current) {
        topPosition -= 0.4
        if (Math.abs(topPosition) >= topRowRef.current.scrollWidth / 2) {
          topPosition = 0
        }
        topRowRef.current.style.transform = `translateX(${topPosition}px)`
      }
      topAnimationId = requestAnimationFrame(animateTopRow)
    }

    const animateBottomRow = () => {
      if (bottomRowRef.current) {
        bottomPosition -= 0.6
        if (Math.abs(bottomPosition) >= bottomRowRef.current.scrollWidth / 2) {
          bottomPosition = 0
        }
        bottomRowRef.current.style.transform = `translateX(${bottomPosition}px)`
      }
      bottomAnimationId = requestAnimationFrame(animateBottomRow)
    }

    topAnimationId = requestAnimationFrame(animateTopRow)
    bottomAnimationId = requestAnimationFrame(animateBottomRow)

    return () => {
      cancelAnimationFrame(topAnimationId)
      cancelAnimationFrame(bottomAnimationId)
    }
  }, [])

  return (
    <div className="relative w-full pt-20 pb-16 bg-gradient-to-br from-black via-zinc-900 to-black text-white overflow-hidden">

      {/* 🔥 Amber radial glow background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,140,0,0.15),transparent_65%)] pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10 text-center mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-light tracking-tight mb-6"
        >
          <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
            {title}
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-zinc-400 leading-relaxed"
        >
          {subtitle}
        </motion.p>

        <motion.a
          href={buttonHref}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="inline-block mt-8 px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-yellow-400 transition-all duration-300 shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50"
        >
          {buttonText}
        </motion.a>
      </div>

      {/* Carousel Section */}
      <div className="relative h-[300px] overflow-hidden">

        {/* Top Row */}
        <div
          ref={topRowRef}
          className="flex gap-8 absolute top-8 whitespace-nowrap will-change-transform"
        >
          {[...topRowApps, ...topRowApps].map((app, index) => (
            <div
              key={`top-${index}`}
              className="flex items-center justify-center w-28 h-28 rounded-2xl flex-shrink-0 
              bg-white/5 backdrop-blur-md border border-white/10
              hover:border-orange-400/50 
              transition-all duration-300
              hover:shadow-[0_0_25px_rgba(255,140,0,0.5)]"
            >
              <img
                src={app.logo || "/placeholder.svg"}
                alt={app.name}
                className="w-10 h-10 object-contain opacity-80 hover:opacity-100 transition"
              />
            </div>
          ))}
        </div>

        {/* Bottom Row */}
        <div
          ref={bottomRowRef}
          className="flex gap-8 absolute top-[170px] whitespace-nowrap will-change-transform"
        >
          {[...bottomRowApps, ...bottomRowApps].map((app, index) => (
            <div
              key={`bottom-${index}`}
              className="flex items-center justify-center w-28 h-28 rounded-2xl flex-shrink-0 
              bg-white/5 backdrop-blur-md border border-white/10
              hover:border-amber-400/50 
              transition-all duration-300
              hover:shadow-[0_0_25px_rgba(255,180,0,0.5)]"
            >
              <img
                src={app.logo || "/placeholder.svg"}
                alt={app.name}
                className="w-10 h-10 object-contain opacity-80 hover:opacity-100 transition"
              />
            </div>
          ))}
        </div>

        {/* Edge fade masks */}
        <div className="absolute top-0 right-0 bottom-0 w-48 bg-gradient-to-l from-black via-black/70 to-transparent pointer-events-none" />
        <div className="absolute top-0 left-0 bottom-0 w-48 bg-gradient-to-r from-black via-black/70 to-transparent pointer-events-none" />
      </div>

      {/* Statistics Section */}
      <div className="relative z-10 mt-16 mb-16">
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center text-2xl font-semibold text-white mb-16"
        >
          Built for Next-Generation Threats
        </motion.h3>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-6">
          <StatCard number="99.8%" label="Detection Accuracy" delay={0} />
          <StatCard number="<5 min" label="Threat Response Time" delay={0.1} />
          <StatCard number="1000+" label="Supported Standards" delay={0.2} />
          <StatCard number="24/7" label="Active Monitoring" delay={0.3} />
        </div>
      </div>

      {/* Benefits Section */}
      <div className="relative z-10 mb-24">
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center text-2xl font-semibold text-white mb-16"
        >
          Key Benefits
        </motion.h3>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 px-6">
          <BenefitCard
            icon={Shield}
            title="Complete Protection"
            description="Multi-layer defense against AI-specific vulnerabilities and traditional threats."
            delay={0}
          />
          <BenefitCard
            icon={Zap}
            title="Real-Time Detection"
            description="Instantly identify and respond to emerging threats before they escalate."
            delay={0.1}
          />
          <BenefitCard
            icon={AlertTriangle}
            title="Proactive Monitoring"
            description="Continuous scanning of your infrastructure and agent behaviors."
            delay={0.2}
          />
          <BenefitCard
            icon={CheckCircle2}
            title="Verified Compliance"
            description="Stay audit-ready with automated evidence collection and reporting."
            delay={0.3}
          />
        </div>
      </div>

      {/* Use Cases Section */}
      <div className="relative z-10 mb-24">
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center text-2xl font-semibold text-white mb-16"
        >
          Use Cases
        </motion.h3>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-6">
          {[
            {
              title: "Autonomous Agent Security",
              description: "Monitor agent actions, validate outputs, and prevent unauthorized behaviors.",
            },
            {
              title: "LLM Application Protection",
              description: "Guard against prompt injection, jailbreaks, and data leakage in production.",
            },
            {
              title: "Enterprise Compliance",
              description: "Maintain regulatory compliance while scaling AI deployments securely.",
            },
          ].map((useCase, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
              className="p-6 rounded-2xl bg-gradient-to-br from-orange-500/10 to-amber-500/10 border border-orange-400/30 hover:border-orange-400/60 transition-all duration-300 backdrop-blur-sm"
            >
              <h4 className="text-lg font-semibold text-white mb-3">{useCase.title}</h4>
              <p className="text-zinc-300 text-sm">{useCase.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 text-center mb-16 px-6"
      >
        <h3 className="text-2xl font-semibold text-white mb-4">
          Ready to Secure Your AI Infrastructure?
        </h3>
        <p className="text-zinc-400 mb-8 max-w-2xl mx-auto">
          Get started with Risknox Accord today and safeguard your autonomous agents and LLM applications.
        </p>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-yellow-400 transition-all duration-300 shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 text-black font-medium">
            Start Free Trial
          </button>
          <button className="px-6 py-3 rounded-xl border border-orange-400/50 hover:border-orange-400 text-orange-400 hover:bg-orange-400/10 transition-all duration-300 font-medium">
            Schedule Demo
          </button>
        </motion.div>
      </motion.div>
    </div>
  )
}