"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { LiquidCtaButton } from "@/components/buttons/liquid-cta-button"
import { Sparkles, ArrowRight } from "lucide-react"
import { ComplianceDashboard } from "@/components/ComplianceDashboard"

export function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-32 pb-24 relative bg-[#111111] overflow-hidden text-white">

      {/* ========== Animated Background ========== */}

      {/* Glow Blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-[900px] h-[900px] bg-[#FF6A00]/20 rounded-full blur-[150px] animate-pulse top-[-300px] left-[-300px]" />

        <div className="absolute w-[700px] h-[700px] bg-[#E9E88F]/10 rounded-full blur-[140px] animate-[spin_40s_linear_infinite] bottom-[-250px] right-[-250px]" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,106,0,0.15),transparent_50%)]" />
      </div>

      {/* Subtle Cyber Grid */}
      <div className="absolute inset-0 opacity-10 
        bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),
        linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] 
        bg-[size:60px_60px]" />

      {/* ========== Content ========== */}

      <div className="relative z-10 text-center max-w-6xl mx-auto flex flex-col items-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full 
          bg-[#1A1A1A] border border-[#2A2A2A] mb-10 shadow-lg"
        >
          <Sparkles className="w-4 h-4 text-[#E9E88F]" />
          <span className="text-sm text-[#E9E88F] font-medium tracking-wide">
            The Enterprise AI GRC Command Center
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="font-display text-5xl md:text-8xl font-bold tracking-tight mb-8 leading-[0.95]"
        >
          <span className="block mb-2 text-white">AI Compliance</span>

          <span className="bg-gradient-to-r from-[#FF6A00] via-[#E9E88F] to-[#FF6A00] 
          bg-clip-text text-transparent animate-gradient">
            Without Friction.
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto mb-14 leading-relaxed font-medium"
        >
          Bridge the gap between rapid AI innovation and complex global regulations. 
          Risknox Accord automates governance, risk quantification, and auditability 
          — giving enterprises full AI lifecycle visibility.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          {/* Glowing Button Wrapper */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#FF6A00] to-[#E9E88F] rounded-full blur-md opacity-40 group-hover:opacity-80 transition duration-500"></div>

            <LiquidCtaButton className="relative bg-[#FF6A00] hover:bg-[#ff7b1a] text-black font-semibold px-8 py-4 rounded-full">
              Get Started
            </LiquidCtaButton>
          </div>

          <Link
            href="#demo"
            className="group flex items-center gap-2 px-6 py-3 text-sm font-semibold text-zinc-400 hover:text-white transition-colors"
          >
            <span>Book a Demo</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </motion.div>

        {/* Dashboard Component */}
        <div className="mt-20 w-full">
          <ComplianceDashboard />
        </div>

        {/* Standards Section */}
        <div className="mt-28 flex flex-col items-center justify-center gap-6 opacity-60">
          <p className="text-[11px] text-zinc-500 font-bold uppercase tracking-[0.2em]">
            Natively mapped to global standards
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm font-semibold text-zinc-300">
            <span>EU AI Act</span>
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
            <span>NIST AI RMF</span>
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
            <span>ISO 42001</span>
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
            <span>SAIF</span>
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
            <span>MS Responsible AI</span>
          </div>
        </div>
      </div>
    </section>
  )
}