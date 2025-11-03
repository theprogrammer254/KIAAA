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
  bgClass = "bg-gradient-to-r from-coffee-brown to-dark-indigo",
  center = false,
}: HeroProps) {
  return (
    <section className={`${bgClass} text-white py-12 md:py-20`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid ${center ? "justify-items-center text-center" : ""}`}>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">{title}</h1>
          {subtitle && (
            <p className="mt-4 text-lg text-white/90 max-w-3xl">
              {subtitle}
            </p>
          )}

          {ctaText && ctaHref && (
            <div className={`mt-8 ${center ? "flex justify-center" : ""}`}>
              <Link href={ctaHref} className="no-underline">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90">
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
