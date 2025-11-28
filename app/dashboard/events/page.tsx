"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import Link from "next/link"
import { 
  CalendarDays, 
  MapPin,
  Clock,
  Video,
  Users,
  ExternalLink,
  CheckCircle2,
  Calendar
} from "lucide-react"

interface EventRegistration {
  id: string
  created_at: string
  events?: {
    id: string
    title: string
    description: string
    event_date: string
    event_time: string
    location: string
    event_type: string
    is_virtual: boolean
    virtual_link: string
  }
}

export default function MyEventsPage() {
  const [registrations, setRegistrations] = useState<EventRegistration[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [filter, setFilter] = useState<"upcoming" | "past">("upcoming")

  useEffect(() => {
    fetchRegistrations()
  }, [])

  const fetchRegistrations = async () => {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (user) {
      const { data } = await supabase
        .from("event_registrations")
        .select("*, events(*)")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })

      if (data) {
        setRegistrations(data as EventRegistration[])
      }
    }
    setIsLoading(false)
  }

  const now = new Date()
  const upcomingEvents = registrations.filter(r => r.events && new Date(r.events.event_date) >= now)
  const pastEvents = registrations.filter(r => r.events && new Date(r.events.event_date) < now)

  const displayedEvents = filter === "upcoming" ? upcomingEvents : pastEvents

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">My Events</h1>
        <p className="text-slate-500 mt-1">Events you've registered for</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => setFilter("upcoming")}
          className={`p-6 rounded-xl border transition-all ${filter === "upcoming" ? "bg-violet-50 dark:bg-violet-900/20 border-violet-500 shadow-lg" : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"}`}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center">
              <CalendarDays className="w-6 h-6 text-violet-600 dark:text-violet-400" />
            </div>
            <div className="text-left">
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{upcomingEvents.length}</p>
              <p className="text-sm text-slate-500">Upcoming Events</p>
            </div>
          </div>
        </button>
        <button
          onClick={() => setFilter("past")}
          className={`p-6 rounded-xl border transition-all ${filter === "past" ? "bg-slate-100 dark:bg-slate-800 border-slate-400 shadow-lg" : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"}`}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-slate-600 dark:text-slate-400" />
            </div>
            <div className="text-left">
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{pastEvents.length}</p>
              <p className="text-sm text-slate-500">Past Events</p>
            </div>
          </div>
        </button>
      </div>

      {/* Events List */}
      {isLoading ? (
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-12 text-center">
          <div className="inline-block w-12 h-12 border-4 border-violet-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-slate-500">Loading events...</p>
        </div>
      ) : displayedEvents.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-12 text-center">
          <CalendarDays className="w-12 h-12 mx-auto text-slate-300 mb-4" />
          <p className="text-slate-500 mb-4">
            {filter === "upcoming" ? "No upcoming events" : "No past events"}
          </p>
          <Link href="/events">
            <Button className="bg-violet-600 hover:bg-violet-700">
              <Calendar className="w-4 h-4 mr-2" />
              Browse Events
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {displayedEvents.map((reg) => {
            const event = reg.events
            if (!event) return null
            const isUpcoming = new Date(event.event_date) >= now

            return (
              <div key={reg.id} className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 rounded-xl ${isUpcoming ? "bg-gradient-to-br from-violet-500 to-purple-500" : "bg-slate-200 dark:bg-slate-700"} flex items-center justify-center flex-shrink-0`}>
                      <CalendarDays className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold text-slate-900 dark:text-white">
                          {event.title}
                        </h3>
                        {event.is_virtual && (
                          <span className="px-2 py-1 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 text-xs rounded-full flex items-center gap-1">
                            <Video className="w-3 h-3" />
                            Virtual
                          </span>
                        )}
                      </div>
                      <span className="inline-block mt-1 px-2 py-0.5 bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 text-xs rounded-full">
                        {event.event_type}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <CalendarDays className="w-4 h-4 text-slate-400" />
                      {new Date(event.event_date).toLocaleDateString("en-US", {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                        year: "numeric"
                      })}
                    </div>
                    {event.event_time && (
                      <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <Clock className="w-4 h-4 text-slate-400" />
                        {event.event_time}
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                      {event.is_virtual ? (
                        <Video className="w-4 h-4 text-slate-400" />
                      ) : (
                        <MapPin className="w-4 h-4 text-slate-400" />
                      )}
                      {event.location || "Virtual Event"}
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span className={`flex items-center gap-2 text-sm ${isUpcoming ? "text-emerald-600 dark:text-emerald-400" : "text-slate-500"}`}>
                      <CheckCircle2 className="w-4 h-4" />
                      Registered
                    </span>
                    <Link href={`/events/${event.id}`}>
                      <Button variant="outline" size="sm">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        View Details
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
