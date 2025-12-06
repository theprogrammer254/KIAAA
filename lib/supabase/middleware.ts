import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) => supabaseResponse.cookies.set(name, value, options))
        },
      },
    },
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Redirect to login if accessing protected routes without auth
  if (request.nextUrl.pathname.startsWith("/admin") && !user) {
    const url = request.nextUrl.clone()
    url.pathname = "/auth/login"
    return NextResponse.redirect(url)
  }

  // Verify admin role for /admin routes
  if (user && request.nextUrl.pathname.startsWith("/admin")) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single()

    if (!profile || profile.role !== "admin") {
      const url = request.nextUrl.clone()
      url.pathname = "/dashboard"
      return NextResponse.redirect(url)
    }
  }

  // Check approval status and onboarding for dashboard access
  if (user && request.nextUrl.pathname.startsWith("/dashboard")) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("approval_status, payment_status, role, onboarding_completed")
      .eq("id", user.id)
      .single()

    // Redirect admins from dashboard to admin panel
    if (profile && profile.role === "admin") {
      const url = request.nextUrl.clone()
      url.pathname = "/admin"
      return NextResponse.redirect(url)
    }

    if (profile && profile.role !== "admin") {
      // Redirect to payment if not paid
      if (profile.payment_status === "unpaid") {
        const url = request.nextUrl.clone()
        url.pathname = "/auth/payment"
        return NextResponse.redirect(url)
      }

      // Redirect to pending approval if not approved
      if (profile.approval_status !== "approved" && profile.payment_status === "paid") {
        const url = request.nextUrl.clone()
        url.pathname = "/auth/pending-approval"
        return NextResponse.redirect(url)
      }

      // Redirect to onboarding if approved but not completed onboarding
      if (profile.approval_status === "approved" && !profile.onboarding_completed) {
        const url = request.nextUrl.clone()
        url.pathname = "/auth/onboarding"
        return NextResponse.redirect(url)
      }
    }
  }

  // Protect onboarding page - only approved users who haven't completed onboarding can access
  if (user && request.nextUrl.pathname.startsWith("/auth/onboarding")) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("approval_status, payment_status, role, onboarding_completed")
      .eq("id", user.id)
      .single()

    if (profile) {
      // Redirect admins to admin panel
      if (profile.role === "admin") {
        const url = request.nextUrl.clone()
        url.pathname = "/admin"
        return NextResponse.redirect(url)
      }

      // Redirect to payment if not paid
      if (profile.payment_status === "unpaid") {
        const url = request.nextUrl.clone()
        url.pathname = "/auth/payment"
        return NextResponse.redirect(url)
      }

      // Redirect to pending approval if not approved
      if (profile.approval_status !== "approved" && profile.payment_status === "paid") {
        const url = request.nextUrl.clone()
        url.pathname = "/auth/pending-approval"
        return NextResponse.redirect(url)
      }

      // If already completed onboarding, redirect to dashboard
      if (profile.onboarding_completed) {
        const url = request.nextUrl.clone()
        url.pathname = "/dashboard"
        return NextResponse.redirect(url)
      }
    }
  }

  return supabaseResponse
}
