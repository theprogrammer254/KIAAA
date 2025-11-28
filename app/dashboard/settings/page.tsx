"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { 
  Settings,
  Bell,
  Shield,
  Eye,
  EyeOff,
  Mail,
  Smartphone,
  Moon,
  Sun,
  Trash2,
  AlertTriangle,
  Key,
  Save,
  CheckCircle2
} from "lucide-react"

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("notifications")
  const [showPassword, setShowPassword] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const router = useRouter()

  const [notifications, setNotifications] = useState({
    email_applications: true,
    email_events: true,
    email_news: false,
    email_opportunities: true
  })

  const handleSave = async () => {
    setIsSaving(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleDeleteAccount = async () => {
    if (!confirm("Are you sure you want to delete your account? This action cannot be undone.")) return
    // Account deletion logic would go here
    alert("Account deletion would be processed here")
  }

  const tabs = [
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
    { id: "danger", label: "Danger Zone", icon: AlertTriangle }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Settings</h1>
          <p className="text-slate-500 mt-1">Manage your account preferences</p>
        </div>
        {activeTab !== "danger" && (
          <Button onClick={handleSave} disabled={isSaving} className="gap-2 bg-emerald-600 hover:bg-emerald-700">
            {isSaving ? (
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : saved ? (
              <CheckCircle2 className="w-4 h-4" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            {isSaving ? "Saving..." : saved ? "Saved!" : "Save Changes"}
          </Button>
        )}
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Tabs Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const isDanger = tab.id === "danger"
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                    activeTab === tab.id
                      ? isDanger 
                        ? "bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 border-l-4 border-red-500"
                        : "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 border-l-4 border-emerald-500"
                      : isDanger
                        ? "text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 border-l-4 border-transparent"
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 border-l-4 border-transparent"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
            {activeTab === "notifications" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Email Notifications</h2>
                  <p className="text-slate-500 text-sm mb-6">Choose what emails you want to receive</p>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">Application Updates</p>
                        <p className="text-sm text-slate-500">Get notified when your application status changes</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={notifications.email_applications}
                        onChange={(e) => setNotifications({ ...notifications, email_applications: e.target.checked })}
                        className="w-5 h-5 rounded"
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">Event Reminders</p>
                        <p className="text-sm text-slate-500">Get reminded about upcoming events you registered for</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={notifications.email_events}
                        onChange={(e) => setNotifications({ ...notifications, email_events: e.target.checked })}
                        className="w-5 h-5 rounded"
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">New Opportunities</p>
                        <p className="text-sm text-slate-500">Get notified about new job opportunities</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={notifications.email_opportunities}
                        onChange={(e) => setNotifications({ ...notifications, email_opportunities: e.target.checked })}
                        className="w-5 h-5 rounded"
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">News & Updates</p>
                        <p className="text-sm text-slate-500">Receive our newsletter and announcements</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={notifications.email_news}
                        onChange={(e) => setNotifications({ ...notifications, email_news: e.target.checked })}
                        className="w-5 h-5 rounded"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "security" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Change Password</h2>
                  <p className="text-slate-500 text-sm mb-6">Update your password to keep your account secure</p>
                  
                  <div className="space-y-4 max-w-md">
                    <div>
                      <Label htmlFor="current_password">Current Password</Label>
                      <div className="relative">
                        <Input
                          id="current_password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter current password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="new_password">New Password</Label>
                      <Input
                        id="new_password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter new password"
                      />
                    </div>

                    <div>
                      <Label htmlFor="confirm_password">Confirm New Password</Label>
                      <Input
                        id="confirm_password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Confirm new password"
                      />
                    </div>

                    <Button className="w-full bg-slate-900 dark:bg-white dark:text-slate-900 hover:bg-slate-800">
                      <Key className="w-4 h-4 mr-2" />
                      Update Password
                    </Button>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Active Sessions</h3>
                  <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                          <Smartphone className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900 dark:text-white">Current Session</p>
                          <p className="text-sm text-slate-500">Last active: Now</p>
                        </div>
                      </div>
                      <span className="px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-xs rounded-full">
                        Active
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "danger" && (
              <div className="space-y-6">
                <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/30 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-red-800 dark:text-red-200">Danger Zone</h3>
                      <p className="text-sm text-red-700 dark:text-red-300">Actions here are irreversible. Please proceed with caution.</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 border border-red-200 dark:border-red-800/30 rounded-lg">
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Delete Account</h3>
                  <p className="text-slate-500 text-sm mb-4">
                    Once you delete your account, all of your data will be permanently removed.
                    This action cannot be undone.
                  </p>
                  <Button
                    onClick={handleDeleteAccount}
                    variant="outline"
                    className="text-red-600 border-red-300 hover:bg-red-50 hover:border-red-500"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete My Account
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
