import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 py-24 sm:py-32">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.3),rgba(255,255,255,0))]" />
          <div className="absolute top-20 right-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm border border-emerald-500/20 mb-8">
              <span className="text-emerald-300 font-medium">Our Story</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
              About <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-amber-400 bg-clip-text text-transparent">KIAA</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Empowering the next generation of professionals through meaningful opportunities and community support
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 sm:py-28 bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              <div className="space-y-8">
                <div>
                  <div className="inline-flex items-center justify-center px-4 py-1.5 bg-emerald-50 dark:bg-emerald-500/10 rounded-full mb-6">
                    <span className="text-emerald-600 dark:text-emerald-400 text-sm font-semibold">Our Mission</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-6">
                    Bridging Talent with Opportunity
                  </h2>
                </div>
                
                <div className="space-y-6">
                  <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                    The Kenya Internship and Attachment Association (KIAA) is dedicated to bridging the gap between talented students and professionals with meaningful career opportunities.
                  </p>
                  <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                    We believe that every individual deserves access to quality internship and attachment programs that provide real-world experience, professional growth, and lasting connections.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-6">
                  <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-6">
                    <div className="text-3xl font-bold bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">300+</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">Active Members</div>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-6">
                    <div className="text-3xl font-bold bg-gradient-to-r from-violet-500 to-purple-500 bg-clip-text text-transparent">50+</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">Partner Companies</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-1 group relative overflow-hidden rounded-2xl bg-slate-50 dark:bg-slate-900 p-6 hover:shadow-xl transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-orange-500 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">🎯</div>
                  <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-2">Excellence</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">We strive for the highest standards</p>
                </div>
                <div className="col-span-1 group relative overflow-hidden rounded-2xl bg-slate-50 dark:bg-slate-900 p-6 hover:shadow-xl transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">🤝</div>
                  <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-2">Integrity</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">We operate with transparency</p>
                </div>
                <div className="col-span-2 group relative overflow-hidden rounded-2xl bg-slate-50 dark:bg-slate-900 p-6 hover:shadow-xl transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-500 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">🌟</div>
                  <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-2">Community</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">We believe in collective growth</p>
                </div>
                <div className="col-span-1 group relative overflow-hidden rounded-2xl bg-slate-50 dark:bg-slate-900 p-6 hover:shadow-xl transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-yellow-500 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">💡</div>
                  <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-2">Innovation</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">We continuously improve</p>
                </div>
                <div className="col-span-1 group relative overflow-hidden rounded-2xl bg-slate-50 dark:bg-slate-900 p-6 hover:shadow-xl transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-500 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">🚀</div>
                  <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-2">Growth</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">We enable development</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Impact Section */}
        <section className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-900 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.05),transparent_70%)]" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 space-y-4">
              <div className="inline-flex items-center justify-center px-4 py-1.5 bg-amber-50 dark:bg-amber-500/10 rounded-full">
                <span className="text-amber-600 dark:text-amber-400 text-sm font-semibold">Our Impact</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">Making a Real Difference</h2>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              <div className="group relative overflow-hidden rounded-3xl bg-white dark:bg-slate-800 p-8 text-center hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-2xl flex items-center justify-center text-3xl mb-4 mx-auto group-hover:scale-110 transition-transform shadow-lg">👥</div>
                <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">300+</div>
                <p className="text-slate-600 dark:text-slate-400 font-medium">Active Members</p>
              </div>
              <div className="group relative overflow-hidden rounded-3xl bg-white dark:bg-slate-800 p-8 text-center hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-purple-500 rounded-2xl flex items-center justify-center text-3xl mb-4 mx-auto group-hover:scale-110 transition-transform shadow-lg">🏢</div>
                <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-violet-500 to-purple-500 bg-clip-text text-transparent">50+</div>
                <p className="text-slate-600 dark:text-slate-400 font-medium">Partner Companies</p>
              </div>
              <div className="group relative overflow-hidden rounded-3xl bg-white dark:bg-slate-800 p-8 text-center hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center text-3xl mb-4 mx-auto group-hover:scale-110 transition-transform shadow-lg">💼</div>
                <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">30+</div>
                <p className="text-slate-600 dark:text-slate-400 font-medium">Opportunities</p>
              </div>
              <div className="group relative overflow-hidden rounded-3xl bg-white dark:bg-slate-800 p-8 text-center hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-500 rounded-2xl flex items-center justify-center text-3xl mb-4 mx-auto group-hover:scale-110 transition-transform shadow-lg">🎯</div>
                <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">95%</div>
                <p className="text-slate-600 dark:text-slate-400 font-medium">Success Rate</p>
              </div>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className="py-20 sm:py-28 bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 space-y-4">
              <div className="inline-flex items-center justify-center px-4 py-1.5 bg-violet-50 dark:bg-violet-500/10 rounded-full">
                <span className="text-violet-600 dark:text-violet-400 text-sm font-semibold">Leadership</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">Meet Our Founder</h2>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 p-8 md:p-12">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-violet-500/10 rounded-full blur-2xl" />
                
                <div className="relative flex flex-col md:flex-row gap-8 items-center">
                  <div className="flex-shrink-0">
                    <img
                      src="/ceo.jpeg"
                      alt="Policarp Orenda - Founder and Managing Director"
                      className="w-40 h-40 rounded-3xl shadow-2xl object-cover"
                    />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl font-bold text-white mb-2">Policarp Orenda</h3>
                    <p className="text-emerald-400 font-medium mb-4">Founder and Managing Director</p>
                    <p className="text-slate-300 leading-relaxed">
                      Policarp Orenda is the visionary Founder and Managing Director of KIAA, dedicated to bridging the gap between talented youth and meaningful career opportunities in Kenya. As CEO of Aniwise, he drives innovative community solutions that create lasting positive impact.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-24 sm:py-32 overflow-hidden bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_120%,rgba(16,185,129,0.3),rgba(255,255,255,0))]" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
          
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-white leading-tight">
              Join Our Community
              <span className="block bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Today</span>
            </h2>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Be part of Kenyas fastest-growing professional community and unlock your career potential.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/sign-up">
                <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-xl shadow-emerald-500/25 text-lg px-10 py-6 font-semibold">
                  Get Started
                </Button>
              </Link>
              <Link href="/opportunities">
                <Button size="lg" variant="outline" className="border-2 border-slate-600 text-white hover:bg-slate-800 hover:border-slate-500 bg-transparent text-lg px-10 py-6 font-semibold">
                  View Opportunities
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}
