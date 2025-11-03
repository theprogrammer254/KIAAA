import { Navbar } from "@/components/navbar"
import Hero from "@/components/hero"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero
          title="About KIAAA"
          subtitle="Empowering the next generation of professionals through meaningful opportunities and community support"
          bgClass="bg-gradient-to-r from-coffee-brown to-dark-indigo"
        />

        {/* Mission Section */}
        <section className="py-24 md:py-32 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center justify-center p-2 bg-primary/10 rounded-xl mb-2">
                  <span className="text-primary text-sm font-semibold px-3 py-1">Our Mission</span>
                </div>
                <h2 className="text-4xl font-bold">Bridging Talent with Opportunity</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The Kenya Internship and Attachment Association (KIAAA) is dedicated to bridging the gap between
                  talented students and professionals with meaningful career opportunities.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We believe that every individual deserves access to quality internship and attachment programs that
                  provide real-world experience, professional growth, and lasting connections.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Through our platform, we connect thousands of professionals with leading organizations across Kenya,
                  creating pathways to success and building a stronger professional community.
                </p>
              </div>
              <Card className="shadow-2xl border-2 hover:shadow-glow transition-all">
                <CardHeader>
                  <CardTitle className="text-2xl">Our Core Values</CardTitle>
                  <CardDescription>The principles that guide everything we do</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {[
                    { 
                      icon: "🎯",
                      title: "Excellence", 
                      desc: "We strive for the highest standards in everything we do",
                      color: "from-orange-500 to-red-500"
                    },
                    { 
                      icon: "🤝",
                      title: "Integrity", 
                      desc: "We operate with transparency and honesty",
                      color: "from-blue-500 to-cyan-500"
                    },
                    { 
                      icon: "🌟",
                      title: "Community", 
                      desc: "We believe in the power of collective growth",
                      color: "from-purple-500 to-pink-500"
                    },
                    { 
                      icon: "💡",
                      title: "Innovation", 
                      desc: "We continuously improve our services",
                      color: "from-green-500 to-emerald-500"
                    },
                  ].map((value, index) => (
                    <div key={index} className="flex items-start gap-4 p-4 rounded-xl hover:bg-muted/50 transition-colors">
                      <div className={`w-12 h-12 bg-gradient-to-br ${value.color} rounded-xl flex items-center justify-center text-2xl flex-shrink-0 shadow-md`}>
                        {value.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg mb-1">{value.title}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">{value.desc}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </section>        {/* Impact Section */}
        <section className="py-24 md:py-32 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 space-y-4">
              <div className="inline-flex items-center justify-center p-2 bg-primary/10 rounded-xl">
                <span className="text-primary text-sm font-semibold px-3 py-1">Our Impact</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold">Making a Real Difference</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Numbers that showcase our commitment to empowering Kenya's future workforce
              </p>
            </div>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { 
                  number: "5,000+", 
                  label: "Active Members",
                  icon: "👥",
                  color: "from-blue-500 to-cyan-500"
                },
                { 
                  number: "500+", 
                  label: "Opportunities Posted",
                  icon: "💼",
                  color: "from-purple-500 to-pink-500"
                },
                { 
                  number: "100+", 
                  label: "Partner Companies",
                  icon: "🏢",
                  color: "from-orange-500 to-red-500"
                },
                { 
                  number: "2,000+", 
                  label: "Successful Placements",
                  icon: "🎉",
                  color: "from-green-500 to-emerald-500"
                },
              ].map((stat, index) => (
                <Card key={index} className="text-center hover:shadow-2xl transition-all hover:-translate-y-2 group">
                  <CardContent className="pt-8 pb-8">
                    <div className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center text-3xl mb-4 mx-auto group-hover:scale-110 transition-transform shadow-lg`}>
                      {stat.icon}
                    </div>
                    <div className="text-5xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                      {stat.number}
                    </div>
                    <p className="text-muted-foreground font-medium">{stat.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-24 md:py-32 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 space-y-4">
              <div className="inline-flex items-center justify-center p-2 bg-primary/10 rounded-xl">
                <span className="text-primary text-sm font-semibold px-3 py-1">Our Team</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold">Leadership Team</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Meet the passionate individuals driving KIAAA's mission forward
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { 
                  name: "Jane Kipchoge", 
                  role: "Executive Director",
                  bio: "Leading KIAAA's strategic vision and partnerships",
                  gradient: "from-blue-500 to-cyan-500"
                },
                { 
                  name: "David Mwangi", 
                  role: "Operations Manager",
                  bio: "Ensuring smooth operations and member experience",
                  gradient: "from-purple-500 to-pink-500"
                },
                { 
                  name: "Sarah Omondi", 
                  role: "Community Lead",
                  bio: "Building and nurturing our vibrant community",
                  gradient: "from-orange-500 to-red-500"
                },
              ].map((member, index) => (
                <Card key={index} className="text-center hover:shadow-2xl transition-all hover:-translate-y-2 group">
                  <CardContent className="pt-8 pb-8">
                    <div className={`w-32 h-32 bg-gradient-to-br ${member.gradient} rounded-full mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform`}></div>
                    <h3 className="font-bold text-xl mb-2">{member.name}</h3>
                    <p className="text-primary font-medium mb-3">{member.role}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-24 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent" />
          <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:50px_50px]" />
          
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Join Our Community Today
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
              Be part of Kenya's fastest-growing professional community and unlock your career potential.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/auth/sign-up">
                <Card className="inline-block bg-white hover:shadow-2xl transition-all hover:scale-105 cursor-pointer">
                  <CardContent className="px-8 py-6">
                    <p className="font-bold text-lg text-primary">Get Started Free</p>
                  </CardContent>
                </Card>
              </a>
              <a href="/opportunities">
                <Card className="inline-block bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/20 transition-all hover:scale-105 cursor-pointer">
                  <CardContent className="px-8 py-6">
                    <p className="font-bold text-lg text-white">View Opportunities</p>
                  </CardContent>
                </Card>
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-background border-t border-border py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Kenya Internship and Attachment Association. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </>
  )
}
