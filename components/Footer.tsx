"use client"

import { Github, Twitter, Linkedin, Mail } from "lucide-react"
import { motion } from "framer-motion"

type FooterLink = {
  label: string
  href: string
}

type FooterSection = {
  title: string
  links: FooterLink[]
}

type FooterProps = {
  companyName?: string
  tagline?: string
  sections?: FooterSection[]
  socialLinks?: {
    twitter?: string
    linkedin?: string
    github?: string
    email?: string
  }
  copyrightText?: string
}

const defaultSections: FooterSection[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Integrations", href: "#integrations" },
      { label: "Frameworks", href: "#frameworks" },
      { label: "Threat Feed", href: "#threat-feed" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#about" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" },
    ],
  },
]

export const Footer = ({
  companyName = "Risknox Accord",
  tagline = "Bridging Cyber Resilience with AI.",
  sections = defaultSections,
  socialLinks = {
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    email: "hello@risknox.ai",
  },
  copyrightText,
}: FooterProps) => {
  const currentYear = new Date().getFullYear()
  const copyright =
    copyrightText || `© ${currentYear} ${companyName}. All rights reserved.`

  return (
    <footer className="w-full bg-[#0f0f11] text-gray-300 border-t border-[#1f1f22]">
      <div className="max-w-[1200px] mx-auto px-8 py-20">

        {/* Main Grid */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 mb-16">

          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="col-span-2"
          >
            <img
              src="/images/design-mode/logo/Accord Logo_Light Background.png"
              alt="Risknox Accord"
              className="h-10 w-auto object-contain mb-4"
            />

            <p className="text-sm text-gray-400 max-w-xs">
              {tagline}
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4 mt-6">
              {[ 
                { icon: <Twitter className="w-4 h-4" />, link: socialLinks.twitter },
                { icon: <Linkedin className="w-4 h-4" />, link: socialLinks.linkedin },
                { icon: <Github className="w-4 h-4" />, link: socialLinks.github },
                { icon: <Mail className="w-4 h-4" />, link: socialLinks.email ? `mailto:${socialLinks.email}` : undefined },
              ].map((item, i) =>
                item.link ? (
                  <a
                    key={i}
                    href={item.link}
                    className="w-10 h-10 flex items-center justify-center
                               rounded-full bg-[#161619] border border-[#232326]
                               text-gray-400
                               hover:text-orange-400
                               hover:border-orange-400
                               hover:shadow-[0_0_18px_rgba(251,146,60,0.4)]
                               transition-all duration-300"
                  >
                    {item.icon}
                  </a>
                ) : null
              )}
            </div>
          </motion.div>

          {/* Link Sections */}
          {sections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="col-span-1"
            >
              <h4 className="text-sm font-semibold text-gray-200 mb-5 uppercase tracking-wider">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-orange-400 transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="pt-8 border-t border-[#1f1f22]"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
            <p>{copyright}</p>

            <div className="flex items-center gap-6">
              <a href="#status" className="hover:text-orange-400 transition">
                Status
              </a>
              <a href="#sitemap" className="hover:text-orange-400 transition">
                Sitemap
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </footer>
  )
}