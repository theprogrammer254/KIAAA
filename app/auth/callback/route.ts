import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get("code")

  if (code) {
    const supabase = await createClient()
    await supabase.auth.exchangeCodeForSession(code)
    
    // Check user's approval status and role
    const { data: { user } } = await supabase.auth.getUser()
    
    if (user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("approval_status, payment_status, role")
        .eq("id", user.id)
        .single()
      
      if (profile) {
        // Redirect admins to admin panel
        if (profile.role === "admin") {
          return NextResponse.redirect(new URL("/admin", request.url))
        }
        
        // Redirect regular users based on status
        if (profile.payment_status === "unpaid") {
          return NextResponse.redirect(new URL("/auth/payment", request.url))
        } else if (profile.approval_status !== "approved") {
          return NextResponse.redirect(new URL("/auth/pending-approval", request.url))
        }
      }
    }
  }

  return NextResponse.redirect(new URL("/dashboard", request.url))
}
