"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function PendingApprovalPage() {
  const [profile, setProfile] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const checkApprovalStatus = async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) {
        router.push("/auth/login")
        return
      }

      const { data: profileData } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single()

      if (profileData) {
        setProfile(profileData)
        
        // Redirect based on status
        if (profileData.approval_status === "approved") {
          // If approved but onboarding not completed, go to onboarding
          if (!profileData.onboarding_completed) {
            router.push("/auth/onboarding")
          } else {
            router.push("/dashboard")
          }
        } else if (profileData.payment_status === "unpaid") {
          router.push("/auth/payment")
        }
      }

      setIsLoading(false)
    }

    checkApprovalStatus()

    // Poll for approval status every 30 seconds
    const interval = setInterval(checkApprovalStatus, 30000)

    return () => clearInterval(interval)
  }, [router])

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
  }

  const handleRefresh = () => {
    window.location.reload()
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  const isRejected = profile?.approval_status === "rejected"

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <Card className="border-2 shadow-2xl">
          <CardContent className="p-12">
            <div className="text-center space-y-6">
              {/* Icon */}
              <div className="inline-block p-6 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full animate-pulse">
                <span className="text-7xl">{isRejected ? "❌" : "⏳"}</span>
              </div>

              {/* Status */}
              {isRejected ? (
                <>
                  <h1 className="text-4xl font-bold text-red-600 mb-2">
                    Application Rejected
                  </h1>
                  <p className="text-lg text-muted-foreground mb-6">
                    Unfortunately, your membership application was not approved at this time.
                  </p>
                  <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6 text-left">
                    <h3 className="font-bold text-lg mb-2">What you can do:</h3>
                    <ul className="text-sm text-muted-foreground space-y-2 list-disc list-inside">
                      <li>Contact our support team for more information</li>
                      <li>Review your application details</li>
                      <li>Reapply after addressing any issues</li>
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      For assistance: <span className="font-semibold text-primary">support@kiaa.org</span>
                    </p>
                    <Button onClick={handleLogout} variant="outline" size="lg" className="w-full">
                      Logout
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent mb-2">
                    Pending Admin Approval
                  </h1>
                  <p className="text-lg text-muted-foreground mb-6">
                    Thank you for confirming your payment! Your application is now under review.
                  </p>

                  {/* Status Info */}
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-lg p-6">
                    <div className="grid grid-cols-2 gap-4 text-left">
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Registration Status:</p>
                        <p className="font-bold text-lg text-amber-600">⏳ Pending Approval</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Payment Status:</p>
                        <p className="font-bold text-lg text-green-600">✅ Paid</p>
                      </div>
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="bg-white border-2 border-border rounded-lg p-6 text-left">
                    <h3 className="font-bold text-lg mb-4 text-center">Application Timeline</h3>
                    <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                          ✓
                        </div>
                        <div>
                          <p className="font-semibold">Account Created</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(profile?.created_at).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                          ✓
                        </div>
                        <div>
                          <p className="font-semibold">Payment Confirmed</p>
                          <p className="text-sm text-muted-foreground">
                            {profile?.payment_confirmed_at 
                              ? new Date(profile.payment_confirmed_at).toLocaleString()
                              : "Just now"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 animate-pulse">
                          ⏳
                        </div>
                        <div>
                          <p className="font-semibold">Admin Review</p>
                          <p className="text-sm text-muted-foreground">
                            In progress... (Usually within 24 hours)
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                          4
                        </div>
                        <div>
                          <p className="font-semibold text-muted-foreground">Access Granted</p>
                          <p className="text-sm text-muted-foreground">
                            You'll be able to access your dashboard
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* What's Next */}
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-lg p-6 text-left">
                    <div className="flex gap-3">
                      <span className="text-3xl">�</span>
                      <div>
                        <h4 className="font-bold text-lg mb-2">What happens next?</h4>
                        <ul className="text-sm space-y-2 list-disc list-inside text-muted-foreground">
                          <li>Our admin team is reviewing your payment confirmation</li>
                          <li><strong>You'll receive an email notification</strong> once approved</li>
                          <li>After approval, <strong>you'll get full access to your dashboard</strong></li>
                          <li>This page will auto-redirect when you're approved</li>
                          <li>Approval usually takes less than 24 hours</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <Button
                      onClick={handleRefresh}
                      variant="outline"
                      size="lg"
                      className="flex-1"
                    >
                      🔄 Check Status
                    </Button>
                    <Button
                      onClick={handleLogout}
                      variant="outline"
                      size="lg"
                      className="flex-1"
                    >
                      Logout
                    </Button>
                  </div>

                  <p className="text-sm text-muted-foreground">
                    Questions? Contact us at <span className="font-semibold text-primary">support@kiaa.org</span>
                  </p>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
