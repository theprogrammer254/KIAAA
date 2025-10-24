"use client"

import { createClient } from "@/lib/supabase/client"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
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

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([])
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")

  useEffect(() => {
    const fetchEvents = async () => {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .eq("is_active", true)
        .gte("end_date", new Date().toISOString())
        .order("start_date", { ascending: true })

      if (!error && data) {
        setEvents(data as Event[])
        setFilteredEvents(data as Event[])
      }
      setIsLoading(false)
    }

    fetchEvents()
  }, [])

  useEffect(() => {
    let filtered = events

    if (searchTerm) {
      filtered = filtered.filter(
        (event) =>
          event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          event.location.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (filterType !== "all") {
      filtered = filtered.filter((event) => event.event_type === filterType)
    }

    setFilteredEvents(filtered)
  }, [searchTerm, filterType, events])

  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <section className="bg-dark-indigo text-white py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-2">Events & Mentorship</h1>
            <p className="text-ghost-white">Connect with mentors and join networking events</p>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="bg-background border-b border-border py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-4">
              <Input
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="md:col-span-2"
              />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-2 border border-border rounded-lg bg-background"
              >
                <option value="all">All Types</option>
                <option value="mentorship">Mentorship</option>
                <option value="networking">Networking</option>
                <option value="workshop">Workshop</option>
                <option value="webinar">Webinar</option>
              </select>
            </div>
          </div>
        </section>

        {/* Events List */}
        <section className="py-12 md:py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading events...</p>
              </div>
            ) : filteredEvents.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">No events found matching your criteria</p>
                <Button
                  onClick={() => {
                    setSearchTerm("")
                    setFilterType("all")
                  }}
                  variant="outline"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {filteredEvents.map((event) => (
                  <Link key={event.id} href={`/events/${event.id}`}>
                    <div className="border border-border rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer h-full flex flex-col">
                      <div className="bg-gradient-to-r from-coffee-brown to-dark-indigo text-white p-6">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-xl font-semibold">{event.title}</h3>
                          <span className="px-3 py-1 bg-ghost-white text-coffee-brown text-xs rounded-full font-medium">
                            {event.event_type}
                          </span>
                        </div>
                        <p className="text-ghost-white text-sm">{event.location}</p>
                      </div>

                      <div className="p-6 flex-1 flex flex-col">
                        <p className="text-muted-foreground mb-4 line-clamp-2">{event.description}</p>

                        <div className="space-y-2 mb-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Date & Time</p>
                            <p className="font-medium">
                              {new Date(event.start_date).toLocaleDateString()} at{" "}
                              {new Date(event.start_date).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Attendees</p>
                            <p className="font-medium">
                              {event.max_attendees ? `Up to ${event.max_attendees} people` : "Unlimited"}
                            </p>
                          </div>
                        </div>

                        <Button className="w-full mt-auto">Register Now</Button>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-background border-t border-border py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Kenya Internship and Attachment Association. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </>
  )
}
