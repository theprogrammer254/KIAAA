"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function PaymentPage() {
  const [profile, setProfile] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isProcessing, setIsProcessing] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [editedName, setEditedName] = useState("")
  const [isEditingName, setIsEditingName] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const checkProfile = async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) {
        router.push("/auth/login")
        return
      }

      const { data: profileData, error } = await supabase
        .from("profiles")
        .select("id, email, full_name, phone, payment_status, approval_status, payment_confirmed_at, onboarding_completed, role")
        .eq("id", user.id)
        .single()

      if (error) {
        console.error("Error fetching profile:", error)
        alert("Error loading profile. Please refresh the page.")
        return
      }

      if (profileData) {
        setProfile(profileData)
        setEditedName(profileData.full_name || "")
        
        // Admins don't need payment
        if (profileData.role === "admin") {
          router.push("/admin")
          return
        }

        // Redirect to onboarding if not completed
        if (!profileData.onboarding_completed) {
          router.push("/auth/onboarding")
          return
        }
        
        // Redirect if already paid
        if (profileData.payment_status === "paid") {
          if (profileData.approval_status === "approved") {
            router.push("/dashboard")
          } else {
            router.push("/auth/pending-approval")
          }
        }
      }

      setIsLoading(false)
    }

    checkProfile()
  }, [router])

  const handleMarkAsPaid = () => {
    setShowConfirmation(true)
  }

  const confirmPayment = async () => {
    if (!editedName.trim()) {
      alert("Please enter your full name before confirming payment.")
      return
    }

    setIsProcessing(true)
    const supabase = createClient()

    // First update the full name if it changed
    if (editedName !== profile.full_name) {
      const { error: nameError } = await supabase
        .from("profiles")
        .update({ full_name: editedName.trim() })
        .eq("id", profile.id)

      if (nameError) {
        alert("Error updating name: " + nameError.message)
        setIsProcessing(false)
        return
      }
    }

    // Update payment status
    const { error } = await supabase
      .from("profiles")
      .update({
        payment_status: "paid",
        payment_confirmed_at: new Date().toISOString(),
        approval_status: "pending_approval"
      })
      .eq("id", profile.id)

    if (error) {
      alert("Error updating payment status: " + error.message)
      setIsProcessing(false)
      return
    }

    // Redirect to pending approval page
    router.push("/auth/pending-approval")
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block p-4 bg-white rounded-full shadow-lg mb-4">
            <span className="text-5xl">💳</span>
          </div>
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Registration Payment
          </h1>
          <p className="text-muted-foreground text-lg">
            Complete your registration by confirming your payment
          </p>
        </div>

        {!showConfirmation ? (
          <Card className="border-2 shadow-2xl">
            <CardHeader className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-t-lg">
              <CardTitle className="text-2xl">M-Pesa Payment</CardTitle>
              <CardDescription className="text-white/90">
                Complete your registration payment via M-Pesa
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              {/* M-Pesa Payment */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg border-2 border-green-200">
                <h3 className="font-bold text-2xl mb-4 flex items-center gap-2">
                  <span>📱</span>
                  M-Pesa Payment Instructions
                </h3>
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg border-2 border-green-300">
                    <p className="text-sm text-muted-foreground mb-2 font-medium">Step 1: Go to M-Pesa Menu</p>
                    <p className="text-lg font-semibold">Select "Lipa Na M-Pesa" → "Send Money"</p>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-white rounded-lg border-2 border-green-300">
                    <span className="text-muted-foreground font-medium">Phone Number:</span>
                    <span className="font-bold font-mono text-2xl text-green-600">0757286215</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-white rounded-lg border-2 border-green-300">
                    <span className="text-muted-foreground font-medium">Recipient Name:</span>
                    <span className="font-bold text-xl text-green-600">Alex Orengo (Treasurer KIAA)</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-white rounded-lg border-2 border-green-300">
                    <span className="text-muted-foreground font-medium">Amount:</span>
                    <span className="font-bold text-3xl text-green-600">KSH 100</span>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <p className="text-sm font-medium text-blue-800">
                      💡 You will receive an M-Pesa confirmation SMS after successful payment
                    </p>
                  </div>
                </div>
              </div>

              {/* Important Note */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-lg p-6">
                <div className="flex gap-3">
                  <span className="text-3xl">📧</span>
                  <div>
                    <h4 className="font-bold text-lg mb-3">What Happens Next?</h4>
                    <ul className="text-sm space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="text-green-600 font-bold">✓</span>
                        <span>Send KSH 100 to <strong>0757286215 (Alex Orengo)</strong> via M-Pesa</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-600 font-bold">✓</span>
                        <span>Click "I Have Paid" button below to confirm your payment</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-600 font-bold">✓</span>
                        <span><strong>You'll receive an email</strong> once your payment is verified by our admin team</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-600 font-bold">✓</span>
                        <span>After approval, <strong>you'll get full access to your dashboard</strong> (usually within 24 hours)</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <Button 
                onClick={handleMarkAsPaid}
                className="w-full py-6 text-lg font-bold bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                size="lg"
              >
                ✅ I Have Paid
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                Having issues? Contact us at <span className="font-semibold text-primary">support@kiaa.org</span>
              </p>
            </CardContent>
          </Card>
        ) : (
          <Card className="border-2 shadow-2xl">
            <CardHeader className="bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-t-lg">
              <CardTitle className="text-2xl">Confirm Payment</CardTitle>
              <CardDescription className="text-white/90">
                Please verify your information before submitting
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              {/* Name Confirmation */}
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
                <h3 className="font-bold text-lg mb-4 text-center">
                  Please confirm your full name as registered:
                </h3>
                <div className="bg-white p-4 rounded-lg border-2 border-blue-300">
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <label className="text-sm text-muted-foreground block mb-2">Full Name:</label>
                      <Input
                        value={editedName}
                        onChange={(e) => setEditedName(e.target.value)}
                        className="text-lg font-semibold"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <p className="mb-1">Current:</p>
                      <p className="font-medium text-blue-600">
                        {profile?.full_name || "Not set"}
                      </p>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground text-center mt-4">
                  This name will be used for M-Pesa verification and on your membership certificate.
                  Make sure it matches your M-Pesa registered name exactly.
                </p>
              </div>

              {/* Confirmation Message */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-lg p-6">
                <div className="flex gap-3">
                  <span className="text-3xl">📋</span>
                  <div>
                    <h4 className="font-bold text-lg mb-2">What happens next?</h4>
                    <ul className="text-sm space-y-2 list-disc list-inside text-muted-foreground">
                      <li>Your payment confirmation will be submitted</li>
                      <li>Our admin team will verify your payment</li>
                      <li>You'll be notified once approved (usually within 24 hours)</li>
                      <li>After approval, you can access your full dashboard</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <Button
                  variant="outline"
                  onClick={() => setShowConfirmation(false)}
                  disabled={isProcessing}
                  className="flex-1 py-6 text-lg"
                  size="lg"
                >
                  ← Go Back
                </Button>
                <Button
                  onClick={confirmPayment}
                  disabled={isProcessing}
                  className="flex-1 py-6 text-lg font-bold bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                  size="lg"
                >
                  {isProcessing ? (
                    <>
                      <div className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Processing...
                    </>
                  ) : (
                    "✅ Yes, Confirm Payment"
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
