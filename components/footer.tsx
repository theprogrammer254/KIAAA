"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

export function Footer() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const footer = document.getElementById('footer')
    if (footer) observer.observe(footer)

    return () => observer.disconnect()
  }, [])

  return (
    <footer id="footer" className="bg-slate-900 border-t border-slate-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.1),rgba(255,255,255,0))]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-10 mb-8 sm:mb-12 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="space-y-3 sm:space-y-4 col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 group">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300 relative overflow-hidden">
                <span className="text-white font-bold text-base sm:text-lg relative z-10">K</span>
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <span className="font-bold text-lg sm:text-xl text-white group-hover:text-emerald-400 transition-colors duration-300">
                KIAAA
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Kenya Internship and Attachment Association - Connecting talent with opportunity across Kenya.
            </p>
          </div>

          <div className={`transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base text-white">Quick Links</h4>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
              {[
                { href: "/opportunities", label: "Opportunities" },
                { href: "/events", label: "Events" },
                { href: "/news", label: "News" },
                { href: "/about", label: "About Us" }
              ].map((link, index) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-emerald-400 transition-all duration-300 flex items-center gap-2 group hover:translate-x-1"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <span className="transition-transform duration-300 group-hover:rotate-12">→</span>
                    <span className="group-hover:underline">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base text-white">Resources</h4>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
              {[
                { href: "/dashboard", label: "Dashboard" },
                { href: "/help-center", label: "Help Center" },
                { href: "/career-guide", label: "Career Guide" }
              ].map((link, index) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-emerald-400 transition-all duration-300 flex items-center gap-2 group hover:translate-x-1"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <span className="transition-transform duration-300 group-hover:rotate-12">→</span>
                    <span className="group-hover:underline">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={`transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base text-white">Legal</h4>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
              {[
                { href: "/privacy-policy", label: "Privacy Policy" },
                { href: "/terms-of-service", label: "Terms of Service" },
                { href: "/cookie-policy", label: "Cookie Policy" }
              ].map((link, index) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-emerald-400 transition-all duration-300 flex items-center gap-2 group hover:translate-x-1"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <span className="transition-transform duration-300 group-hover:rotate-12">→</span>
                    <span className="group-hover:underline">{link.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="/KIAAA_Constitution_Public_Version.pdf"
                  download
                  className="text-slate-400 hover:text-emerald-400 transition-all duration-300 flex items-center gap-2 group hover:translate-x-1"
                >
                  <span className="transition-transform duration-300 group-hover:rotate-12">→</span>
                  <span className="group-hover:underline">Constitution</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={`border-t border-slate-800 pt-6 sm:pt-8 transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs sm:text-sm text-slate-500 text-center md:text-left">
              &copy; 2025 Kenya Internship and Attachment Association. All rights reserved.
            </p>
            <div className="flex gap-3 sm:gap-4">
              {[
                { href: "#", icon: "𝕏", label: "Twitter" },
                { href: "https://www.linkedin.com/groups/16118037", icon: "in", label: "LinkedIn" },
                { href: "https://www.tiktok.com/@kiaa27636?_r=1&_t=ZM-91LNshdOjjY", icon: "t", label: "TikTok" },
                { href: "https://www.facebook.com/share/14PyQLX1xEF/", icon: "f", label: "Facebook" },
                { href: "https://chat.whatsapp.com/KmWc8eCtBEm7s1pPjKjnz6?mode=wwt", icon: "💬", label: "WhatsApp Community" }
              ].map((social, index) => (
                <a
                  key={social.href}
                  href={social.href}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-800 hover:bg-gradient-to-br hover:from-emerald-500 hover:to-cyan-500 hover:text-white transition-all duration-300 flex items-center justify-center text-slate-400 hover:scale-110 hover:shadow-lg group relative overflow-hidden"
                  aria-label={social.label}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="text-base sm:text-lg relative z-10 group-hover:scale-110 transition-transform duration-300">
                    {social.icon}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
