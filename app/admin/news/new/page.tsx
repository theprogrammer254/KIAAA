"use client"

import type React from "react"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FileUpload } from "@/components/ui/file-upload"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"

export default function AdminCreateNewsPage() {
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    content: "",
    excerpt: "",
    featured_image: "",
    category: "",
    published: false,
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [isUploadingImage, setIsUploadingImage] = useState(false)
  const router = useRouter()

  // Auto-generate slug from title
  useEffect(() => {
    if (formData.title) {
      const generatedSlug = formData.title
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
        .replace(/\s+/g, '-') // Replace spaces with hyphens
        .replace(/-+/g, '-') // Replace multiple hyphens with single
        .trim()
      setFormData(prev => ({ ...prev, slug: generatedSlug }))
    }
  }, [formData.title])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setError(null)

    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error("Not authenticated")

      const { error } = await supabase.from("news").insert({
        title: formData.title,
        slug: formData.slug,
        content: formData.content,
        excerpt: formData.excerpt || null,
        featured_image: formData.featured_image || null,
        category: formData.category,
        published: formData.published,
        author_id: user.id,
      })

      if (error) throw error

      setSuccess(true)
      setTimeout(() => {
        router.push("/admin/news")
      }, 2000)
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleImageUpload = (result: { url: string | null; error: string | null }) => {
    if (result.error) {
      setError(result.error)
    } else {
      setError(null)
      handleInputChange("featured_image", result.url || "")
    }
    setIsUploadingImage(false)
  }

  const handleImageUploadStart = () => {
    setIsUploadingImage(true)
    setError(null)
  }

  if (success) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Create New Article
          </h1>
          <p className="text-muted-foreground mt-2">
            Share news and updates with the community
          </p>
        </div>

        <Card className="border-2 border-green-200 bg-green-50/50">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl">✓</span>
            </div>
            <h3 className="text-2xl font-bold text-green-700 mb-2">Article Created Successfully!</h3>
            <p className="text-green-600 mb-4">Your article has been saved and will be published shortly.</p>
            <p className="text-sm text-muted-foreground">Redirecting to news management...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Create New Article
          </h1>
          <p className="text-muted-foreground mt-2">
            Share news and updates with the community
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => router.push("/admin/news")}
          className="hover:bg-slate-50"
        >
          ← Back to Articles
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <span>📝</span> Article Details
            </CardTitle>
            <CardDescription>Basic information about your article</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-base font-semibold">
                Article Title *
              </Label>
              <Input
                id="title"
                type="text"
                placeholder="Enter an engaging title for your article"
                required
                value={formData.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
                className="h-14 text-base border-2 border-slate-200 dark:border-slate-700 focus:border-blue-500 transition-colors duration-200"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="slug" className="text-base font-semibold">
                URL Slug
              </Label>
              <Input
                id="slug"
                type="text"
                placeholder="auto-generated-from-title"
                value={formData.slug}
                onChange={(e) => handleInputChange("slug", e.target.value)}
                className="h-14 text-base border-2 border-slate-200 dark:border-slate-700 focus:border-blue-500 transition-colors duration-200 font-mono text-sm"
              />
              <p className="text-xs text-muted-foreground">
                This will be the URL-friendly version of your title
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="category" className="text-base font-semibold">
                Category *
              </Label>
              <select
                id="category"
                required
                value={formData.category}
                onChange={(e) => handleInputChange("category", e.target.value)}
                className="w-full h-14 px-4 text-base border-2 border-slate-200 dark:border-slate-700 rounded-lg bg-background focus:border-blue-500 transition-colors duration-200"
              >
                <option value="">Select a category</option>
                <option value="Announcements">Announcements</option>
                <option value="Career Tips">Career Tips</option>
                <option value="Industry News">Industry News</option>
                <option value="Events">Events</option>
                <option value="Success Stories">Success Stories</option>
                <option value="Opportunities">Opportunities</option>
                <option value="Education">Education</option>
                <option value="Technology">Technology</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="excerpt" className="text-base font-semibold">
                Excerpt
              </Label>
              <textarea
                id="excerpt"
                placeholder="Brief summary of the article (optional, shown in previews)"
                value={formData.excerpt}
                onChange={(e) => handleInputChange("excerpt", e.target.value)}
                rows={3}
                className="w-full px-4 py-3 text-base border-2 border-slate-200 dark:border-slate-700 rounded-lg bg-background focus:border-blue-500 transition-colors duration-200 resize-none"
              />
              <p className="text-xs text-muted-foreground">
                A short summary that appears in article previews and search results
              </p>
            </div>

            <div className="space-y-2">
              <Label className="text-base font-semibold">
                Featured Image
              </Label>
              <FileUpload
                bucket="news"
                folder="featured-images"
                onUploadComplete={handleImageUpload}
                onUploadStart={handleImageUploadStart}
                placeholder="Upload a featured image for your article"
                maxSizeText="Max 5MB"
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">
                Upload a featured image for this article (optional) - will be stored in the news bucket
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Content */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <span>📖</span> Article Content
            </CardTitle>
            <CardDescription>Write your article content here</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="content" className="text-base font-semibold">
                Content *
              </Label>
              <textarea
                id="content"
                placeholder="Write your article content here... You can use basic formatting and line breaks."
                required
                value={formData.content}
                onChange={(e) => handleInputChange("content", e.target.value)}
                rows={20}
                className="w-full px-4 py-3 text-base border-2 border-slate-200 dark:border-slate-700 rounded-lg bg-background focus:border-blue-500 transition-colors duration-200 resize-vertical min-h-[300px]"
              />
              <p className="text-xs text-muted-foreground">
                Use line breaks for paragraphs. Basic formatting is supported.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Publishing Options */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <span>🚀</span> Publishing Options
            </CardTitle>
            <CardDescription>Control when and how your article is published</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between p-6 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
              <div>
                <p className="font-semibold text-lg">Publish Immediately</p>
                <p className="text-sm text-muted-foreground">
                  Make this article live and visible to all users
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.published}
                  onChange={(e) => handleInputChange("published", e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-14 h-8 bg-slate-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
            {!formData.published && (
              <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-yellow-600 text-xl">📝</span>
                  <div>
                    <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">Draft Mode</p>
                    <p className="text-xs text-yellow-700 dark:text-yellow-300">
                      This article will be saved as a draft and won't be visible to users until published.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Error Display */}
        {error && (
          <div className="p-4 bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800 rounded-xl animate-shake">
            <div className="flex items-center gap-3">
              <span className="text-red-500 text-xl">⚠️</span>
              <p className="text-sm text-red-600 dark:text-red-400 font-medium">{error}</p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-4 pt-6 border-t">
          <Button
            type="submit"
            size="lg"
            disabled={isLoading || isUploadingImage}
            className="px-8 h-14 text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]"
          >
            {isLoading ? (
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Creating Article...
              </div>
            ) : isUploadingImage ? (
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Uploading Image...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span>✨</span>
                {formData.published ? "Publish Article" : "Save as Draft"}
              </div>
            )}
          </Button>

          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => router.push("/admin/news")}
            className="px-8 h-14 text-lg hover:bg-slate-50"
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}