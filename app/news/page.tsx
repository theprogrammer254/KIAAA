"use client"

import { Navbar } from "@/components/navbar"
import { Input } from "@/components/ui/input"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { useEffect, useState } from "react"

interface NewsArticle {
  id: string
  title: string
  slug: string
  excerpt: string
  category: string
  created_at: string
  featured_image: string
  read_time?: string
}

export default function NewsPage() {
  const [articles, setArticles] = useState<NewsArticle[]>([
    {
      id: "1",
      title: "Navigating Your First Job Search in Kenya: A Complete Guide",
      slug: "navigating-first-job-search-kenya-complete-guide",
      excerpt: "A comprehensive guide to help Kenyan graduates navigate their first job search, from resume building to interview preparation and networking strategies.",
      category: "news",
      created_at: "2024-03-15T00:00:00Z",
      featured_image: "",
      read_time: "8 min read"
    },
    {
      id: "2",
      title: "The Impact of Technology on Kenya's Job Market in 2024",
      slug: "impact-technology-kenya-job-market-2024",
      excerpt: "Exploring how technology is reshaping career opportunities and job requirements in Kenya's evolving economy.",
      category: "news",
      created_at: "2024-03-12T00:00:00Z",
      featured_image: "",
      read_time: "6 min read"
    },
    {
      id: "3",
      title: "From Campus to Corporate: How KIAA Helped Me Land My Dream Job",
      slug: "campus-corporate-kiaa-success-story",
      excerpt: "Real stories from interns who secured permanent positions through KIAA's comprehensive support system.",
      category: "news",
      created_at: "2024-03-10T00:00:00Z",
      featured_image: "",
      read_time: "5 min read"
    },
    {
      id: "4",
      title: "Essential Digital Skills Every Kenyan Graduate Needs in 2024",
      slug: "essential-digital-skills-kenyan-graduates-2024",
      excerpt: "Learn the must-have digital skills that will make you stand out in Kenya's competitive job market.",
      category: "news",
      created_at: "2024-03-08T00:00:00Z",
      featured_image: "",
      read_time: "7 min read"
    }
  ])
  const [filteredArticles, setFilteredArticles] = useState<NewsArticle[]>(articles)
  const [isLoading, setIsLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCategory, setFilterCategory] = useState("all")

  useEffect(() => {
    setFilteredArticles(articles)
  }, [])

  useEffect(() => {
    let filtered = articles

    if (searchTerm) {
      filtered = filtered.filter(
        (article) =>
          article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (filterCategory !== "all") {
      filtered = filtered.filter((article) => article.category === filterCategory)
    }

    setFilteredArticles(filtered)
  }, [searchTerm, filterCategory, articles])

  const categoryConfig: { [key: string]: { icon: string; color: string; bgLight: string } } = {
    news: { icon: "📰", color: "from-amber-500 to-orange-500", bgLight: "bg-amber-50 dark:bg-amber-500/10" },
    announcement: { icon: "📢", color: "from-violet-500 to-purple-500", bgLight: "bg-violet-50 dark:bg-violet-500/10" },
  }

  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-amber-950 to-slate-900 py-20 sm:py-28">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(245,158,11,0.3),rgba(255,255,255,0))]" />
          <div className="absolute top-20 right-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm border border-amber-500/20 mb-6">
              <span className="text-2xl">📰</span>
              <span className="text-amber-300 font-medium">Latest updates and insights</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              News & <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-emerald-400 bg-clip-text text-transparent">Insights</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Stay updated with the latest career insights, success stories, and announcements from KIAAA
            </p>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 py-8 sticky top-16 z-40 backdrop-blur-lg bg-white/80 dark:bg-slate-950/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl">🔍</span>
                <Input
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 h-14 text-base bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                />
              </div>
              <div className="flex gap-2">
                {[
                  { value: "all", label: "All", icon: "📋" },
                  { value: "news", label: "News", icon: "📰" },
                  { value: "announcement", label: "Announcement", icon: "📢" },
                ].map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setFilterCategory(type.value)}
                    className={`px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 flex items-center gap-2 ${
                      filterCategory === type.value
                        ? "bg-amber-500 text-white shadow-lg shadow-amber-500/25"
                        : "bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800"
                    }`}
                  >
                    <span>{type.icon}</span>
                    <span className="hidden sm:inline">{type.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-12 md:py-20 bg-slate-50 dark:bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {isLoading ? (
              <div className="text-center py-20">
                <div className="inline-block w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-slate-600 dark:text-slate-400 text-lg">Loading articles...</p>
              </div>
            ) : filteredArticles.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-5xl">📰</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No articles found</h3>
                <p className="text-slate-600 dark:text-slate-400">Try adjusting your search or filters</p>
              </div>
            ) : (
              <>
                {/* Featured Article */}
                {filteredArticles.length > 0 && (
                  <Link href={`/news/${filteredArticles[0].slug}`} className="group block mb-12">
                    <Card className="overflow-hidden hover:shadow-2xl hover:shadow-slate-200/50 dark:hover:shadow-slate-900/50 transition-all duration-500 hover:-translate-y-1 border-0 bg-white dark:bg-slate-800">
                      <div className="grid md:grid-cols-2 gap-0">
                        <div className={`h-64 md:h-auto bg-gradient-to-br ${categoryConfig[filteredArticles[0].category]?.color || 'from-slate-500 to-slate-700'} relative overflow-hidden`}>
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.2),transparent_60%)]" />
                          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl transform translate-x-12 -translate-y-12" />
                          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl transform -translate-x-12 translate-y-12" />
                          <div className="relative h-full flex items-center justify-center">
                            <span className="text-8xl opacity-50">{categoryConfig[filteredArticles[0].category]?.icon || "📰"}</span>
                          </div>
                          <div className="absolute top-6 left-6">
                            <span className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white text-xs rounded-full font-bold uppercase">
                              Featured
                            </span>
                          </div>
                        </div>
                        <CardContent className="p-8 md:p-12 flex flex-col justify-center">
                          <div className="flex items-center gap-3 mb-4">
                            <span className={`px-3 py-1.5 ${categoryConfig[filteredArticles[0].category]?.bgLight || 'bg-slate-100'} text-xs rounded-full font-bold uppercase text-slate-700 dark:text-slate-300`}>
                              {filteredArticles[0].category}
                            </span>
                            <span className="text-slate-500 text-sm">{filteredArticles[0].read_time}</span>
                          </div>
                          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                            {filteredArticles[0].title}
                          </h2>
                          <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed line-clamp-3">
                            {filteredArticles[0].excerpt}
                          </p>
                          <div className="flex items-center gap-4 text-sm text-slate-500">
                            <span className="flex items-center gap-2">
                              <span>📅</span>
                              {new Date(filteredArticles[0].created_at).toLocaleDateString('en-US', { 
                                year: 'numeric', 
                                month: 'long', 
                                day: 'numeric' 
                              })}
                            </span>
                          </div>
                        </CardContent>
                      </div>
                    </Card>
                  </Link>
                )}

                {/* Rest of Articles Grid */}
                <div className="grid md:grid-cols-3 gap-8">
                  {filteredArticles.slice(1).map((article) => {
                    const config = categoryConfig[article.category] || { icon: "📰", color: "from-slate-500 to-slate-700", bgLight: "bg-slate-50" }
                    return (
                      <Link key={article.id} href={`/news/${article.slug}`} className="group block">
                        <Card className="overflow-hidden hover:shadow-2xl hover:shadow-slate-200/50 dark:hover:shadow-slate-900/50 transition-all duration-500 hover:-translate-y-2 border-0 bg-white dark:bg-slate-800 h-full flex flex-col">
                          <div className={`w-full h-48 bg-gradient-to-br ${config.color} relative overflow-hidden`}>
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.2),transparent_60%)]" />
                            <div className="relative h-full flex items-center justify-center">
                              <span className="text-6xl opacity-40">{config.icon}</span>
                            </div>
                            <div className="absolute bottom-4 left-4">
                              <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs rounded-full font-bold uppercase">
                                {article.category}
                              </span>
                            </div>
                          </div>
                          <CardContent className="flex-1 flex flex-col p-6">
                            <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                              <span>📅</span>
                              <span>{new Date(article.created_at).toLocaleDateString('en-US', { 
                                month: 'short', 
                                day: 'numeric',
                                year: 'numeric'
                              })}</span>
                              <span>•</span>
                              <span>{article.read_time}</span>
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 line-clamp-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                              {article.title}
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-3 leading-relaxed flex-1">
                              {article.excerpt}
                            </p>
                            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                              <span className="text-amber-600 dark:text-amber-400 text-sm font-semibold group-hover:translate-x-1 inline-block transition-transform">
                                Read more →
                              </span>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    )
                  })}
                </div>
              </>
            )}
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}
