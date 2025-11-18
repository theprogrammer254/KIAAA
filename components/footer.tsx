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
    <footer id="footer" className="bg-gradient-to-br from-gray-50 to-white border-t border-gray-200 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-slate-100/50 bg-[size:60px_60px]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50/50 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50/50 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-10 mb-8 sm:mb-12 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="space-y-3 sm:space-y-4 col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 group">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300 relative overflow-hidden">
                <span className="text-white font-bold text-base sm:text-lg relative z-10">K</span>
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <span className="font-bold text-lg sm:text-xl text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                KIAAA
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Kenya Internship and Attachment Association - Connecting talent with opportunity across Kenya.
            </p>
          </div>

          <div className={`transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base text-gray-900">Quick Links</h4>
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
                    className="text-gray-600 hover:text-blue-600 transition-all duration-300 flex items-center gap-2 group hover:translate-x-1"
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
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base text-gray-900">Resources</h4>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
              {[
                { href: "/dashboard", label: "Dashboard" },
                { href: "/help-center", label: "Help Center" },
                { href: "/career-guide", label: "Career Guide" },
                { href: "/blog", label: "Blog" }
              ].map((link, index) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-blue-600 transition-all duration-300 flex items-center gap-2 group hover:translate-x-1"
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
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base text-gray-900">Legal</h4>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
              {[
                { href: "/privacy-policy", label: "Privacy Policy" },
                { href: "/terms-of-service", label: "Terms of Service" },
                { href: "/cookie-policy", label: "Cookie Policy" }
              ].map((link, index) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-blue-600 transition-all duration-300 flex items-center gap-2 group hover:translate-x-1"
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
                  className="text-gray-600 hover:text-blue-600 transition-all duration-300 flex items-center gap-2 group hover:translate-x-1"
                >
                  <span className="transition-transform duration-300 group-hover:rotate-12">→</span>
                  <span className="group-hover:underline">Constitution</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={`border-t border-gray-200 pt-6 sm:pt-8 transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs sm:text-sm text-gray-600 text-center md:text-left">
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
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-100 hover:bg-gradient-to-br hover:from-blue-600 hover:to-purple-600 hover:text-white transition-all duration-300 flex items-center justify-center text-gray-600 hover:scale-110 hover:shadow-lg group relative overflow-hidden"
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
