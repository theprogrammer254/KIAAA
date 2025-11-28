import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { Cookie, Settings, BarChart3, Megaphone, Globe, ToggleLeft, Mail, Info } from "lucide-react"

export default function CookiePolicyPage() {
  const cookieTypes = [
    {
      name: "Essential Cookies",
      icon: Settings,
      color: "emerald",
      required: true,
      description: "Required for the website to function properly. Cannot be disabled.",
      examples: [
        "Authentication cookies (keeping you logged in)",
        "Security cookies (preventing fraud and abuse)",
        "Session cookies (remembering your actions during a session)"
      ]
    },
    {
      name: "Analytics Cookies",
      icon: BarChart3,
      color: "blue",
      required: false,
      description: "Help us understand how visitors use our website.",
      examples: [
        "Track page views and user interactions",
        "Measure website performance",
        "Identify popular content and areas for improvement"
      ]
    },
    {
      name: "Functional Cookies",
      icon: ToggleLeft,
      color: "violet",
      required: false,
      description: "Remember your preferences and enhance your experience.",
      examples: [
        "Remember your language preference",
        "Save your form data for future visits",
        "Remember your theme preference (light/dark mode)"
      ]
    },
    {
      name: "Marketing Cookies",
      icon: Megaphone,
      color: "amber",
      required: false,
      description: "Used to deliver relevant advertisements to you.",
      examples: [
        "Track your interests across websites",
        "Deliver personalized advertisements",
        "Measure the effectiveness of advertising campaigns"
      ]
    }
  ]

  const sections = [
    {
      id: "what-are-cookies",
      title: "1. What Are Cookies",
      icon: Info,
      content: (
        <>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Cookies are small text files that are stored on your computer or mobile device when you visit our website. They allow us to remember your preferences, analyze how you use our site, and provide a more personalized experience.
          </p>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mt-4">
            Cookies can be "persistent" (they remain on your device until you delete them) or "session" (they are deleted when you close your browser).
          </p>
        </>
      )
    },
    {
      id: "how-we-use",
      title: "2. How We Use Cookies",
      icon: Cookie,
      content: (
        <>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            We use cookies for several purposes:
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
            <li><strong className="text-gray-900 dark:text-white">Essential Cookies:</strong> Required for the website to function properly</li>
            <li><strong className="text-gray-900 dark:text-white">Analytics Cookies:</strong> Help us understand how visitors use our website</li>
            <li><strong className="text-gray-900 dark:text-white">Functional Cookies:</strong> Remember your preferences and settings</li>
            <li><strong className="text-gray-900 dark:text-white">Marketing Cookies:</strong> Used to deliver relevant advertisements</li>
          </ul>
        </>
      )
    },
    {
      id: "third-party",
      title: "3. Third-Party Cookies",
      icon: Globe,
      content: (
        <>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            Some cookies on our site are placed by third-party services. These include:
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
            <li><strong className="text-gray-900 dark:text-white">Google Analytics:</strong> Helps us analyze website traffic and usage patterns</li>
            <li><strong className="text-gray-900 dark:text-white">Social Media:</strong> Enables sharing content on social platforms</li>
            <li><strong className="text-gray-900 dark:text-white">Payment Processors:</strong> Required for secure payment processing</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mt-4">
            These third parties have their own privacy policies, which we encourage you to review.
          </p>
        </>
      )
    },
    {
      id: "manage-cookies",
      title: "4. Managing Your Cookies",
      icon: Settings,
      content: (
        <>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            You can control and manage cookies in several ways:
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2 mb-4">
            <li>Use our cookie consent banner to customize your preferences</li>
            <li>Adjust your browser settings to block or delete cookies</li>
            <li>Use browser extensions to manage cookie preferences</li>
            <li>Opt out of targeted advertising through industry tools</li>
          </ul>
          <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-4 border border-amber-200 dark:border-amber-800/30">
            <p className="text-amber-800 dark:text-amber-200 text-sm">
              <strong>Note:</strong> Disabling certain cookies may affect the functionality of our website and your user experience.
            </p>
          </div>
        </>
      )
    },
    {
      id: "contact",
      title: "5. Contact Us",
      icon: Mail,
      content: (
        <>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            If you have any questions about our Cookie Policy, please contact us:
          </p>
          <div className="bg-gray-50 dark:bg-slate-800/50 rounded-xl p-6 border border-gray-200 dark:border-slate-700">
            <p className="text-gray-900 dark:text-white font-semibold">Kenya Internship and Attachment Association</p>
            <p className="text-gray-600 dark:text-gray-300 mt-2">Email: privacy@kiaa.org</p>
            <p className="text-gray-600 dark:text-gray-300">Phone: +254 700 123 456</p>
            <p className="text-gray-600 dark:text-gray-300">Address: Nairobi, Kenya</p>
          </div>
        </>
      )
    }
  ]

  const colorClasses = {
    emerald: {
      bg: "bg-emerald-500",
      light: "bg-emerald-50 dark:bg-emerald-900/20",
      border: "border-emerald-200 dark:border-emerald-800/30",
      text: "text-emerald-600 dark:text-emerald-400"
    },
    blue: {
      bg: "bg-blue-500",
      light: "bg-blue-50 dark:bg-blue-900/20",
      border: "border-blue-200 dark:border-blue-800/30",
      text: "text-blue-600 dark:text-blue-400"
    },
    violet: {
      bg: "bg-violet-500",
      light: "bg-violet-50 dark:bg-violet-900/20",
      border: "border-violet-200 dark:border-violet-800/30",
      text: "text-violet-600 dark:text-violet-400"
    },
    amber: {
      bg: "bg-amber-500",
      light: "bg-amber-50 dark:bg-amber-900/20",
      border: "border-amber-200 dark:border-amber-800/30",
      text: "text-amber-600 dark:text-amber-400"
    }
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white dark:bg-slate-950">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 py-20 sm:py-28 overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(148 163 184 / 0.3) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} />
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-2 mb-6">
                <Cookie className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-medium text-cyan-400">Transparency First</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
                Cookie Policy
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-4">
                How we use cookies and similar technologies on our website.
              </p>
              <p className="text-sm text-gray-400">
                Last updated: March 15, 2024
              </p>
            </div>
          </div>
        </section>

        {/* Cookie Types Visual Grid */}
        <section className="py-16 sm:py-20 bg-gray-50 dark:bg-slate-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Types of Cookies We Use</h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Understanding the different types of cookies helps you make informed decisions about your privacy.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {cookieTypes.map((cookie) => {
                const colors = colorClasses[cookie.color as keyof typeof colorClasses]
                return (
                  <div
                    key={cookie.name}
                    className={`${colors.light} rounded-2xl p-6 border ${colors.border}`}
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center flex-shrink-0`}>
                        <cookie.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white">{cookie.name}</h3>
                          {cookie.required && (
                            <span className="px-2 py-0.5 bg-gray-200 dark:bg-slate-700 rounded text-xs font-medium text-gray-600 dark:text-gray-300">
                              Required
                            </span>
                          )}
                        </div>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">{cookie.description}</p>
                      </div>
                    </div>
                    <ul className="space-y-2 ml-16">
                      {cookie.examples.map((example, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <span className={`w-1.5 h-1.5 rounded-full ${colors.bg} mt-1.5 flex-shrink-0`} />
                          {example}
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Detailed Content */}
        <section className="py-16 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-12">
              {sections.map((section) => (
                <div
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 bg-gray-50 dark:bg-slate-900/50 rounded-2xl p-8 border border-gray-200 dark:border-slate-800"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                      <section.icon className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{section.title}</h2>
                  </div>
                  {section.content}
                </div>
              ))}
            </div>

            {/* Related Links */}
            <div className="mt-16 p-8 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-2xl border border-cyan-200 dark:border-cyan-800/30">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Related Policies</h3>
              <div className="flex flex-wrap gap-4">
                <Link 
                  href="/privacy-policy" 
                  className="px-6 py-3 bg-white dark:bg-slate-800 rounded-xl text-gray-700 dark:text-gray-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium border border-gray-200 dark:border-slate-700 hover:border-cyan-300 dark:hover:border-cyan-700 transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link 
                  href="/terms-of-service" 
                  className="px-6 py-3 bg-white dark:bg-slate-800 rounded-xl text-gray-700 dark:text-gray-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium border border-gray-200 dark:border-slate-700 hover:border-cyan-300 dark:hover:border-cyan-700 transition-colors"
                >
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
