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

  // Admins go to admin panel
  if (profile?.role === "admin") {
    redirect("/admin")
  }

  // New flow: Onboarding → Payment → Approval → Dashboard
  // First check onboarding
  if (!profile?.onboarding_completed) {
    redirect("/auth/onboarding")
  }
  
  // Then check payment
  if (profile?.payment_status === "unpaid") {
    redirect("/auth/payment")
  }
  
  // Then check approval
  if (profile?.approval_status === "rejected") {
    redirect("/auth/login?error=rejected")
  }
  if (profile?.approval_status !== "approved") {
    redirect("/auth/pending-approval")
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
