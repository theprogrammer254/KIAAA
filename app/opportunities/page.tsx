"use client"

import { createClient } from "@/lib/supabase/client"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { useEffect, useState } from "react"

interface Opportunity {
  id: string
  title: string
  company: string
  location: string
  job_type: string
  duration: string
  salary_range: string
  description: string
  application_deadline: string
}

export default function OpportunitiesPage() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([])
  const [filteredOpportunities, setFilteredOpportunities] = useState<Opportunity[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")

  useEffect(() => {
    const fetchOpportunities = async () => {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("opportunities")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false })

      if (!error && data) {
        setOpportunities(data as Opportunity[])
        setFilteredOpportunities(data as Opportunity[])
      }
      setIsLoading(false)
    }

    fetchOpportunities()
  }, [])

  useEffect(() => {
    let filtered = opportunities

    if (searchTerm) {
      filtered = filtered.filter(
        (opp) =>
          opp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          opp.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
          opp.location.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (filterType !== "all") {
      filtered = filtered.filter((opp) => opp.job_type === filterType)
    }

    setFilteredOpportunities(filtered)
  }, [searchTerm, filterType, opportunities])

  const jobTypeConfig: { [key: string]: { icon: string; color: string } } = {
    internship: { icon: "🎓", color: "from-emerald-500 to-cyan-500" },
    attachment: { icon: "��", color: "from-violet-500 to-purple-500" },
    graduate: { icon: "🎯", color: "from-amber-500 to-orange-500" },
  }

  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 py-20 sm:py-28">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.3),rgba(255,255,255,0))]" />
          <div className="absolute top-20 right-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm border border-emerald-500/20 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              <span className="text-emerald-300 font-medium">{opportunities.length} opportunities available</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Find Your Perfect <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-amber-400 bg-clip-text text-transparent">Opportunity</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Discover internship and attachment positions from top companies across Kenya
            </p>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 py-8 sticky top-16 z-40 backdrop-blur-lg bg-white/80 dark:bg-slate-950/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl">🔍</span>
                <Input
                  placeholder="Search by title, company, or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 h-14 text-base bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                />
              </div>
              <div className="flex gap-2">
                {[
                  { value: "all", label: "All", icon: "📋" },
                  { value: "internship", label: "Internship", icon: "🎓" },
                  { value: "attachment", label: "Attachment", icon: "📎" },
                  { value: "graduate", label: "Graduate", icon: "🎯" },
                ].map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setFilterType(type.value)}
                    className={`px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 flex items-center gap-2 ${
                      filterType === type.value
                        ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/25"
                        : "bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800"
                    }`}
                  >
                    <span>{type.icon}</span>
                    <span className="hidden sm:inline">{type.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Opportunities List */}
        <section className="py-12 md:py-20 bg-slate-50 dark:bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {isLoading ? (
              <div className="text-center py-20">
                <div className="inline-block w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-slate-600 dark:text-slate-400 text-lg">Loading opportunities...</p>
              </div>
            ) : filteredOpportunities.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-5xl">💼</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No opportunities found</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">Try adjusting your search or filters</p>
                <Button
                  onClick={() => {
                    setSearchTerm("")
                    setFilterType("all")
                  }}
                  variant="outline"
                  className="border-emerald-500 text-emerald-600 hover:bg-emerald-50"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid gap-6">
                {filteredOpportunities.map((opp) => {
                  const config = jobTypeConfig[opp.job_type] || { icon: "💼", color: "from-slate-500 to-slate-700" }
                  const deadline = new Date(opp.application_deadline)
                  const daysLeft = Math.ceil((deadline.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
                  
                  return (
                    <Link key={opp.id} href={`/opportunities/${opp.id}`} className="group block">
                      <Card className="overflow-hidden hover:shadow-2xl hover:shadow-slate-200/50 dark:hover:shadow-slate-900/50 transition-all duration-500 hover:-translate-y-1 border-0 bg-white dark:bg-slate-800">
                        <div className="flex flex-col lg:flex-row">
                          {/* Left side - Type badge */}
                          <div className={`lg:w-48 bg-gradient-to-br ${config.color} text-white p-6 flex flex-col items-center justify-center relative overflow-hidden`}>
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.2),transparent_60%)]" />
                            <div className="relative text-center">
                              <span className="text-5xl mb-3 block">{config.icon}</span>
                              <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs rounded-full font-bold uppercase">
                                {opp.job_type}
                              </span>
                            </div>
                          </div>

                          {/* Right side - Content */}
                          <CardContent className="flex-1 p-6 lg:p-8">
                            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                              <div className="flex-1">
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                  {opp.title}
                                </h3>
                                <p className="text-lg text-slate-600 dark:text-slate-400 flex items-center gap-2">
                                  <span>🏢</span>
                                  {opp.company}
                                </p>
                              </div>
                              {daysLeft > 0 && daysLeft <= 7 && (
                                <div className="px-4 py-2 bg-amber-50 dark:bg-amber-500/10 rounded-xl">
                                  <p className="text-sm text-amber-600 dark:text-amber-400 font-semibold">
                                    ⏰ {daysLeft} {daysLeft === 1 ? 'day' : 'days'} left
                                  </p>
                                </div>
                              )}
                            </div>

                            <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-2 leading-relaxed">
                              {opp.description}
                            </p>

                            <div className="flex flex-wrap gap-6 mb-6">
                              <div className="flex items-center gap-2">
                                <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">📍</div>
                                <div>
                                  <p className="text-xs text-slate-500 dark:text-slate-500">Location</p>
                                  <p className="font-semibold text-slate-900 dark:text-white text-sm">{opp.location}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">⏱️</div>
                                <div>
                                  <p className="text-xs text-slate-500 dark:text-slate-500">Duration</p>
                                  <p className="font-semibold text-slate-900 dark:text-white text-sm">{opp.duration}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">💰</div>
                                <div>
                                  <p className="text-xs text-slate-500 dark:text-slate-500">Compensation</p>
                                  <p className="font-semibold text-slate-900 dark:text-white text-sm">{opp.salary_range || "Competitive"}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">📅</div>
                                <div>
                                  <p className="text-xs text-slate-500 dark:text-slate-500">Deadline</p>
                                  <p className="font-semibold text-slate-900 dark:text-white text-sm">
                                    {deadline.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                  </p>
                                </div>
                              </div>
                            </div>

                            <Button className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/25">
                              View Details & Apply →
                            </Button>
                          </CardContent>
                        </div>
                      </Card>
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}
