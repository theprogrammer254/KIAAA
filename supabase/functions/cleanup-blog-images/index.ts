import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

interface WebhookPayload {
  type: 'DELETE'
  table: string
  record: {
    id: string
    title: string
    slug: string
    featured_image: string | null
  }
  schema: string
  old_record: {
    id: string
    title: string
    slug: string
    featured_image: string | null
  }
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

Deno.serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // Create Supabase client with service role key
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // Get the webhook payload
    const payload: WebhookPayload = await req.json()

    // Only process DELETE events for news table
    if (payload.type !== 'DELETE' || payload.table !== 'news') {
      return new Response(JSON.stringify({ message: 'Event ignored' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      })
    }

    const { old_record } = payload

    // Check if there's a featured image to clean up
    if (!old_record.featured_image) {
      console.log(`No featured image to clean up for article: ${old_record.title}`)
      return new Response(JSON.stringify({ message: 'No image to clean up' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      })
    }

    // Extract file path from the featured_image URL
    // URL format: https://[project].supabase.co/storage/v1/object/public/blog/featured-images/filename.jpg
    const urlPattern = /\/blog\/(.+)$/
    const match = old_record.featured_image.match(urlPattern)

    if (!match) {
      console.error(`Could not extract file path from URL: ${old_record.featured_image}`)
      return new Response(JSON.stringify({ message: 'Invalid image URL format' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      })
    }

    const filePath = match[1] // e.g., "featured-images/filename.jpg"

    console.log(`Attempting to delete file: ${filePath} for article: ${old_record.title}`)

    // Delete the file from storage
    const { error: deleteError } = await supabaseClient.storage
      .from('blog')
      .remove([filePath])

    if (deleteError) {
      console.error(`Failed to delete file ${filePath}:`, deleteError)
      return new Response(JSON.stringify({
        error: 'Failed to delete file',
        details: deleteError.message
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      })
    }

    console.log(`Successfully deleted file: ${filePath}`)

    return new Response(JSON.stringify({
      message: 'File cleanup completed',
      deletedFile: filePath,
      articleTitle: old_record.title
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })

  } catch (error) {
    console.error('Error in cleanup-blog-images function:', error)
    return new Response(JSON.stringify({
      error: 'Internal server error',
      details: error.message
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    })
  }
})