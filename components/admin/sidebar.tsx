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
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-primary text-white rounded-lg shadow-lg"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        {isCollapsed ? "☰" : "✕"}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white border-r border-slate-700 shadow-2xl z-40 transition-all duration-300 ${
          isCollapsed ? "-translate-x-full lg:translate-x-0 lg:w-20" : "w-72"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo/Header */}
          <div className="p-6 border-b border-slate-700">
            <Link href="/admin" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <span className="text-white font-bold text-xl">K</span>
              </div>
              {!isCollapsed && (
                <div>
                  <h2 className="font-bold text-lg">KIAAA Admin</h2>
                  <p className="text-xs text-slate-400">Management Portal</p>
                </div>
              )}
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-2">
            {menuItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                    isActive
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg shadow-blue-500/30"
                      : "hover:bg-slate-800 hover:translate-x-1"
                  }`}
                  title={isCollapsed ? item.title : undefined}
                >
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  {!isCollapsed && (
                    <div className="flex-1">
                      <p className="font-semibold">{item.title}</p>
                      <p className="text-xs text-slate-400">{item.description}</p>
                    </div>
                  )}
                  {!isCollapsed && isActive && (
                    <span className="text-sm">→</span>
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Footer Actions */}
          <div className="p-4 border-t border-slate-700 space-y-2">
            <Link href="/">
              <Button
                variant="outline"
                className={`border-slate-600 hover:bg-slate-800 text-white ${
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
              className={`${isCollapsed ? "w-12 h-12 p-0" : "w-full"}`}
              size={isCollapsed ? "icon" : "default"}
            >
              {isCollapsed ? "🚪" : "Logout"}
            </Button>
            {!isCollapsed && (
              <button
                onClick={() => setIsCollapsed(true)}
                className="hidden lg:block w-full text-center text-xs text-slate-400 hover:text-white py-2"
              >
                Collapse Sidebar ←
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {!isCollapsed && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsCollapsed(true)}
        />
      )}
    </>
  )
}
