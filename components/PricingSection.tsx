"use client"

import * as React from "react"
import { CheckIcon } from "@radix-ui/react-icons"
import { cn } from "@/lib/utils"

type PlanLevel = "starter" | "pro" | "enterprise"

interface PricingFeature {
  name: string
  included: PlanLevel | "all"
}

interface PricingPlan {
  name: string
  level: PlanLevel
  price: {
    monthly: number
    yearly: number
  }
  popular?: boolean
}

const features: PricingFeature[] = [
  { name: "Real-time conversation analysis", included: "starter" },
  { name: "Up to 10,000 messages/month", included: "starter" },
  { name: "Basic sentiment detection", included: "starter" },
  { name: "Email support", included: "starter" },
  { name: "Advanced emotional intelligence", included: "pro" },
  { name: "Up to 100,000 messages/month", included: "pro" },
  { name: "Multi-language support (50+ languages)", included: "pro" },
  { name: "Priority support", included: "pro" },
  { name: "Custom AI model training", included: "enterprise" },
  { name: "Unlimited messages", included: "enterprise" },
  { name: "Dedicated account manager", included: "enterprise" },
  { name: "24/7 phone support", included: "enterprise" },
  { name: "API access", included: "all" },
  { name: "Team collaboration tools", included: "all" },
]

const plans: PricingPlan[] = [
  {
    name: "CISO & Risk Officer",
    price: { monthly: 29, yearly: 290 },
    level: "starter",
  },
  {
    name: "DevSecOps & AI Engineer",
    price: { monthly: 99, yearly: 990 },
    level: "pro",
    popular: true,
  },
  {
    name: "QA & Compliance Tester",
    price: { monthly: 299, yearly: 2990 },
    level: "enterprise",
  },
]

function shouldShowCheck(included: PricingFeature["included"], level: PlanLevel): boolean {
  if (included === "all") return true
  if (included === "enterprise" && level === "enterprise") return true
  if (included === "pro" && (level === "pro" || level === "enterprise")) return true
  if (included === "starter") return true
  return false
}

export function PricingSection() {
  const [isYearly, setIsYearly] = React.useState(false)
  const [selectedPlan, setSelectedPlan] = React.useState<PlanLevel>("pro")

  return (
    <section className="py-24 bg-[#0f0f11] text-gray-200">
      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-light mb-4 bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
            Built for the Modern AI Enterprise.
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Deploy trustworthy AI faster. Replace spreadsheets with automated compliance and risk intelligence.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex items-center gap-2 bg-[#1a1a1d] rounded-full p-1 border border-[#222]">
            <button
              onClick={() => setIsYearly(false)}
              className={cn(
                "px-6 py-2 rounded-full transition-all",
                !isYearly
                  ? "bg-gradient-to-r from-orange-400 to-yellow-400 text-black"
                  : "text-gray-400 hover:text-orange-400",
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={cn(
                "px-6 py-2 rounded-full transition-all",
                isYearly
                  ? "bg-gradient-to-r from-orange-400 to-yellow-400 text-black"
                  : "text-gray-400 hover:text-orange-400",
              )}
            >
              Yearly <span className="ml-2 text-sm text-orange-400">Save 17%</span>
            </button>
          </div>
        </div>

        {/* Plan Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan) => (
            <button
              key={plan.name}
              onClick={() => setSelectedPlan(plan.level)}
              className={cn(
                "relative p-8 rounded-2xl text-left transition-all border",
                selectedPlan === plan.level
                  ? "border-orange-400 shadow-[0_0_25px_rgba(251,146,60,0.25)] bg-[#141417]"
                  : "border-[#222] hover:border-orange-400/50 bg-[#141417]",
              )}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-400 to-yellow-400 text-black px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </span>
              )}

              <h3 className="text-2xl mb-4">{plan.name}</h3>

              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-4xl font-medium">
                  ${isYearly ? plan.price.yearly : plan.price.monthly}
                </span>
                <span className="text-gray-400">
                  /{isYearly ? "year" : "month"}
                </span>
              </div>

              <div
                className={cn(
                  "w-full py-3 rounded-full text-center transition-all",
                  selectedPlan === plan.level
                    ? "bg-gradient-to-r from-orange-400 to-yellow-400 text-black"
                    : "bg-[#1a1a1d] text-gray-300 hover:text-orange-400",
                )}
              >
                {selectedPlan === plan.level ? "Selected" : "Select Plan"}
              </div>
            </button>
          ))}
        </div>

        {/* Features Table */}
        <div className="border border-[#222] rounded-2xl overflow-hidden">
          {features.map((feature, index) => (
            <div
              key={feature.name}
              className={cn(
                "flex justify-between items-center px-8 py-5",
                index % 2 === 0 ? "bg-[#121214]" : "bg-[#161619]",
              )}
            >
              <span>{feature.name}</span>

              <div className="flex gap-16">
                {plans.map((plan) => (
                  <div key={plan.level}>
                    {shouldShowCheck(feature.included, plan.level) ? (
                      <div className="w-6 h-6 rounded-full bg-gradient-to-r from-orange-400 to-yellow-400 flex items-center justify-center">
                        <CheckIcon className="w-4 h-4 text-black" />
                      </div>
                    ) : (
                      <span className="text-gray-500">-</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <button className="px-10 py-4 rounded-full font-medium text-black
                            bg-gradient-to-r from-orange-400 to-yellow-400
                            hover:shadow-[0_0_25px_rgba(251,146,60,0.6)]
                            transition-all duration-300">
            Get started with {plans.find((p) => p.level === selectedPlan)?.name}
          </button>
        </div>

      </div>
    </section>
  )
}