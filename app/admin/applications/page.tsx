"use client"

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
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-background sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-coffee-brown">Review Applications</h1>
          <Button onClick={() => router.push("/admin")}>Back to Dashboard</Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {isLoading ? (
          <p className="text-muted-foreground">Loading...</p>
        ) : (
          <div className="space-y-4">
            {applications.map((app) => (
              <div key={app.id} className="border border-border rounded-lg p-6">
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
                    {app.status}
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
                    className="text-green-600"
                  >
                    Accept
                  </Button>
                  <Button
                    onClick={() => updateStatus(app.id, "rejected")}
                    variant="outline"
                    size="sm"
                    className="text-red-600"
                  >
                    Reject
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
