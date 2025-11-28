"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import Link from "next/link"
import { 
  FileText, 
  Building2, 
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  ExternalLink,
  Search,
  Filter
} from "lucide-react"

interface Application {
  id: string
  status: string
  cover_letter: string
  resume_url: string
  created_at: string
  opportunities?: { 
    id: string
    title: string
    company: string
    location: string
    job_type: string 
  }
}

const statusConfig = {
  pending: { label: "Pending", color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300", icon: Clock },
  reviewed: { label: "Under Review", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300", icon: Eye },
  accepted: { label: "Accepted", color: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300", icon: CheckCircle2 },
  rejected: { label: "Rejected", color: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300", icon: XCircle },
}

export default function MyApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([])
  const [filteredApps, setFilteredApps] = useState<Application[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    fetchApplications()
  }, [])

  useEffect(() => {
    if (filter === "all") {
      setFilteredApps(applications)
    } else {
      setFilteredApps(applications.filter(app => app.status === filter))
    }
  }, [filter, applications])

  const fetchApplications = async () => {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (user) {
      const { data } = await supabase
        .from("applications")
        .select("*, opportunities(id, title, company, location, job_type)")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })

      if (data) {
        setApplications(data as Application[])
        setFilteredApps(data as Application[])
      }
    }
    setIsLoading(false)
  }

  const stats = {
    total: applications.length,
    pending: applications.filter(a => a.status === "pending").length,
    reviewed: applications.filter(a => a.status === "reviewed").length,
    accepted: applications.filter(a => a.status === "accepted").length,
    rejected: applications.filter(a => a.status === "rejected").length,
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">My Applications</h1>
        <p className="text-slate-500 mt-1">Track the status of your job applications</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <button
          onClick={() => setFilter("all")}
          className={`p-4 rounded-xl border transition-all ${filter === "all" ? "bg-white dark:bg-slate-900 border-emerald-500 shadow-lg" : "bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800"}`}
        >
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.total}</p>
          <p className="text-xs text-slate-500">All Applications</p>
        </button>
        <button
          onClick={() => setFilter("pending")}
          className={`p-4 rounded-xl border transition-all ${filter === "pending" ? "bg-amber-50 dark:bg-amber-900/20 border-amber-500 shadow-lg" : "bg-amber-50/50 dark:bg-amber-900/10 border-amber-200 dark:border-amber-800/30"}`}
        >
          <p className="text-2xl font-bold text-amber-700 dark:text-amber-300">{stats.pending}</p>
          <p className="text-xs text-amber-600 dark:text-amber-400">Pending</p>
        </button>
        <button
          onClick={() => setFilter("reviewed")}
          className={`p-4 rounded-xl border transition-all ${filter === "reviewed" ? "bg-blue-50 dark:bg-blue-900/20 border-blue-500 shadow-lg" : "bg-blue-50/50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800/30"}`}
        >
          <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">{stats.reviewed}</p>
          <p className="text-xs text-blue-600 dark:text-blue-400">Under Review</p>
        </button>
        <button
          onClick={() => setFilter("accepted")}
          className={`p-4 rounded-xl border transition-all ${filter === "accepted" ? "bg-green-50 dark:bg-green-900/20 border-green-500 shadow-lg" : "bg-green-50/50 dark:bg-green-900/10 border-green-200 dark:border-green-800/30"}`}
        >
          <p className="text-2xl font-bold text-green-700 dark:text-green-300">{stats.accepted}</p>
          <p className="text-xs text-green-600 dark:text-green-400">Accepted</p>
        </button>
        <button
          onClick={() => setFilter("rejected")}
          className={`p-4 rounded-xl border transition-all ${filter === "rejected" ? "bg-red-50 dark:bg-red-900/20 border-red-500 shadow-lg" : "bg-red-50/50 dark:bg-red-900/10 border-red-200 dark:border-red-800/30"}`}
        >
          <p className="text-2xl font-bold text-red-700 dark:text-red-300">{stats.rejected}</p>
          <p className="text-xs text-red-600 dark:text-red-400">Rejected</p>
        </button>
      </div>

      {/* Applications List */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        {isLoading ? (
          <div className="p-12 text-center">
            <div className="inline-block w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-slate-500">Loading applications...</p>
          </div>
        ) : filteredApps.length === 0 ? (
          <div className="p-12 text-center">
            <FileText className="w-12 h-12 mx-auto text-slate-300 mb-4" />
            <p className="text-slate-500 mb-4">
              {filter === "all" ? "You haven't applied to any jobs yet" : `No ${filter} applications`}
            </p>
            <Link href="/opportunities">
              <Button className="bg-emerald-600 hover:bg-emerald-700">
                Browse Opportunities
              </Button>
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredApps.map((app) => {
              const status = statusConfig[app.status as keyof typeof statusConfig] || statusConfig.pending
              const StatusIcon = status.icon
              return (
                <div key={app.id} className="p-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    {/* Job Info */}
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white">
                        <Building2 className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 dark:text-white">
                          {app.opportunities?.title}
                        </h3>
                        <p className="text-sm text-slate-500">
                          {app.opportunities?.company} • {app.opportunities?.location}
                        </p>
                      </div>
                    </div>

                    {/* Job Type */}
                    <span className="px-3 py-1 bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 text-sm rounded-full w-fit">
                      {app.opportunities?.job_type}
                    </span>

                    {/* Applied Date */}
                    <div className="text-sm text-slate-500">
                      Applied {new Date(app.created_at).toLocaleDateString()}
                    </div>

                    {/* Status */}
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${status.color}`}>
                      <StatusIcon className="w-4 h-4" />
                      <span className="text-sm font-medium">{status.label}</span>
                    </div>

                    {/* Actions */}
                    <Link href={`/opportunities/${app.opportunities?.id}`}>
                      <Button variant="outline" size="sm">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        View Job
                      </Button>
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
