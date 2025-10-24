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
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-background sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-coffee-brown">Manage News</h1>
          <Button onClick={() => router.push("/admin")}>Back to Dashboard</Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button onClick={() => router.push("/admin/news/new")} className="mb-8">
          Create New Article
        </Button>

        {isLoading ? (
          <p className="text-muted-foreground">Loading...</p>
        ) : (
          <div className="space-y-4">
            {news.map((article) => (
              <div key={article.id} className="border border-border rounded-lg p-6 flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-lg">{article.title}</h3>
                  <p className="text-muted-foreground">{article.category}</p>
                  <p className="text-sm text-muted-foreground mt-2">{article.published ? "Published" : "Draft"}</p>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => router.push(`/admin/news/${article.id}`)} variant="outline" size="sm">
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
