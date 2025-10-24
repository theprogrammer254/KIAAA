import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-coffee-brown to-dark-indigo text-white py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Launch Your Career in Kenya</h1>
                <p className="text-lg text-ghost-white mb-8 text-pretty">
                  Connect with top internship and attachment opportunities. Build your professional network and gain
                  real-world experience with leading organizations.
                </p>
                <div className="flex gap-4">
                  <Link href="/opportunities">
                    <Button size="lg" className="bg-ghost-white text-coffee-brown hover:bg-vampire-gray">
                      Explore Opportunities
                    </Button>
                  </Link>
                  <Link href="/auth/sign-up">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-ghost-white text-ghost-white hover:bg-ghost-white hover:text-coffee-brown bg-transparent"
                    >
                      Get Started
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="bg-ghost-white rounded-lg p-8 text-coffee-brown">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-coffee-brown rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">
                      500+
                    </div>
                    <div>
                      <h3 className="font-semibold">Active Opportunities</h3>
                      <p className="text-sm text-vampire-gray">From leading companies</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-coffee-brown rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">
                      5K+
                    </div>
                    <div>
                      <h3 className="font-semibold">Members</h3>
                      <p className="text-sm text-vampire-gray">Growing community</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-coffee-brown rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">
                      100+
                    </div>
                    <div>
                      <h3 className="font-semibold">Partner Companies</h3>
                      <p className="text-sm text-vampire-gray">Trusted employers</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 md:py-32 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose KIAAA?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We connect talented individuals with meaningful opportunities to grow their careers
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Curated Opportunities",
                  description: "Access vetted internship and attachment positions from top companies across Kenya",
                },
                {
                  title: "Mentorship Programs",
                  description: "Learn from industry professionals through our structured mentorship initiatives",
                },
                {
                  title: "Networking Events",
                  description: "Connect with peers, mentors, and employers at exclusive KIAAA events",
                },
                {
                  title: "Career Resources",
                  description: "Access guides, tips, and resources to accelerate your professional development",
                },
                {
                  title: "Community Support",
                  description: "Join a vibrant community of ambitious professionals supporting each other",
                },
                {
                  title: "Membership Benefits",
                  description: "Unlock exclusive perks and priority access to premium opportunities",
                },
              ].map((feature, index) => (
                <div key={index} className="p-6 border border-border rounded-lg hover:shadow-lg transition">
                  <div className="w-12 h-12 bg-coffee-brown rounded-lg mb-4"></div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-32 bg-dark-indigo text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
            <p className="text-lg text-ghost-white mb-8 max-w-2xl mx-auto">
              Join thousands of professionals who have found their dream opportunities through KIAAA
            </p>
            <Link href="/auth/sign-up">
              <Button size="lg" className="bg-ghost-white text-dark-indigo hover:bg-vampire-gray">
                Create Your Account Today
              </Button>
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-background border-t border-border py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <h4 className="font-semibold mb-4">KIAAA</h4>
                <p className="text-sm text-muted-foreground">Kenya Internship and Attachment Association</p>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/opportunities" className="text-muted-foreground hover:text-foreground">
                      Opportunities
                    </Link>
                  </li>
                  <li>
                    <Link href="/events" className="text-muted-foreground hover:text-foreground">
                      Events
                    </Link>
                  </li>
                  <li>
                    <Link href="/news" className="text-muted-foreground hover:text-foreground">
                      News
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Resources</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/about" className="text-muted-foreground hover:text-foreground">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="text-muted-foreground hover:text-foreground">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Legal</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="#" className="text-muted-foreground hover:text-foreground">
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-muted-foreground hover:text-foreground">
                      Terms of Service
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
              <p>&copy; 2025 Kenya Internship and Attachment Association. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}
