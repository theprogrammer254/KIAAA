"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { useEffect, useState } from "react"

export function Navbar() {
  const [user, setUser] = useState<any>(null)
  const [userRole, setUserRole] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const checkUser = async () => {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()
      setUser(user)
      
      // Get user role
      if (user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .single()
        
        if (profile) {
          setUserRole(profile.role)
        }
      }
      
      setIsLoading(false)
    }
    checkUser()
  }, [])

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
    setIsMobileMenuOpen(false)
  }

  const navLinks = [
    { href: "/opportunities", label: "Opportunities" },
    { href: "/events", label: "Events" },
    { href: "/news", label: "News" },
    { href: "/about", label: "About" },
  ]

  return (
    <nav className="border-b border-gray-200 bg-white/95 backdrop-blur-md sticky top-0 z-50 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all duration-300 relative overflow-hidden">
              <span className="text-white font-bold text-base sm:text-lg relative z-10">K</span>
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <span className="font-bold text-lg sm:text-xl text-gray-900 hidden sm:inline group-hover:text-blue-600 transition-colors duration-300">
              KIAAA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 lg:px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 hover:bg-blue-50 hover:text-blue-600 hover:scale-105 hover:shadow-md relative overflow-hidden group ${
                  pathname === link.href ? "bg-blue-50 text-blue-600 shadow-md" : "text-gray-600"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="relative z-10">{link.label}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {pathname === link.href && (
                  <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-2 lg:gap-3">
            <ThemeToggle />
            {!isLoading && (
              <>
                {user ? (
                  <>
                    <Link href={userRole === "admin" ? "/admin" : "/dashboard"}>
                      <Button
                        variant="outline"
                        size="sm"
                        className="font-medium border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-blue-300 hover:scale-105 transition-all duration-300 shadow-sm hover:shadow-md"
                      >
                        {userRole === "admin" ? "Admin Panel" : "Dashboard"}
                      </Button>
                    </Link>
                    <Button
                      size="sm"
                      onClick={handleLogout}
                      variant="ghost"
                      className="font-medium text-gray-700 hover:bg-gray-100 hover:scale-105 transition-all duration-300"
                    >
                      Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <Link href="/auth/login">
                      <Button
                        variant="outline"
                        size="sm"
                        className="font-medium border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-blue-300 hover:scale-105 transition-all duration-300 shadow-sm hover:shadow-md"
                      >
                        Login
                      </Button>
                    </Link>
                    <Link href="/auth/sign-up">
                      <Button
                        size="sm"
                        className="font-medium bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl relative overflow-hidden group"
                      >
                        <span className="relative z-10">Sign Up</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </Button>
                    </Link>
                  </>
                )}
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 transition-all duration-300 text-gray-700 hover:scale-110 relative overflow-hidden group ${
              isMobileMenuOpen ? 'bg-blue-50' : ''
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <div className="absolute inset-0 bg-blue-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
            <svg
              className={`w-5 h-5 sm:w-6 sm:h-6 relative z-10 transition-transform duration-300 ${
                isMobileMenuOpen ? 'rotate-90' : ''
              }`}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" className="animate-draw-x" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" className="animate-draw-hamburger" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="py-3 sm:py-4 border-t border-gray-200 bg-white/95 backdrop-blur-md">
            <div className="flex flex-col space-y-1 sm:space-y-2">
              {navLinks.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-3 sm:px-4 py-2.5 sm:py-3 text-sm font-medium rounded-lg transition-all duration-300 hover:bg-blue-50 hover:text-blue-600 hover:translate-x-2 hover:shadow-md ${
                    pathname === link.href ? "bg-blue-50 text-blue-600 shadow-md translate-x-1" : "text-gray-600"
                  }`}
                  style={{
                    animationDelay: `${index * 0.05}s`,
                    animation: isMobileMenuOpen ? `slideInLeft 0.3s ease-out ${index * 0.05}s both` : ''
                  }}
                >
                  {link.label}
                </Link>
              ))}

              {!isLoading && (
                <div className="pt-3 sm:pt-4 border-t border-gray-200 flex flex-col gap-2 mt-2">
                  {user ? (
                    <>
                      <Link href={userRole === "admin" ? "/admin" : "/dashboard"} onClick={() => setIsMobileMenuOpen(false)}>
                        <Button
                          variant="outline"
                          className="w-full font-medium border-gray-300 text-gray-700 hover:bg-gray-50 hover:scale-105 transition-all duration-300"
                          style={{ animation: isMobileMenuOpen ? 'slideInUp 0.3s ease-out 0.2s both' : '' }}
                        >
                          {userRole === "admin" ? "Admin Panel" : "Dashboard"}
                        </Button>
                      </Link>
                      <Button
                        onClick={handleLogout}
                        variant="ghost"
                        className="w-full font-medium text-gray-700 hover:bg-gray-100 hover:scale-105 transition-all duration-300"
                        style={{ animation: isMobileMenuOpen ? 'slideInUp 0.3s ease-out 0.25s both' : '' }}
                      >
                        Logout
                      </Button>
                    </>
                  ) : (
                    <>
                      <Link href="/auth/login" onClick={() => setIsMobileMenuOpen(false)}>
                        <Button
                          variant="outline"
                          className="w-full font-medium border-gray-300 text-gray-700 hover:bg-gray-50 hover:scale-105 transition-all duration-300"
                          style={{ animation: isMobileMenuOpen ? 'slideInUp 0.3s ease-out 0.2s both' : '' }}
                        >
                          Login
                        </Button>
                      </Link>
                      <Link href="/auth/sign-up" onClick={() => setIsMobileMenuOpen(false)}>
                        <Button
                          className="w-full font-medium bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                          style={{ animation: isMobileMenuOpen ? 'slideInUp 0.3s ease-out 0.25s both' : '' }}
                        >
                          Sign Up
                        </Button>
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes draw-x {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes draw-hamburger {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </nav>
  )
}
