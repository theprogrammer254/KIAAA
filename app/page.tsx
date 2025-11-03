import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {/* Hero Section - Light, vibrant, mobile-optimized */}
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-orange-50">
          {/* Decorative elements */}
          <div className="absolute inset-0 bg-grid-slate-200/50 bg-[size:40px_40px]" />
          <div className="absolute top-10 right-0 w-64 md:w-96 h-64 md:h-96 bg-blue-200/40 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 md:w-96 h-64 md:h-96 bg-purple-200/40 rounded-full blur-3xl" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-28">
            <div className="flex flex-col items-center text-center space-y-6 sm:space-y-8">
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm border border-blue-200 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                <span className="text-gray-700 font-medium">30+ opportunities available now</span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-gray-900 max-w-5xl">
                Launch Your
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500">
                  Career Journey
                </span>
                in Kenya
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl px-4">
                Connect with top internship and attachment opportunities. Build your professional network and gain
                real-world experience with leading organizations across Kenya.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto px-4 sm:px-0">
                <Link href="/opportunities" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg shadow-blue-500/30 text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6">
                    Explore Opportunities
                  </Button>
                </Link>
                <Link href="/auth/sign-up" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-2 border-blue-600 text-blue-600 hover:bg-blue-50 bg-white text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6"
                  >
                    Get Started
                  </Button>
                </Link>
              </div>

              {/* Trust indicators */}
              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 pt-4">
                <div className="flex -space-x-2">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 border-2 border-white shadow-md" />
                  ))}
                </div>
                <div className="text-xs sm:text-sm text-center sm:text-left">
                  <div className="font-semibold text-gray-900">300+ Members</div>
                  <div className="text-gray-600">Join the community</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section - Mobile-optimized */}
        <section className="py-16 sm:py-20 md:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 sm:mb-16 space-y-3 sm:space-y-4">
              <div className="inline-flex items-center justify-center p-2 bg-blue-100 rounded-xl">
                <span className="text-blue-600 text-xs sm:text-sm font-semibold px-3 py-1">Why Choose Us</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 px-4">Everything You Need to Succeed</h2>
              <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto px-4">
                We provide comprehensive tools and resources to help you launch and grow your career
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {[
                {
                  icon: "🎯",
                  title: "Curated Opportunities",
                  description: "Access vetted internship and attachment positions from top companies across Kenya",
                  color: "from-orange-400 to-red-400"
                },
                {
                  icon: "🤝",
                  title: "Mentorship Programs",
                  description: "Learn from industry professionals through our structured mentorship initiatives",
                  color: "from-blue-400 to-cyan-400"
                },
                {
                  icon: "🌟",
                  title: "Networking Events",
                  description: "Connect with peers, mentors, and employers at exclusive KIAAA events",
                  color: "from-purple-400 to-pink-400"
                },
                {
                  icon: "📚",
                  title: "Career Resources",
                  description: "Access guides, tips, and resources to accelerate your professional development",
                  color: "from-green-400 to-emerald-400"
                },
                {
                  icon: "💬",
                  title: "Community Support",
                  description: "Join a vibrant community of ambitious professionals supporting each other",
                  color: "from-yellow-400 to-orange-400"
                },
                {
                  icon: "🎁",
                  title: "Membership Benefits",
                  description: "Unlock exclusive perks and priority access to premium opportunities",
                  color: "from-indigo-400 to-purple-400"
                },
              ].map((feature, index) => (
                <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-200 hover:border-blue-300 bg-white">
                  <CardContent className="pt-4 sm:pt-6 p-4 sm:p-6">
                    <div className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br ${feature.color} rounded-xl sm:rounded-2xl flex items-center justify-center text-2xl sm:text-3xl mb-4 sm:mb-6 group-hover:scale-110 transition-transform shadow-md`}>
                      {feature.icon}
                    </div>
                    <h3 className="font-bold text-base sm:text-lg md:text-xl mb-2 sm:mb-3 text-gray-900 group-hover:text-blue-600 transition-colors">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-16 sm:py-20 md:py-28 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 sm:mb-16 space-y-3 sm:space-y-4">
              <div className="inline-flex items-center justify-center p-2 bg-blue-100 rounded-xl">
                <span className="text-blue-600 text-xs sm:text-sm font-semibold px-3 py-1">Simple Process</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 px-4">How It Works</h2>
              <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto px-4">
                Get started in three simple steps and unlock your career potential
              </p>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 relative">
              {/* Connection lines */}
              <div className="hidden md:block absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
              
              {[
                {
                  step: "01",
                  title: "Create Your Profile",
                  description: "Sign up and build your professional profile in minutes. Showcase your skills, education, and career goals.",
                  icon: "👤"
                },
                {
                  step: "02",
                  title: "Discover Opportunities",
                  description: "Browse through hundreds of verified internship and attachment positions tailored to your interests.",
                  icon: "🔍"
                },
                {
                  step: "03",
                  title: "Apply & Connect",
                  description: "Submit applications directly and connect with employers. Get real-time updates on your applications.",
                  icon: "🚀"
                },
              ].map((step, index) => (
                <div key={index} className="relative">
                  <Card className="relative z-10 hover:shadow-lg transition-all duration-300 bg-white border border-gray-200">
                    <CardContent className="pt-6 sm:pt-8 text-center p-4 sm:p-6">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-3xl sm:text-4xl mb-4 sm:mb-6 mx-auto shadow-md">
                        {step.icon}
                      </div>
                      <div className="text-blue-600 font-bold text-xs sm:text-sm mb-2">STEP {step.step}</div>
                      <h3 className="font-bold text-base sm:text-lg md:text-xl mb-2 sm:mb-3 text-gray-900">{step.title}</h3>
                      <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{step.description}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 sm:py-20 md:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 sm:mb-16 space-y-3 sm:space-y-4">
              <div className="inline-flex items-center justify-center p-2 bg-blue-100 rounded-xl">
                <span className="text-blue-600 text-xs sm:text-sm font-semibold px-3 py-1">Success Stories</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 px-4">What Our Members Say</h2>
              <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto px-4">
                Join thousands of successful professionals who started their journey with KIAAA
              </p>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {[
                {
                  name: "Sarah Mwangi",
                  role: "Software Developer",
                  company: "Tech Corp Kenya",
                  testimonial: "KIAAA helped me land my dream internship! The platform is easy to use and the opportunities are genuine.",
                  rating: 5
                },
                {
                  name: "James Omondi",
                  role: "Marketing Intern",
                  company: "Creative Agency",
                  testimonial: "The networking events organized by KIAAA opened so many doors for me. Highly recommend!",
                  rating: 5
                },
                {
                  name: "Grace Wanjiru",
                  role: "Data Analyst",
                  company: "Finance Solutions",
                  testimonial: "From application to placement, the entire process was smooth. Thank you KIAAA!",
                  rating: 5
                },
              ].map((testimonial, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300 bg-white border border-gray-200">
                  <CardContent className="pt-4 sm:pt-6 p-4 sm:p-6">
                    <div className="flex mb-3 sm:mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="text-yellow-400 text-base sm:text-lg">⭐</span>
                      ))}
                    </div>
                    <p className="text-gray-600 italic mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">"{testimonial.testimonial}"</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex-shrink-0" />
                      <div>
                        <div className="font-semibold text-sm sm:text-base text-gray-900">{testimonial.name}</div>
                        <div className="text-xs sm:text-sm text-gray-600">{testimonial.role} at {testimonial.company}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section - Light, vibrant, mobile-friendly */}
        <section className="relative py-16 sm:py-20 md:py-28 overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-orange-50">
          <div className="absolute inset-0 bg-grid-slate-200/50 bg-[size:40px_40px]" />
          <div className="absolute top-0 left-1/4 w-64 md:w-96 h-64 md:h-96 bg-blue-200/40 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 md:w-96 h-64 md:h-96 bg-purple-200/40 rounded-full blur-3xl" />
          
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-gray-900">
              Ready to Start Your Journey?
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed px-4">
              Join thousands of professionals who have found their dream opportunities through KIAAA. Your career transformation starts here.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
              <Link href="/auth/sign-up" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-xl text-base sm:text-lg px-8 sm:px-10 py-5 sm:py-6">
                  Create Account
                </Button>
              </Link>
              <Link href="/opportunities" className="w-full sm:w-auto">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="w-full sm:w-auto border-2 border-blue-600 text-blue-600 hover:bg-blue-50 bg-white text-base sm:text-lg px-8 sm:px-10 py-5 sm:py-6"
                >
                  Browse Opportunities
                </Button>
              </Link>
            </div>
            
            {/* Trust badges */}
            <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-8 text-gray-600 text-xs sm:text-sm px-4">
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl text-green-500">✓</span>
                <span>Verified Companies</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl text-green-500">✓</span>
                <span>300+ Active Members</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl text-green-500">✓</span>
                <span>Quality Opportunities</span>
              </div>
            </div>
          </div>
        </section>

        {/* Footer - Mobile-friendly */}
        <footer className="bg-white border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-10 mb-8 sm:mb-12">
              <div className="space-y-3 sm:space-y-4 col-span-2 md:col-span-1">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg sm:rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-base sm:text-lg">K</span>
                  </div>
                  <span className="font-bold text-lg sm:text-xl text-gray-900">KIAAA</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Kenya Internship and Attachment Association - Connecting talent with opportunity across Kenya.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base text-gray-900">Quick Links</h4>
                <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                  <li>
                    <Link href="/opportunities" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span>→</span> Opportunities
                    </Link>
                  </li>
                  <li>
                    <Link href="/events" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span>→</span> Events
                    </Link>
                  </li>
                  <li>
                    <Link href="/news" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span>→</span> News
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span>→</span> About Us
                    </Link>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base text-gray-900">Resources</h4>
                <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                  <li>
                    <Link href="/dashboard" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span>→</span> Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link href="/help-center" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span>→</span> Help Center
                    </Link>
                  </li>
                  <li>
                    <Link href="/career-guide" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span>→</span> Career Guide
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span>→</span> Blog
                    </Link>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base text-gray-900">Legal</h4>
                <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                  <li>
                    <Link href="/privacy-policy" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span>→</span> Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link href="/terms-of-service" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span>→</span> Terms of Service
                    </Link>
                  </li>
                  <li>
                    <Link href="/cookie-policy" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span>→</span> Cookie Policy
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-gray-200 pt-6 sm:pt-8">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-xs sm:text-sm text-gray-600 text-center md:text-left">
                  &copy; 2025 Kenya Internship and Attachment Association. All rights reserved.
                </p>
                <div className="flex gap-3 sm:gap-4">
                  <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-100 hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center text-gray-600">
                    <span className="text-base sm:text-lg">𝕏</span>
                  </a>
                  <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-100 hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center text-gray-600">
                    <span className="text-base sm:text-lg">in</span>
                  </a>
                  <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-100 hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center text-gray-600">
                    <span className="text-base sm:text-lg">f</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}
