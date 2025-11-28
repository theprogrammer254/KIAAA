import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Footer } from "@/components/footer"
import Link from "next/link"

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen">
        {/* Hero Section - Bold, Modern Design */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900">
          {/* Animated mesh gradient overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.3),rgba(255,255,255,0))]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(245,158,11,0.15),transparent_50%)]" />
          
          {/* Floating geometric shapes */}
          <div className="absolute top-20 right-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl animate-bounce" style={{ animationDuration: '3s' }} />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 md:py-36">
            <div className="flex flex-col items-center text-center space-y-8">
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm border border-emerald-500/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                </span>
                <span className="text-emerald-300 font-medium">30+ opportunities available now</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight text-white max-w-5xl tracking-tight">
                Launch Your
                <span className="block bg-gradient-to-r from-emerald-400 via-cyan-400 to-amber-400 bg-clip-text text-transparent">
                  Career Journey
                </span>
                in Kenya
              </h1>
              
              <p className="text-lg sm:text-xl md:text-2xl text-slate-300 leading-relaxed max-w-2xl">
                Connect with top internship and attachment opportunities. Build your professional network and gain
                real-world experience with leading organizations.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4">
                <Link href="/opportunities" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/25 text-lg px-8 py-6 font-semibold">
                    Explore Opportunities
                  </Button>
                </Link>
                <Link href="/auth/sign-up" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-2 border-slate-600 text-white hover:bg-slate-800 hover:border-slate-500 bg-transparent text-lg px-8 py-6 font-semibold"
                  >
                    Get Started Free
                  </Button>
                </Link>
                <a href="https://docs.google.com/forms/d/e/1FAIpQLSdixo9EaEHaM6lFgINL-D8Q32iGYRCq_mqKv1npLm-x1Xv7-Q/viewform?usp=header" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-2 border-amber-500/50 text-amber-400 hover:bg-amber-500/10 hover:border-amber-400 bg-transparent text-lg px-8 py-6 font-semibold"
                  >
                    Join as Member
                  </Button>
                </a>
              </div>

              {/* Trust indicators */}
              <div className="flex flex-col sm:flex-row items-center gap-6 pt-8">
                <div className="flex -space-x-3">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 border-3 border-slate-900 shadow-lg" />
                  ))}
                </div>
                <div className="text-sm text-center sm:text-left">
                  <div className="font-bold text-white text-lg">300+ Members</div>
                  <div className="text-slate-400">Join the community</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Bottom gradient fade */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent dark:from-slate-950" />
        </section>

        {/* Features Section - Bento Grid Style */}
        <section className="py-20 sm:py-28 bg-white dark:bg-slate-950 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.05),transparent_50%)]" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center mb-16 space-y-4">
              <div className="inline-flex items-center justify-center px-4 py-1.5 bg-emerald-50 dark:bg-emerald-500/10 rounded-full">
                <span className="text-emerald-600 dark:text-emerald-400 text-sm font-semibold">Why Choose Us</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">Everything You Need to Succeed</h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                We provide comprehensive tools and resources to help you launch and grow your career
              </p>
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
              {/* Large Featured Card */}
              <div className="md:col-span-2 lg:col-span-2 group relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500 to-cyan-500 p-8 lg:p-10 min-h-[280px] flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full blur-2xl transform -translate-x-1/2 translate-y-1/2" />
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300">
                    🎯
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3">Curated Opportunities</h3>
                  <p className="text-white/90 text-lg max-w-md leading-relaxed">
                    Access vetted internship and attachment positions from top companies across Kenya. We partner with 50+ leading organizations.
                  </p>
                </div>
                <div className="relative z-10 flex items-center gap-4 mt-6">
                  <div className="flex -space-x-2">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-white/30 border-2 border-white/50" />
                    ))}
                  </div>
                  <span className="text-white/80 text-sm">Join 300+ members already connected</span>
                </div>
              </div>

              {/* Mentorship Card */}
              <div className="group relative overflow-hidden rounded-3xl bg-slate-900 dark:bg-slate-800 p-6 lg:p-8 min-h-[280px] flex flex-col justify-between">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-purple-500 rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-lg shadow-violet-500/25">
                    🤝
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Mentorship Programs</h3>
                  <p className="text-slate-400 leading-relaxed">
                    Learn from industry professionals through structured mentorship initiatives
                  </p>
                </div>
                <div className="relative z-10 flex items-center gap-2 text-violet-400 text-sm font-medium mt-4 group-hover:gap-3 transition-all">
                  <span>Learn more</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>

              {/* Networking Events Card */}
              <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-400 to-orange-500 p-6 lg:p-8 min-h-[200px] flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl" />
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform duration-300">
                    🌟
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Networking Events</h3>
                  <p className="text-white/90 leading-relaxed">
                    Connect with peers, mentors, and employers at exclusive KIAAA events
                  </p>
                </div>
              </div>

              {/* Stats Card */}
              <div className="group relative overflow-hidden rounded-3xl bg-slate-100 dark:bg-slate-900 p-6 lg:p-8 min-h-[200px]">
                <div className="grid grid-cols-2 gap-4 h-full">
                  <div className="flex flex-col justify-center">
                    <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">50+</div>
                    <div className="text-slate-600 dark:text-slate-400 text-sm mt-1">Partner Companies</div>
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-violet-500 to-purple-500 bg-clip-text text-transparent">300+</div>
                    <div className="text-slate-600 dark:text-slate-400 text-sm mt-1">Active Members</div>
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">95%</div>
                    <div className="text-slate-600 dark:text-slate-400 text-sm mt-1">Success Rate</div>
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">24/7</div>
                    <div className="text-slate-600 dark:text-slate-400 text-sm mt-1">Support Available</div>
                  </div>
                </div>
              </div>

              {/* Career Resources Card */}
              <div className="group relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-6 lg:p-8 min-h-[200px] flex flex-col justify-between hover:border-emerald-500/50 transition-colors duration-300">
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-gradient-to-br from-sky-500 to-blue-500 rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-lg shadow-sky-500/25">
                    📚
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Career Resources</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    Access guides, tips, and resources to accelerate your professional development
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-xs text-slate-600 dark:text-slate-400">CV Templates</span>
                  <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-xs text-slate-600 dark:text-slate-400">Interview Tips</span>
                  <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-xs text-slate-600 dark:text-slate-400">Career Guides</span>
                </div>
              </div>

              {/* Community Card - Full Width on Mobile */}
              <div className="md:col-span-2 lg:col-span-2 group relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-6 lg:p-8 hover:border-emerald-500/50 transition-colors duration-300">
                <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                  <div className="flex-1">
                    <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-lg shadow-pink-500/25">
                      💬
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Community Support</h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed max-w-lg">
                      Join a vibrant community of ambitious professionals supporting each other. Share experiences, get advice, and grow together.
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800 rounded-xl p-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-full" />
                        <div>
                          <div className="text-sm font-medium text-slate-900 dark:text-white">Active Discussions</div>
                          <div className="text-xs text-slate-500">50+ topics this week</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800 rounded-xl p-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-violet-400 to-purple-400 rounded-full" />
                        <div>
                          <div className="text-sm font-medium text-slate-900 dark:text-white">Weekly Webinars</div>
                          <div className="text-xs text-slate-500">Free for all members</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Membership Benefits Card */}
              <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-800 dark:to-slate-900 p-6 lg:p-8 min-h-[200px] flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-full blur-2xl" />
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-lg">
                    🎁
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Membership Benefits</h3>
                  <p className="text-slate-400 leading-relaxed">
                    Unlock exclusive perks and priority access to premium opportunities
                  </p>
                </div>
                <Link href="/auth/sign-up" className="relative z-10 inline-flex items-center gap-2 text-emerald-400 text-sm font-medium mt-4 group-hover:gap-3 transition-all">
                  <span>Get Started</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 space-y-4">
              <div className="inline-flex items-center justify-center px-4 py-1.5 bg-amber-50 dark:bg-amber-500/10 rounded-full">
                <span className="text-amber-600 dark:text-amber-400 text-sm font-semibold">Simple Process</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">How It Works</h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                Get started in three simple steps and unlock your career potential
              </p>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 relative">
              {/* Connection line */}
              <div className="hidden md:block absolute top-24 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-emerald-500/20 via-emerald-500 to-emerald-500/20" />
              
              {[
                {
                  step: "01",
                  title: "Create Your Profile",
                  description: "Sign up and build your professional profile in minutes. Showcase your skills, education, and career goals.",
                  icon: "👤",
                  color: "from-emerald-500 to-teal-500"
                },
                {
                  step: "02",
                  title: "Discover Opportunities",
                  description: "Browse through hundreds of verified internship and attachment positions tailored to your interests.",
                  icon: "🔍",
                  color: "from-cyan-500 to-blue-500"
                },
                {
                  step: "03",
                  title: "Apply & Connect",
                  description: "Submit applications directly and connect with employers. Get real-time updates on your applications.",
                  icon: "🚀",
                  color: "from-amber-500 to-orange-500"
                },
              ].map((step, index) => (
                <div key={index} className="relative">
                  <Card className="relative z-10 hover:shadow-2xl hover:shadow-slate-200/50 dark:hover:shadow-slate-900/50 transition-all duration-500 hover:-translate-y-2 bg-white dark:bg-slate-800 border-0">
                    <CardContent className="pt-10 text-center p-8">
                      <div className={`w-20 h-20 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center text-4xl mb-6 mx-auto shadow-lg`}>
                        {step.icon}
                      </div>
                      <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm mb-4">{step.step}</div>
                      <h3 className="font-bold text-xl mb-3 text-slate-900 dark:text-white">{step.title}</h3>
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{step.description}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 sm:py-28 bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 space-y-4">
              <div className="inline-flex items-center justify-center px-4 py-1.5 bg-violet-50 dark:bg-violet-500/10 rounded-full">
                <span className="text-violet-600 dark:text-violet-400 text-sm font-semibold">Success Stories</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">What Our Members Say</h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                Join thousands of successful professionals who started their journey with KIAAA
              </p>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
              {[
                {
                  name: "Sarah Mwangi",
                  role: "Software Developer",
                  company: "Tech Corp Kenya",
                  testimonial: "KIAAA helped me land my dream internship! The platform is easy to use and the opportunities are genuine.",
                  rating: 5,
                  gradient: "from-emerald-400 to-cyan-400"
                },
                {
                  name: "James Omondi",
                  role: "Marketing Intern",
                  company: "Creative Agency",
                  testimonial: "The networking events organized by KIAAA opened so many doors for me. Highly recommend!",
                  rating: 5,
                  gradient: "from-amber-400 to-orange-400"
                },
                {
                  name: "Grace Wanjiru",
                  role: "Data Analyst",
                  company: "Finance Solutions",
                  testimonial: "From application to placement, the entire process was smooth. Thank you KIAAA!",
                  rating: 5,
                  gradient: "from-violet-400 to-purple-400"
                },
              ].map((testimonial, index) => (
                <Card key={index} className="hover:shadow-2xl hover:shadow-slate-200/50 dark:hover:shadow-slate-900/50 transition-all duration-500 hover:-translate-y-2 bg-slate-50 dark:bg-slate-900 border-0 overflow-hidden">
                  <CardContent className="pt-8 p-6">
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="text-amber-400 text-lg">⭐</span>
                      ))}
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 mb-6 leading-relaxed text-lg">"{testimonial.testimonial}"</p>
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${testimonial.gradient} rounded-full flex-shrink-0 shadow-lg`} />
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white">{testimonial.name}</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">{testimonial.role} at {testimonial.company}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section - Bold & Striking */}
        <section className="relative py-24 sm:py-32 overflow-hidden bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900">
          {/* Background effects */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_120%,rgba(16,185,129,0.3),rgba(255,255,255,0))]" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
          
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-white leading-tight">
              Ready to Start Your
              <span className="block bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Journey?</span>
            </h2>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Join thousands of professionals who have found their dream opportunities through KIAAA. Your career transformation starts here.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/sign-up" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-xl shadow-emerald-500/25 text-lg px-10 py-6 font-semibold">
                  Create Account
                </Button>
              </Link>
              <Link href="/opportunities" className="w-full sm:w-auto">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="w-full sm:w-auto border-2 border-slate-600 text-white hover:bg-slate-800 hover:border-slate-500 bg-transparent text-lg px-10 py-6 font-semibold"
                >
                  Browse Opportunities
                </Button>
              </Link>
            </div>
            
            {/* Trust badges */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-slate-400 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-2xl text-emerald-400">✓</span>
                <span>Verified Companies</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl text-emerald-400">✓</span>
                <span>300+ Active Members</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl text-emerald-400">✓</span>
                <span>Quality Opportunities</span>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}
