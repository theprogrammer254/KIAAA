import { createClient } from "./client"

export interface UploadResult {
  url: string | null
  error: string | null
}

export async function uploadFileToBucket(
  file: File,
  bucket: string,
  folder: string = ""
): Promise<UploadResult> {
  try {
    const supabase = createClient()

    // Generate unique filename
    const fileExt = file.name.split(".").pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
    const filePath = folder ? `${folder}/${fileName}` : fileName

    // Upload file
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
      })

    if (error) {
      return { url: null, error: error.message }
    }

    // Get public URL
    const { data: urlData } = supabase.storage
      .from(bucket)
      .getPublicUrl(filePath)

    return { url: urlData.publicUrl, error: null }
  } catch (error) {
    return {
      url: null,
      error: error instanceof Error ? error.message : "Upload failed",
    }
  }
}

export async function deleteFileFromBucket(
  bucket: string,
  filePath: string
): Promise<{ error: string | null }> {
  try {
    const supabase = createClient()

    const { error } = await supabase.storage
      .from(bucket)
      .remove([filePath])

    return { error: error?.message || null }
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Delete failed",
    }
  }
}

export function validateImageFile(file: File): { valid: boolean; error?: string } {
  // Check file type
  const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif"]
  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: "Please upload a valid image file (JPEG, PNG, WebP, or GIF)",
    }
  }

  // Check file size (max 5MB)
  const maxSize = 5 * 1024 * 1024 // 5MB in bytes
  if (file.size > maxSize) {
    return {
      valid: false,
      error: "File size must be less than 5MB",
    }
  }

  return { valid: true }
}