"use client"

import { createClient } from "@/lib/supabase/client"
import { Navbar } from "@/components/navbar"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"

interface NewsArticle {
  id: string
  title: string
  slug: string
  content: string
  category: string
  created_at: string
  author_id: string
  profiles?: { full_name: string }
}

export default function NewsDetailPage() {
  const params = useParams()
  const [article, setArticle] = useState<NewsArticle | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchArticle = async () => {
      const supabase = createClient()
      const { data } = await supabase
        .from("news")
        .select("*, profiles(full_name)")
        .eq("slug", params.slug)
        .eq("published", true)
        .single()

      if (data) {
        setArticle(data as NewsArticle)
      }
      setIsLoading(false)
    }

    fetchArticle()
  }, [params.slug])

  if (isLoading) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </>
    )
  }

  if (!article) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-muted-foreground">Article not found</p>
        </div>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main>
        <section className="bg-coffee-brown text-white py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="inline-block px-3 py-1 bg-ghost-white text-coffee-brown text-sm rounded-full font-medium mb-4">
              {article.category}
            </span>
            <h1 className="text-4xl font-bold mb-4">{article.title}</h1>
            <div className="flex items-center gap-4 text-ghost-white">
              <span>{article.profiles?.full_name || "KIAAA"}</span>
              <span>•</span>
              <span>{new Date(article.created_at).toLocaleDateString()}</span>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              <div className="text-muted-foreground whitespace-pre-wrap leading-relaxed">{article.content}</div>
            </div>
          </div>
        </section>

        <footer className="bg-background border-t border-border py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Kenya Internship and Attachment Association. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </>
  )
}
