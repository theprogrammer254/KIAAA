import Link from "next/link"
import * as React from "react"
import { Button } from "@/components/ui/button"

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
  bgClass = "bg-gradient-to-br from-blue-50 via-purple-50 to-orange-50",
  center = false,
}: HeroProps) {
  return (
    <section className={`${bgClass} relative overflow-hidden py-12 sm:py-16 md:py-20`}>
      <div className="absolute inset-0 bg-grid-slate-200/50 bg-[size:40px_40px]" />
      <div className="absolute top-0 right-0 w-48 h-48 sm:w-64 sm:h-64 md:w-96 md:h-96 bg-blue-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-48 h-48 sm:w-64 sm:h-64 md:w-96 md:h-96 bg-purple-200/30 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid ${center ? "justify-items-center text-center" : ""}`}>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-gray-900">{title}</h1>
          {subtitle && (
            <p className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl">
              {subtitle}
            </p>
          )}

          {ctaText && ctaHref && (
            <div className={`mt-6 sm:mt-8 ${center ? "flex justify-center" : ""}`}>
              <Link href={ctaHref} className="no-underline">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg">
                  {ctaText}
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
