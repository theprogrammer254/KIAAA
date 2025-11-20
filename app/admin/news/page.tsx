"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface News {
  id: string
  title: string
  category: string
  published: boolean
  created_at: string
}

export default function AdminNewsPage() {
  const [news, setNews] = useState<News[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    fetchNews()
  }, [])

  const fetchNews = async () => {
    const supabase = createClient()
    const { data } = await supabase.from("news").select("*").order("created_at", { ascending: false })

    if (data) {
      setNews(data as News[])
    }
    setIsLoading(false)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          News & Blog Management
        </h1>
        <p className="text-muted-foreground mt-2">
          Create and manage articles and news content
        </p>
      </div>

      <Button onClick={() => router.push("/admin/news/new")} className="mb-4">
        ✍️ Create New Article
      </Button>

      {isLoading ? (
        <div className="flex items-center justify-center h-full min-h-[200px]">
          <div className="text-center">
            <div className="inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mb-2"></div>
            <p className="text-muted-foreground">Loading articles...</p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {news.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <p>No articles yet</p>
            </div>
          ) : (
            news.map((article) => (
              <div key={article.id} className="border border-border rounded-lg p-6 bg-card hover:shadow-md transition-shadow flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-lg">{article.title}</h3>
                  <p className="text-muted-foreground">{article.category}</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {article.published ? "🟢 Published" : "📝 Draft"} • {new Date(article.created_at).toLocaleDateString()}
                  </p>
                </div>
                <Button onClick={() => router.push(`/admin/news/${article.id}`)} variant="outline" size="sm">
                  Edit
                </Button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
