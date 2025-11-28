"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useEffect, useState } from "react"
import Link from "next/link"
import { 
  Search, 
  Plus,
  CalendarDays,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  Users,
  MapPin,
  Clock,
  ExternalLink,
  X,
  RefreshCw,
  Video,
  Building
} from "lucide-react"

interface Event {
  id: string
  title: string
  description: string
  event_date: string
  event_time: string
  location: string
  event_type: string
  max_attendees: number
  is_virtual: boolean
  virtual_link: string
  is_active: boolean
  created_at: string
}

interface EventRegistration {
  id: string
  event_id: string
  user_id: string
  profiles?: { full_name: string; email: string }
}

const eventTypes = ["Conference", "Workshop", "Webinar", "Networking", "Training", "Career Fair", "Panel Discussion"]

export default function AdminEventsPage() {
  const [events, setEvents] = useState<Event[]>([])
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([])
  const [registrations, setRegistrations] = useState<EventRegistration[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [showForm, setShowForm] = useState(false)
  const [showRegistrations, setShowRegistrations] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const [editingEvent, setEditingEvent] = useState<Event | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    event_date: "",
    event_time: "",
    location: "",
    event_type: "Workshop",
    max_attendees: 100,
    is_virtual: false,
    virtual_link: "",
    is_active: true
  })
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    fetchEvents()
  }, [])

  useEffect(() => {
    let filtered = events

    if (searchTerm) {
      filtered = filtered.filter(
        (evt) =>
          evt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          evt.location?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (filterType !== "all") {
      filtered = filtered.filter((evt) => evt.event_type === filterType)
    }

    if (filterStatus !== "all") {
      if (filterStatus === "upcoming") {
        filtered = filtered.filter(evt => new Date(evt.event_date) >= new Date())
      } else if (filterStatus === "past") {
        filtered = filtered.filter(evt => new Date(evt.event_date) < new Date())
      } else if (filterStatus === "active") {
        filtered = filtered.filter(evt => evt.is_active)
      }
    }

    setFilteredEvents(filtered)
  }, [searchTerm, filterType, filterStatus, events])

  const fetchEvents = async () => {
    setIsLoading(true)
    const supabase = createClient()
    const { data } = await supabase
      .from("events")
      .select("*")
      .order("event_date", { ascending: false })

    if (data) {
      setEvents(data)
      setFilteredEvents(data)
    }
    setIsLoading(false)
  }

  const fetchRegistrations = async (eventId: string) => {
    const supabase = createClient()
    const { data } = await supabase
      .from("event_registrations")
      .select("*, profiles(full_name, email)")
      .eq("event_id", eventId)

    if (data) {
      setRegistrations(data as EventRegistration[])
    }
  }

  const toggleActive = async (id: string, is_active: boolean) => {
    const supabase = createClient()
    await supabase.from("events").update({ is_active: !is_active }).eq("id", id)
    fetchEvents()
  }

  const deleteEvent = async (id: string) => {
    if (!confirm("Are you sure you want to delete this event? This will also remove all registrations.")) return
    const supabase = createClient()
    await supabase.from("events").delete().eq("id", id)
    fetchEvents()
  }

  const openCreateForm = () => {
    setEditingEvent(null)
    setFormData({
      title: "",
      description: "",
      event_date: "",
      event_time: "",
      location: "",
      event_type: "Workshop",
      max_attendees: 100,
      is_virtual: false,
      virtual_link: "",
      is_active: true
    })
    setShowForm(true)
  }

  const openEditForm = (evt: Event) => {
    setEditingEvent(evt)
    setFormData({
      title: evt.title,
      description: evt.description || "",
      event_date: evt.event_date?.split("T")[0] || "",
      event_time: evt.event_time || "",
      location: evt.location || "",
      event_type: evt.event_type,
      max_attendees: evt.max_attendees || 100,
      is_virtual: evt.is_virtual,
      virtual_link: evt.virtual_link || "",
      is_active: evt.is_active
    })
    setShowForm(true)
  }

  const openRegistrations = (evt: Event) => {
    setSelectedEvent(evt)
    fetchRegistrations(evt.id)
    setShowRegistrations(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)

    const supabase = createClient()
    
    if (editingEvent) {
      await supabase
        .from("events")
        .update(formData)
        .eq("id", editingEvent.id)
    } else {
      await supabase
        .from("events")
        .insert(formData)
    }

    setIsSaving(false)
    setShowForm(false)
    fetchEvents()
  }

  const stats = {
    total: events.length,
    upcoming: events.filter(e => new Date(e.event_date) >= new Date()).length,
    past: events.filter(e => new Date(e.event_date) < new Date()).length,
    virtual: events.filter(e => e.is_virtual).length
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Events Management</h1>
          <p className="text-slate-500 mt-1">Create and manage events</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={fetchEvents} className="gap-2">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </Button>
          <Button onClick={openCreateForm} className="gap-2 bg-violet-600 hover:bg-violet-700">
            <Plus className="w-4 h-4" />
            New Event
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-800">
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.total}</p>
          <p className="text-xs text-slate-500">Total Events</p>
        </div>
        <div className="bg-violet-50 dark:bg-violet-900/20 rounded-xl p-4 border border-violet-200 dark:border-violet-800/30">
          <p className="text-2xl font-bold text-violet-700 dark:text-violet-300">{stats.upcoming}</p>
          <p className="text-xs text-violet-600 dark:text-violet-400">Upcoming</p>
        </div>
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
          <p className="text-2xl font-bold text-slate-700 dark:text-slate-300">{stats.past}</p>
          <p className="text-xs text-slate-500">Past Events</p>
        </div>
        <div className="bg-cyan-50 dark:bg-cyan-900/20 rounded-xl p-4 border border-cyan-200 dark:border-cyan-800/30">
          <p className="text-2xl font-bold text-cyan-700 dark:text-cyan-300">{stats.virtual}</p>
          <p className="text-xs text-cyan-600 dark:text-cyan-400">Virtual</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          >
            <option value="all">All Types</option>
            {eventTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          >
            <option value="all">All Events</option>
            <option value="upcoming">Upcoming</option>
            <option value="past">Past</option>
            <option value="active">Active Only</option>
          </select>
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {isLoading ? (
          [...Array(6)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 animate-pulse">
              <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-4"></div>
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2 mb-2"></div>
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full"></div>
            </div>
          ))
        ) : filteredEvents.length === 0 ? (
          <div className="col-span-full py-12 text-center">
            <CalendarDays className="w-12 h-12 mx-auto text-slate-300 mb-4" />
            <p className="text-slate-500">No events found</p>
            <Button onClick={openCreateForm} className="mt-4">Create First Event</Button>
          </div>
        ) : (
          filteredEvents.map((evt) => {
            const isUpcoming = new Date(evt.event_date) >= new Date()
            return (
              <div key={evt.id} className={`bg-white dark:bg-slate-900 rounded-xl border ${evt.is_active ? 'border-slate-200 dark:border-slate-800' : 'border-slate-200/50 dark:border-slate-800/50 opacity-60'} overflow-hidden`}>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl ${isUpcoming ? 'bg-gradient-to-br from-violet-500 to-purple-500' : 'bg-slate-300'} flex items-center justify-center`}>
                      <CalendarDays className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex items-center gap-2">
                      {evt.is_virtual && (
                        <span className="px-2 py-1 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 text-xs rounded-full flex items-center gap-1">
                          <Video className="w-3 h-3" />
                          Virtual
                        </span>
                      )}
                      <button
                        onClick={() => toggleActive(evt.id, evt.is_active)}
                        className={`p-2 rounded-lg transition-colors ${evt.is_active ? 'bg-green-100 text-green-600 hover:bg-green-200' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}
                        title={evt.is_active ? "Deactivate" : "Activate"}
                      >
                        {evt.is_active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2 line-clamp-1">
                    {evt.title}
                  </h3>
                  
                  <span className="inline-block px-2 py-1 bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 text-xs rounded-full mb-3">
                    {evt.event_type}
                  </span>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <CalendarDays className="w-4 h-4 text-slate-400" />
                      {new Date(evt.event_date).toLocaleDateString("en-US", { 
                        weekday: "short", 
                        month: "short", 
                        day: "numeric",
                        year: "numeric"
                      })}
                    </div>
                    {evt.event_time && (
                      <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <Clock className="w-4 h-4 text-slate-400" />
                        {evt.event_time}
                      </div>
                    )}
                    {evt.location && (
                      <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                        {evt.is_virtual ? <Video className="w-4 h-4 text-slate-400" /> : <MapPin className="w-4 h-4 text-slate-400" />}
                        {evt.location}
                      </div>
                    )}
                    {evt.max_attendees && (
                      <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <Users className="w-4 h-4 text-slate-400" />
                        Max {evt.max_attendees} attendees
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => openEditForm(evt)}
                    className="flex-1"
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => openRegistrations(evt)}
                    className="flex-1"
                  >
                    <Users className="w-4 h-4 mr-1" />
                    Registrations
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => deleteEvent(evt.id)}
                    className="text-red-600 border-red-200 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Create/Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 sticky top-0 bg-white dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {editingEvent ? "Edit Event" : "Create Event"}
                </h2>
                <Button variant="ghost" size="sm" onClick={() => setShowForm(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <Label htmlFor="title">Event Title *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    placeholder="e.g. Annual Career Fair 2024"
                  />
                </div>

                <div>
                  <Label htmlFor="event_type">Event Type</Label>
                  <select
                    id="event_type"
                    value={formData.event_type}
                    onChange={(e) => setFormData({ ...formData, event_type: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
                  >
                    {eventTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="max_attendees">Max Attendees</Label>
                  <Input
                    id="max_attendees"
                    type="number"
                    value={formData.max_attendees}
                    onChange={(e) => setFormData({ ...formData, max_attendees: parseInt(e.target.value) })}
                    placeholder="100"
                  />
                </div>

                <div>
                  <Label htmlFor="event_date">Event Date *</Label>
                  <Input
                    id="event_date"
                    type="date"
                    value={formData.event_date}
                    onChange={(e) => setFormData({ ...formData, event_date: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="event_time">Event Time</Label>
                  <Input
                    id="event_time"
                    type="time"
                    value={formData.event_time}
                    onChange={(e) => setFormData({ ...formData, event_time: e.target.value })}
                  />
                </div>

                <div className="md:col-span-2 flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="is_virtual"
                    checked={formData.is_virtual}
                    onChange={(e) => setFormData({ ...formData, is_virtual: e.target.checked })}
                    className="w-5 h-5 rounded border-slate-300"
                  />
                  <Label htmlFor="is_virtual">Virtual Event</Label>
                </div>

                {formData.is_virtual ? (
                  <div className="md:col-span-2">
                    <Label htmlFor="virtual_link">Virtual Meeting Link</Label>
                    <Input
                      id="virtual_link"
                      value={formData.virtual_link}
                      onChange={(e) => setFormData({ ...formData, virtual_link: e.target.value })}
                      placeholder="https://zoom.us/j/..."
                    />
                  </div>
                ) : (
                  <div className="md:col-span-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="e.g. KICC, Nairobi"
                    />
                  </div>
                )}

                <div className="md:col-span-2">
                  <Label htmlFor="description">Description *</Label>
                  <textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                    rows={4}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 resize-none"
                    placeholder="Describe the event..."
                  />
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="is_active"
                    checked={formData.is_active}
                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                    className="w-5 h-5 rounded border-slate-300"
                  />
                  <Label htmlFor="is_active">Active (visible to users)</Label>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="flex-1">
                  Cancel
                </Button>
                <Button type="submit" disabled={isSaving} className="flex-1 bg-violet-600 hover:bg-violet-700">
                  {isSaving ? "Saving..." : editingEvent ? "Update Event" : "Create Event"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Registrations Modal */}
      {showRegistrations && selectedEvent && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 sticky top-0 bg-white dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">Event Registrations</h2>
                  <p className="text-sm text-slate-500">{selectedEvent.title}</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setShowRegistrations(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <div className="p-6">
              {registrations.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="w-12 h-12 mx-auto text-slate-300 mb-4" />
                  <p className="text-slate-500">No registrations yet</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm text-slate-500 mb-4">{registrations.length} registered attendees</p>
                  {registrations.map((reg) => (
                    <div key={reg.id} className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center text-white font-bold">
                        {reg.profiles?.full_name?.charAt(0) || "?"}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">{reg.profiles?.full_name}</p>
                        <p className="text-sm text-slate-500">{reg.profiles?.email}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
