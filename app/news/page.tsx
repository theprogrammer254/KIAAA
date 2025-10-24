"use client"

import { createClient } from "@/lib/supabase/client"
import { Navbar } from "@/components/navbar"
import { Input } from "@/components/ui/input"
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

  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <section className="bg-coffee-brown text-white py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-2">News & Blog</h1>
            <p className="text-ghost-white">Stay updated with the latest from KIAAA</p>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="bg-background border-b border-border py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-4">
              <Input
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="md:col-span-2"
              />
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-4 py-2 border border-border rounded-lg bg-background"
              >
                <option value="all">All Categories</option>
                <option value="news">News</option>
                <option value="blog">Blog</option>
                <option value="announcement">Announcement</option>
              </select>
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-12 md:py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading articles...</p>
              </div>
            ) : filteredArticles.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No articles found</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-3 gap-6">
                {filteredArticles.map((article) => (
                  <Link key={article.id} href={`/news/${article.slug}`}>
                    <div className="border border-border rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer h-full flex flex-col">
                      {article.featured_image && (
                        <div className="w-full h-48 bg-gradient-to-br from-coffee-brown to-dark-indigo"></div>
                      )}
                      <div className="p-6 flex-1 flex flex-col">
                        <span className="inline-block px-3 py-1 bg-coffee-brown text-white text-xs rounded-full font-medium mb-3 w-fit">
                          {article.category}
                        </span>
                        <h3 className="text-lg font-semibold mb-2 line-clamp-2">{article.title}</h3>
                        <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{article.excerpt}</p>
                        <div className="mt-auto">
                          <p className="text-xs text-muted-foreground">
                            {new Date(article.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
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
