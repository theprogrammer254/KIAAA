import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Footer } from "@/components/footer"

export default function CareerGuidePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 dark:bg-slate-900">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-violet-950 to-slate-900 py-20 sm:py-28">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(139,92,246,0.3),rgba(255,255,255,0))]" />
          <div className="absolute top-20 right-10 w-72 h-72 bg-violet-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 bg-violet-500/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm border border-violet-500/20 mb-6">
              <span className="text-2xl">🎯</span>
              <span className="text-violet-300 font-medium">Your path to success</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Career <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">Guide</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Your comprehensive guide to launching and advancing your career in Kenya. From internships to full-time roles.
            </p>
          </div>
        </section>

        {/* Career Stages */}
        <section className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Career Journey Stages</h2>
              <p className="text-slate-600 dark:text-slate-400">Navigate your professional development step by step</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { stage: "01", title: "Getting Started", description: "Build your foundation with education and basic skills", icon: "🎓", color: "from-emerald-500 to-cyan-500", items: ["Choose your field", "Build basic skills", "Create portfolio"] },
                { stage: "02", title: "Internship Phase", description: "Gain practical experience through internships", icon: "💼", color: "from-violet-500 to-purple-500", items: ["Find opportunities", "Apply strategically", "Learn from mentors"] },
                { stage: "03", title: "Professional Growth", description: "Develop expertise and expand your network", icon: "📈", color: "from-amber-500 to-orange-500", items: ["Continuous learning", "Network building", "Skill development"] },
                { stage: "04", title: "Career Advancement", description: "Move into senior roles and leadership positions", icon: "🏆", color: "from-emerald-500 to-teal-500", items: ["Leadership skills", "Industry expertise", "Career planning"] }
              ].map((stage, index) => (
                <Card key={index} className="group hover:shadow-2xl hover:shadow-slate-200/50 dark:hover:shadow-slate-900/50 transition-all duration-500 hover:-translate-y-2 border-0 bg-white dark:bg-slate-800 text-center overflow-hidden">
                  <CardHeader>
                    <div className={`w-20 h-20 bg-gradient-to-br ${stage.color} rounded-2xl flex items-center justify-center text-4xl mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                      {stage.icon}
                    </div>
                    <div className="text-emerald-600 dark:text-emerald-400 font-bold text-sm mb-2">STAGE {stage.stage}</div>
                    <CardTitle className="text-xl text-slate-900 dark:text-white">{stage.title}</CardTitle>
                    <CardDescription className="text-slate-600 dark:text-slate-400">{stage.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-left">
                      {stage.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                          <span className="w-5 h-5 bg-emerald-100 dark:bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-600 dark:text-emerald-400 text-xs">✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Popular Industries */}
        <section className="py-16 sm:py-24 bg-white dark:bg-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Popular Industries in Kenya</h2>
              <p className="text-slate-600 dark:text-slate-400">Explore growing sectors with high demand for talent</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { industry: "Technology", description: "Software development, IT, cybersecurity, and digital innovation", growth: "High Growth", opportunities: ["Software Developer", "Data Analyst", "UX Designer"], color: "from-emerald-500 to-cyan-500" },
                { industry: "Finance & Banking", description: "Banking, fintech, investment, and financial services", growth: "Stable Growth", opportunities: ["Financial Analyst", "Bank Officer", "Investment Advisor"], color: "from-violet-500 to-purple-500" },
                { industry: "Healthcare", description: "Medical, pharmaceutical, and healthcare administration", growth: "Growing", opportunities: ["Medical Officer", "Pharmacist", "Healthcare Admin"], color: "from-rose-500 to-pink-500" },
                { industry: "Marketing & Communications", description: "Digital marketing, PR, content creation, and advertising", growth: "High Growth", opportunities: ["Digital Marketer", "Content Creator", "PR Specialist"], color: "from-amber-500 to-orange-500" },
                { industry: "Education", description: "Teaching, educational administration, and EdTech", growth: "Stable", opportunities: ["Teacher", "Education Consultant", "EdTech Developer"], color: "from-cyan-500 to-blue-500" },
                { industry: "Agriculture & Agribusiness", description: "Farming, food processing, and agricultural technology", growth: "Growing", opportunities: ["Agribusiness Manager", "Agritech Specialist", "Supply Chain"], color: "from-emerald-600 to-lime-500" }
              ].map((industry, index) => (
                <Card key={index} className="group hover:shadow-2xl hover:shadow-slate-200/50 dark:hover:shadow-slate-900/50 transition-all duration-500 hover:-translate-y-1 border-0 bg-slate-50 dark:bg-slate-900 overflow-hidden">
                  <div className={`h-24 bg-gradient-to-r ${industry.color} flex items-center justify-center relative`}>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.2),transparent_60%)]" />
                    <h3 className="text-xl font-bold text-white relative">{industry.industry}</h3>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-500/20 px-3 py-1 rounded-full">{industry.growth}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">{industry.description}</p>
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-slate-500 uppercase">Top Roles:</p>
                      <div className="flex flex-wrap gap-2">
                        {industry.opportunities.map((opp, oppIndex) => (
                          <span key={oppIndex} className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-1 rounded">{opp}</span>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Tips Section */}
        <section className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Essential Career Tips</h2>
              <p className="text-slate-600 dark:text-slate-400">Expert advice to help you succeed</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { tip: "Build Your Network Early", description: "Start networking while still in school. Attend events, connect on LinkedIn, and don't be afraid to reach out to professionals.", icon: "🤝" },
                { tip: "Develop Soft Skills", description: "Communication, teamwork, and problem-solving are just as important as technical skills. Practice them daily.", icon: "💬" },
                { tip: "Stay Current", description: "Industries evolve quickly. Take online courses, read industry publications, and stay updated on trends.", icon: "📚" },
                { tip: "Create a Strong Online Presence", description: "Your LinkedIn profile and portfolio are often the first impression. Make them count.", icon: "🌐" },
                { tip: "Seek Mentorship", description: "Find mentors who can guide your career journey. Their experience is invaluable.", icon: "🎯" },
                { tip: "Embrace Challenges", description: "Don't shy away from difficult tasks. Growth happens outside your comfort zone.", icon: "💪" }
              ].map((item, index) => (
                <div key={index} className="flex gap-4 p-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">{item.tip}</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}
