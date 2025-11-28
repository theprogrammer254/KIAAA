"use client"

import Link from "next/link"
import * as React from "react"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import dynamic from "next/dynamic"

type HeroProps = {
  title: string
  subtitle?: string
  ctaText?: string
  ctaHref?: string
  bgClass?: string
  center?: boolean
}

export default function Hero({
  title,
  subtitle,
  ctaText,
  ctaHref,
  bgClass = "bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900",
  center = false,
}: HeroProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className={`${bgClass} relative overflow-hidden py-16 sm:py-20 md:py-24`}>
      {/* Animated mesh gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.2),rgba(255,255,255,0))]" />

      {/* Floating orbs with enhanced animations */}
      <div className="absolute top-10 right-10 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-emerald-500/10 rounded-full blur-3xl animate-float-slow" />
      <div className="absolute bottom-10 left-10 w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 bg-cyan-500/10 rounded-full blur-3xl animate-float-reverse" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 sm:w-32 sm:h-32 bg-amber-500/10 rounded-full blur-2xl animate-float-fast" />

      {/* Subtle particle effect */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-emerald-400/30 rounded-full animate-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${10 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid ${center ? "justify-items-center text-center" : ""}`}>
          <div className={`space-y-4 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <h1 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-white transition-all duration-1000 ${
              isVisible ? 'animate-slide-in-left' : 'translate-x-[-50px] opacity-0'
            }`}>
              {title.split(' ').map((word, index) => (
                <span
                  key={index}
                  className="inline-block"
                  style={{
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  {word}{' '}
                </span>
              ))}
            </h1>

            {subtitle && (
              <p className={`mt-3 sm:mt-4 text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl transition-all duration-1000 delay-300 ${
                isVisible ? 'animate-fade-in-up' : 'translate-y-[30px] opacity-0'
              }`}>
                {subtitle}
              </p>
            )}

            {ctaText && ctaHref && (
              <div className={`mt-6 sm:mt-8 ${center ? "flex justify-center" : ""} transition-all duration-1000 delay-500 ${
                isVisible ? 'animate-fade-in-up' : 'translate-y-[30px] opacity-0'
              }`}>
                <Link href={ctaHref} className="no-underline group">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group-hover:shadow-emerald-500/50"
                  >
                    <span className="relative z-10">{ctaText}</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md" />
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes float-reverse {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(20px) rotate(-180deg); }
        }
        @keyframes float-fast {
          0%, 100% { transform: translateY(0px) scale(1); }
          33% { transform: translateY(-10px) scale(1.1); }
          66% { transform: translateY(10px) scale(0.9); }
        }
        @keyframes particle {
          0% { transform: translateY(0px) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-in-left {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
        .animate-float-reverse { animation: float-reverse 8s ease-in-out infinite; }
        .animate-float-fast { animation: float-fast 4s ease-in-out infinite; }
        .animate-particle { animation: particle linear infinite; }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
        .animate-slide-in-left { animation: slide-in-left 0.8s ease-out forwards; }
      `}</style>
    </section>
  )
}
