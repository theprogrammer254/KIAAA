import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {/* Hero Section - Enhanced with gradient and animations */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary via-secondary to-accent text-white">
          {/* Decorative elements */}
          <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:50px_50px]" />
          <div className="absolute top-20 right-0 w-96 h-96 bg-accent/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/30 rounded-full blur-3xl" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                  </span>
                  Over 500+ opportunities available now
                </div>
                
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                  Launch Your
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">
                    Career Journey
                  </span>
                  in Kenya
                </h1>
                
                <p className="text-xl text-white/90 leading-relaxed max-w-xl">
                  Connect with top internship and attachment opportunities. Build your professional network and gain
                  real-world experience with leading organizations across Kenya.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/opportunities">
                    <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-lg shadow-black/20 text-lg px-8">
                      Explore Opportunities
                    </Button>
                  </Link>
                  <Link href="/auth/sign-up">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-2 border-white text-white hover:bg-white hover:text-primary bg-transparent text-lg px-8"
                    >
                      Get Started Free
                    </Button>
                  </Link>
                </div>

                {/* Trust indicators */}
                <div className="flex items-center gap-8 pt-4">
                  <div className="flex -space-x-2">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white" />
                    ))}
                  </div>
                  <div className="text-sm">
                    <div className="font-semibold">5,000+ Members</div>
                    <div className="text-white/80">Join the community</div>
                  </div>
                </div>
              </div>

              {/* Stats Card */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-white/5 rounded-3xl blur-2xl" />
                <Card className="relative bg-white/10 backdrop-blur-xl border-white/20 text-white shadow-2xl">
                  <CardHeader>
                    <CardTitle className="text-2xl text-white">Platform Statistics</CardTitle>
                    <CardDescription className="text-white/80">Real-time impact metrics</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all">
                      <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg flex-shrink-0">
                        500+
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-white">Active Opportunities</h3>
                        <p className="text-sm text-white/80">From leading companies</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg flex-shrink-0">
                        5K+
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-white">Active Members</h3>
                        <p className="text-sm text-white/80">Growing community</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg flex-shrink-0">
                        100+
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-white">Partner Companies</h3>
                        <p className="text-sm text-white/80">Trusted employers</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section - Redesigned with icons and better layout */}
        <section className="py-24 md:py-32 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 space-y-4">
              <div className="inline-flex items-center justify-center p-2 bg-primary/10 rounded-xl">
                <span className="text-primary text-sm font-semibold px-3 py-1">Why Choose Us</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold">Everything You Need to Succeed</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We provide comprehensive tools and resources to help you launch and grow your career
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: "🎯",
                  title: "Curated Opportunities",
                  description: "Access vetted internship and attachment positions from top companies across Kenya",
                  color: "from-orange-500 to-red-500"
                },
                {
                  icon: "🤝",
                  title: "Mentorship Programs",
                  description: "Learn from industry professionals through our structured mentorship initiatives",
                  color: "from-blue-500 to-cyan-500"
                },
                {
                  icon: "🌟",
                  title: "Networking Events",
                  description: "Connect with peers, mentors, and employers at exclusive KIAAA events",
                  color: "from-purple-500 to-pink-500"
                },
                {
                  icon: "📚",
                  title: "Career Resources",
                  description: "Access guides, tips, and resources to accelerate your professional development",
                  color: "from-green-500 to-emerald-500"
                },
                {
                  icon: "💬",
                  title: "Community Support",
                  description: "Join a vibrant community of ambitious professionals supporting each other",
                  color: "from-yellow-500 to-orange-500"
                },
                {
                  icon: "🎁",
                  title: "Membership Benefits",
                  description: "Unlock exclusive perks and priority access to premium opportunities",
                  color: "from-indigo-500 to-purple-500"
                },
              ].map((feature, index) => (
                <Card key={index} className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 hover:border-primary/50">
                  <CardContent className="pt-6">
                    <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                      {feature.icon}
                    </div>
                    <h3 className="font-bold text-xl mb-3 group-hover:text-primary transition-colors">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-24 md:py-32 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 space-y-4">
              <div className="inline-flex items-center justify-center p-2 bg-primary/10 rounded-xl">
                <span className="text-primary text-sm font-semibold px-3 py-1">Simple Process</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold">How It Works</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Get started in three simple steps and unlock your career potential
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 relative">
              {/* Connection lines */}
              <div className="hidden md:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
              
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
                  <Card className="relative z-10 hover:shadow-xl transition-all duration-300 bg-card">
                    <CardContent className="pt-8 text-center">
                      <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-4xl mb-6 mx-auto shadow-lg">
                        {step.icon}
                      </div>
                      <div className="text-primary font-bold text-sm mb-2">STEP {step.step}</div>
                      <h3 className="font-bold text-xl mb-3">{step.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-24 md:py-32 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 space-y-4">
              <div className="inline-flex items-center justify-center p-2 bg-primary/10 rounded-xl">
                <span className="text-primary text-sm font-semibold px-3 py-1">Success Stories</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold">What Our Members Say</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Join thousands of successful professionals who started their journey with KIAAA
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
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
                <Card key={index} className="hover:shadow-xl transition-all duration-300">
                  <CardContent className="pt-6">
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="text-yellow-500 text-xl">⭐</span>
                      ))}
                    </div>
                    <p className="text-muted-foreground italic mb-6 leading-relaxed">"{testimonial.testimonial}"</p>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full" />
                      <div>
                        <div className="font-semibold">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.role} at {testimonial.company}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section - Enhanced design */}
        <section className="relative py-24 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent" />
          <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:50px_50px]" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
              Join thousands of professionals who have found their dream opportunities through KIAAA. Your career transformation starts here.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/sign-up">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-2xl text-lg px-10">
                  Create Free Account
                </Button>
              </Link>
              <Link href="/opportunities">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-white text-white hover:bg-white hover:text-primary bg-transparent text-lg px-10"
                >
                  Browse Opportunities
                </Button>
              </Link>
            </div>
            
            {/* Trust badges */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-white/80 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-2xl">✓</span>
                <span>100% Free to Join</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">✓</span>
                <span>Verified Companies</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">✓</span>
                <span>5000+ Active Members</span>
              </div>
            </div>
          </div>
        </section>

        {/* Footer - Enhanced design */}
        <footer className="bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid md:grid-cols-4 gap-10 mb-12">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">K</span>
                  </div>
                  <span className="font-bold text-xl">KIAAA</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Kenya Internship and Attachment Association - Connecting talent with opportunity across Kenya.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4 text-lg">Quick Links</h4>
                <ul className="space-y-3 text-sm">
                  <li>
                    <Link href="/opportunities" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                      <span>→</span> Opportunities
                    </Link>
                  </li>
                  <li>
                    <Link href="/events" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                      <span>→</span> Events
                    </Link>
                  </li>
                  <li>
                    <Link href="/news" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                      <span>→</span> News
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                      <span>→</span> About Us
                    </Link>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4 text-lg">Resources</h4>
                <ul className="space-y-3 text-sm">
                  <li>
                    <Link href="/dashboard" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                      <span>→</span> Dashboard
                    </Link>
                  </li>
                  <li>
                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                      <span>→</span> Help Center
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                      <span>→</span> Career Guide
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                      <span>→</span> Blog
                    </a>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4 text-lg">Legal</h4>
                <ul className="space-y-3 text-sm">
                  <li>
                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                      <span>→</span> Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                      <span>→</span> Terms of Service
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                      <span>→</span> Cookie Policy
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-border pt-8">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-sm text-muted-foreground">
                  &copy; 2025 Kenya Internship and Attachment Association. All rights reserved.
                </p>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 rounded-full bg-muted hover:bg-primary hover:text-white transition-all flex items-center justify-center">
                    <span className="text-lg">𝕏</span>
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-muted hover:bg-primary hover:text-white transition-all flex items-center justify-center">
                    <span className="text-lg">in</span>
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-muted hover:bg-primary hover:text-white transition-all flex items-center justify-center">
                    <span className="text-lg">f</span>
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
