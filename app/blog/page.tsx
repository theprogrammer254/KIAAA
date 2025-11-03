import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-white py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                KIAAA Blog
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
                Insights, tips, and stories from the world of internships, careers, and professional development in Kenya.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Article */}
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                Featured Article
              </span>
            </div>

            <Card className="overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <div className="h-64 md:h-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                    <span className="text-white text-6xl">📈</span>
                  </div>
                </div>
                <div className="md:w-1/2 p-6 sm:p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-sm text-gray-500">March 15, 2024</span>
                    <span className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                      Career Advice
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                    The Future of Work: How Kenyan Graduates Can Prepare for 2024
                  </h2>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    As technology continues to reshape the job market, Kenyan graduates need to adapt and acquire new skills.
                    Learn about the emerging trends and how to position yourself for success in the evolving workplace.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full"></div>
                      <div>
                        <div className="font-medium text-sm text-gray-900">Dr. Sarah Wanjiku</div>
                        <div className="text-xs text-gray-500">Career Development Expert</div>
                      </div>
                    </div>
                    <Button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white">
                      Read More
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Categories */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-12">
              Explore by Category
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {[
                {
                  name: "Career Advice",
                  description: "Tips for career growth and professional development",
                  count: "24 articles",
                  icon: "🎯",
                  color: "from-blue-500 to-cyan-500"
                },
                {
                  name: "Industry Insights",
                  description: "Trends and analysis from various sectors",
                  count: "18 articles",
                  icon: "📊",
                  color: "from-green-500 to-emerald-500"
                },
                {
                  name: "Success Stories",
                  description: "Inspiring journeys from KIAAA members",
                  count: "15 articles",
                  icon: "⭐",
                  color: "from-purple-500 to-pink-500"
                },
                {
                  name: "Skill Development",
                  description: "Learn new skills and improve your expertise",
                  count: "31 articles",
                  icon: "📚",
                  color: "from-orange-500 to-red-500"
                }
              ].map((category, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300 cursor-pointer">
                  <CardHeader className="text-center">
                    <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center text-3xl mb-4 mx-auto`}>
                      {category.icon}
                    </div>
                    <CardTitle className="text-lg">{category.name}</CardTitle>
                    <CardDescription className="text-sm">{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <span className="text-sm font-medium text-blue-600">{category.count}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Articles */}
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Recent Articles</h2>
              <Button variant="outline" className="px-4 py-2">
                View All
              </Button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {[
                {
                  title: "Top 10 Skills Employers Look for in 2024",
                  excerpt: "Discover the most in-demand skills that will make you stand out in the job market.",
                  category: "Career Advice",
                  date: "March 12, 2024",
                  readTime: "5 min read",
                  author: "John Kamau",
                  icon: "🎯"
                },
                {
                  title: "Navigating Remote Work in Kenya's Tech Industry",
                  excerpt: "A comprehensive guide to thriving in remote tech roles across Kenya.",
                  category: "Industry Insights",
                  date: "March 10, 2024",
                  readTime: "7 min read",
                  author: "Grace Achieng",
                  icon: "💻"
                },
                {
                  title: "From Intern to Full-Time: Success Stories",
                  excerpt: "Real stories from interns who secured permanent positions through KIAAA.",
                  category: "Success Stories",
                  date: "March 8, 2024",
                  readTime: "6 min read",
                  author: "Michael Oduya",
                  icon: "⭐"
                },
                {
                  title: "Building a Personal Brand on LinkedIn",
                  excerpt: "Learn how to create a compelling professional presence on LinkedIn.",
                  category: "Skill Development",
                  date: "March 5, 2024",
                  readTime: "8 min read",
                  author: "Sarah Mwangi",
                  icon: "💼"
                },
                {
                  title: "The Rise of Fintech in Kenya",
                  excerpt: "Exploring the growth of financial technology and career opportunities.",
                  category: "Industry Insights",
                  date: "March 3, 2024",
                  readTime: "6 min read",
                  author: "David Kiprop",
                  icon: "📈"
                },
                {
                  title: "Mental Health in the Workplace",
                  excerpt: "Important considerations for maintaining well-being during your career journey.",
                  category: "Career Advice",
                  date: "March 1, 2024",
                  readTime: "4 min read",
                  author: "Dr. Emily Njoroge",
                  icon: "❤️"
                }
              ].map((article, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300 cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-2xl">{article.icon}</span>
                      <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                        {article.category}
                      </span>
                    </div>
                    <CardTitle className="text-lg leading-tight">{article.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm mb-4">{article.excerpt}</CardDescription>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{article.date}</span>
                      <span>{article.readTime}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full"></div>
                      <span className="text-xs font-medium text-gray-700">{article.author}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Stay Updated with Our Latest Articles
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter and get the latest career insights, industry trends, and success stories delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <Button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white whitespace-nowrap">
                Subscribe
              </Button>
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