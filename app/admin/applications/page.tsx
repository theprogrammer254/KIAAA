"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useEffect, useState } from "react"
import Link from "next/link"
import { 
  Search, 
  Filter,
  FileText,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  Download,
  RefreshCw,
  MoreVertical,
  Building2,
  User,
  Calendar,
  ExternalLink
} from "lucide-react"

interface Application {
  id: string
  user_id: string
  opportunity_id: string
  status: string
  cover_letter: string
  resume_url: string
  created_at: string
  profiles?: { full_name: string; email: string; phone: string }
  opportunities?: { title: string; company: string; job_type: string }
}

const statusOptions = [
  { value: "pending", label: "Pending", color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300" },
  { value: "reviewed", label: "Reviewed", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300" },
  { value: "accepted", label: "Accepted", color: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300" },
  { value: "rejected", label: "Rejected", color: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300" },
]

export default function AdminApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([])
  const [filteredApplications, setFilteredApplications] = useState<Application[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [selectedApp, setSelectedApp] = useState<Application | null>(null)
  const [showDetail, setShowDetail] = useState(false)

  useEffect(() => {
    fetchApplications()
  }, [])

  useEffect(() => {
    let filtered = applications

    if (searchTerm) {
      filtered = filtered.filter(
        (app) =>
          app.profiles?.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          app.profiles?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          app.opportunities?.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          app.opportunities?.company?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (filterStatus !== "all") {
      filtered = filtered.filter((app) => app.status === filterStatus)
    }

    setFilteredApplications(filtered)
  }, [searchTerm, filterStatus, applications])

  const fetchApplications = async () => {
    setIsLoading(true)
    const supabase = createClient()
    const { data } = await supabase
      .from("applications")
      .select("*, profiles(full_name, email, phone), opportunities(title, company, job_type)")
      .order("created_at", { ascending: false })

    if (data) {
      setApplications(data as Application[])
      setFilteredApplications(data as Application[])
    }
    setIsLoading(false)
  }

  const updateStatus = async (id: string, status: string) => {
    const supabase = createClient()
    await supabase.from("applications").update({ status }).eq("id", id)
    fetchApplications()
  }

  const stats = {
    total: applications.length,
    pending: applications.filter(a => a.status === "pending").length,
    reviewed: applications.filter(a => a.status === "reviewed").length,
    accepted: applications.filter(a => a.status === "accepted").length,
    rejected: applications.filter(a => a.status === "rejected").length,
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "accepted": return <CheckCircle2 className="w-4 h-4" />
      case "rejected": return <XCircle className="w-4 h-4" />
      case "reviewed": return <Eye className="w-4 h-4" />
      default: return <Clock className="w-4 h-4" />
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Application Management</h1>
          <p className="text-slate-500 mt-1">Review and manage job applications</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={fetchApplications} className="gap-2">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-800">
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.total}</p>
          <p className="text-xs text-slate-500">Total Applications</p>
        </div>
        <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-4 border border-amber-200 dark:border-amber-800/30">
          <p className="text-2xl font-bold text-amber-700 dark:text-amber-300">{stats.pending}</p>
          <p className="text-xs text-amber-600 dark:text-amber-400">Pending Review</p>
        </div>
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800/30">
          <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">{stats.reviewed}</p>
          <p className="text-xs text-blue-600 dark:text-blue-400">Reviewed</p>
        </div>
        <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 border border-green-200 dark:border-green-800/30">
          <p className="text-2xl font-bold text-green-700 dark:text-green-300">{stats.accepted}</p>
          <p className="text-xs text-green-600 dark:text-green-400">Accepted</p>
        </div>
        <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-4 border border-red-200 dark:border-red-800/30">
          <p className="text-2xl font-bold text-red-700 dark:text-red-300">{stats.rejected}</p>
          <p className="text-xs text-red-600 dark:text-red-400">Rejected</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Search by applicant, position, or company..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          >
            <option value="all">All Status</option>
            {statusOptions.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Applications List */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        {isLoading ? (
          <div className="p-12 text-center">
            <div className="inline-block w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-slate-500">Loading applications...</p>
          </div>
        ) : filteredApplications.length === 0 ? (
          <div className="p-12 text-center">
            <FileText className="w-12 h-12 mx-auto text-slate-300 mb-4" />
            <p className="text-slate-500">No applications found</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredApplications.map((app) => {
              const statusStyle = statusOptions.find(s => s.value === app.status)
              return (
                <div key={app.id} className="p-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    {/* Applicant Info */}
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center text-white font-bold">
                        {app.profiles?.full_name?.charAt(0) || "?"}
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 dark:text-white">
                          {app.profiles?.full_name || "Unknown Applicant"}
                        </h3>
                        <p className="text-sm text-slate-500">{app.profiles?.email}</p>
                      </div>
                    </div>

                    {/* Position Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                        <Building2 className="w-4 h-4 text-slate-400" />
                        <span className="font-medium">{app.opportunities?.title}</span>
                      </div>
                      <p className="text-sm text-slate-500 mt-1">{app.opportunities?.company}</p>
                    </div>

                    {/* Date */}
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <Calendar className="w-4 h-4" />
                      {new Date(app.created_at).toLocaleDateString()}
                    </div>

                    {/* Status & Actions */}
                    <div className="flex items-center gap-3">
                      <select
                        value={app.status}
                        onChange={(e) => updateStatus(app.id, e.target.value)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium border-0 ${statusStyle?.color || "bg-slate-100 text-slate-700"}`}
                      >
                        {statusOptions.map(opt => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelectedApp(app)
                          setShowDetail(true)
                        }}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        Details
                      </Button>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-green-600 border-green-200 hover:bg-green-50"
                      onClick={() => updateStatus(app.id, "accepted")}
                    >
                      <CheckCircle2 className="w-4 h-4 mr-1" />
                      Accept
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-blue-600 border-blue-200 hover:bg-blue-50"
                      onClick={() => updateStatus(app.id, "reviewed")}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      Mark Reviewed
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-red-600 border-red-200 hover:bg-red-50"
                      onClick={() => updateStatus(app.id, "rejected")}
                    >
                      <XCircle className="w-4 h-4 mr-1" />
                      Reject
                    </Button>
                    {app.resume_url && (
                      <a href={app.resume_url} target="_blank" rel="noopener noreferrer">
                        <Button size="sm" variant="outline">
                          <Download className="w-4 h-4 mr-1" />
                          Resume
                        </Button>
                      </a>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {showDetail && selectedApp && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Application Details</h2>
                <Button variant="ghost" onClick={() => setShowDetail(false)}>×</Button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              {/* Applicant */}
              <div>
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Applicant</h3>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center text-white font-bold text-2xl">
                    {selectedApp.profiles?.full_name?.charAt(0) || "?"}
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-slate-900 dark:text-white">
                      {selectedApp.profiles?.full_name}
                    </p>
                    <p className="text-slate-500">{selectedApp.profiles?.email}</p>
                    <p className="text-slate-500">{selectedApp.profiles?.phone}</p>
                  </div>
                </div>
              </div>

              {/* Position */}
              <div>
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Position Applied</h3>
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
                  <p className="font-semibold text-slate-900 dark:text-white">{selectedApp.opportunities?.title}</p>
                  <p className="text-slate-500">{selectedApp.opportunities?.company}</p>
                  <span className="inline-block mt-2 px-3 py-1 bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 text-sm rounded-full capitalize">
                    {selectedApp.opportunities?.job_type}
                  </span>
                </div>
              </div>

              {/* Cover Letter */}
              {selectedApp.cover_letter && (
                <div>
                  <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Cover Letter</h3>
                  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
                    <p className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                      {selectedApp.cover_letter}
                    </p>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <Button
                  className="flex-1 bg-green-600 hover:bg-green-700"
                  onClick={() => {
                    updateStatus(selectedApp.id, "accepted")
                    setShowDetail(false)
                  }}
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Accept Application
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-red-200 text-red-600 hover:bg-red-50"
                  onClick={() => {
                    updateStatus(selectedApp.id, "rejected")
                    setShowDetail(false)
                  }}
                >
                  <XCircle className="w-4 h-4 mr-2" />
                  Reject
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
