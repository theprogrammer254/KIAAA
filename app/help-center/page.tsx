import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function HelpCenterPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-white py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Help Center
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
                Find answers to common questions and get the support you need to make the most of KIAAA.
              </p>
            </div>
          </div>
        </section>

        {/* Search Section */}
        <section className="py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Search for Help</h2>
              <div className="flex gap-4">
                <input
                  type="text"
                  placeholder="Type your question here..."
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <Button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white">
                  Search
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Categories */}
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-12">
              Browse by Category
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {[
                {
                  title: "Getting Started",
                  description: "Learn how to create your account and set up your profile",
                  icon: "🚀",
                  questions: ["How do I sign up?", "How to create a profile?", "Account verification"]
                },
                {
                  title: "Finding Opportunities",
                  description: "Discover and apply for internships and attachments",
                  icon: "🔍",
                  questions: ["How to search opportunities?", "Application process", "Resume tips"]
                },
                {
                  title: "Account & Profile",
                  description: "Manage your account settings and profile information",
                  icon: "👤",
                  questions: ["Update profile", "Change password", "Privacy settings"]
                },
                {
                  title: "Applications",
                  description: "Track and manage your job applications",
                  icon: "📋",
                  questions: ["Check application status", "Withdraw application", "Interview tips"]
                },
                {
                  title: "Events & Networking",
                  description: "Learn about KIAAA events and networking opportunities",
                  icon: "🤝",
                  questions: ["Register for events", "Networking tips", "Event calendar"]
                },
                {
                  title: "Technical Support",
                  description: "Get help with technical issues and platform features",
                  icon: "⚙️",
                  questions: ["Login issues", "Mobile app", "Report a bug"]
                }
              ].map((category, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300 cursor-pointer">
                  <CardHeader>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl mb-4">
                      {category.icon}
                    </div>
                    <CardTitle className="text-lg sm:text-xl">{category.title}</CardTitle>
                    <CardDescription>{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-gray-600">
                      {category.questions.map((question, qIndex) => (
                        <li key={qIndex} className="flex items-center gap-2">
                          <span className="text-blue-500">•</span>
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

        {/* Popular Articles */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-12">
              Popular Articles
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {[
                {
                  title: "How to Write a Winning Resume",
                  description: "Tips and best practices for creating an effective resume that stands out to employers.",
                  readTime: "5 min read",
                  category: "Career Development"
                },
                {
                  title: "Interview Preparation Guide",
                  description: "Everything you need to know to prepare for internship and attachment interviews.",
                  readTime: "8 min read",
                  category: "Applications"
                },
                {
                  title: "Networking at KIAAA Events",
                  description: "Make the most of our networking events and connect with the right people.",
                  readTime: "6 min read",
                  category: "Events"
                },
                {
                  title: "Understanding Application Status",
                  description: "Learn what each application status means and what to expect next.",
                  readTime: "3 min read",
                  category: "Applications"
                },
                {
                  title: "Building Your Professional Profile",
                  description: "Optimize your KIAAA profile to attract the best opportunities.",
                  readTime: "7 min read",
                  category: "Profile"
                },
                {
                  title: "Finding Remote Opportunities",
                  description: "How to search for and apply to remote internship positions.",
                  readTime: "4 min read",
                  category: "Opportunities"
                }
              ].map((article, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300 cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                        {article.category}
                      </span>
                      <span className="text-xs text-gray-500">{article.readTime}</span>
                    </div>
                    <CardTitle className="text-lg">{article.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm">{article.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Support */}
        <section className="py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 text-center">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                Still Need Help?
              </h2>
              <p className="text-gray-600 mb-8">
                Can't find what you're looking for? Our support team is here to help.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white">
                  Contact Support
                </Button>
                <Button variant="outline" className="px-6 py-3">
                  Live Chat
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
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