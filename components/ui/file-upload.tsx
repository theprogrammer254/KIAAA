"use client"

import React, { useCallback, useState } from "react"
import { Button } from "./button"
import { Card, CardContent } from "./card"
import { uploadFileToBucket, validateImageFile, UploadResult } from "@/lib/supabase/storage"

interface FileUploadProps {
  bucket: string
  folder?: string
  onUploadComplete: (result: UploadResult) => void
  onUploadStart?: () => void
  acceptedTypes?: string
  maxSizeText?: string
  placeholder?: string
  className?: string
}

export function FileUpload({
  bucket,
  folder = "",
  onUploadComplete,
  onUploadStart,
  acceptedTypes = "image/*",
  maxSizeText = "Max 5MB",
  placeholder = "Click to upload or drag and drop",
  className = "",
}: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)

  const handleFileSelect = useCallback(
    async (file: File) => {
      // Validate file
      const validation = validateImageFile(file)
      if (!validation.valid) {
        onUploadComplete({ url: null, error: validation.error! })
        return
      }

      // Start upload
      setIsUploading(true)
      onUploadStart?.()

      // Create preview
      const reader = new FileReader()
      reader.onload = (e) => {
        setPreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)

      // Upload file
      const result = await uploadFileToBucket(file, bucket, folder)

      setIsUploading(false)
      onUploadComplete(result)

      if (result.error) {
        setPreview(null)
      }
    },
    [bucket, folder, onUploadComplete, onUploadStart]
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)

      const files = Array.from(e.dataTransfer.files)
      if (files.length > 0) {
        handleFileSelect(files[0])
      }
    },
    [handleFileSelect]
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files
      if (files && files.length > 0) {
        handleFileSelect(files[0])
      }
    },
    [handleFileSelect]
  )

  return (
    <div className={className}>
      <Card
        className={`border-2 border-dashed transition-all duration-200 ${
          isDragging
            ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
            : "border-slate-300 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-500"
        } ${preview ? "p-2" : "p-6"}`}
      >
        <CardContent className="p-0">
          {preview ? (
            <div className="relative">
              <img
                src={preview}
                alt="Preview"
                className="w-full h-48 object-cover rounded-lg"
              />
              {isUploading && (
                <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
                  <div className="text-white text-center">
                    <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                    <p className="text-sm">Uploading...</p>
                  </div>
                </div>
              )}
              <Button
                type="button"
                variant="destructive"
                size="sm"
                className="absolute top-2 right-2"
                onClick={() => setPreview(null)}
                disabled={isUploading}
              >
                ✕
              </Button>
            </div>
          ) : (
            <div
              className="text-center cursor-pointer"
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
            >
              <input
                type="file"
                accept={acceptedTypes}
                onChange={handleFileInput}
                className="hidden"
                id="file-upload"
                disabled={isUploading}
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <div className="space-y-4">
                  <div className="w-16 h-16 mx-auto bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center">
                    {isUploading ? (
                      <div className="w-8 h-8 border-2 border-slate-600 border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <span className="text-3xl">📸</span>
                    )}
                  </div>
                  <div>
                    <p className="text-lg font-medium text-slate-700 dark:text-slate-300">
                      {isUploading ? "Uploading..." : "Upload Featured Image"}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {placeholder}
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {maxSizeText} • Supports JPEG, PNG, WebP, GIF
                    </p>
                  </div>
                </div>
              </label>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}