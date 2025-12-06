import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get("code")
  const next = searchParams.get("next") ?? "/dashboard"

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    
    if (error) {
      console.error("Auth callback error:", error)
      return NextResponse.redirect(new URL("/auth/login?error=auth_callback_error", origin))
    }
    
    // Check user's approval status and role
    const { data: { user } } = await supabase.auth.getUser()
    
    if (user) {
      // Check if profile exists
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("approval_status, payment_status, role, full_name, onboarding_completed")
        .eq("id", user.id)
        .single()
      
      // If profile doesn't exist (new Google user), the database trigger should create it
      // But we should wait a moment and check again, or create it manually
      if (profileError || !profile) {
        // Profile might be created by trigger, let's try to update it with Google user data
        const fullName = user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split("@")[0]
        
        // Upsert profile for Google OAuth users
        await supabase
          .from("profiles")
          .upsert({
            id: user.id,
            email: user.email,
            full_name: fullName,
            avatar_url: user.user_metadata?.avatar_url || user.user_metadata?.picture,
            payment_status: "unpaid",
            approval_status: "pending_payment",
            role: "member",
            onboarding_completed: false,
          }, {
            onConflict: "id"
          })
        
        // New flow: Redirect new users to onboarding first
        return NextResponse.redirect(new URL("/auth/onboarding", origin))
      }
      
      if (profile) {
        // Redirect admins to admin panel - admins bypass all checks
        if (profile.role === "admin") {
          return NextResponse.redirect(new URL("/admin", origin))
        }
        
        // New flow: Onboarding → Payment → Approval → Dashboard
        if (!profile.onboarding_completed) {
          return NextResponse.redirect(new URL("/auth/onboarding", origin))
        }
        
        if (profile.payment_status === "unpaid") {
          return NextResponse.redirect(new URL("/auth/payment", origin))
        }
        
        if (profile.approval_status !== "approved") {
          return NextResponse.redirect(new URL("/auth/pending-approval", origin))
        }
      }
    }
    
    return NextResponse.redirect(new URL(next, origin))
  }

  // No code present, redirect to login
  return NextResponse.redirect(new URL("/auth/login", origin))
}
