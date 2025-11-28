"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { 
  Bookmark, 
  Building2, 
  MapPin,
  Clock,
  Briefcase,
  ExternalLink,
  Trash2
} from "lucide-react"

// Saved jobs would typically be stored in localStorage or a database
// For now, we'll show an empty state with guidance

export default function SavedJobsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Saved Jobs</h1>
        <p className="text-slate-500 mt-1">Jobs you've bookmarked for later</p>
      </div>

      {/* Empty State */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-12 text-center">
        <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
          <Bookmark className="w-8 h-8 text-amber-600 dark:text-amber-400" />
        </div>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">No saved jobs yet</h2>
        <p className="text-slate-500 max-w-md mx-auto mb-6">
          When you find jobs you're interested in, click the bookmark icon to save them here for easy access later.
        </p>
        <Link href="/opportunities">
          <Button className="bg-emerald-600 hover:bg-emerald-700">
            <Briefcase className="w-4 h-4 mr-2" />
            Browse Opportunities
          </Button>
        </Link>
      </div>

      {/* Tips Section */}
      <div className="bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20 rounded-xl border border-violet-200 dark:border-violet-800/30 p-6">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Tips for Job Searching</h3>
        <ul className="space-y-3 text-slate-600 dark:text-slate-400">
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-violet-200 dark:bg-violet-800 flex items-center justify-center text-violet-700 dark:text-violet-300 text-sm font-medium flex-shrink-0">1</span>
            <span>Save jobs that match your skills and career goals</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-violet-200 dark:bg-violet-800 flex items-center justify-center text-violet-700 dark:text-violet-300 text-sm font-medium flex-shrink-0">2</span>
            <span>Apply before the deadline - early applications often get more attention</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-violet-200 dark:bg-violet-800 flex items-center justify-center text-violet-700 dark:text-violet-300 text-sm font-medium flex-shrink-0">3</span>
            <span>Customize your cover letter for each application</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-violet-200 dark:bg-violet-800 flex items-center justify-center text-violet-700 dark:text-violet-300 text-sm font-medium flex-shrink-0">4</span>
            <span>Keep your resume updated with your latest achievements</span>
          </li>
        </ul>
      </div>
    </div>
  )
}
