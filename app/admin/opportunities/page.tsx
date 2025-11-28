"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useEffect, useState } from "react"
import Link from "next/link"
import { 
  Search, 
  Plus,
  Briefcase,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  MoreVertical,
  Building2,
  MapPin,
  Clock,
  DollarSign,
  Calendar,
  ExternalLink,
  X,
  Check,
  RefreshCw
} from "lucide-react"

interface Opportunity {
  id: string
  title: string
  company: string
  description: string
  location: string
  job_type: string
  salary_range: string
  requirements: string
  application_deadline: string
  is_active: boolean
  created_at: string
}

const jobTypes = ["Full-time", "Part-time", "Contract", "Internship", "Remote"]

export default function AdminOpportunitiesPage() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([])
  const [filteredOpportunities, setFilteredOpportunities] = useState<Opportunity[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [filterActive, setFilterActive] = useState("all")
  const [showForm, setShowForm] = useState(false)
  const [editingOpp, setEditingOpp] = useState<Opportunity | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    description: "",
    location: "",
    job_type: "Full-time",
    salary_range: "",
    requirements: "",
    application_deadline: "",
    is_active: true
  })
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    fetchOpportunities()
  }, [])

  useEffect(() => {
    let filtered = opportunities

    if (searchTerm) {
      filtered = filtered.filter(
        (opp) =>
          opp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          opp.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
          opp.location.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (filterType !== "all") {
      filtered = filtered.filter((opp) => opp.job_type === filterType)
    }

    if (filterActive !== "all") {
      filtered = filtered.filter((opp) => 
        filterActive === "active" ? opp.is_active : !opp.is_active
      )
    }

    setFilteredOpportunities(filtered)
  }, [searchTerm, filterType, filterActive, opportunities])

  const fetchOpportunities = async () => {
    setIsLoading(true)
    const supabase = createClient()
    const { data } = await supabase
      .from("opportunities")
      .select("*")
      .order("created_at", { ascending: false })

    if (data) {
      setOpportunities(data)
      setFilteredOpportunities(data)
    }
    setIsLoading(false)
  }

  const toggleActive = async (id: string, is_active: boolean) => {
    const supabase = createClient()
    await supabase.from("opportunities").update({ is_active: !is_active }).eq("id", id)
    fetchOpportunities()
  }

  const deleteOpportunity = async (id: string) => {
    if (!confirm("Are you sure you want to delete this opportunity?")) return
    const supabase = createClient()
    await supabase.from("opportunities").delete().eq("id", id)
    fetchOpportunities()
  }

  const openCreateForm = () => {
    setEditingOpp(null)
    setFormData({
      title: "",
      company: "",
      description: "",
      location: "",
      job_type: "Full-time",
      salary_range: "",
      requirements: "",
      application_deadline: "",
      is_active: true
    })
    setShowForm(true)
  }

  const openEditForm = (opp: Opportunity) => {
    setEditingOpp(opp)
    setFormData({
      title: opp.title,
      company: opp.company,
      description: opp.description || "",
      location: opp.location || "",
      job_type: opp.job_type,
      salary_range: opp.salary_range || "",
      requirements: opp.requirements || "",
      application_deadline: opp.application_deadline?.split("T")[0] || "",
      is_active: opp.is_active
    })
    setShowForm(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)

    const supabase = createClient()
    
    if (editingOpp) {
      await supabase
        .from("opportunities")
        .update(formData)
        .eq("id", editingOpp.id)
    } else {
      await supabase
        .from("opportunities")
        .insert(formData)
    }

    setIsSaving(false)
    setShowForm(false)
    fetchOpportunities()
  }

  const stats = {
    total: opportunities.length,
    active: opportunities.filter(o => o.is_active).length,
    inactive: opportunities.filter(o => !o.is_active).length,
    expiringSoon: opportunities.filter(o => {
      if (!o.application_deadline) return false
      const deadline = new Date(o.application_deadline)
      const now = new Date()
      const diff = deadline.getTime() - now.getTime()
      return diff > 0 && diff < 7 * 24 * 60 * 60 * 1000
    }).length
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Opportunities Management</h1>
          <p className="text-slate-500 mt-1">Create and manage job opportunities</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={fetchOpportunities} className="gap-2">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </Button>
          <Button onClick={openCreateForm} className="gap-2 bg-emerald-600 hover:bg-emerald-700">
            <Plus className="w-4 h-4" />
            New Opportunity
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-800">
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.total}</p>
          <p className="text-xs text-slate-500">Total Opportunities</p>
        </div>
        <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 border border-green-200 dark:border-green-800/30">
          <p className="text-2xl font-bold text-green-700 dark:text-green-300">{stats.active}</p>
          <p className="text-xs text-green-600 dark:text-green-400">Active Listings</p>
        </div>
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
          <p className="text-2xl font-bold text-slate-700 dark:text-slate-300">{stats.inactive}</p>
          <p className="text-xs text-slate-500">Inactive</p>
        </div>
        <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-4 border border-amber-200 dark:border-amber-800/30">
          <p className="text-2xl font-bold text-amber-700 dark:text-amber-300">{stats.expiringSoon}</p>
          <p className="text-xs text-amber-600 dark:text-amber-400">Expiring Soon</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Search opportunities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          >
            <option value="all">All Types</option>
            {jobTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          <select
            value={filterActive}
            onChange={(e) => setFilterActive(e.target.value)}
            className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Opportunities Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {isLoading ? (
          [...Array(6)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 animate-pulse">
              <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-4"></div>
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2 mb-2"></div>
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full"></div>
            </div>
          ))
        ) : filteredOpportunities.length === 0 ? (
          <div className="col-span-full py-12 text-center">
            <Briefcase className="w-12 h-12 mx-auto text-slate-300 mb-4" />
            <p className="text-slate-500">No opportunities found</p>
            <Button onClick={openCreateForm} className="mt-4">Create First Opportunity</Button>
          </div>
        ) : (
          filteredOpportunities.map((opp) => (
            <div key={opp.id} className={`bg-white dark:bg-slate-900 rounded-xl border ${opp.is_active ? 'border-slate-200 dark:border-slate-800' : 'border-slate-200/50 dark:border-slate-800/50 opacity-60'} overflow-hidden`}>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl ${opp.is_active ? 'bg-gradient-to-br from-emerald-500 to-teal-500' : 'bg-slate-300'} flex items-center justify-center`}>
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleActive(opp.id, opp.is_active)}
                      className={`p-2 rounded-lg transition-colors ${opp.is_active ? 'bg-green-100 text-green-600 hover:bg-green-200' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}
                      title={opp.is_active ? "Deactivate" : "Activate"}
                    >
                      {opp.is_active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1 line-clamp-1">
                  {opp.title}
                </h3>
                <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                  <Building2 className="w-4 h-4" />
                  {opp.company}
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 text-xs rounded-full">
                    {opp.job_type}
                  </span>
                  {opp.location && (
                    <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs rounded-full flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {opp.location}
                    </span>
                  )}
                </div>

                {opp.salary_range && (
                  <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 mb-3">
                    <DollarSign className="w-4 h-4" />
                    {opp.salary_range}
                  </div>
                )}

                {opp.application_deadline && (
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                    <Calendar className="w-3 h-3" />
                    Deadline: {new Date(opp.application_deadline).toLocaleDateString()}
                  </div>
                )}
              </div>

              <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => openEditForm(opp)}
                  className="flex-1"
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </Button>
                <Link href={`/opportunities/${opp.id}`} target="_blank" className="flex-1">
                  <Button size="sm" variant="outline" className="w-full">
                    <ExternalLink className="w-4 h-4 mr-1" />
                    View
                  </Button>
                </Link>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => deleteOpportunity(opp.id)}
                  className="text-red-600 border-red-200 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Create/Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 sticky top-0 bg-white dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {editingOpp ? "Edit Opportunity" : "Create Opportunity"}
                </h2>
                <Button variant="ghost" size="sm" onClick={() => setShowForm(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <Label htmlFor="title">Job Title *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    placeholder="e.g. Senior Software Engineer"
                  />
                </div>

                <div>
                  <Label htmlFor="company">Company *</Label>
                  <Input
                    id="company"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    required
                    placeholder="e.g. Tech Corp"
                  />
                </div>

                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g. Nairobi, Kenya"
                  />
                </div>

                <div>
                  <Label htmlFor="job_type">Job Type</Label>
                  <select
                    id="job_type"
                    value={formData.job_type}
                    onChange={(e) => setFormData({ ...formData, job_type: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
                  >
                    {jobTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="salary_range">Salary Range</Label>
                  <Input
                    id="salary_range"
                    value={formData.salary_range}
                    onChange={(e) => setFormData({ ...formData, salary_range: e.target.value })}
                    placeholder="e.g. $50,000 - $70,000"
                  />
                </div>

                <div>
                  <Label htmlFor="deadline">Application Deadline</Label>
                  <Input
                    id="deadline"
                    type="date"
                    value={formData.application_deadline}
                    onChange={(e) => setFormData({ ...formData, application_deadline: e.target.value })}
                  />
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="is_active"
                    checked={formData.is_active}
                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                    className="w-5 h-5 rounded border-slate-300"
                  />
                  <Label htmlFor="is_active">Active (visible to users)</Label>
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="description">Description *</Label>
                  <textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                    rows={4}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 resize-none"
                    placeholder="Describe the role and responsibilities..."
                  />
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="requirements">Requirements</Label>
                  <textarea
                    id="requirements"
                    value={formData.requirements}
                    onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 resize-none"
                    placeholder="List the required qualifications..."
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="flex-1">
                  Cancel
                </Button>
                <Button type="submit" disabled={isSaving} className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                  {isSaving ? "Saving..." : editingOpp ? "Update Opportunity" : "Create Opportunity"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
