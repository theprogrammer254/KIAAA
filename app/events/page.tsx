"use client"

import { createClient } from "@/lib/supabase/client"
import { Navbar } from "@/components/navbar"
import Hero from "@/components/hero"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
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

  const eventTypeConfig: { [key: string]: { icon: string; color: string } } = {
    mentorship: { icon: "🎯", color: "from-blue-500 to-cyan-500" },
    networking: { icon: "🤝", color: "from-purple-500 to-pink-500" },
    workshop: { icon: "💡", color: "from-orange-500 to-red-500" },
    webinar: { icon: "🖥️", color: "from-green-500 to-emerald-500" },
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero
          title="Events & Mentorship"
          subtitle="Connect with mentors, expand your network, and gain valuable insights at our exclusive events"
          bgClass="bg-gradient-to-r from-dark-indigo via-purple-900 to-dark-indigo"
        />

        {/* Search and Filter */}
        <section className="bg-muted/30 border-b border-border py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="md:col-span-2 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xl">🔍</span>
                <Input
                  placeholder="Search events by title or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 h-12 text-base shadow-sm"
                />
              </div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-3 h-12 border border-border rounded-lg bg-background shadow-sm font-medium hover:border-primary transition-colors cursor-pointer"
              >
                <option value="all">All Types</option>
                <option value="mentorship">🎯 Mentorship</option>
                <option value="networking">🤝 Networking</option>
                <option value="workshop">💡 Workshop</option>
                <option value="webinar">🖥️ Webinar</option>
              </select>
            </div>
          </div>
        </section>

        {/* Events List */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {isLoading ? (
              <div className="text-center py-20">
                <div className="inline-block w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-muted-foreground text-lg">Loading events...</p>
              </div>
            ) : filteredEvents.length === 0 ? (
              <Card className="text-center py-20">
                <CardContent>
                  <span className="text-6xl mb-4 block">📅</span>
                  <p className="text-muted-foreground text-lg mb-4">No events found matching your criteria</p>
                  <Button
                    onClick={() => {
                      setSearchTerm("")
                      setFilterType("all")
                    }}
                    variant="outline"
                    size="lg"
                  >
                    Clear Filters
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 gap-8">
                {filteredEvents.map((event) => {
                  const config = eventTypeConfig[event.event_type] || { icon: "📅", color: "from-gray-500 to-gray-700" }
                  return (
                    <Link key={event.id} href={`/events/${event.id}`} className="group">
                      <Card className="overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-2 h-full flex flex-col">
                        <div className={`bg-gradient-to-r ${config.color} text-white p-8 relative overflow-hidden`}>
                          <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:30px_30px]" />
                          <div className="relative flex justify-between items-start">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-3">
                                <span className="text-4xl">{config.icon}</span>
                                <span className="px-4 py-1.5 bg-white/90 backdrop-blur-sm text-primary text-xs rounded-full font-bold uppercase shadow-lg">
                                  {event.event_type}
                                </span>
                              </div>
                              <h3 className="text-2xl font-bold mb-2 group-hover:scale-105 transition-transform">
                                {event.title}
                              </h3>
                              <p className="text-white/90 text-sm flex items-center gap-2">
                                <span>📍</span>
                                {event.location}
                              </p>
                            </div>
                          </div>
                        </div>

                        <CardContent className="flex-1 flex flex-col pt-6">
                          <p className="text-muted-foreground mb-6 line-clamp-2 leading-relaxed">
                            {event.description}
                          </p>

                          <div className="space-y-4 mb-6">
                            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                              <span className="text-2xl">📅</span>
                              <div>
                                <p className="text-xs text-muted-foreground font-medium">Date & Time</p>
                                <p className="font-semibold">
                                  {new Date(event.start_date).toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: 'numeric',
                                    year: 'numeric'
                                  })} at{" "}
                                  {new Date(event.start_date).toLocaleTimeString([], {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                              <span className="text-2xl">👥</span>
                              <div>
                                <p className="text-xs text-muted-foreground font-medium">Capacity</p>
                                <p className="font-semibold">
                                  {event.max_attendees ? `Up to ${event.max_attendees} attendees` : "Unlimited seats"}
                                </p>
                              </div>
                            </div>
                          </div>

                          <Button className="w-full mt-auto group-hover:bg-primary/90 transition-colors" size="lg">
                            Register Now →
                          </Button>
                        </CardContent>
                      </Card>
                    </Link>
                  )
                })}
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
