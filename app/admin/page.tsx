"use client"

import { createClient } from "@/lib/supabase/client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  Users, 
  Briefcase, 
  FileText, 
  Calendar, 
  TrendingUp, 
  TrendingDown,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ArrowRight,
  Plus,
  Eye,
  UserCheck,
  UserX,
  Newspaper,
  Activity,
  DollarSign,
  BarChart3,
  PieChart
} from "lucide-react"

interface DashboardStats {
  totalUsers: number
  pendingApprovals: number
  totalOpportunities: number
  activeOpportunities: number
  totalApplications: number
  pendingApplications: number
  totalEvents: number
  upcomingEvents: number
  totalNews: number
  publishedNews: number
  recentApplications: any[]
  recentUsers: any[]
  pendingUsers: any[]
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    pendingApprovals: 0,
    totalOpportunities: 0,
    activeOpportunities: 0,
    totalApplications: 0,
    pendingApplications: 0,
    totalEvents: 0,
    upcomingEvents: 0,
    totalNews: 0,
    publishedNews: 0,
    recentApplications: [],
    recentUsers: [],
    pendingUsers: [],
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      const supabase = createClient()

      // Fetch all counts in parallel
      const [
        usersResult,
        pendingUsersResult,
        oppsResult,
        activeOppsResult,
        appsResult,
        pendingAppsResult,
        eventsResult,
        upcomingEventsResult,
        newsResult,
        publishedNewsResult
      ] = await Promise.all([
        supabase.from("profiles").select("*", { count: "exact", head: true }),
        supabase.from("profiles").select("*", { count: "exact", head: true }).eq("approval_status", "pending_approval"),
        supabase.from("opportunities").select("*", { count: "exact", head: true }),
        supabase.from("opportunities").select("*", { count: "exact", head: true }).eq("is_active", true),
        supabase.from("applications").select("*", { count: "exact", head: true }),
        supabase.from("applications").select("*", { count: "exact", head: true }).eq("status", "pending"),
        supabase.from("events").select("*", { count: "exact", head: true }),
        supabase.from("events").select("*", { count: "exact", head: true }).eq("is_active", true).gte("start_date", new Date().toISOString()),
        supabase.from("news").select("*", { count: "exact", head: true }),
        supabase.from("news").select("*", { count: "exact", head: true }).eq("published", true),
      ])

      // Fetch recent data
      const [recentApps, recentUsers, pendingUsers] = await Promise.all([
        supabase
          .from("applications")
          .select("*, opportunities(title, company), profiles(full_name, email)")
          .order("created_at", { ascending: false })
          .limit(5),
        supabase
          .from("profiles")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(5),
        supabase
          .from("profiles")
          .select("*")
          .eq("approval_status", "pending_approval")
          .order("created_at", { ascending: false })
          .limit(5),
      ])

      setStats({
        totalUsers: usersResult.count || 0,
        pendingApprovals: pendingUsersResult.count || 0,
        totalOpportunities: oppsResult.count || 0,
        activeOpportunities: activeOppsResult.count || 0,
        totalApplications: appsResult.count || 0,
        pendingApplications: pendingAppsResult.count || 0,
        totalEvents: eventsResult.count || 0,
        upcomingEvents: upcomingEventsResult.count || 0,
        totalNews: newsResult.count || 0,
        publishedNews: publishedNewsResult.count || 0,
        recentApplications: recentApps.data || [],
        recentUsers: recentUsers.data || [],
        pendingUsers: pendingUsers.data || [],
      })
      setIsLoading(false)
    }

    fetchStats()
  }, [])

  const quickApproveMember = async (userId: string) => {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    await supabase
      .from("profiles")
      .update({
        approval_status: "approved",
        approved_at: new Date().toISOString(),
        approved_by: user?.id
      })
      .eq("id", userId)
    
    // Refresh stats
    window.location.reload()
  }

  const quickRejectMember = async (userId: string) => {
    const supabase = createClient()
    
    await supabase
      .from("profiles")
      .update({ approval_status: "rejected" })
      .eq("id", userId)
    
    window.location.reload()
  }

  const mainStats = [
    {
      label: "Total Members",
      value: stats.totalUsers,
      icon: Users,
      color: "blue",
      gradient: "from-blue-500 to-cyan-500",
      href: "/admin/users",
      subtext: `${stats.pendingApprovals} pending approval`
    },
    {
      label: "Active Opportunities",
      value: stats.activeOpportunities,
      icon: Briefcase,
      color: "emerald",
      gradient: "from-emerald-500 to-green-500",
      href: "/admin/opportunities",
      subtext: `${stats.totalOpportunities} total`
    },
    {
      label: "Applications",
      value: stats.totalApplications,
      icon: FileText,
      color: "violet",
      gradient: "from-violet-500 to-purple-500",
      href: "/admin/applications",
      subtext: `${stats.pendingApplications} pending review`
    },
    {
      label: "Upcoming Events",
      value: stats.upcomingEvents,
      icon: Calendar,
      color: "amber",
      gradient: "from-amber-500 to-orange-500",
      href: "/admin/events",
      subtext: `${stats.totalEvents} total events`
    },
  ]

  const applicationStatusColors: Record<string, { bg: string, text: string }> = {
    pending: { bg: "bg-amber-100 dark:bg-amber-900/30", text: "text-amber-700 dark:text-amber-300" },
    reviewed: { bg: "bg-blue-100 dark:bg-blue-900/30", text: "text-blue-700 dark:text-blue-300" },
    accepted: { bg: "bg-green-100 dark:bg-green-900/30", text: "text-green-700 dark:text-green-300" },
    rejected: { bg: "bg-red-100 dark:bg-red-900/30", text: "text-red-700 dark:text-red-300" }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <div className="text-center">
          <div className="inline-block w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-slate-500">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Admin Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/admin/opportunities/new">
            <Button className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700">
              <Plus className="w-4 h-4 mr-2" />
              New Opportunity
            </Button>
          </Link>
          <Link href="/admin/events/new">
            <Button variant="outline" className="border-slate-300 dark:border-slate-600">
              <Plus className="w-4 h-4 mr-2" />
              New Event
            </Button>
          </Link>
        </div>
      </div>

      {/* Pending Approvals Alert */}
      {stats.pendingApprovals > 0 && (
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/30 rounded-2xl p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-amber-800 dark:text-amber-200">
                {stats.pendingApprovals} Member{stats.pendingApprovals !== 1 ? 's' : ''} Awaiting Approval
              </h3>
              <p className="text-sm text-amber-600 dark:text-amber-400">
                Review and approve new member registrations
              </p>
            </div>
            <Link href="/admin/users?filter=pending_approval">
              <Button className="bg-amber-600 hover:bg-amber-700 text-white">
                Review Now
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      )}

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {mainStats.map((stat) => {
          const Icon = stat.icon
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="group bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 hover:shadow-xl hover:border-blue-200 dark:hover:border-blue-800 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <ArrowRight className="w-5 h-5 text-slate-300 dark:text-slate-600 group-hover:text-blue-500 transition-colors" />
              </div>
              <p className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{stat.value}</p>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{stat.label}</p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{stat.subtext}</p>
            </Link>
          )
        })}
      </div>

      {/* Content Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Pending Approvals */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Pending Approvals</h2>
                <p className="text-sm text-slate-500">Members awaiting review</p>
              </div>
              <Link href="/admin/users?filter=pending_approval" className="text-blue-600 text-sm hover:underline">
                View All
              </Link>
            </div>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {stats.pendingUsers.length > 0 ? (
              stats.pendingUsers.map((user) => (
                <div key={user.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white font-bold">
                      {user.full_name?.charAt(0) || user.email?.charAt(0) || "?"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-slate-900 dark:text-white truncate">
                        {user.full_name || "No name"}
                      </p>
                      <p className="text-xs text-slate-500 truncate">{user.email}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                      onClick={() => quickApproveMember(user.id)}
                    >
                      <UserCheck className="w-4 h-4 mr-1" />
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-red-200 text-red-600 hover:bg-red-50"
                      onClick={() => quickRejectMember(user.id)}
                    >
                      <UserX className="w-4 h-4 mr-1" />
                      Reject
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-slate-500">
                <CheckCircle2 className="w-12 h-12 mx-auto mb-3 text-green-500" />
                <p className="font-medium">All caught up!</p>
                <p className="text-sm">No pending approvals</p>
              </div>
            )}
          </div>
        </div>

        {/* Recent Applications */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recent Applications</h2>
                <p className="text-sm text-slate-500">Latest job applications</p>
              </div>
              <Link href="/admin/applications" className="text-blue-600 text-sm hover:underline">
                View All
              </Link>
            </div>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {stats.recentApplications.length > 0 ? (
              stats.recentApplications.map((app) => {
                const statusStyle = applicationStatusColors[app.status] || applicationStatusColors.pending
                return (
                  <div key={app.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center text-white font-bold">
                          {app.opportunities?.company?.charAt(0) || "?"}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900 dark:text-white">
                            {app.profiles?.full_name || "Unknown"}
                          </p>
                          <p className="text-sm text-slate-500">
                            Applied for {app.opportunities?.title || "Unknown"} at {app.opportunities?.company || "Unknown"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyle.bg} ${statusStyle.text}`}>
                          {app.status?.charAt(0).toUpperCase() + app.status?.slice(1) || "Pending"}
                        </span>
                        <span className="text-xs text-slate-400">
                          {new Date(app.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })
            ) : (
              <div className="p-8 text-center text-slate-500">
                <FileText className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                <p>No applications yet</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions & Stats */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link href="/admin/opportunities/new" className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 transition-colors">
              <Briefcase className="w-5 h-5 text-emerald-600" />
              <span className="font-medium text-slate-700 dark:text-slate-300">Post New Opportunity</span>
            </Link>
            <Link href="/admin/events/new" className="flex items-center gap-3 p-3 rounded-xl bg-violet-50 dark:bg-violet-900/20 hover:bg-violet-100 dark:hover:bg-violet-900/30 transition-colors">
              <Calendar className="w-5 h-5 text-violet-600" />
              <span className="font-medium text-slate-700 dark:text-slate-300">Create New Event</span>
            </Link>
            <Link href="/admin/news/new" className="flex items-center gap-3 p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors">
              <Newspaper className="w-5 h-5 text-amber-600" />
              <span className="font-medium text-slate-700 dark:text-slate-300">Write News Article</span>
            </Link>
            <Link href="/admin/users" className="flex items-center gap-3 p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
              <Users className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-slate-700 dark:text-slate-300">Manage Members</span>
            </Link>
          </div>
        </div>

        {/* Content Stats */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Content Overview</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <div className="flex items-center gap-3">
                <Briefcase className="w-5 h-5 text-emerald-500" />
                <span className="text-slate-600 dark:text-slate-400">Opportunities</span>
              </div>
              <div className="text-right">
                <p className="font-bold text-slate-900 dark:text-white">{stats.totalOpportunities}</p>
                <p className="text-xs text-green-600">{stats.activeOpportunities} active</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-violet-500" />
                <span className="text-slate-600 dark:text-slate-400">Events</span>
              </div>
              <div className="text-right">
                <p className="font-bold text-slate-900 dark:text-white">{stats.totalEvents}</p>
                <p className="text-xs text-violet-600">{stats.upcomingEvents} upcoming</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <div className="flex items-center gap-3">
                <Newspaper className="w-5 h-5 text-amber-500" />
                <span className="text-slate-600 dark:text-slate-400">News Articles</span>
              </div>
              <div className="text-right">
                <p className="font-bold text-slate-900 dark:text-white">{stats.totalNews}</p>
                <p className="text-xs text-amber-600">{stats.publishedNews} published</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Members */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">New Members</h2>
            <Link href="/admin/users" className="text-blue-600 text-sm hover:underline">
              View All
            </Link>
          </div>
          <div className="space-y-3">
            {stats.recentUsers.slice(0, 4).map((user) => (
              <div key={user.id} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
                  {user.full_name?.charAt(0) || user.email?.charAt(0) || "?"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-900 dark:text-white text-sm truncate">
                    {user.full_name || "No name"}
                  </p>
                  <p className="text-xs text-slate-500 truncate">{user.email}</p>
                </div>
                <span className="text-xs text-slate-400">
                  {new Date(user.created_at).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
