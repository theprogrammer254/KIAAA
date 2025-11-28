"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useEffect, useState } from "react"
import Link from "next/link"
import { 
  Search, 
  Plus,
  Newspaper,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  ExternalLink,
  X,
  RefreshCw,
  Calendar,
  User,
  Image as ImageIcon,
  Globe
} from "lucide-react"

interface NewsArticle {
  id: string
  title: string
  slug: string
  content: string
  excerpt: string
  cover_image: string
  author_id: string
  category: string
  is_published: boolean
  published_at: string
  created_at: string
  profiles?: { full_name: string }
}

const categories = ["Announcements", "Industry News", "Success Stories", "Events", "Tips & Advice", "Partnerships"]

export default function AdminNewsPage() {
  const [articles, setArticles] = useState<NewsArticle[]>([])
  const [filteredArticles, setFilteredArticles] = useState<NewsArticle[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCategory, setFilterCategory] = useState("all")
  const [filterPublished, setFilterPublished] = useState("all")
  const [showForm, setShowForm] = useState(false)
  const [editingArticle, setEditingArticle] = useState<NewsArticle | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    content: "",
    excerpt: "",
    cover_image: "",
    category: "Announcements",
    is_published: false
  })
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    fetchArticles()
  }, [])

  useEffect(() => {
    let filtered = articles

    if (searchTerm) {
      filtered = filtered.filter(
        (article) =>
          article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          article.excerpt?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (filterCategory !== "all") {
      filtered = filtered.filter((article) => article.category === filterCategory)
    }

    if (filterPublished !== "all") {
      filtered = filtered.filter((article) => 
        filterPublished === "published" ? article.is_published : !article.is_published
      )
    }

    setFilteredArticles(filtered)
  }, [searchTerm, filterCategory, filterPublished, articles])

  const fetchArticles = async () => {
    setIsLoading(true)
    const supabase = createClient()
    const { data } = await supabase
      .from("news")
      .select("*, profiles(full_name)")
      .order("created_at", { ascending: false })

    if (data) {
      setArticles(data as NewsArticle[])
      setFilteredArticles(data as NewsArticle[])
    }
    setIsLoading(false)
  }

  const togglePublished = async (id: string, is_published: boolean) => {
    const supabase = createClient()
    await supabase.from("news").update({ 
      is_published: !is_published,
      published_at: !is_published ? new Date().toISOString() : null
    }).eq("id", id)
    fetchArticles()
  }

  const deleteArticle = async (id: string) => {
    if (!confirm("Are you sure you want to delete this article?")) return
    const supabase = createClient()
    await supabase.from("news").delete().eq("id", id)
    fetchArticles()
  }

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "")
  }

  const openCreateForm = () => {
    setEditingArticle(null)
    setFormData({
      title: "",
      slug: "",
      content: "",
      excerpt: "",
      cover_image: "",
      category: "Announcements",
      is_published: false
    })
    setShowForm(true)
  }

  const openEditForm = (article: NewsArticle) => {
    setEditingArticle(article)
    setFormData({
      title: article.title,
      slug: article.slug,
      content: article.content || "",
      excerpt: article.excerpt || "",
      cover_image: article.cover_image || "",
      category: article.category,
      is_published: article.is_published
    })
    setShowForm(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    const articleData = {
      ...formData,
      slug: formData.slug || generateSlug(formData.title),
      author_id: user?.id,
      published_at: formData.is_published ? new Date().toISOString() : null
    }
    
    if (editingArticle) {
      await supabase
        .from("news")
        .update(articleData)
        .eq("id", editingArticle.id)
    } else {
      await supabase
        .from("news")
        .insert(articleData)
    }

    setIsSaving(false)
    setShowForm(false)
    fetchArticles()
  }

  const stats = {
    total: articles.length,
    published: articles.filter(a => a.is_published).length,
    drafts: articles.filter(a => !a.is_published).length
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">News Management</h1>
          <p className="text-slate-500 mt-1">Create and manage news articles</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={fetchArticles} className="gap-2">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </Button>
          <Button onClick={openCreateForm} className="gap-2 bg-amber-600 hover:bg-amber-700">
            <Plus className="w-4 h-4" />
            New Article
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-800">
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.total}</p>
          <p className="text-xs text-slate-500">Total Articles</p>
        </div>
        <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 border border-green-200 dark:border-green-800/30">
          <p className="text-2xl font-bold text-green-700 dark:text-green-300">{stats.published}</p>
          <p className="text-xs text-green-600 dark:text-green-400">Published</p>
        </div>
        <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-4 border border-amber-200 dark:border-amber-800/30">
          <p className="text-2xl font-bold text-amber-700 dark:text-amber-300">{stats.drafts}</p>
          <p className="text-xs text-amber-600 dark:text-amber-400">Drafts</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <select
            value={filterPublished}
            onChange={(e) => setFilterPublished(e.target.value)}
            className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          >
            <option value="all">All Status</option>
            <option value="published">Published</option>
            <option value="draft">Drafts</option>
          </select>
        </div>
      </div>

      {/* Articles List */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        {isLoading ? (
          <div className="p-12 text-center">
            <div className="inline-block w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-slate-500">Loading articles...</p>
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="p-12 text-center">
            <Newspaper className="w-12 h-12 mx-auto text-slate-300 mb-4" />
            <p className="text-slate-500">No articles found</p>
            <Button onClick={openCreateForm} className="mt-4">Create First Article</Button>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredArticles.map((article) => (
              <div key={article.id} className={`p-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors ${!article.is_published && 'opacity-60'}`}>
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Cover Image */}
                  <div className="lg:w-48 h-32 lg:h-28 flex-shrink-0 rounded-xl bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    {article.cover_image ? (
                      <img src={article.cover_image} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <ImageIcon className="w-8 h-8 text-slate-300" />
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white line-clamp-1 flex-1">
                        {article.title}
                      </h3>
                      <span className={`flex-shrink-0 px-2 py-1 text-xs rounded-full ${article.is_published ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'}`}>
                        {article.is_published ? 'Published' : 'Draft'}
                      </span>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-3">
                      {article.excerpt || article.content?.substring(0, 150) + "..."}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                      <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-xs">
                        {article.category}
                      </span>
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {article.profiles?.full_name || "Unknown"}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(article.created_at).toLocaleDateString()}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex lg:flex-col gap-2 flex-shrink-0">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => openEditForm(article)}
                    >
                      <Edit className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => togglePublished(article.id, article.is_published)}
                      className={article.is_published ? 'text-amber-600' : 'text-green-600'}
                    >
                      {article.is_published ? <EyeOff className="w-4 h-4 mr-1" /> : <Globe className="w-4 h-4 mr-1" />}
                      {article.is_published ? 'Unpublish' : 'Publish'}
                    </Button>
                    {article.is_published && (
                      <Link href={`/news/${article.slug}`} target="_blank">
                        <Button size="sm" variant="outline" className="w-full">
                          <ExternalLink className="w-4 h-4 mr-1" />
                          View
                        </Button>
                      </Link>
                    )}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => deleteArticle(article.id)}
                      className="text-red-600 border-red-200 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 sticky top-0 bg-white dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {editingArticle ? "Edit Article" : "Create Article"}
                </h2>
                <Button variant="ghost" size="sm" onClick={() => setShowForm(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => {
                      setFormData({ 
                        ...formData, 
                        title: e.target.value,
                        slug: generateSlug(e.target.value)
                      })
                    }}
                    required
                    placeholder="Article title"
                  />
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="slug">Slug (URL)</Label>
                  <Input
                    id="slug"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    placeholder="article-url-slug"
                  />
                  <p className="text-xs text-slate-500 mt-1">Auto-generated from title if left empty</p>
                </div>

                <div>
                  <Label htmlFor="category">Category</Label>
                  <select
                    id="category"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="cover_image">Cover Image URL</Label>
                  <Input
                    id="cover_image"
                    value={formData.cover_image}
                    onChange={(e) => setFormData({ ...formData, cover_image: e.target.value })}
                    placeholder="https://..."
                  />
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="excerpt">Excerpt</Label>
                  <textarea
                    id="excerpt"
                    value={formData.excerpt}
                    onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                    rows={2}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 resize-none"
                    placeholder="Brief summary for preview cards..."
                  />
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="content">Content *</Label>
                  <textarea
                    id="content"
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    required
                    rows={12}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 resize-none font-mono text-sm"
                    placeholder="Write your article content here... You can use Markdown formatting."
                  />
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="is_published"
                    checked={formData.is_published}
                    onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
                    className="w-5 h-5 rounded border-slate-300"
                  />
                  <Label htmlFor="is_published">Publish immediately</Label>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="flex-1">
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  disabled={isSaving} 
                  className="flex-1"
                  style={{ backgroundColor: formData.is_published ? '#16a34a' : '#d97706' }}
                >
                  {isSaving ? "Saving..." : editingArticle ? (formData.is_published ? "Update & Publish" : "Save Draft") : (formData.is_published ? "Publish Article" : "Save as Draft")}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
