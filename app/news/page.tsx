"use client"

import { createClient } from "@/lib/supabase/client"
import { Navbar } from "@/components/navbar"
import Hero from "@/components/hero"
import { Input } from "@/components/ui/input"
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
}

export default function NewsPage() {
  const [articles, setArticles] = useState<NewsArticle[]>([])
  const [filteredArticles, setFilteredArticles] = useState<NewsArticle[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCategory, setFilterCategory] = useState("all")

  useEffect(() => {
    const fetchArticles = async () => {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("news")
        .select("*")
        .eq("published", true)
        .order("created_at", { ascending: false })

      if (!error && data) {
        setArticles(data as NewsArticle[])
        setFilteredArticles(data as NewsArticle[])
      }
      setIsLoading(false)
    }

    fetchArticles()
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

  const categoryColors: { [key: string]: string } = {
    news: "from-blue-500 to-cyan-500",
    blog: "from-purple-500 to-pink-500",
    announcement: "from-orange-500 to-red-500",
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero
          title="News & Blog"
          subtitle="Stay updated with the latest from KIAAA - industry insights, success stories, and announcements"
          bgClass="bg-gradient-to-r from-coffee-brown via-dark-indigo to-coffee-brown"
        />

        {/* Search and Filter */}
        <section className="bg-muted/30 border-b border-border py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="md:col-span-2 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xl">🔍</span>
                <Input
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 h-12 text-base shadow-sm"
                />
              </div>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-4 py-3 h-12 border border-border rounded-lg bg-background shadow-sm font-medium hover:border-primary transition-colors cursor-pointer"
              >
                <option value="all">All Categories</option>
                <option value="news">📰 News</option>
                <option value="blog">✍️ Blog</option>
                <option value="announcement">📢 Announcement</option>
              </select>
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {isLoading ? (
              <div className="text-center py-20">
                <div className="inline-block w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-muted-foreground text-lg">Loading articles...</p>
              </div>
            ) : filteredArticles.length === 0 ? (
              <Card className="text-center py-20">
                <CardContent>
                  <span className="text-6xl mb-4 block">📰</span>
                  <p className="text-muted-foreground text-lg mb-2">No articles found</p>
                  <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-3 gap-8">
                {filteredArticles.map((article) => (
                  <Link key={article.id} href={`/news/${article.slug}`} className="group">
                    <Card className="overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-2 h-full flex flex-col">
                      <div className={`w-full h-52 bg-gradient-to-br ${categoryColors[article.category] || 'from-gray-500 to-gray-700'} relative overflow-hidden`}>
                        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:30px_30px]" />
                        <div className="absolute bottom-4 left-4">
                          <span className="inline-block px-4 py-2 bg-white/90 backdrop-blur-sm text-primary text-xs rounded-full font-bold uppercase shadow-lg">
                            {article.category}
                          </span>
                        </div>
                      </div>
                      <CardContent className="flex-1 flex flex-col pt-6">
                        <h3 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-muted-foreground text-sm mb-4 line-clamp-3 leading-relaxed">
                          {article.excerpt}
                        </p>
                        <div className="mt-auto flex items-center gap-2 text-xs text-muted-foreground pt-4 border-t border-border">
                          <span>📅</span>
                          <span>{new Date(article.created_at).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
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
