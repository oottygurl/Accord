"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"

const navigationLinks = [
  { name: "Features", href: "/features" },
  { name: "Pricing", href: "#pricing" },
  { name: "Solutions", href: "#solutions" },
  { name: "Resources", href: "#resources" },
]

export const PortfolioNavbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  const router = useRouter()

  const handleLinkClick = (href: string) => {
    closeMobileMenu()
    if (href.startsWith("#")) {
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    } else if (href.startsWith("/")) {
      // navigate to a different page
      router.push(href)
    } else {
      // fallback
      window.location.href = href
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0f0f11]/95 backdrop-blur-md border-b border-[#1f1f22]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <button
            onClick={() => handleLinkClick("#home")}
            className="hover:opacity-80 transition-opacity"
          >
            <img
              src="/images/design-mode/logo/Accord Logo_Light Background.png"
              alt="Risknox Accord"
              className="h-10 w-auto object-contain"
            />
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navigationLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link.href)}
                className="relative text-gray-300 hover:text-orange-400 transition-colors duration-300 text-base"
              >
                {link.name}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-orange-400 to-yellow-400 transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <button
              onClick={() => handleLinkClick("#contact")}
              className="px-6 py-3 rounded-full font-medium text-black
                         bg-gradient-to-r from-orange-400 to-yellow-400
                         hover:shadow-[0_0_18px_rgba(251,146,60,0.6)]
                         transition-all duration-300"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="text-gray-300 hover:text-orange-400 transition-colors"
            >
              {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#0f0f11]/95 backdrop-blur-md border-t border-[#1f1f22]"
          >
            <div className="px-6 py-6 space-y-6">
              {navigationLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleLinkClick(link.href)}
                  className="block w-full text-left text-gray-300 hover:text-orange-400 text-lg transition-colors"
                >
                  {link.name}
                </button>
              ))}

              <button
                onClick={() => handleLinkClick("#contact")}
                className="w-full py-3 rounded-full font-medium text-black
                           bg-gradient-to-r from-orange-400 to-yellow-400
                           hover:shadow-[0_0_18px_rgba(251,146,60,0.6)]
                           transition-all duration-300"
              >
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}