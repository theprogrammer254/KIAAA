"use client"

import { createClient } from "@/lib/supabase/client"
import { deleteFileFromBucket } from "@/lib/supabase/storage"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface News {
  id: string
  title: string
  category: string
  published: boolean
  created_at: string
  featured_image: string | null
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

  const handleDelete = async (article: News) => {
    if (!confirm(`Are you sure you want to delete "${article.title}"? This action cannot be undone.`)) {
      return
    }

    try {
      const supabase = createClient()

      // First, clean up the featured image if it exists
      if (article.featured_image) {
        // Extract file path from the URL
        const urlPattern = /\/blog\/(.+)$/
        const match = article.featured_image.match(urlPattern)

        if (match) {
          const filePath = match[1]
          console.log(`Deleting file: ${filePath}`)

          // Delete the file from storage
          await deleteFileFromBucket('blog', filePath)
        }
      }

      // Delete the article from database
      const { error } = await supabase
        .from("news")
        .delete()
        .eq("id", article.id)

      if (error) throw error

      // Refresh the list
      fetchNews()
    } catch (error) {
      console.error("Error deleting article:", error)
      alert("Failed to delete article. Please try again.")
    }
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
                <div className="flex-1">
                  <div className="flex items-start gap-4">
                    {article.featured_image && (
                      <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={article.featured_image}
                          alt="Featured"
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none'
                            e.currentTarget.nextElementSibling!.className = 'w-full h-full flex items-center justify-center text-slate-400 text-xs'
                          }}
                        />
                        <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs">
                          📷
                        </div>
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-lg truncate">{article.title}</h3>
                      <p className="text-muted-foreground">{article.category}</p>
                      <p className="text-sm text-muted-foreground mt-2">
                        {article.published ? "🟢 Published" : "📝 Draft"} • {new Date(article.created_at).toLocaleDateString()}
                        {article.featured_image && " • 📷 Has image"}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button onClick={() => router.push(`/admin/news/${article.id}`)} variant="outline" size="sm">
                    Edit
                  </Button>
                  <Button
                    onClick={() => handleDelete(article)}
                    variant="destructive"
                    size="sm"
                    className="hover:bg-red-600"
                  >
                    Delete
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
