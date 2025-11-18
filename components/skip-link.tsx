"use client"

import { useEffect, useState } from "react"

export function SkipLink() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        setIsVisible(true)
      }
    }

    const handleClick = () => {
      setIsVisible(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('click', handleClick)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('click', handleClick)
    }
  }, [])

  return (
    <a
      href="#main-content"
      className={`fixed top-4 left-4 z-50 bg-primary text-primary-foreground px-4 py-2 rounded-md shadow-lg transition-all duration-200 transform ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      } focus:translate-y-0 focus:opacity-100`}
      onFocus={() => setIsVisible(true)}
    >
      Skip to main content
    </a>
  )
}