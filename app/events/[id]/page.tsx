"use client"

import { createClient } from "@/lib/supabase/client"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface Event {
  id: string
  title: string
  description: string
  event_type: string
  start_date: string
  end_date: string
  location: string
  max_attendees: number
}

export default function EventDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [event, setEvent] = useState<Event | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [isRegistered, setIsRegistered] = useState(false)
  const [isRegistering, setIsRegistering] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      const supabase = createClient()

      // Get current user
      const {
        data: { user },
      } = await supabase.auth.getUser()
      setUser(user)

      // Fetch event
      const { data: eventData } = await supabase.from("events").select("*").eq("id", params.id).single()

      if (eventData) {
        setEvent(eventData as Event)

        // Check if user is registered
        if (user) {
          const { data: registrationData } = await supabase
            .from("event_registrations")
            .select("*")
            .eq("user_id", user.id)
            .eq("event_id", params.id)
            .single()

          setIsRegistered(!!registrationData)
        }
      }

      setIsLoading(false)
    }

    fetchData()
  }, [params.id])

  const handleRegister = async () => {
    if (!user) {
      router.push("/auth/login")
      return
    }

    setIsRegistering(true)
    const supabase = createClient()

    const { error } = await supabase.from("event_registrations").insert({
      user_id: user.id,
      event_id: params.id,
    })

    if (!error) {
      setIsRegistered(true)
    }
    setIsRegistering(false)
  }

  if (isLoading) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </>
    )
  }

  if (!event) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-muted-foreground">Event not found</p>
        </div>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main>
        <section className="bg-gradient-to-r from-coffee-brown to-dark-indigo text-white py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="inline-block px-3 py-1 bg-ghost-white text-coffee-brown text-sm rounded-full font-medium mb-4">
              {event.event_type}
            </span>
            <h1 className="text-4xl font-bold mb-2">{event.title}</h1>
            <p className="text-ghost-white text-lg">{event.location}</p>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold mb-4">About This Event</h2>
                  <p className="text-muted-foreground whitespace-pre-wrap">{event.description}</p>
                </div>
              </div>

              <div>
                <div className="border border-border rounded-lg p-6 sticky top-20">
                  <div className="space-y-4 mb-6">
                    <div>
                      <p className="text-sm text-muted-foreground">Start Date & Time</p>
                      <p className="font-semibold">
                        {new Date(event.start_date).toLocaleDateString()} at{" "}
                        {new Date(event.start_date).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">End Date & Time</p>
                      <p className="font-semibold">
                        {new Date(event.end_date).toLocaleDateString()} at{" "}
                        {new Date(event.end_date).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-semibold">{event.location}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Capacity</p>
                      <p className="font-semibold">
                        {event.max_attendees ? `Up to ${event.max_attendees} attendees` : "Unlimited"}
                      </p>
                    </div>
                  </div>

                  <Button
                    onClick={handleRegister}
                    disabled={isRegistered || isRegistering}
                    className="w-full"
                    size="lg"
                  >
                    {isRegistered ? "Already Registered" : isRegistering ? "Registering..." : "Register Now"}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="bg-background border-t border-border py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Kenya Internship and Attachment Association. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </>
  )
}
