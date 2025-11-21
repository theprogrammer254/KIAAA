"use client"

import type React from "react"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function AdminCreateEventPage() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    event_type: "",
    start_date: "",
    end_date: "",
    location: "",
    max_attendees: "",
    is_active: true,
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setError(null)

    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error("Not authenticated")

      const { error } = await supabase.from("events").insert({
        title: formData.title,
        description: formData.description,
        event_type: formData.event_type,
        start_date: formData.start_date,
        end_date: formData.end_date,
        location: formData.location,
        max_attendees: formData.max_attendees ? parseInt(formData.max_attendees) : null,
        is_active: formData.is_active,
        created_by: user.id,
      })

      if (error) throw error

      setSuccess(true)
      setTimeout(() => {
        router.push("/admin/events")
      }, 2000)
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  if (success) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Create New Event
          </h1>
          <p className="text-muted-foreground mt-2">
            Organize events and connect with the community
          </p>
        </div>

        <Card className="border-2 border-green-200 bg-green-50/50">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl">✓</span>
            </div>
            <h3 className="text-2xl font-bold text-green-700 mb-2">Event Created Successfully!</h3>
            <p className="text-green-600 mb-4">Your event has been created and is ready for registrations.</p>
            <p className="text-sm text-muted-foreground">Redirecting to events management...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Create New Event
          </h1>
          <p className="text-muted-foreground mt-2">
            Organize events and connect with the community
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => router.push("/admin/events")}
          className="hover:bg-slate-50"
        >
          ← Back to Events
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <span>📝</span> Event Details
            </CardTitle>
            <CardDescription>Basic information about your event</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-base font-semibold">
                Event Title *
              </Label>
              <Input
                id="title"
                type="text"
                placeholder="Enter an engaging title for your event"
                required
                value={formData.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
                className="h-14 text-base border-2 border-slate-200 dark:border-slate-700 focus:border-blue-500 transition-colors duration-200"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="event_type" className="text-base font-semibold">
                Event Type *
              </Label>
              <select
                id="event_type"
                required
                value={formData.event_type}
                onChange={(e) => handleInputChange("event_type", e.target.value)}
                className="w-full h-14 px-4 text-base border-2 border-slate-200 dark:border-slate-700 rounded-lg bg-background focus:border-blue-500 transition-colors duration-200"
              >
                <option value="">Select event type</option>
                <option value="Workshop">Workshop</option>
                <option value="Seminar">Seminar</option>
                <option value="Networking">Networking</option>
                <option value="Career Fair">Career Fair</option>
                <option value="Webinar">Webinar</option>
                <option value="Conference">Conference</option>
                <option value="Meetup">Meetup</option>
                <option value="Training">Training</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location" className="text-base font-semibold">
                Location *
              </Label>
              <Input
                id="location"
                type="text"
                placeholder="Venue name and address"
                required
                value={formData.location}
                onChange={(e) => handleInputChange("location", e.target.value)}
                className="h-14 text-base border-2 border-slate-200 dark:border-slate-700 focus:border-blue-500 transition-colors duration-200"
              />
            </div>
          </CardContent>
        </Card>

        {/* Date & Time */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <span>📅</span> Date & Time
            </CardTitle>
            <CardDescription>When will this event take place?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="start_date" className="text-base font-semibold">
                  Start Date & Time *
                </Label>
                <Input
                  id="start_date"
                  type="datetime-local"
                  required
                  value={formData.start_date}
                  onChange={(e) => handleInputChange("start_date", e.target.value)}
                  className="h-14 text-base border-2 border-slate-200 dark:border-slate-700 focus:border-blue-500 transition-colors duration-200"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="end_date" className="text-base font-semibold">
                  End Date & Time *
                </Label>
                <Input
                  id="end_date"
                  type="datetime-local"
                  required
                  value={formData.end_date}
                  onChange={(e) => handleInputChange("end_date", e.target.value)}
                  className="h-14 text-base border-2 border-slate-200 dark:border-slate-700 focus:border-blue-500 transition-colors duration-200"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Description & Capacity */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <span>📖</span> Description & Capacity
            </CardTitle>
            <CardDescription>Event details and attendance limits</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="description" className="text-base font-semibold">
                Event Description *
              </Label>
              <textarea
                id="description"
                placeholder="Provide a detailed description of the event, including agenda, speakers, and what attendees can expect..."
                required
                value={formData.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
                rows={8}
                className="w-full px-4 py-3 text-base border-2 border-slate-200 dark:border-slate-700 rounded-lg bg-background focus:border-blue-500 transition-colors duration-200 resize-vertical min-h-[200px]"
              />
              <p className="text-xs text-muted-foreground">
                Include important details like agenda, speakers, requirements, and what attendees will gain.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="max_attendees" className="text-base font-semibold">
                Maximum Attendees
              </Label>
              <Input
                id="max_attendees"
                type="number"
                placeholder="Leave empty for unlimited"
                min="1"
                value={formData.max_attendees}
                onChange={(e) => handleInputChange("max_attendees", e.target.value)}
                className="h-14 text-base border-2 border-slate-200 dark:border-slate-700 focus:border-blue-500 transition-colors duration-200"
              />
              <p className="text-xs text-muted-foreground">
                Set a limit on how many people can register (optional - leave empty for unlimited capacity).
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Publishing Options */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <span>🚀</span> Publishing Options
            </CardTitle>
            <CardDescription>Control event visibility and registration</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between p-6 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-lg">Publish Event</p>
                <p className="text-sm text-muted-foreground">
                  Make this event visible to users and allow registrations
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.is_active}
                  onChange={(e) => handleInputChange("is_active", e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-14 h-8 bg-slate-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
            {!formData.is_active && (
              <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-yellow-600 text-xl">📝</span>
                  <div>
                    <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">Draft Mode</p>
                    <p className="text-xs text-yellow-700 dark:text-yellow-300">
                      This event is saved as a draft and won't be visible to users until published.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Error Display */}
        {error && (
          <div className="p-4 bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800 rounded-xl animate-shake">
            <div className="flex items-center gap-3">
              <span className="text-red-500 text-xl">⚠️</span>
              <p className="text-sm text-red-600 dark:text-red-400 font-medium">{error}</p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-4 pt-6 border-t">
          <Button
            type="submit"
            size="lg"
            disabled={isLoading}
            className="px-8 h-14 text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]"
          >
            {isLoading ? (
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Creating Event...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span>🎉</span>
                {formData.is_active ? "Publish Event" : "Save as Draft"}
              </div>
            )}
          </Button>

          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => router.push("/admin/events")}
            className="px-8 h-14 text-lg hover:bg-slate-50"
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}