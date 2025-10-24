import { Navbar } from "@/components/navbar"

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="bg-coffee-brown text-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About KIAAA</h1>
            <p className="text-lg text-ghost-white max-w-2xl">
              Empowering the next generation of professionals through meaningful opportunities and community support
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 md:py-32 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
                <p className="text-lg text-muted-foreground mb-4">
                  The Kenya Internship and Attachment Association (KIAAA) is dedicated to bridging the gap between
                  talented students and professionals with meaningful career opportunities.
                </p>
                <p className="text-lg text-muted-foreground mb-4">
                  We believe that every individual deserves access to quality internship and attachment programs that
                  provide real-world experience, professional growth, and lasting connections.
                </p>
                <p className="text-lg text-muted-foreground">
                  Through our platform, we connect thousands of professionals with leading organizations across Kenya,
                  creating pathways to success and building a stronger professional community.
                </p>
              </div>
              <div className="bg-ghost-white rounded-lg p-8 text-coffee-brown">
                <h3 className="text-2xl font-bold mb-6">Our Values</h3>
                <ul className="space-y-4">
                  {[
                    { title: "Excellence", desc: "We strive for the highest standards in everything we do" },
                    { title: "Integrity", desc: "We operate with transparency and honesty" },
                    { title: "Community", desc: "We believe in the power of collective growth" },
                    { title: "Innovation", desc: "We continuously improve our services" },
                  ].map((value, index) => (
                    <li key={index}>
                      <h4 className="font-semibold mb-1">{value.title}</h4>
                      <p className="text-sm text-vampire-gray">{value.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Impact Section */}
        <section className="py-20 md:py-32 bg-ghost-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-12 text-center text-coffee-brown">Our Impact</h2>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { number: "5,000+", label: "Active Members" },
                { number: "500+", label: "Opportunities Posted" },
                { number: "100+", label: "Partner Companies" },
                { number: "2,000+", label: "Successful Placements" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-bold text-coffee-brown mb-2">{stat.number}</div>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 md:py-32 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-12 text-center">Leadership Team</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Jane Kipchoge", role: "Executive Director" },
                { name: "David Mwangi", role: "Operations Manager" },
                { name: "Sarah Omondi", role: "Community Lead" },
              ].map((member, index) => (
                <div key={index} className="text-center">
                  <div className="w-32 h-32 bg-coffee-brown rounded-full mx-auto mb-4"></div>
                  <h3 className="font-semibold text-lg">{member.name}</h3>
                  <p className="text-muted-foreground">{member.role}</p>
                </div>
              ))}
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
