"use client"

import type React from "react"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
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
  application_deadline: string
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
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Opportunity Management
        </h1>
        <p className="text-muted-foreground mt-2">
          Create and manage job opportunities
        </p>
      </div>

      <div className="space-y-6">
        <Button onClick={() => setShowForm(!showForm)} className="mb-4">
          {showForm ? "Cancel" : "➕ Add New Opportunity"}
        </Button>

        {showForm && (
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Create New Opportunity</CardTitle>
              <CardDescription>Fill in the details for the new job opportunity</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Job Title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                  <Input
                    placeholder="Company Name"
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
                    className="px-4 py-2 border border-border rounded-lg bg-background"
                  >
                    <option value="internship">Internship</option>
                    <option value="attachment">Attachment</option>
                    <option value="graduate">Graduate</option>
                  </select>
                  <Input
                    placeholder="Duration (e.g., 3 months)"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  />
                  <Input
                    placeholder="Salary Range (optional)"
                    value={formData.salary_range}
                    onChange={(e) => setFormData({ ...formData, salary_range: e.target.value })}
                  />
                  <Input
                    type="date"
                    placeholder="Application Deadline"
                    value={formData.application_deadline}
                    onChange={(e) => setFormData({ ...formData, application_deadline: e.target.value })}
                    required
                  />
                </div>
                <textarea
                  placeholder="Job Description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background"
                  rows={4}
                  required
                />
                <textarea
                  placeholder="Requirements"
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background"
                  rows={3}
                />
                <textarea
                  placeholder="Benefits"
                  value={formData.benefits}
                  onChange={(e) => setFormData({ ...formData, benefits: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background"
                  rows={3}
                />
                <Button type="submit" className="w-full">
                  Create Opportunity
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {isLoading ? (
          <div className="flex items-center justify-center h-full min-h-[200px]">
            <div className="text-center">
              <div className="inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mb-2"></div>
              <p className="text-muted-foreground">Loading opportunities...</p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {opportunities.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <p>No opportunities yet</p>
              </div>
            ) : (
              opportunities.map((opp) => (
                <Card key={opp.id} className="border-2 hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{opp.title}</h3>
                        <p className="text-muted-foreground">{opp.company}</p>
                        <p className="text-sm text-muted-foreground mt-2">
                          {opp.location} • {opp.job_type} • Deadline: {new Date(opp.application_deadline).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <Button onClick={() => router.push(`/admin/opportunities/${opp.id}`)} variant="outline" size="sm">
                          Edit
                        </Button>
                        <Button onClick={() => handleDelete(opp.id)} variant="destructive" size="sm">
                          Delete
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}
