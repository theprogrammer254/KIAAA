"use client"

import { createClient } from "@/lib/supabase/client"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Footer } from "@/components/footer"
import { DashboardSkeleton } from "@/components/dashboard-skeleton"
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
        // Check approval status
        if (profileData.payment_status === "unpaid") {
          router.push("/auth/payment")
          return
        } else if (profileData.approval_status !== "approved") {
          router.push("/auth/pending-approval")
          return
        }
        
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
        <main className="bg-muted/30 min-h-screen">
          {/* Hero Banner */}
          <div className="bg-gradient-to-r from-primary via-secondary to-accent text-white py-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:50px_50px]" />
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="animate-pulse">
                <div className="h-8 bg-white/20 rounded-lg w-64 mb-2"></div>
                <div className="h-6 bg-white/20 rounded-lg w-96"></div>
              </div>
            </div>
          </div>
          <DashboardSkeleton />
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-muted/30 min-h-screen">
        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-primary via-secondary to-accent text-white py-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:50px_50px]" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Welcome back, {profile?.full_name || 'User'}! 👋</h1>
            <p className="text-white/90 text-lg">Manage your profile, track applications, and view your events</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Profile Section */}
          <div className="mb-12">
            <div className="bg-card border-2 border-border rounded-xl p-8 shadow-xl">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="text-3xl font-bold mb-2">My Profile</h2>
                  <p className="text-muted-foreground">Manage your personal information</p>
                </div>
                <Button onClick={() => setIsEditing(!isEditing)} variant="outline" size="lg">
                  {isEditing ? "Cancel" : "✏️ Edit Profile"}
                </Button>
              </div>

              {isEditing ? (
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-semibold mb-2 block">Full Name</label>
                      <input
                        type="text"
                        value={editData.full_name || ""}
                        onChange={(e) => setEditData({ ...editData, full_name: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-border rounded-lg focus:border-primary focus:outline-none transition-colors"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold mb-2 block">Phone</label>
                      <input
                        type="tel"
                        value={editData.phone || ""}
                        onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-border rounded-lg focus:border-primary focus:outline-none transition-colors"
                        placeholder="Enter your phone number"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-sm font-semibold mb-2 block">Organization</label>
                      <input
                        type="text"
                        value={editData.organization || ""}
                        onChange={(e) => setEditData({ ...editData, organization: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-border rounded-lg focus:border-primary focus:outline-none transition-colors"
                        placeholder="Enter your organization"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-semibold mb-2 block">Bio</label>
                    <textarea
                      value={editData.bio || ""}
                      onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-border rounded-lg focus:border-primary focus:outline-none transition-colors"
                      rows={4}
                      placeholder="Tell us about yourself..."
                    />
                  </div>
                  <Button onClick={handleUpdateProfile} className="w-full" size="lg">
                    💾 Save Changes
                  </Button>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1 font-medium">Full Name</p>
                    <p className="font-semibold text-lg">{profile?.full_name || "Not set"}</p>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1 font-medium">Email</p>
                    <p className="font-semibold text-lg">{profile?.email}</p>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1 font-medium">Phone</p>
                    <p className="font-semibold text-lg">{profile?.phone || "Not set"}</p>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1 font-medium">Organization</p>
                    <p className="font-semibold text-lg">{profile?.organization || "Not set"}</p>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg md:col-span-2">
                    <p className="text-sm text-muted-foreground mb-1 font-medium">Bio</p>
                    <p className="font-semibold text-lg">{profile?.bio || "Not set"}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Applications Section */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">💼</span>
              <div>
                <h2 className="text-3xl font-bold">My Applications</h2>
                <p className="text-muted-foreground">Track your opportunity applications</p>
              </div>
            </div>
            {applications.length === 0 ? (
              <div className="bg-card border-2 border-border rounded-xl p-12 text-center shadow-lg">
                <span className="text-6xl mb-4 block">📝</span>
                <p className="text-muted-foreground text-lg mb-6">You haven't applied to any opportunities yet</p>
                <Link href="/opportunities">
                  <Button size="lg">Browse Opportunities →</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {applications.map((app) => (
                  <div key={app.id} className="bg-card border-2 border-border rounded-xl p-6 hover:shadow-xl transition-all">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                      <div className="flex-1">
                        <h3 className="font-bold text-xl mb-2">{app.opportunities?.title}</h3>
                        <p className="text-muted-foreground text-lg mb-3 flex items-center gap-2">
                          <span>🏢</span>
                          {app.opportunities?.company}
                        </p>
                        <p className="text-sm text-muted-foreground flex items-center gap-2">
                          <span>📅</span>
                          Applied: {new Date(app.created_at).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </p>
                      </div>
                      <span
                        className={`px-4 py-2 rounded-full text-sm font-bold uppercase ${
                          app.status === "accepted"
                            ? "bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400"
                            : app.status === "rejected"
                              ? "bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400"
                              : "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400"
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
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">📅</span>
              <div>
                <h2 className="text-3xl font-bold">My Events</h2>
                <p className="text-muted-foreground">View your upcoming events</p>
              </div>
            </div>
            {registrations.length === 0 ? (
              <div className="bg-card border-2 border-border rounded-xl p-12 text-center shadow-lg">
                <span className="text-6xl mb-4 block">🎉</span>
                <p className="text-muted-foreground text-lg mb-6">You haven't registered for any events yet</p>
                <Link href="/events">
                  <Button size="lg">Browse Events →</Button>
                </Link>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {registrations.map((reg) => (
                  <div key={reg.id} className="bg-card border-2 border-border rounded-xl p-6 hover:shadow-xl transition-all">
                    <h3 className="font-bold text-xl mb-4">{reg.events?.title}</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <span className="text-2xl">✅</span>
                        <div>
                          <p className="text-xs text-muted-foreground font-medium">Registered</p>
                          <p className="font-semibold">
                            {new Date(reg.registered_at).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <span className="text-2xl">📆</span>
                        <div>
                          <p className="text-xs text-muted-foreground font-medium">Event Date</p>
                          <p className="font-semibold">
                            {new Date(reg.events?.start_date || "").toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
