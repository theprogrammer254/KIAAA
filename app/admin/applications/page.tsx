ter"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface Application {
  id: string
  user_id: string
  opportunity_id: string
  status: string
  created_at: string
  profiles?: { full_name: string; email: string }
  opportunities?: { title: string; company: string }
}

export default function AdminApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    fetchApplications()
  }, [])

  const fetchApplications = async () => {
    const supabase = createClient()
    const { data } = await supabase
      .from("applications")
      .select("*, profiles(full_name, email), opportunities(title, company)")
      .order("created_at", { ascending: false })

    if (data) {
      setApplications(data as Application[])
    }
    setIsLoading(false)
  }

  const updateStatus = async (id: string, status: string) => {
    const supabase = createClient()
    await supabase.from("applications").update({ status }).eq("id", id)
    fetchApplications()
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Application Management
        </h1>
        <p className="text-muted-foreground mt-2">
          Review and manage job applications
        </p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-full min-h-[400px]">
          <div className="text-center">
            <div className="inline-block w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-muted-foreground">Loading applications...</p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {applications.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <p>No applications yet</p>
            </div>
          ) : (
            applications.map((app) => (
              <div key={app.id} className="border border-border rounded-lg p-6 bg-card hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-lg">{app.opportunities?.title}</h3>
                    <p className="text-muted-foreground">{app.opportunities?.company}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      app.status === "accepted"
                        ? "bg-green-100 text-green-800"
                        : app.status === "rejected"
                          ? "bg-red-100 text-red-800"
                          : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {app.status || "pending"}
                  </span>
                </div>
                <div className="mb-4">
                  <p className="text-sm">
                    <strong>Applicant:</strong> {app.profiles?.full_name} ({app.profiles?.email})
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Applied: {new Date(app.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => updateStatus(app.id, "accepted")}
                    variant="outline"
                    size="sm"
                    className="text-green-600 hover:bg-green-50"
                  >
                    Accept
                  </Button>
                  <Button
                    onClick={() => updateStatus(app.id, "rejected")}
                    variant="outline"
                    size="sm"
                    className="text-red-600 hover:bg-red-50"
                  >
                    Reject
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
