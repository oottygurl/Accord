import React from "react"
import { FeaturesPage } from "../../components/FeaturesPage"

export const metadata = {
  title: "Features - Accord",
  description: "Explore all of Accord's powerful features in detail.",
}

export default function FeaturePage() {
  return (
    <main className="bg-[#111111] text-white">
      <FeaturesPage />
    </main>
  )
}
