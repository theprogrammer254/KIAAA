"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"

const menuItems = [
  {
    title: "Dashboard",
    href: "/admin",
    icon: "📊",
    description: "Overview & Analytics"
  },
  {
    title: "Applications",
    href: "/admin/applications",
    icon: "📝",
    description: "Manage Applications"
  },
  {
    title: "Opportunities",
    href: "/admin/opportunities",
    icon: "💼",
    description: "Manage Opportunities"
  },
  {
    title: "Events",
    href: "/admin/events",
    icon: "📅",
    description: "Manage Events"
  },
  {
    title: "News & Blog",
    href: "/admin/news",
    icon: "📰",
    description: "Manage Articles"
  },
  {
    title: "Users",
    href: "/admin/users",
    icon: "👥",
    description: "Manage Users"
  },
  {
    title: "Settings",
    href: "/admin/settings",
    icon: "⚙️",
    description: "System Settings"
  },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [isCollapsed, setIsCollapsed] = useState(false)

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
  }

  return (
    <>
      {/* Mobile Menu Toggle */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-primary text-white rounded-lg shadow-lg hover:scale-110 transition-all duration-300 hover:shadow-xl"
        onClick={() => setIsCollapsed(!isCollapsed)}
        aria-label="Toggle admin sidebar"
      >
        <span className="text-lg transition-transform duration-300">
          {isCollapsed ? "☰" : "✕"}
        </span>
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white border-r border-slate-700 shadow-2xl z-40 transition-all duration-500 ease-in-out ${
          isCollapsed ? "-translate-x-full lg:translate-x-0 lg:w-20" : "w-72"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo/Header */}
          <div className="p-6 border-b border-slate-700">
            <Link href="/admin" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 relative overflow-hidden">
                <span className="text-white font-bold text-xl relative z-10">K</span>
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              {!isCollapsed && (
                <div className="transition-all duration-300">
                  <h2 className="font-bold text-lg group-hover:text-blue-300 transition-colors duration-300">KIAAA Admin</h2>
                  <p className="text-xs text-slate-400">Management Portal</p>
                </div>
              )}
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-2">
            {menuItems.map((item, index) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden ${
                    isActive
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg shadow-blue-500/30 scale-105"
                      : "hover:bg-slate-800 hover:translate-x-2 hover:shadow-lg hover:shadow-slate-900/50"
                  }`}
                  title={isCollapsed ? item.title : undefined}
                  style={{
                    animationDelay: isCollapsed ? '0s' : `${index * 0.1}s`,
                    animation: !isCollapsed ? `slideInLeft 0.5s ease-out ${index * 0.1}s both` : ''
                  }}
                >
                  <span className={`text-2xl flex-shrink-0 transition-transform duration-300 ${
                    isActive ? 'scale-110' : 'group-hover:scale-110 group-hover:rotate-12'
                  }`}>
                    {item.icon}
                  </span>
                  {!isCollapsed && (
                    <div className="flex-1">
                      <p className="font-semibold group-hover:text-blue-300 transition-colors duration-300">{item.title}</p>
                      <p className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors duration-300">{item.description}</p>
                    </div>
                  )}
                  {!isCollapsed && isActive && (
                    <span className="text-sm animate-pulse">→</span>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
                </Link>
              )
            })}
          </nav>

          {/* Footer Actions */}
          <div className="p-4 border-t border-slate-700 space-y-2">
            <Link href="/">
              <Button
                variant="outline"
                className={`border-slate-600 hover:bg-slate-800 text-white transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                  isCollapsed ? "w-12 h-12 p-0" : "w-full"
                }`}
                size={isCollapsed ? "icon" : "default"}
              >
                {isCollapsed ? "🏠" : "← Back to Site"}
              </Button>
            </Link>
            <Button
              onClick={handleLogout}
              variant="destructive"
              className={`transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/30 ${
                isCollapsed ? "w-12 h-12 p-0" : "w-full"
              }`}
              size={isCollapsed ? "icon" : "default"}
            >
              {isCollapsed ? "🚪" : "Logout"}
            </Button>
            {!isCollapsed && (
              <button
                onClick={() => setIsCollapsed(true)}
                className="hidden lg:block w-full text-center text-xs text-slate-400 hover:text-white py-2 transition-colors duration-300 hover:scale-105"
              >
                Collapse Sidebar ←
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      <div
        className={`lg:hidden fixed inset-0 bg-black/50 z-30 transition-opacity duration-300 ${
          isCollapsed ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
        onClick={() => setIsCollapsed(true)}
      />

      <style jsx>{`
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </>
  )
}
