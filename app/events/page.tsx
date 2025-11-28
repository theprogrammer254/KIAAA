"use client"

import { createClient } from "@/lib/supabase/client"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Footer } from "@/components/footer"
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

  const eventTypeConfig: { [key: string]: { icon: string; color: string; bgLight: string } } = {
    mentorship: { icon: "🎯", color: "from-emerald-500 to-cyan-500", bgLight: "bg-emerald-50 dark:bg-emerald-500/10" },
    networking: { icon: "🤝", color: "from-violet-500 to-purple-500", bgLight: "bg-violet-50 dark:bg-violet-500/10" },
    workshop: { icon: "💡", color: "from-amber-500 to-orange-500", bgLight: "bg-amber-50 dark:bg-amber-500/10" },
    webinar: { icon: "🖥️", color: "from-cyan-500 to-blue-500", bgLight: "bg-cyan-50 dark:bg-cyan-500/10" },
  }

  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-violet-950 to-slate-900 py-20 sm:py-28">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(139,92,246,0.3),rgba(255,255,255,0))]" />
          <div className="absolute top-20 right-10 w-72 h-72 bg-violet-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 bg-violet-500/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm border border-violet-500/20 mb-6">
              <span className="text-2xl">🗓️</span>
              <span className="text-violet-300 font-medium">{events.length} upcoming events</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Events & <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">Mentorship</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Connect with industry mentors and join transformative networking events
            </p>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 py-8 sticky top-16 z-40 backdrop-blur-lg bg-white/80 dark:bg-slate-950/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl">🔍</span>
                <Input
                  placeholder="Search events by title or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 h-14 text-base bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {[
                  { value: "all", label: "All", icon: "📋" },
                  { value: "mentorship", label: "Mentorship", icon: "🎯" },
                  { value: "networking", label: "Networking", icon: "🤝" },
                  { value: "workshop", label: "Workshop", icon: "💡" },
                  { value: "webinar", label: "Webinar", icon: "🖥️" },
                ].map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setFilterType(type.value)}
                    className={`px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 flex items-center gap-2 ${
                      filterType === type.value
                        ? "bg-violet-500 text-white shadow-lg shadow-violet-500/25"
                        : "bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800"
                    }`}
                  >
                    <span>{type.icon}</span>
                    <span className="hidden sm:inline">{type.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Events List */}
        <section className="py-12 md:py-20 bg-slate-50 dark:bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {isLoading ? (
              <div className="text-center py-20">
                <div className="inline-block w-16 h-16 border-4 border-violet-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-slate-600 dark:text-slate-400 text-lg">Loading events...</p>
              </div>
            ) : filteredEvents.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-5xl">🗓️</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No events found</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">Try adjusting your search or filters</p>
                <Button
                  onClick={() => {
                    setSearchTerm("")
                    setFilterType("all")
                  }}
                  variant="outline"
                  className="border-violet-500 text-violet-600 hover:bg-violet-50"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-8">
                {filteredEvents.map((event) => {
                  const config = eventTypeConfig[event.event_type] || { icon: "📅", color: "from-slate-500 to-slate-700", bgLight: "bg-slate-50" }
                  const startDate = new Date(event.start_date)
                  const isToday = startDate.toDateString() === new Date().toDateString()
                  const isThisWeek = startDate <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
                  
                  return (
                    <Link key={event.id} href={`/events/${event.id}`} className="group block">
                      <Card className="overflow-hidden hover:shadow-2xl hover:shadow-slate-200/50 dark:hover:shadow-slate-900/50 transition-all duration-500 hover:-translate-y-2 border-0 bg-white dark:bg-slate-800 h-full flex flex-col">
                        {/* Header with gradient */}
                        <div className={`bg-gradient-to-br ${config.color} text-white p-8 relative overflow-hidden`}>
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.2),transparent_60%)]" />
                          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-8 -translate-y-8" />
                          
                          <div className="relative">
                            <div className="flex items-center gap-3 mb-4">
                              <span className="text-4xl">{config.icon}</span>
                              <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs rounded-full font-bold uppercase">
                                {event.event_type}
                              </span>
                              {isToday && (
                                <span className="px-3 py-1.5 bg-amber-400 text-amber-900 text-xs rounded-full font-bold uppercase animate-pulse">
                                  Today!
                                </span>
                              )}
                              {!isToday && isThisWeek && (
                                <span className="px-3 py-1.5 bg-emerald-400 text-emerald-900 text-xs rounded-full font-bold uppercase">
                                  This Week
                                </span>
                              )}
                            </div>
                            <h3 className="text-2xl font-bold mb-3 group-hover:translate-x-1 transition-transform">
                              {event.title}
                            </h3>
                            <p className="text-white/90 flex items-center gap-2">
                              <span>📍</span>
                              {event.location}
                            </p>
                          </div>
                        </div>

                        {/* Content */}
                        <CardContent className="flex-1 flex flex-col p-6">
                          <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-2 leading-relaxed">
                            {event.description}
                          </p>

                          <div className="space-y-3 mb-6">
                            <div className={`flex items-center gap-3 p-4 ${config.bgLight} rounded-xl`}>
                              <div className="w-12 h-12 bg-white dark:bg-slate-700 rounded-lg flex items-center justify-center shadow-sm">
                                <span className="text-2xl">📅</span>
                              </div>
                              <div>
                                <p className="text-xs text-slate-500 font-medium">Date & Time</p>
                                <p className="font-bold text-slate-900 dark:text-white">
                                  {startDate.toLocaleDateString('en-US', {
                                    weekday: 'short',
                                    month: 'short',
                                    day: 'numeric',
                                    year: 'numeric'
                                  })}
                                </p>
                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                  {startDate.toLocaleTimeString([], {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })}
                                </p>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
                              <div className="w-12 h-12 bg-white dark:bg-slate-700 rounded-lg flex items-center justify-center shadow-sm">
                                <span className="text-2xl">👥</span>
                              </div>
                              <div>
                                <p className="text-xs text-slate-500 font-medium">Capacity</p>
                                <p className="font-bold text-slate-900 dark:text-white">
                                  {event.max_attendees ? `${event.max_attendees} spots available` : "Unlimited seats"}
                                </p>
                              </div>
                            </div>
                          </div>

                          <Button className="w-full mt-auto bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white shadow-lg shadow-violet-500/25">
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

        <Footer />
      </main>
    </>
  )
}
