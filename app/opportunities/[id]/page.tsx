"use client"

import { createClient } from "@/lib/supabase/client"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { useParams, useRouter } from "next/navigation"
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
  requirements: string
  benefits: string
  application_deadline: string
}

export default function OpportunityDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [opportunity, setOpportunity] = useState<Opportunity | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [hasApplied, setHasApplied] = useState(false)
  const [isApplying, setIsApplying] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      const supabase = createClient()

      // Get current user
      const {
        data: { user },
      } = await supabase.auth.getUser()
      setUser(user)

      // Fetch opportunity
      const { data: oppData } = await supabase.from("opportunities").select("*").eq("id", params.id).single()

      if (oppData) {
        setOpportunity(oppData as Opportunity)

        // Check if user has already applied
        if (user) {
          const { data: applicationData } = await supabase
            .from("applications")
            .select("*")
            .eq("user_id", user.id)
            .eq("opportunity_id", params.id)
            .single()

          setHasApplied(!!applicationData)
        }
      }

      setIsLoading(false)
    }

    fetchData()
  }, [params.id])

  const handleApply = async () => {
    if (!user) {
      router.push("/auth/login")
      return
    }

    setIsApplying(true)
    const supabase = createClient()

    const { error } = await supabase.from("applications").insert({
      user_id: user.id,
      opportunity_id: params.id,
      status: "pending",
    })

    if (!error) {
      setHasApplied(true)
    }
    setIsApplying(false)
  }

  if (isLoading) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </>
    )
  }

  if (!opportunity) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-muted-foreground">Opportunity not found</p>
        </div>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main>
        <section className="bg-coffee-brown text-white py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-2">{opportunity.title}</h1>
            <p className="text-ghost-white text-lg">{opportunity.company}</p>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold mb-4">About This Position</h2>
                  <p className="text-muted-foreground whitespace-pre-wrap">{opportunity.description}</p>
                </div>

                <div className="mb-8">
                  <h2 className="text-2xl font-bold mb-4">Requirements</h2>
                  <p className="text-muted-foreground whitespace-pre-wrap">{opportunity.requirements}</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Benefits</h2>
                  <p className="text-muted-foreground whitespace-pre-wrap">{opportunity.benefits}</p>
                </div>
              </div>

              <div>
                <div className="border border-border rounded-lg p-6 sticky top-20">
                  <div className="space-y-4 mb-6">
                    <div>
                      <p className="text-sm text-muted-foreground">Job Type</p>
                      <p className="font-semibold">{opportunity.job_type}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-semibold">{opportunity.location}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Duration</p>
                      <p className="font-semibold">{opportunity.duration}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Salary Range</p>
                      <p className="font-semibold">{opportunity.salary_range || "Competitive"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Application Deadline</p>
                      <p className="font-semibold">{new Date(opportunity.application_deadline).toLocaleDateString()}</p>
                    </div>
                  </div>

                  <Button onClick={handleApply} disabled={hasApplied || isApplying} className="w-full" size="lg">
                    {hasApplied ? "Already Applied" : isApplying ? "Applying..." : "Apply Now"}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="bg-background border-t border-border py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Kenya Internship and Attachment Association. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </>
  )
}
