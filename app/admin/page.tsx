"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { createClient } from "@/lib/supabase/client"
import { useEffect, useState } from "react"

interface DashboardStats {
  totalUsers: number
  totalOpportunities: number
  totalApplications: number
  totalEvents: number
  recentApplications: any[]
  recentUsers: any[]
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalOpportunities: 0,
    totalApplications: 0,
    totalEvents: 0,
    recentApplications: [],
    recentUsers: [],
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      const supabase = createClient()

      // Fetch counts
      const [usersResult, oppsResult, appsResult, eventsResult] = await Promise.all([
        supabase.from("profiles").select("*", { count: "exact", head: true }),
        supabase.from("opportunities").select("*", { count: "exact", head: true }),
        supabase.from("applications").select("*", { count: "exact", head: true }),
        supabase.from("events").select("*", { count: "exact", head: true }),
      ])

      // Fetch recent data
      const [recentApps, recentUsers] = await Promise.all([
        supabase
          .from("applications")
          .select("*, opportunities(title), profiles(full_name)")
          .order("created_at", { ascending: false })
          .limit(5),
        supabase
          .from("profiles")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(5),
      ])

      setStats({
        totalUsers: usersResult.count || 0,
        totalOpportunities: oppsResult.count || 0,
        totalApplications: appsResult.count || 0,
        totalEvents: eventsResult.count || 0,
        recentApplications: recentApps.data || [],
        recentUsers: recentUsers.data || [],
      })
      setIsLoading(false)
    }

    fetchStats()
  }, [])

  const statCards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: "👥",
      color: "from-blue-500 to-cyan-500",
      change: "Real-time data",
    },
    {
      title: "Active Opportunities",
      value: stats.totalOpportunities,
      icon: "💼",
      color: "from-purple-500 to-pink-500",
      change: "Real-time data",
    },
    {
      title: "Applications",
      value: stats.totalApplications,
      icon: "📝",
      color: "from-orange-500 to-red-500",
      change: "Real-time data",
    },
    {
      title: "Upcoming Events",
      value: stats.totalEvents,
      icon: "📅",
      color: "from-green-500 to-emerald-500",
      change: "Real-time data",
    },
  ]

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <div className="text-center">
          <div className="inline-block w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Admin Dashboard
          </h1>
          <p className="text-muted-foreground mt-2">
            Welcome back! Here's what's happening with your platform.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-sm text-muted-foreground">
            Last updated: {new Date().toLocaleTimeString()}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <Card
            key={index}
            className="hover:shadow-xl transition-all hover:-translate-y-1 border-2 hover:border-primary/50"
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardDescription className="font-medium">{stat.title}</CardDescription>
                <div
                  className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center text-2xl shadow-lg`}
                >
                  {stat.icon}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold mb-2">{stat.value}</div>
              <p className="text-xs text-green-600 font-medium">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* System Status */}
      <Card className="border-2 bg-gradient-to-r from-green-50 to-blue-50">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <span className="text-2xl">🟢</span>
            System Status
          </CardTitle>
          <CardDescription>Platform health and key indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-3 p-4 bg-white rounded-lg border">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <div>
                <p className="font-semibold text-green-700">Database</p>
                <p className="text-sm text-muted-foreground">Connected & Healthy</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-white rounded-lg border">
              <div className={`w-3 h-3 rounded-full animate-pulse ${
                stats.recentApplications.filter(app => app.status === 'pending').length > 0
                  ? 'bg-yellow-500'
                  : 'bg-green-500'
              }`}></div>
              <div>
                <p className="font-semibold">Applications</p>
                <p className="text-sm text-muted-foreground">
                  {stats.recentApplications.filter(app => app.status === 'pending').length} pending reviews
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-white rounded-lg border">
              <div className={`w-3 h-3 rounded-full animate-pulse ${
                stats.recentUsers.filter((u: any) => u.approval_status === 'pending_approval' && u.payment_status === 'paid').length > 0
                  ? 'bg-blue-500'
                  : 'bg-green-500'
              }`}></div>
              <div>
                <p className="font-semibold text-blue-700">Activity</p>
                <p className="text-sm text-muted-foreground">
                  {stats.recentUsers.filter((u: any) => u.approval_status === 'pending_approval' && u.payment_status === 'paid').length} pending approval
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Two Column Layout */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Applications */}
        <Card className="border-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">Recent Applications</CardTitle>
                <CardDescription>Latest application submissions</CardDescription>
              </div>
              <span className="text-3xl">📝</span>
            </div>
          </CardHeader>
          <CardContent>
            {stats.recentApplications.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <p>No applications yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {stats.recentApplications.map((app: any, index: number) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                      {app.profiles?.full_name?.[0] || "?"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">
                        {app.profiles?.full_name || "Unknown User"}
                      </p>
                      <p className="text-sm text-muted-foreground truncate">
                        Applied for: {app.opportunities?.title || "Unknown Position"}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(app.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium flex-shrink-0">
                      {app.status || "pending"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Users */}
        <Card className="border-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">Recent Users</CardTitle>
                <CardDescription>Newly registered members</CardDescription>
              </div>
              <span className="text-3xl">👥</span>
            </div>
          </CardHeader>
          <CardContent>
            {stats.recentUsers.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <p>No users yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {stats.recentUsers.map((user: any, index: number) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                      {user.full_name?.[0] || user.email?.[0]?.toUpperCase() || "?"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">
                        {user.full_name || "No name"}
                      </p>
                      <p className="text-sm text-muted-foreground truncate">{user.email}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Joined: {new Date(user.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 text-xs rounded-full font-medium flex-shrink-0 ${
                        user.approval_status === "approved"
                          ? "bg-green-100 text-green-700"
                          : user.approval_status === "pending_approval" && user.payment_status === "paid"
                          ? "bg-blue-100 text-blue-700"
                          : user.approval_status === "pending_payment"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {user.approval_status === "approved"
                        ? "✅ Active"
                        : user.approval_status === "pending_approval" && user.payment_status === "paid"
                        ? "⏳ Pending"
                        : user.approval_status === "pending_payment"
                        ? "💳 Unpaid"
                        : "Inactive"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="border-2 bg-gradient-to-br from-blue-50 to-purple-50">
        <CardHeader>
          <CardTitle className="text-2xl">Quick Actions</CardTitle>
          <CardDescription>Common administrative tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <a
              href="/admin/opportunities"
              className="flex flex-col items-center justify-center p-6 bg-white rounded-xl hover:shadow-lg transition-all hover:-translate-y-1 group"
            >
              <span className="text-4xl mb-2 group-hover:scale-110 transition-transform">➕</span>
              <span className="font-semibold text-sm text-center">Add Opportunity</span>
            </a>
            <a
              href="/admin/events"
              className="flex flex-col items-center justify-center p-6 bg-white rounded-xl hover:shadow-lg transition-all hover:-translate-y-1 group"
            >
              <span className="text-4xl mb-2 group-hover:scale-110 transition-transform">📅</span>
              <span className="font-semibold text-sm text-center">Create Event</span>
            </a>
            <a
              href="/admin/news"
              className="flex flex-col items-center justify-center p-6 bg-white rounded-xl hover:shadow-lg transition-all hover:-translate-y-1 group"
            >
              <span className="text-4xl mb-2 group-hover:scale-110 transition-transform">✍️</span>
              <span className="font-semibold text-sm text-center">Write Article</span>
            </a>
            <a
              href="/admin/users"
              className="flex flex-col items-center justify-center p-6 bg-white rounded-xl hover:shadow-lg transition-all hover:-translate-y-1 group"
            >
              <span className="text-4xl mb-2 group-hover:scale-110 transition-transform">👥</span>
              <span className="font-semibold text-sm text-center">Manage Users</span>
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
