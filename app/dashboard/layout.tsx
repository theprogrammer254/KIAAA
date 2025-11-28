import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { DashboardSidebar } from "@/components/dashboard/sidebar"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single()

  // Redirect based on status
  if (profile?.approval_status === "pending_payment") {
    redirect("/auth/payment")
  }
  if (profile?.approval_status === "pending_approval") {
    redirect("/auth/pending-approval")
  }
  if (profile?.approval_status === "rejected") {
    redirect("/auth/login?error=rejected")
  }
  if (profile?.role === "admin") {
    redirect("/admin")
  }

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
      <DashboardSidebar user={profile} />
      <main className="flex-1 p-4 lg:p-8 overflow-auto">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
