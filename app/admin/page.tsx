"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    opportunities: 0,
    events: 0,
    applications: 0,
    members: 0,
  })
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const fetchStats = async () => {
      const supabase = createClient()

      const [oppCount, eventCount, appCount, memberCount] = await Promise.all([
        supabase.from("opportunities").select("*", { count: "exact", head: true }),
        supabase.from("events").select("*", { count: "exact", head: true }),
        supabase.from("applications").select("*", { count: "exact", head: true }),
        supabase.from("profiles").select("*", { count: "exact", head: true }),
      ])

      setStats({
        opportunities: oppCount.count || 0,
        events: eventCount.count || 0,
        applications: appCount.count || 0,
        members: memberCount.count || 0,
      })
      setIsLoading(false)
    }

    fetchStats()
  }, [])

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-coffee-brown">KIAAA Admin</h1>
          <Button onClick={handleLogout} variant="outline">
            Logout
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {[
            { label: "Opportunities", value: stats.opportunities },
            { label: "Events", value: stats.events },
            { label: "Applications", value: stats.applications },
            { label: "Members", value: stats.members },
          ].map((stat, index) => (
            <div key={index} className="border border-border rounded-lg p-6 bg-card">
              <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-coffee-brown">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Management Sections */}
        <div className="grid md:grid-cols-2 gap-6">
          <Link href="/admin/opportunities">
            <div className="border border-border rounded-lg p-8 hover:shadow-lg transition cursor-pointer">
              <h2 className="text-2xl font-bold mb-2">Manage Opportunities</h2>
              <p className="text-muted-foreground mb-4">Create, edit, and manage internship opportunities</p>
              <Button>Go to Opportunities</Button>
            </div>
          </Link>

          <Link href="/admin/events">
            <div className="border border-border rounded-lg p-8 hover:shadow-lg transition cursor-pointer">
              <h2 className="text-2xl font-bold mb-2">Manage Events</h2>
              <p className="text-muted-foreground mb-4">Create and manage mentorship and networking events</p>
              <Button>Go to Events</Button>
            </div>
          </Link>

          <Link href="/admin/news">
            <div className="border border-border rounded-lg p-8 hover:shadow-lg transition cursor-pointer">
              <h2 className="text-2xl font-bold mb-2">Manage News</h2>
              <p className="text-muted-foreground mb-4">Create and publish blog posts and announcements</p>
              <Button>Go to News</Button>
            </div>
          </Link>

          <Link href="/admin/applications">
            <div className="border border-border rounded-lg p-8 hover:shadow-lg transition cursor-pointer">
              <h2 className="text-2xl font-bold mb-2">Review Applications</h2>
              <p className="text-muted-foreground mb-4">Review and manage user applications</p>
              <Button>Go to Applications</Button>
            </div>
          </Link>
        </div>
      </main>
    </div>
  )
}
