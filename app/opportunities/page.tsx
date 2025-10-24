"use client"

import { createClient } from "@/lib/supabase/client"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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

  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <section className="bg-coffee-brown text-white py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-2">Opportunities</h1>
            <p className="text-ghost-white">Discover internship and attachment positions from top companies</p>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="bg-background border-b border-border py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-4">
              <Input
                placeholder="Search by title, company, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="md:col-span-2"
              />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-2 border border-border rounded-lg bg-background"
              >
                <option value="all">All Types</option>
                <option value="internship">Internship</option>
                <option value="attachment">Attachment</option>
                <option value="graduate">Graduate</option>
              </select>
            </div>
          </div>
        </section>

        {/* Opportunities List */}
        <section className="py-12 md:py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading opportunities...</p>
              </div>
            ) : filteredOpportunities.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">No opportunities found matching your criteria</p>
                <Button
                  onClick={() => {
                    setSearchTerm("")
                    setFilterType("all")
                  }}
                  variant="outline"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredOpportunities.map((opp) => (
                  <Link key={opp.id} href={`/opportunities/${opp.id}`}>
                    <div className="border border-border rounded-lg p-6 hover:shadow-lg transition cursor-pointer">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-semibold mb-1">{opp.title}</h3>
                          <p className="text-coffee-brown font-medium">{opp.company}</p>
                        </div>
                        <span className="px-3 py-1 bg-coffee-brown text-white text-sm rounded-full">
                          {opp.job_type}
                        </span>
                      </div>

                      <p className="text-muted-foreground mb-4 line-clamp-2">{opp.description}</p>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Location</p>
                          <p className="font-medium">{opp.location}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Duration</p>
                          <p className="font-medium">{opp.duration}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Salary</p>
                          <p className="font-medium">{opp.salary_range || "Competitive"}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Deadline</p>
                          <p className="font-medium">{new Date(opp.application_deadline).toLocaleDateString()}</p>
                        </div>
                      </div>

                      <Button className="w-full md:w-auto">View Details</Button>
                    </div>
                  </Link>
                ))}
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
