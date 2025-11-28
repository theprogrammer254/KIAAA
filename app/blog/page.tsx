import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Footer } from "@/components/footer"
import Link from "next/link"
import type { Metadata } from "next"
import { BookOpen, TrendingUp, Award, Lightbulb, FileText, Users, ArrowRight, Clock, Calendar } from "lucide-react"

export const metadata: Metadata = {
  title: "KIAAA Blog - Career Insights, Industry Trends & Success Stories",
  description: "Stay updated with the latest career advice, industry insights, success stories, and skill development tips from KIAAA.",
}

const articles = [
  {
    id: 1,
    slug: "resume-writing-guide-2024",
    title: "The Ultimate Resume Writing Guide for 2024",
    excerpt: "Learn how to craft a compelling resume that stands out to Kenyan employers. Includes templates and real examples.",
    category: "Career Resources",
    author: "Sarah Wanjiku",
    date: "2024-03-15",
    readTime: "8 min read",
    featured: true,
    color: "amber"
  },
  {
    id: 2,
    slug: "interview-preparation-tips",
    title: "Ace Your Next Interview: 15 Expert Tips",
    excerpt: "From preparation to follow-up, master every stage of the interview process with these proven strategies.",
    category: "Career Advice",
    author: "James Omondi",
    date: "2024-03-12",
    readTime: "6 min read",
    featured: false,
    color: "emerald"
  },
  {
    id: 3,
    slug: "tech-industry-trends-kenya",
    title: "Tech Industry Trends in Kenya: What to Expect",
    excerpt: "Explore the growing tech ecosystem in Kenya and discover which skills are most in demand for 2024.",
    category: "Industry Insights",
    author: "Grace Muthoni",
    date: "2024-03-10",
    readTime: "7 min read",
    featured: false,
    color: "blue"
  },
  {
    id: 4,
    slug: "networking-strategies-professionals",
    title: "Networking Strategies for Young Professionals",
    excerpt: "Build meaningful professional connections that accelerate your career growth in Kenya's competitive job market.",
    category: "Career Advice",
    author: "Peter Kimani",
    date: "2024-03-08",
    readTime: "5 min read",
    featured: false,
    color: "violet"
  },
  {
    id: 5,
    slug: "internship-success-story-mary",
    title: "From Intern to Manager: Mary's Inspiring Journey",
    excerpt: "How Mary Achieng turned her internship into a thriving career at one of Kenya's leading tech companies.",
    category: "Success Stories",
    author: "KIAAA Team",
    date: "2024-03-05",
    readTime: "4 min read",
    featured: false,
    color: "cyan"
  },
  {
    id: 6,
    slug: "salary-negotiation-kenya",
    title: "How to Negotiate Your Salary in Kenya",
    excerpt: "Learn the art of salary negotiation with cultural insights specific to the Kenyan job market.",
    category: "Career Resources",
    author: "Daniel Otieno",
    date: "2024-03-01",
    readTime: "6 min read",
    featured: false,
    color: "amber"
  }
]

const categories = [
  {
    name: "Career Advice",
    description: "Tips for career growth and professional development",
    count: 2,
    icon: Lightbulb,
    gradient: "from-emerald-500 to-cyan-500"
  },
  {
    name: "Industry Insights",
    description: "Trends and analysis from various sectors",
    count: 1,
    icon: TrendingUp,
    gradient: "from-blue-500 to-violet-500"
  },
  {
    name: "Success Stories",
    description: "Inspiring journeys of KIAAA members",
    count: 1,
    icon: Award,
    gradient: "from-amber-500 to-orange-500"
  },
  {
    name: "Career Resources",
    description: "Templates, guides, and practical tools",
    count: 2,
    icon: FileText,
    gradient: "from-violet-500 to-pink-500"
  }
]

const colorClasses = {
  amber: {
    light: "bg-amber-50 dark:bg-amber-900/20",
    border: "border-amber-200 dark:border-amber-800/30",
    text: "text-amber-600 dark:text-amber-400",
    badge: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300"
  },
  emerald: {
    light: "bg-emerald-50 dark:bg-emerald-900/20",
    border: "border-emerald-200 dark:border-emerald-800/30",
    text: "text-emerald-600 dark:text-emerald-400",
    badge: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300"
  },
  blue: {
    light: "bg-blue-50 dark:bg-blue-900/20",
    border: "border-blue-200 dark:border-blue-800/30",
    text: "text-blue-600 dark:text-blue-400",
    badge: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
  },
  violet: {
    light: "bg-violet-50 dark:bg-violet-900/20",
    border: "border-violet-200 dark:border-violet-800/30",
    text: "text-violet-600 dark:text-violet-400",
    badge: "bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300"
  },
  cyan: {
    light: "bg-cyan-50 dark:bg-cyan-900/20",
    border: "border-cyan-200 dark:border-cyan-800/30",
    text: "text-cyan-600 dark:text-cyan-400",
    badge: "bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300"
  }
}

export default function BlogPage() {
  const featuredArticle = articles.find(a => a.featured)!
  const recentArticles = articles.filter(a => !a.featured)

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white dark:bg-slate-950">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 py-20 sm:py-28 overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(148 163 184 / 0.3) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} />
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-amber-500/20 to-emerald-500/20 rounded-full blur-3xl" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-2 mb-6">
                <BookOpen className="w-4 h-4 text-amber-400" />
                <span className="text-sm font-medium text-amber-400">Career Insights & Stories</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
                KIAAA <span className="bg-gradient-to-r from-amber-400 to-emerald-400 bg-clip-text text-transparent">Blog</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Insights, tips, and stories from the world of internships, careers, and professional development in Kenya.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Article */}
        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 mb-8">
              <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-sm font-medium rounded-full">
                ✨ Featured Article
              </span>
            </div>

            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-50 to-emerald-50 dark:from-amber-900/20 dark:to-emerald-900/20 border border-amber-200 dark:border-amber-800/30">
              <div className="md:flex">
                <div className="md:w-1/2 p-8 md:p-12">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <Calendar className="w-4 h-4" />
                      {new Date(featuredArticle.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </div>
                    <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-sm font-medium rounded-full">
                      {featuredArticle.category}
                    </span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                    {featuredArticle.title}
                  </h2>
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold">
                        {featuredArticle.author.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">{featuredArticle.author}</div>
                        <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                          <Clock className="w-3 h-3" />
                          {featuredArticle.readTime}
                        </div>
                      </div>
                    </div>
                    <Button className="gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 shadow-lg shadow-amber-500/25">
                      Read Article
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <div className="md:w-1/2 bg-gradient-to-br from-amber-400 via-amber-500 to-emerald-500 flex items-center justify-center p-12 min-h-[300px]">
                  <FileText className="w-32 h-32 text-white/80" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-16 sm:py-20 bg-gray-50 dark:bg-slate-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Explore by Category</h2>
              <p className="text-gray-600 dark:text-gray-300">Find articles that match your interests</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  href={`/blog?category=${encodeURIComponent(category.name)}`}
                  className="group bg-white dark:bg-slate-800 rounded-2xl p-6 border border-gray-200 dark:border-slate-700 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all hover:shadow-lg"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center mb-4`}>
                    <category.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{category.description}</p>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{category.count} articles</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Articles */}
        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Recent Articles</h2>
                <p className="text-gray-600 dark:text-gray-300">Stay updated with our latest posts</p>
              </div>
              <Button variant="outline" className="hidden sm:flex gap-2 border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20">
                View All Articles
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recentArticles.map((article) => {
                const colors = colorClasses[article.color as keyof typeof colorClasses]
                return (
                  <article
                    key={article.id}
                    className={`group ${colors.light} rounded-2xl border ${colors.border} overflow-hidden hover:shadow-lg transition-all`}
                  >
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <span className={`px-3 py-1 ${colors.badge} text-sm font-medium rounded-full`}>
                          {article.category}
                        </span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-slate-700">
                        <div className="flex items-center gap-2">
                          <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${colorClasses[article.color as keyof typeof colorClasses].text === 'text-emerald-600 dark:text-emerald-400' ? 'from-emerald-400 to-cyan-500' : 'from-amber-400 to-orange-500'} flex items-center justify-center text-white text-sm font-bold`}>
                            {article.author.charAt(0)}
                          </div>
                          <span className="text-sm text-gray-600 dark:text-gray-400">{article.author}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                          <Clock className="w-3 h-3" />
                          {article.readTime}
                        </div>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            <div className="text-center mt-12 sm:hidden">
              <Button variant="outline" className="gap-2 border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20">
                View All Articles
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-16 sm:py-20 bg-gradient-to-br from-emerald-50 to-cyan-50 dark:from-emerald-900/20 dark:to-cyan-900/20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 bg-emerald-100 dark:bg-emerald-900/30 px-4 py-2 rounded-full mb-6">
              <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">Join 5,000+ subscribers</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Get Career Insights Delivered
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter for the latest articles, career tips, and exclusive opportunities sent straight to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-3 rounded-xl border-2 border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-colors"
              />
              <Button className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 shadow-lg shadow-emerald-500/25">
                Subscribe
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
