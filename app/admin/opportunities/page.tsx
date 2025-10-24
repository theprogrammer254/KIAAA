"use client"

import type React from "react"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface Opportunity {
  id: string
  title: string
  company: string
  location: string
  job_type: string
  is_active: boolean
  created_at: string
}

export default function AdminOpportunitiesPage() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    job_type: "internship",
    duration: "",
    salary_range: "",
    description: "",
    requirements: "",
    benefits: "",
    application_deadline: "",
  })
  const router = useRouter()

  useEffect(() => {
    fetchOpportunities()
  }, [])

  const fetchOpportunities = async () => {
    const supabase = createClient()
    const { data } = await supabase.from("opportunities").select("*").order("created_at", { ascending: false })

    if (data) {
      setOpportunities(data as Opportunity[])
    }
    setIsLoading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()

    const { error } = await supabase.from("opportunities").insert({
      ...formData,
      is_active: true,
    })

    if (!error) {
      setFormData({
        title: "",
        company: "",
        location: "",
        job_type: "internship",
        duration: "",
        salary_range: "",
        description: "",
        requirements: "",
        benefits: "",
        application_deadline: "",
      })
      setShowForm(false)
      fetchOpportunities()
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this opportunity?")) {
      const supabase = createClient()
      await supabase.from("opportunities").delete().eq("id", id)
      fetchOpportunities()
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-background sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-coffee-brown">Manage Opportunities</h1>
          <Button onClick={() => router.push("/admin")}>Back to Dashboard</Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <Button onClick={() => setShowForm(!showForm)} className="mb-4">
            {showForm ? "Cancel" : "Add New Opportunity"}
          </Button>

          {showForm && (
            <form onSubmit={handleSubmit} className="border border-border rounded-lg p-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  placeholder="Title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
                <Input
                  placeholder="Company"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  required
                />
                <Input
                  placeholder="Location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  required
                />
                <select
                  value={formData.job_type}
                  onChange={(e) => setFormData({ ...formData, job_type: e.target.value })}
                  className="px-4 py-2 border border-border rounded-lg"
                >
                  <option value="internship">Internship</option>
                  <option value="attachment">Attachment</option>
                  <option value="graduate">Graduate</option>
                </select>
                <Input
                  placeholder="Duration"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                />
                <Input
                  placeholder="Salary Range"
                  value={formData.salary_range}
                  onChange={(e) => setFormData({ ...formData, salary_range: e.target.value })}
                />
                <Input
                  type="date"
                  value={formData.application_deadline}
                  onChange={(e) => setFormData({ ...formData, application_deadline: e.target.value })}
                  required
                />
              </div>
              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border border-border rounded-lg"
                rows={4}
                required
              />
              <textarea
                placeholder="Requirements"
                value={formData.requirements}
                onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                className="w-full px-4 py-2 border border-border rounded-lg"
                rows={3}
              />
              <textarea
                placeholder="Benefits"
                value={formData.benefits}
                onChange={(e) => setFormData({ ...formData, benefits: e.target.value })}
                className="w-full px-4 py-2 border border-border rounded-lg"
                rows={3}
              />
              <Button type="submit" className="w-full">
                Create Opportunity
              </Button>
            </form>
          )}
        </div>

        {isLoading ? (
          <p className="text-muted-foreground">Loading...</p>
        ) : (
          <div className="space-y-4">
            {opportunities.map((opp) => (
              <div key={opp.id} className="border border-border rounded-lg p-6 flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-lg">{opp.title}</h3>
                  <p className="text-muted-foreground">{opp.company}</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {opp.location} • {opp.job_type}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => router.push(`/admin/opportunities/${opp.id}`)} variant="outline" size="sm">
                    Edit
                  </Button>
                  <Button onClick={() => handleDelete(opp.id)} variant="destructive" size="sm">
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
