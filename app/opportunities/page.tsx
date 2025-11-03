"use client"

import { createClient } from "@/lib/supabase/client"
import { Navbar } from "@/components/navbar"
import Hero from "@/components/hero"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
    internship: { icon: "🎓", color: "from-blue-500 to-cyan-500" },
    attachment: { icon: "📎", color: "from-purple-500 to-pink-500" },
    graduate: { icon: "🎯", color: "from-orange-500 to-red-500" },
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero
          title="Opportunities"
          subtitle="Discover internship and attachment positions from top companies across Kenya - your next career move starts here"
          bgClass="bg-gradient-to-r from-coffee-brown via-amber-900 to-coffee-brown"
        />

        {/* Search and Filter */}
        <section className="bg-muted/30 border-b border-border py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="md:col-span-2 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xl">🔍</span>
                <Input
                  placeholder="Search by title, company, or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 h-12 text-base shadow-sm"
                />
              </div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-3 h-12 border border-border rounded-lg bg-background shadow-sm font-medium hover:border-primary transition-colors cursor-pointer"
              >
                <option value="all">All Types</option>
                <option value="internship">🎓 Internship</option>
                <option value="attachment">📎 Attachment</option>
                <option value="graduate">🎯 Graduate</option>
              </select>
            </div>
          </div>
        </section>

        {/* Opportunities List */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {isLoading ? (
              <div className="text-center py-20">
                <div className="inline-block w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-muted-foreground text-lg">Loading opportunities...</p>
              </div>
            ) : filteredOpportunities.length === 0 ? (
              <Card className="text-center py-20">
                <CardContent>
                  <span className="text-6xl mb-4 block">💼</span>
                  <p className="text-muted-foreground text-lg mb-4">No opportunities found matching your criteria</p>
                  <Button
                    onClick={() => {
                      setSearchTerm("")
                      setFilterType("all")
                    }}
                    variant="outline"
                    size="lg"
                  >
                    Clear Filters
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {filteredOpportunities.map((opp) => {
                  const config = jobTypeConfig[opp.job_type] || { icon: "💼", color: "from-gray-500 to-gray-700" }
                  const deadline = new Date(opp.application_deadline)
                  const daysLeft = Math.ceil((deadline.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
                  
                  return (
                    <Link key={opp.id} href={`/opportunities/${opp.id}`} className="group block">
                      <Card className="overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-1 border-2 hover:border-primary/50">
                        <div className="flex flex-col md:flex-row">
                          {/* Left side - Company badge */}
                          <div className={`md:w-48 bg-gradient-to-br ${config.color} text-white p-6 flex flex-col items-center justify-center relative overflow-hidden`}>
                            <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
                            <div className="relative text-center">
                              <span className="text-5xl mb-3 block">{config.icon}</span>
                              <span className="px-3 py-1.5 bg-white/90 backdrop-blur-sm text-primary text-xs rounded-full font-bold uppercase shadow-lg inline-block">
                                {opp.job_type}
                              </span>
                            </div>
                          </div>

                          {/* Right side - Content */}
                          <CardContent className="flex-1 p-6">
                            <div className="flex justify-between items-start mb-4">
                              <div className="flex-1">
                                <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                                  {opp.title}
                                </h3>
                                <p className="text-lg font-semibold text-muted-foreground flex items-center gap-2">
                                  <span>🏢</span>
                                  {opp.company}
                                </p>
                              </div>
                              {daysLeft > 0 && (
                                <div className="ml-4 px-4 py-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg text-center">
                                  <p className="text-xs text-orange-600 dark:text-orange-400 font-medium">
                                    {daysLeft} {daysLeft === 1 ? 'day' : 'days'} left
                                  </p>
                                </div>
                              )}
                            </div>

                            <p className="text-muted-foreground mb-6 line-clamp-2 leading-relaxed">
                              {opp.description}
                            </p>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                              <div className="flex items-center gap-2">
                                <span className="text-xl">📍</span>
                                <div>
                                  <p className="text-xs text-muted-foreground">Location</p>
                                  <p className="font-semibold text-sm">{opp.location}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-xl">⏱️</span>
                                <div>
                                  <p className="text-xs text-muted-foreground">Duration</p>
                                  <p className="font-semibold text-sm">{opp.duration}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-xl">💰</span>
                                <div>
                                  <p className="text-xs text-muted-foreground">Salary</p>
                                  <p className="font-semibold text-sm">{opp.salary_range || "Competitive"}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-xl">📅</span>
                                <div>
                                  <p className="text-xs text-muted-foreground">Deadline</p>
                                  <p className="font-semibold text-sm">
                                    {deadline.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                  </p>
                                </div>
                              </div>
                            </div>

                            <Button className="w-full md:w-auto group-hover:bg-primary/90 transition-colors" size="lg">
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

        {/* Footer */}
        <footer className="bg-background border-t border-border py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Kenya Internship and Attachment Association. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </>
  )
}
