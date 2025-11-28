"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Briefcase, 
  Calendar, 
  Newspaper, 
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Shield,
  Bell,
  UserCheck,
  BarChart3
} from "lucide-react"

const menuItems = [
  {
    title: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
    description: "Overview & Analytics"
  },
  {
    title: "User Management",
    href: "/admin/users",
    icon: Users,
    description: "Manage Members"
  },
  {
    title: "Applications",
    href: "/admin/applications",
    icon: FileText,
    description: "Review Applications"
  },
  {
    title: "Opportunities",
    href: "/admin/opportunities",
    icon: Briefcase,
    description: "Manage Jobs"
  },
  {
    title: "Events",
    href: "/admin/events",
    icon: Calendar,
    description: "Manage Events"
  },
  {
    title: "News & Blog",
    href: "/admin/news",
    icon: Newspaper,
    description: "Content Management"
  },
  {
    title: "Settings",
    href: "/admin/settings",
    icon: Settings,
    description: "System Config"
  },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
  }

  const isActive = (href: string) => {
    if (href === "/admin") {
      return pathname === "/admin"
    }
    return pathname.startsWith(href)
  }

  return (
    <>
      {/* Mobile Menu Toggle */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-3 bg-slate-800 text-white rounded-xl shadow-lg hover:bg-slate-700 transition-all"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        aria-label="Toggle admin sidebar"
      >
        {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white border-r border-slate-700 shadow-2xl z-40 transition-all duration-300 ease-in-out flex flex-col ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        } ${isCollapsed ? "lg:w-20" : "w-72"}`}
      >
        {/* Logo/Header */}
        <div className="p-6 border-b border-slate-700">
          <Link href="/admin" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-violet-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <Shield className="w-5 h-5 text-white" />
            </div>
            {!isCollapsed && (
              <div>
                <h2 className="font-bold text-white">KIAAA Admin</h2>
                <p className="text-xs text-slate-400">Management Portal</p>
              </div>
            )}
          </Link>
        </div>

        {/* Admin Badge */}
        {!isCollapsed && (
          <div className="p-4 mx-4 mt-4 bg-gradient-to-br from-blue-600/20 to-violet-600/20 rounded-xl border border-blue-500/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
                <UserCheck className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-white text-sm">Administrator</p>
                <p className="text-xs text-slate-400">Full Access</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <p className={`text-xs text-slate-500 uppercase tracking-wider mb-3 ${isCollapsed ? "hidden" : ""}`}>
            Main Menu
          </p>
          {menuItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                  active
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
                onClick={() => setIsMobileOpen(false)}
              >
                <Icon className={`w-5 h-5 flex-shrink-0 ${active ? "text-white" : "group-hover:text-blue-400"}`} />
                {!isCollapsed && (
                  <div>
                    <span className="font-medium">{item.title}</span>
                    {!active && (
                      <p className="text-xs text-slate-500">{item.description}</p>
                    )}
                  </div>
                )}
              </Link>
            )
          })}
        </nav>

        {/* Quick Stats (collapsed view) */}
        {isCollapsed && (
          <div className="p-2 border-t border-slate-700">
            <div className="w-10 h-10 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white font-bold">
              A
            </div>
          </div>
        )}

        {/* Bottom Actions */}
        <div className="p-4 border-t border-slate-700 space-y-2">
          {!isCollapsed && (
            <Link
              href="/"
              className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-medium transition-all"
            >
              <BarChart3 className="w-4 h-4" />
              View Public Site
            </Link>
          )}
          
          <button
            onClick={handleLogout}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-400 hover:bg-red-900/20 transition-all ${isCollapsed ? "justify-center" : ""}`}
          >
            <LogOut className="w-5 h-5" />
            {!isCollapsed && <span className="font-medium">Logout</span>}
          </button>
        </div>

        {/* Collapse Toggle (Desktop) */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 bg-slate-800 border border-slate-600 rounded-full items-center justify-center shadow-md hover:bg-slate-700 transition-colors"
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronLeft className="w-4 h-4 text-slate-400" />
          )}
        </button>
      </aside>
    </>
  )
}
