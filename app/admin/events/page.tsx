"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface Event {
  id: string
  title: string
  event_type: string
  start_date: string
  location: string
  is_active: boolean
}

export default function AdminEventsPage() {
  const [events, setEvents] = useState<Event[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    const supabase = createClient()
    const { data } = await supabase.from("events").select("*").order("start_date", { ascending: false })

    if (data) {
      setEvents(data as Event[])
    }
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-background sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-coffee-brown">Manage Events</h1>
          <Button onClick={() => router.push("/admin")}>Back to Dashboard</Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button onClick={() => router.push("/admin/events/new")} className="mb-8">
          Add New Event
        </Button>

        {isLoading ? (
          <p className="text-muted-foreground">Loading...</p>
        ) : (
          <div className="space-y-4">
            {events.map((event) => (
              <div key={event.id} className="border border-border rounded-lg p-6 flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-lg">{event.title}</h3>
                  <p className="text-muted-foreground">{event.event_type}</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {new Date(event.start_date).toLocaleDateString()} • {event.location}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => router.push(`/admin/events/${event.id}`)} variant="outline" size="sm">
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
