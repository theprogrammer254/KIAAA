"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createClient } from "@/lib/supabase/client"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface UserProfile {
  id: string
  email: string
  full_name: string
  phone: string
  bio: string
  avatar_url: string
  role: string
  organization: string
  created_at: string
  updated_at: string
  approval_status: string
  payment_status: string
  payment_confirmed_at: string | null
  approved_at: string | null
  approved_by: string | null
}

interface Membership {
  id: string
  membership_type: string
  status: string
  start_date: string
  end_date: string | null
  created_at: string
}

interface Application {
  id: string
  status: string
  created_at: string
  opportunities: {
    title: string
    company: string
  }
}

interface EventRegistration {
  id: string
  registered_at: string
  attended: boolean
  events: {
    title: string
    start_date: string
  }
}

export default function UserDetailPage() {
  const params = useParams()
  const router = useRouter()
  const userId = params.id as string

  const [user, setUser] = useState<UserProfile | null>(null)
  const [membership, setMembership] = useState<Membership | null>(null)
  const [applications, setApplications] = useState<Application[]>([])
  const [events, setEvents] = useState<EventRegistration[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState<Partial<UserProfile>>({})

  useEffect(() => {
    fetchUserData()
  }, [userId])

  const fetchUserData = async () => {
    const supabase = createClient()

    // Fetch user profile
    const { data: profileData } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single()

    if (profileData) {
      setUser(profileData as UserProfile)
      setEditData(profileData)
    }

    // Fetch membership
    const { data: membershipData } = await supabase
      .from("memberships")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(1)
      .single()

    if (membershipData) {
      setMembership(membershipData as Membership)
    }

    // Fetch applications
    const { data: appsData } = await supabase
      .from("applications")
      .select("id, status, created_at, opportunities(title, company)")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })

    if (appsData) {
      setApplications(appsData as unknown as Application[])
    }

    // Fetch event registrations
    const { data: eventsData } = await supabase
      .from("event_registrations")
      .select("id, registered_at, attended, events(title, start_date)")
      .eq("user_id", userId)
      .order("registered_at", { ascending: false })

    if (eventsData) {
      setEvents(eventsData as unknown as EventRegistration[])
    }

    setIsLoading(false)
  }

  const handleUpdateUser = async () => {
    const supabase = createClient()
    const { error } = await supabase
      .from("profiles")
      .update(editData)
      .eq("id", userId)

    if (error) {
      alert("Error updating user: " + error.message)
    } else {
      alert("User updated successfully!")
      setIsEditing(false)
      fetchUserData()
    }
  }

  const handleApprove = async () => {
    if (user?.payment_status !== "paid") {
      alert("Cannot approve: User has not confirmed payment yet!")
      return
    }

    if (!confirm("Approve this member? This will create a membership record and grant dashboard access.")) return

    const supabase = createClient()
    const { data: { user: currentUser } } = await supabase.auth.getUser()

    // Update profile
    const { error: profileError } = await supabase
      .from("profiles")
      .update({
        approval_status: "approved",
        approved_at: new Date().toISOString(),
        approved_by: currentUser?.id
      })
      .eq("id", userId)

    if (profileError) {
      alert("Error approving user: " + profileError.message)
      return
    }

    // Create membership
    const { error: membershipError } = await supabase
      .from("memberships")
      .insert({
        user_id: userId,
        membership_type: "student",
        status: "active",
        start_date: new Date().toISOString().split('T')[0],
      })

    if (membershipError) {
      alert("User approved but error creating membership: " + membershipError.message)
    } else {
      alert("Member approved successfully!")
    }

    fetchUserData()
  }

  const handleReject = async () => {
    const reason = prompt("Reason for rejection (optional):")
    if (reason === null) return

    const supabase = createClient()
    const { data: { user: currentUser } } = await supabase.auth.getUser()

    const { error } = await supabase
      .from("profiles")
      .update({
        approval_status: "rejected",
        approved_at: new Date().toISOString(),
        approved_by: currentUser?.id
      })
      .eq("id", userId)

    if (error) {
      alert("Error rejecting user: " + error.message)
    } else {
      alert("Member rejected successfully!")
      fetchUserData()
    }
  }

  const handleDeleteUser = async () => {
    if (!confirm("Are you sure you want to delete this user? This action cannot be undone.")) return

    const supabase = createClient()
    const { error } = await supabase.from("profiles").delete().eq("id", userId)

    if (error) {
      alert("Error deleting user: " + error.message)
    } else {
      alert("User deleted successfully!")
      router.push("/admin/users")
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <div className="text-center">
          <div className="inline-block w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-muted-foreground">Loading user details...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">User Not Found</h2>
        <Button onClick={() => router.push("/admin/users")}>Back to Users</Button>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Button variant="ghost" onClick={() => router.push("/admin/users")} className="mb-2">
            ← Back to Users
          </Button>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            User Profile
          </h1>
          <p className="text-muted-foreground mt-2">View and manage user information</p>
        </div>
        <div className="flex gap-2">
          {user.approval_status === "pending_approval" && user.payment_status === "paid" && (
            <>
              <Button onClick={handleApprove} className="bg-green-600 hover:bg-green-700">
                ✅ Approve
              </Button>
              <Button onClick={handleReject} variant="destructive">
                ❌ Reject
              </Button>
            </>
          )}
          <Button onClick={handleDeleteUser} variant="destructive">
            Delete User
          </Button>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Account Status</CardDescription>
          </CardHeader>
          <CardContent>
            <span
              className={`px-3 py-1.5 rounded-full text-sm font-semibold ${
                user.approval_status === "approved"
                  ? "bg-green-100 text-green-700"
                  : user.approval_status === "pending_approval"
                  ? "bg-blue-100 text-blue-700"
                  : user.approval_status === "pending_payment"
                  ? "bg-amber-100 text-amber-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {user.approval_status === "approved"
                ? "✅ Approved"
                : user.approval_status === "pending_approval"
                ? "⏳ Pending"
                : user.approval_status === "pending_payment"
                ? "💳 Unpaid"
                : "❌ Rejected"}
            </span>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Payment Status</CardDescription>
          </CardHeader>
          <CardContent>
            <span
              className={`px-3 py-1.5 rounded-full text-sm font-semibold ${
                user.payment_status === "paid"
                  ? "bg-green-100 text-green-700"
                  : "bg-amber-100 text-amber-700"
              }`}
            >
              {user.payment_status === "paid" ? "✅ Paid" : "💳 Unpaid"}
            </span>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>User Role</CardDescription>
          </CardHeader>
          <CardContent>
            <span className="px-3 py-1.5 rounded-full text-sm font-semibold bg-blue-100 text-blue-700">
              {user.role === "admin" ? "👑 Admin" : "👤 Member"}
            </span>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Member Since</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-bold">{new Date(user.created_at).toLocaleDateString()}</p>
          </CardContent>
        </Card>
      </div>

      {/* Profile Information */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-2xl">Profile Information</CardTitle>
              <CardDescription>User's personal details</CardDescription>
            </div>
            <Button onClick={() => setIsEditing(!isEditing)} variant="outline">
              {isEditing ? "Cancel" : "✏️ Edit"}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {isEditing ? (
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Full Name</Label>
                  <Input
                    value={editData.full_name || ""}
                    onChange={(e) => setEditData({ ...editData, full_name: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input value={user.email} disabled className="bg-muted" />
                </div>
                <div>
                  <Label>Phone</Label>
                  <Input
                    value={editData.phone || ""}
                    onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Organization</Label>
                  <Input
                    value={editData.organization || ""}
                    onChange={(e) => setEditData({ ...editData, organization: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Role</Label>
                  <select
                    value={editData.role || "user"}
                    onChange={(e) => setEditData({ ...editData, role: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-lg"
                  >
                    <option value="user">Member</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </div>
              <div>
                <Label>Bio</Label>
                <textarea
                  value={editData.bio || ""}
                  onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg"
                  rows={4}
                />
              </div>
              <Button onClick={handleUpdateUser} className="w-full">
                💾 Save Changes
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Full Name</p>
                <p className="font-semibold text-lg">{user.full_name || "Not set"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Email</p>
                <p className="font-semibold text-lg">{user.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Phone</p>
                <p className="font-semibold text-lg">{user.phone || "Not set"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Organization</p>
                <p className="font-semibold text-lg">{user.organization || "Not set"}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-muted-foreground mb-1">Bio</p>
                <p className="font-semibold text-lg">{user.bio || "Not set"}</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Membership Information */}
      {membership && (
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Membership</CardTitle>
            <CardDescription>Active membership details</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Type</p>
                <p className="font-semibold text-lg capitalize">{membership.membership_type}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Status</p>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    membership.status === "active"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {membership.status}
                </span>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Start Date</p>
                <p className="font-semibold text-lg">{new Date(membership.start_date).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">End Date</p>
                <p className="font-semibold text-lg">{membership.end_date ? new Date(membership.end_date).toLocaleDateString() : "N/A"}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Applications */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Applications ({applications.length})</CardTitle>
          <CardDescription>User's opportunity applications</CardDescription>
        </CardHeader>
        <CardContent>
          {applications.length === 0 ? (
            <p className="text-center py-8 text-muted-foreground">No applications yet</p>
          ) : (
            <div className="space-y-4">
              {applications.map((app) => (
                <div key={app.id} className="border rounded-lg p-4 hover:bg-muted/30 transition-colors">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-lg">{app.opportunities.title}</h4>
                      <p className="text-sm text-muted-foreground">{app.opportunities.company}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Applied: {new Date(app.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        app.status === "accepted"
                          ? "bg-green-100 text-green-700"
                          : app.status === "rejected"
                          ? "bg-red-100 text-red-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {app.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Event Registrations */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Event Registrations ({events.length})</CardTitle>
          <CardDescription>User's event attendance</CardDescription>
        </CardHeader>
        <CardContent>
          {events.length === 0 ? (
            <p className="text-center py-8 text-muted-foreground">No event registrations yet</p>
          ) : (
            <div className="space-y-4">
              {events.map((event) => (
                <div key={event.id} className="border rounded-lg p-4 hover:bg-muted/30 transition-colors">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-lg">{event.events.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        Event Date: {new Date(event.events.start_date).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Registered: {new Date(event.registered_at).toLocaleDateString()}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        event.attended
                          ? "bg-green-100 text-green-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {event.attended ? "✅ Attended" : "📅 Registered"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
