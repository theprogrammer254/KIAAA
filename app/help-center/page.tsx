import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Footer } from "@/components/footer"

export default function HelpCenterPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 dark:bg-slate-900">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-cyan-900 to-slate-900 py-20 sm:py-28">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(6,182,212,0.3),rgba(255,255,255,0))]" />
          <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 bg-cyan-500/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm border border-cyan-500/20 mb-6">
              <span className="text-2xl">💡</span>
              <span className="text-cyan-300 font-medium">We're here to help</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Help <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-amber-400 bg-clip-text text-transparent">Center</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Find answers to common questions and get the support you need to make the most of KIAAA.
            </p>
          </div>
        </section>

        {/* Search Section */}
        <section className="py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 p-8 border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Search for Help</h2>
              <div className="flex gap-4">
                <input
                  type="text"
                  placeholder="Type your question here..."
                  className="flex-1 px-5 py-4 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-colors bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                />
                <Button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 shadow-lg shadow-cyan-500/25">
                  Search
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Categories */}
        <section className="py-12 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Browse by Category</h2>
              <p className="text-slate-600 dark:text-slate-400">Find help articles organized by topic</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Getting Started", description: "Learn how to create your account and set up your profile", icon: "🚀", color: "from-emerald-500 to-cyan-500", questions: ["How do I sign up?", "How to create a profile?", "Account verification"] },
                { title: "Finding Opportunities", description: "Discover and apply for internships and attachments", icon: "🔍", color: "from-violet-500 to-purple-500", questions: ["How to search opportunities?", "Application process", "Resume tips"] },
                { title: "Account & Profile", description: "Manage your account settings and profile information", icon: "👤", color: "from-amber-500 to-orange-500", questions: ["Update profile", "Change password", "Privacy settings"] },
                { title: "Applications", description: "Track and manage your job applications", icon: "📋", color: "from-cyan-500 to-blue-500", questions: ["Check application status", "Withdraw application", "Interview tips"] },
                { title: "Events & Networking", description: "Learn about KIAAA events and networking opportunities", icon: "🤝", color: "from-emerald-500 to-teal-500", questions: ["Register for events", "Networking tips", "Event calendar"] },
                { title: "Technical Support", description: "Get help with technical issues and platform features", icon: "⚙️", color: "from-slate-500 to-slate-700", questions: ["Login issues", "Mobile app", "Report a bug"] }
              ].map((category, index) => (
                <Card key={index} className="group hover:shadow-2xl hover:shadow-slate-200/50 dark:hover:shadow-slate-900/50 transition-all duration-500 hover:-translate-y-1 border-0 bg-white dark:bg-slate-800 overflow-hidden">
                  <CardHeader>
                    <div className={`w-14 h-14 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center text-2xl mb-4 shadow-lg`}>
                      {category.icon}
                    </div>
                    <CardTitle className="text-xl text-slate-900 dark:text-white">{category.title}</CardTitle>
                    <CardDescription className="text-slate-600 dark:text-slate-400">{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {category.questions.map((question, qIndex) => (
                        <li key={qIndex} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                          <span className="text-emerald-500">→</span>
                          {question}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/30">
              <span className="text-4xl">📧</span>
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Still Need Help?</h2>
            <p className="text-xl text-slate-300 mb-8">Our support team is always ready to assist you.</p>
            <Button className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 shadow-lg shadow-emerald-500/25 text-lg px-8 py-6">
              Contact Support →
            </Button>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}
