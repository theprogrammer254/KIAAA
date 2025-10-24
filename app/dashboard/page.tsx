"use client"

import { createClient } from "@/lib/supabase/client"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface UserProfile {
  id: string
  full_name: string
  email: string
  phone: string
  bio: string
  organization: string
}

interface Application {
  id: string
  opportunity_id: string
  status: string
  created_at: string
  opportunities?: { title: string; company: string }
}

interface EventRegistration {
  id: string
  event_id: string
  registered_at: string
  events?: { title: string; start_date: string }
}

export default function DashboardPage() {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [applications, setApplications] = useState<Application[]>([])
  const [registrations, setRegistrations] = useState<EventRegistration[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState<Partial<UserProfile>>({})
  const router = useRouter()

  useEffect(() => {
    const fetchData = async () => {
      const supabase = createClient()

      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push("/auth/login")
        return
      }

      // Fetch profile
      const { data: profileData } = await supabase.from("profiles").select("*").eq("id", user.id).single()

      if (profileData) {
        setProfile(profileData as UserProfile)
        setEditData(profileData)
      }

      // Fetch applications
      const { data: appData } = await supabase
        .from("applications")
        .select("*, opportunities(title, company)")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })

      if (appData) {
        setApplications(appData as Application[])
      }

      // Fetch event registrations
      const { data: regData } = await supabase
        .from("event_registrations")
        .select("*, events(title, start_date)")
        .eq("user_id", user.id)
        .order("registered_at", { ascending: false })

      if (regData) {
        setRegistrations(regData as EventRegistration[])
      }

      setIsLoading(false)
    }

    fetchData()
  }, [router])

  const handleUpdateProfile = async () => {
    const supabase = createClient()
    const { error } = await supabase.from("profiles").update(editData).eq("id", profile?.id)

    if (!error) {
      setProfile({ ...profile, ...editData } as UserProfile)
      setIsEditing(false)
    }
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

  return (
    <>
      <Navbar />
      <main className="bg-background min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Profile Section */}
          <div className="mb-12">
            <div className="border border-border rounded-lg p-8">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold">My Profile</h2>
                <Button onClick={() => setIsEditing(!isEditing)} variant="outline">
                  {isEditing ? "Cancel" : "Edit Profile"}
                </Button>
              </div>

              {isEditing ? (
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Full Name</label>
                      <input
                        type="text"
                        value={editData.full_name || ""}
                        onChange={(e) => setEditData({ ...editData, full_name: e.target.value })}
                        className="w-full px-4 py-2 border border-border rounded-lg mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Phone</label>
                      <input
                        type="tel"
                        value={editData.phone || ""}
                        onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                        className="w-full px-4 py-2 border border-border rounded-lg mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Organization</label>
                      <input
                        type="text"
                        value={editData.organization || ""}
                        onChange={(e) => setEditData({ ...editData, organization: e.target.value })}
                        className="w-full px-4 py-2 border border-border rounded-lg mt-1"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Bio</label>
                    <textarea
                      value={editData.bio || ""}
                      onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                      className="w-full px-4 py-2 border border-border rounded-lg mt-1"
                      rows={4}
                    />
                  </div>
                  <Button onClick={handleUpdateProfile} className="w-full">
                    Save Changes
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Full Name</p>
                    <p className="font-medium">{profile?.full_name || "Not set"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{profile?.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium">{profile?.phone || "Not set"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Organization</p>
                    <p className="font-medium">{profile?.organization || "Not set"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Bio</p>
                    <p className="font-medium">{profile?.bio || "Not set"}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Applications Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">My Applications</h2>
            {applications.length === 0 ? (
              <div className="border border-border rounded-lg p-8 text-center">
                <p className="text-muted-foreground mb-4">You haven't applied to any opportunities yet</p>
                <Link href="/opportunities">
                  <Button>Browse Opportunities</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {applications.map((app) => (
                  <div key={app.id} className="border border-border rounded-lg p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-lg">{app.opportunities?.title}</h3>
                        <p className="text-muted-foreground">{app.opportunities?.company}</p>
                        <p className="text-sm text-muted-foreground mt-2">
                          Applied: {new Date(app.created_at).toLocaleDateString()}
                        </p>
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
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Event Registrations Section */}
          <div>
            <h2 className="text-2xl font-bold mb-6">My Events</h2>
            {registrations.length === 0 ? (
              <div className="border border-border rounded-lg p-8 text-center">
                <p className="text-muted-foreground mb-4">You haven't registered for any events yet</p>
                <Link href="/events">
                  <Button>Browse Events</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {registrations.map((reg) => (
                  <div key={reg.id} className="border border-border rounded-lg p-6">
                    <h3 className="font-semibold text-lg">{reg.events?.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2">
                      Registered: {new Date(reg.registered_at).toLocaleDateString()}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Event Date: {new Date(reg.events?.start_date || "").toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  )
}
