"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus } from "lucide-react"

type FAQItem = {
  question: string
  answer: string
}

type FAQSectionProps = {
  title?: string
  faqs?: FAQItem[]
}

const defaultFAQs: FAQItem[] = [
  {
    question: "What is Risknox Accord?",
    answer:
      "Risknox Accord is The Enterprise AI GRC Command Center. We bridge the gap between rapid AI innovation and complex global regulations by automating governance, risk quantification, and auditability.",
  },
  {
    question: "Which global standards does Risknox Accord support?",
    answer:
      "Accord is natively mapped to global standards including the EU AI Act, NIST AI RMF, ISO 42001, SAIF, and Microsoft Responsible AI.",
  },
  {
    question: "How does Accord quantify AI risk?",
    answer:
      "We move beyond subjective guesswork with data-backed severity scores. Our engine runs a deep gap analysis, outputting a precise numerical AIVSS Score for every vulnerability with a real-time Risk Exposure Score.",
  },
]

export const FAQSection = ({
  title = "Frequently asked questions",
  faqs = defaultFAQs,
}: FAQSectionProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="relative w-full py-32 px-8 bg-[#111111] text-white overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[700px] h-[700px] bg-[#FF6A00]/10 blur-[160px] rounded-full top-[-200px] left-[-200px] animate-pulse" />
        <div className="absolute w-[600px] h-[600px] bg-[#E9E88F]/10 blur-[140px] rounded-full bottom-[-200px] right-[-200px] animate-[spin_60s_linear_infinite]" />
      </div>

      {/* Subtle Grid */}
      <div className="absolute inset-0 opacity-5 
        bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),
        linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] 
        bg-[size:70px_70px]" />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16">

          {/* Left Column - Title */}
          <div className="lg:col-span-4">
            <h2 className="text-[40px] md:text-[48px] leading-tight font-semibold tracking-tight sticky top-24">
              <span className="block text-white mb-2">
                Frequently Asked
              </span>
              <span className="bg-gradient-to-r from-[#FF6A00] via-[#E9E88F] to-[#FF6A00] bg-clip-text text-transparent animate-gradient">
                Questions
              </span>
            </h2>
          </div>

          {/* Right Column - FAQ Items */}
          <div className="lg:col-span-8">
            <div className="space-y-4">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index

                return (
                  <div
                    key={index}
                    className={`rounded-2xl border transition-all duration-500 
                    ${isOpen
                        ? "border-[#FF6A00]/40 bg-[#1A1A1A] shadow-[0_0_40px_rgba(255,106,0,0.15)]"
                        : "border-white/10 bg-[#151515] hover:border-[#FF6A00]/30"
                      }`}
                  >
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full flex items-center justify-between px-8 py-6 text-left group"
                      aria-expanded={isOpen}
                    >
                      <span className="text-lg md:text-xl text-white pr-8 font-medium">
                        {faq.question}
                      </span>

                      <motion.div
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex-shrink-0"
                      >
                        <Plus
                          className={`w-6 h-6 transition-colors duration-300 
                          ${isOpen ? "text-[#FF6A00]" : "text-zinc-400 group-hover:text-[#E9E88F]"}`}
                          strokeWidth={1.5}
                        />
                      </motion.div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35 }}
                          className="overflow-hidden"
                        >
                          <div className="px-8 pb-8">
                            <p className="text-lg text-zinc-400 leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}