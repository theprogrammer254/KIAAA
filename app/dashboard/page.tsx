import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import Link from "next/link"
import { 
  Briefcase, 
  Calendar, 
  FileText, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  ArrowRight,
  Bell,
  Star,
  MapPin,
  Building2,
  Users,
  Award,
  Target,
  Zap
} from "lucide-react"
import { Button } from "@/components/ui/button"

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/auth/login")

  // Fetch user profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single()

  // Fetch user's applications with opportunity details
  const { data: applications } = await supabase
    .from("applications")
    .select("*, opportunities(title, company, location, job_type)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(5)

  // Fetch user's event registrations
  const { data: registrations } = await supabase
    .from("event_registrations")
    .select("*, events(title, event_type, start_date, location)")
    .eq("user_id", user.id)
    .order("registered_at", { ascending: false })
    .limit(3)

  // Fetch recent opportunities
  const { data: recentOpportunities } = await supabase
    .from("opportunities")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .limit(4)

  // Fetch upcoming events
  const { data: upcomingEvents } = await supabase
    .from("events")
    .select("*")
    .eq("is_active", true)
    .gte("start_date", new Date().toISOString())
    .order("start_date", { ascending: true })
    .limit(3)

  // Calculate stats
  const totalApplications = applications?.length || 0
  const pendingApplications = applications?.filter(a => a.status === "pending").length || 0
  const acceptedApplications = applications?.filter(a => a.status === "accepted").length || 0
  const upcomingEventsCount = registrations?.length || 0

  const stats = [
    {
      label: "Applications Sent",
      value: totalApplications,
      icon: FileText,
      color: "emerald",
      trend: "+2 this month"
    },
    {
      label: "Under Review",
      value: pendingApplications,
      icon: Clock,
      color: "amber",
      trend: "Active"
    },
    {
      label: "Accepted",
      value: acceptedApplications,
      icon: CheckCircle2,
      color: "green",
      trend: "Success rate"
    },
    {
      label: "Events Registered",
      value: upcomingEventsCount,
      icon: Calendar,
      color: "violet",
      trend: "Upcoming"
    }
  ]

  const statusColors: Record<string, { bg: string, text: string, dot: string }> = {
    pending: { bg: "bg-amber-100 dark:bg-amber-900/30", text: "text-amber-700 dark:text-amber-300", dot: "bg-amber-500" },
    reviewed: { bg: "bg-blue-100 dark:bg-blue-900/30", text: "text-blue-700 dark:text-blue-300", dot: "bg-blue-500" },
    accepted: { bg: "bg-green-100 dark:bg-green-900/30", text: "text-green-700 dark:text-green-300", dot: "bg-green-500" },
    rejected: { bg: "bg-red-100 dark:bg-red-900/30", text: "text-red-700 dark:text-red-300", dot: "bg-red-500" }
  }

  const jobTypeColors: Record<string, string> = {
    internship: "from-emerald-500 to-cyan-500",
    attachment: "from-violet-500 to-purple-500",
    graduate: "from-amber-500 to-orange-500"
  }

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500 via-emerald-600 to-cyan-600 p-8 text-white">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-400/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />
        
        <div className="relative">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="text-emerald-100 text-sm font-medium mb-1">Welcome back,</p>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                {profile?.full_name || "Member"} 👋
              </h1>
              <p className="text-emerald-100 max-w-md">
                Your career journey starts here. Explore opportunities and build your future.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/opportunities">
                <Button className="bg-white text-emerald-600 hover:bg-emerald-50 shadow-lg">
                  <Briefcase className="w-4 h-4 mr-2" />
                  Browse Jobs
                </Button>
              </Link>
              <Link href="/events">
                <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
                  <Calendar className="w-4 h-4 mr-2" />
                  View Events
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-gray-200 dark:border-slate-800 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-${stat.color}-100 dark:bg-${stat.color}-900/30 flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 text-${stat.color}-600 dark:text-${stat.color}-400`} />
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400">{stat.trend}</span>
              </div>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
            </div>
          )
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Applications */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 overflow-hidden">
          <div className="p-6 border-b border-gray-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Recent Applications</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">Track your job applications</p>
              </div>
              <Link href="/dashboard/applications" className="text-emerald-600 dark:text-emerald-400 hover:underline text-sm font-medium flex items-center gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          
          <div className="divide-y divide-gray-100 dark:divide-slate-800">
            {applications && applications.length > 0 ? (
              applications.map((app: any) => {
                const colors = statusColors[app.status] || statusColors.pending
                return (
                  <div key={app.id} className="p-6 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${jobTypeColors[app.opportunities?.job_type] || "from-gray-400 to-gray-500"} flex items-center justify-center text-white font-bold`}>
                          {app.opportunities?.company?.charAt(0) || "?"}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            {app.opportunities?.title || "Unknown Position"}
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                            <Building2 className="w-3 h-3" />
                            {app.opportunities?.company}
                            {app.opportunities?.location && (
                              <>
                                <span className="text-gray-300 dark:text-gray-600">•</span>
                                <MapPin className="w-3 h-3" />
                                {app.opportunities?.location}
                              </>
                            )}
                          </p>
                          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                            Applied {new Date(app.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 ${colors.bg} ${colors.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
                        {app.status?.charAt(0).toUpperCase() + app.status?.slice(1) || "Pending"}
                      </span>
                    </div>
                  </div>
                )
              })
            ) : (
              <div className="p-12 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center">
                  <FileText className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">No Applications Yet</h3>
                <p className="text-gray-500 dark:text-gray-400 mb-4">Start applying to opportunities to track them here</p>
                <Link href="/opportunities">
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    Browse Opportunities
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Content */}
        <div className="space-y-6">
          {/* Profile Completion */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center">
                <Target className="w-5 h-5 text-violet-600 dark:text-violet-400" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Profile Strength</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Complete your profile</p>
              </div>
            </div>
            <div className="mb-3">
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-gray-600 dark:text-gray-400">Progress</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {profile?.bio && profile?.phone ? "100%" : profile?.bio || profile?.phone ? "66%" : "33%"}
                </span>
              </div>
              <div className="h-2 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-violet-500 to-purple-500 rounded-full transition-all"
                  style={{ 
                    width: profile?.bio && profile?.phone ? "100%" : profile?.bio || profile?.phone ? "66%" : "33%" 
                  }}
                />
              </div>
            </div>
            <Link href="/dashboard/profile">
              <Button variant="outline" className="w-full border-violet-200 dark:border-violet-800 text-violet-600 dark:text-violet-400 hover:bg-violet-50 dark:hover:bg-violet-900/20">
                Update Profile
              </Button>
            </Link>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900 dark:text-white">Upcoming Events</h3>
              <Link href="/events" className="text-emerald-600 dark:text-emerald-400 text-sm hover:underline">
                View All
              </Link>
            </div>
            <div className="space-y-3">
              {upcomingEvents && upcomingEvents.length > 0 ? (
                upcomingEvents.map((event: any) => (
                  <Link
                    key={event.id}
                    href={`/events/${event.id}`}
                    className="block p-3 rounded-xl bg-gray-50 dark:bg-slate-800/50 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <div className="text-center min-w-[40px]">
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {new Date(event.start_date).toLocaleDateString("en-US", { month: "short" })}
                        </p>
                        <p className="text-lg font-bold text-gray-900 dark:text-white">
                          {new Date(event.start_date).getDate()}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white text-sm line-clamp-1">
                          {event.title}
                        </h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                          {event.event_type}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
                  No upcoming events
                </p>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-gradient-to-br from-emerald-50 to-cyan-50 dark:from-emerald-900/20 dark:to-cyan-900/20 rounded-2xl border border-emerald-200 dark:border-emerald-800/30 p-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              Quick Actions
            </h3>
            <div className="space-y-2">
              <Link href="/opportunities" className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-slate-800 hover:shadow-md transition-all">
                <Briefcase className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Search Opportunities</span>
              </Link>
              <Link href="/events" className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-slate-800 hover:shadow-md transition-all">
                <Calendar className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Discover Events</span>
              </Link>
              <Link href="/career-guide" className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-slate-800 hover:shadow-md transition-all">
                <Award className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Career Guide</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Opportunities */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Recommended for You</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Based on your profile and interests</p>
            </div>
            <Link href="/opportunities" className="text-emerald-600 dark:text-emerald-400 hover:underline text-sm font-medium flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 p-6">
          {recentOpportunities && recentOpportunities.length > 0 ? (
            recentOpportunities.map((opp: any) => (
              <Link
                key={opp.id}
                href={`/opportunities/${opp.id}`}
                className="group p-4 rounded-xl border border-gray-200 dark:border-slate-700 hover:border-emerald-300 dark:hover:border-emerald-700 hover:shadow-lg transition-all"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${jobTypeColors[opp.job_type] || "from-gray-400 to-gray-500"} flex items-center justify-center text-white font-bold mb-3`}>
                  {opp.company?.charAt(0)}
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1 line-clamp-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {opp.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{opp.company}</p>
                <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500">
                  <MapPin className="w-3 h-3" />
                  {opp.location || "Remote"}
                </div>
                <div className="mt-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${jobTypeColors[opp.job_type] || "from-gray-400 to-gray-500"} text-white capitalize`}>
                    {opp.job_type}
                  </span>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full text-center py-8">
              <p className="text-gray-500 dark:text-gray-400">No opportunities available at the moment</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
