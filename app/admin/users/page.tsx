"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { createClient } from "@/lib/supabase/client"
import { useEffect, useState } from "react"

interface User {
  id: string
  email: string
  full_name: string
  role: string
  created_at: string
  phone: string
  approval_status: string
  payment_status: string
  payment_confirmed_at: string | null
  approved_at: string | null
  approved_by: string | null
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [filteredUsers, setFilteredUsers] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterRole, setFilterRole] = useState("all")
  const [filterApprovalStatus, setFilterApprovalStatus] = useState("all")

  useEffect(() => {
    fetchUsers()
  }, [])

  useEffect(() => {
    let filtered = users

    if (searchTerm) {
      filtered = filtered.filter(
        (user) =>
          user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.full_name?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (filterRole !== "all") {
      filtered = filtered.filter((user) => user.role === filterRole)
    }

    if (filterApprovalStatus !== "all") {
      filtered = filtered.filter((user) => user.approval_status === filterApprovalStatus)
    }

    setFilteredUsers(filtered)
  }, [searchTerm, filterRole, filterApprovalStatus, users])

  const fetchUsers = async () => {
    const supabase = createClient()
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false })

    if (data) {
      setUsers(data as User[])
      setFilteredUsers(data as User[])
    }
    setIsLoading(false)
  }

  const updateUserRole = async (userId: string, newRole: string) => {
    const supabase = createClient()
    const { error } = await supabase
      .from("profiles")
      .update({ role: newRole })
      .eq("id", userId)

    if (!error) {
      fetchUsers()
    }
  }

  const deleteUser = async (userId: string) => {
    if (confirm("Are you sure you want to delete this user? This action cannot be undone.")) {
      const supabase = createClient()
      await supabase.from("profiles").delete().eq("id", userId)
      fetchUsers()
    }
  }

  const approveMember = async (userId: string) => {
    // Find the user
    const user = users.find(u => u.id === userId)
    
    // Check payment status first
    if (user?.payment_status !== "paid") {
      alert("Cannot approve: User has not confirmed payment yet!")
      return
    }
    
    if (!confirm("Approve this member? This will create a membership record and grant dashboard access.")) return
    
    const supabase = createClient()
    
    // Get current user ID for approved_by
    const { data: { user: currentUser } } = await supabase.auth.getUser()
    
    // Update profile approval status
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

    // Create membership record
    const { error: membershipError } = await supabase
      .from("memberships")
      .insert({
        user_id: userId,
        membership_type: "student", // Default, can be changed later
        status: "active",
        start_date: new Date().toISOString().split('T')[0], // Today's date in YYYY-MM-DD format
      })

    if (membershipError) {
      alert("User approved but error creating membership: " + membershipError.message)
    } else {
      alert("Member approved successfully! They can now access the dashboard.")
    }
    
    fetchUsers()
  }

  const rejectMember = async (userId: string) => {
    const reason = prompt("Reason for rejection (optional):")
    if (reason === null) return // User cancelled
    
    const supabase = createClient()
    
    // Get current user ID for approved_by (we'll use same field for rejected_by)
    const { data: { user } } = await supabase.auth.getUser()
    
    const { error } = await supabase
      .from("profiles")
      .update({ 
        approval_status: "rejected",
        approved_at: new Date().toISOString(),
        approved_by: user?.id
      })
      .eq("id", userId)

    if (error) {
      alert("Error rejecting user: " + error.message)
    } else {
      alert("Member rejected successfully!")
      fetchUsers()
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <div className="text-center">
          <div className="inline-block w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-muted-foreground">Loading users...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          User Management
        </h1>
        <p className="text-muted-foreground mt-2">
          Manage platform users, roles, and permissions
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Total Users</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{users.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Admins</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {users.filter((u) => u.role === "admin").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Approved Members</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">
              {users.filter((u) => u.approval_status === "approved").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Pending Payment</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-amber-600">
              {users.filter((u) => u.approval_status === "pending_payment").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Pending Approval</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">
              {users.filter((u) => u.approval_status === "pending_approval" && u.payment_status === "paid").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Rejected</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">
              {users.filter((u) => u.approval_status === "rejected").length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>User Directory</CardTitle>
          <CardDescription>Search and filter users</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="md:col-span-2 relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xl">
                🔍
              </span>
              <Input
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12"
              />
            </div>
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="px-4 py-2 border border-border rounded-lg bg-background font-medium"
            >
              <option value="all">All Roles</option>
              <option value="admin">Admins</option>
              <option value="user">Members</option>
            </select>
            <select
              value={filterApprovalStatus}
              onChange={(e) => setFilterApprovalStatus(e.target.value)}
              className="px-4 py-2 border border-border rounded-lg bg-background font-medium"
            >
              <option value="all">All Status</option>
              <option value="pending_payment">💳 Pending Payment</option>
              <option value="pending_approval">⏳ Pending Approval</option>
              <option value="approved">✅ Approved</option>
              <option value="rejected">❌ Rejected</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50 border-b">
                <tr>
                  <th className="text-left p-4 font-semibold">User</th>
                  <th className="text-left p-4 font-semibold">Email</th>
                  <th className="text-left p-4 font-semibold">Phone</th>
                  <th className="text-left p-4 font-semibold">Role</th>
                  <th className="text-left p-4 font-semibold">Payment</th>
                  <th className="text-left p-4 font-semibold">Status</th>
                  <th className="text-left p-4 font-semibold">Joined</th>
                  <th className="text-left p-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center py-12 text-muted-foreground">
                      No users found
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user) => (
                    <tr key={user.id} className="border-b hover:bg-muted/30 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                            {user.full_name?.[0] || user.email?.[0]?.toUpperCase() || "?"}
                          </div>
                          <div>
                            <p className="font-semibold">{user.full_name || "No name"}</p>
                            <p className="text-xs text-muted-foreground">ID: {user.id.slice(0, 8)}...</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-sm">{user.email}</td>
                      <td className="p-4 text-sm">{user.phone || "N/A"}</td>
                      <td className="p-4">
                        <select
                          value={user.role || "user"}
                          onChange={(e) => updateUserRole(user.id, e.target.value)}
                          className="px-3 py-1.5 border border-border rounded-lg text-sm bg-background font-medium"
                        >
                          <option value="user">Member</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                            user.payment_status === "paid"
                              ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                              : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                          }`}
                        >
                          {user.payment_status === "paid" ? "✅ Paid" : "💳 Unpaid"}
                        </span>
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                            user.approval_status === "approved"
                              ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                              : user.approval_status === "pending_approval"
                              ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                              : user.approval_status === "pending_payment"
                              ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                              : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                          }`}
                        >
                          {user.approval_status === "approved"
                            ? "✅ Approved"
                            : user.approval_status === "pending_approval"
                            ? "⏳ Pending Review"
                            : user.approval_status === "pending_payment"
                            ? "💳 Pending Payment"
                            : "❌ Rejected"}
                        </span>
                      </td>
                      <td className="p-4 text-sm">
                        {new Date(user.created_at).toLocaleDateString()}
                      </td>
                      <td className="p-4">
                        <div className="flex gap-2 flex-wrap">
                          {user.approval_status === "pending_payment" && (
                            <span className="text-xs text-muted-foreground italic">
                              Waiting for payment...
                            </span>
                          )}
                          {user.approval_status === "pending_approval" && user.payment_status === "paid" && (
                            <>
                              <Button
                                variant="default"
                                size="sm"
                                onClick={() => approveMember(user.id)}
                                className="bg-green-600 hover:bg-green-700"
                              >
                                ✅ Approve
                              </Button>
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => rejectMember(user.id)}
                              >
                                ❌ Reject
                              </Button>
                            </>
                          )}
                          {user.approval_status === "approved" && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => alert("View user details (to be implemented)")}
                            >
                              👁️ View
                            </Button>
                          )}
                          {user.approval_status === "rejected" && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => approveMember(user.id)}
                            >
                              🔄 Re-approve
                            </Button>
                          )}
                          {user.role !== "admin" && (
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => deleteUser(user.id)}
                            >
                              🗑️ Delete
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
