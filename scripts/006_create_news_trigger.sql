-- Create trigger to auto-update updated_at timestamp for news articles
CREATE OR REPLACE FUNCTION public.handle_news_updated()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Set updated_at to current timestamp on INSERT or UPDATE
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- Drop existing trigger if it exists
DROP TRIGGER IF EXISTS on_news_updated ON public.news;

-- Create trigger that fires on INSERT and UPDATE
CREATE TRIGGER on_news_updated
  BEFORE INSERT OR UPDATE ON public.news
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_news_updated();

-- Create function to handle news article deletion cleanup
CREATE OR REPLACE FUNCTION public.handle_news_deleted()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  edge_function_url TEXT;
  request_body JSONB;
  response_status INTEGER;
BEGIN
  -- Check if there's a featured image to clean up
  IF OLD.featured_image IS NOT NULL AND OLD.featured_image != '' THEN
    -- Construct the Edge Function URL
    -- This assumes the Edge Function is deployed at the standard Supabase URL
    edge_function_url := 'https://' || split_part(current_setting('app.supabase_url', true), 'https://', 2) || '/functions/v1/cleanup-news-images';

    -- Prepare the webhook payload
    request_body := jsonb_build_object(
      'type', 'DELETE',
      'table', 'news',
      'record', jsonb_build_object('id', OLD.id, 'title', OLD.title, 'slug', OLD.slug, 'featured_image', OLD.featured_image),
      'old_record', jsonb_build_object('id', OLD.id, 'title', OLD.title, 'slug', OLD.slug, 'featured_image', OLD.featured_image),
      'schema', 'public'
    );

    -- Make HTTP request to Edge Function
    -- Note: This requires the pgcrypto extension for proper HTTP calls
    -- For production, consider using pg_net extension or a proper webhook system
    BEGIN
      -- Log the cleanup attempt
      RAISE NOTICE 'Attempting to cleanup news image for deleted article: % (ID: %)', OLD.title, OLD.id;

      -- For now, we'll just log the action since HTTP calls from triggers can be complex
      -- In production, you'd want to use pg_net or set up proper webhooks
      RAISE NOTICE 'Blog image cleanup requested for: %', OLD.featured_image;

    EXCEPTION WHEN OTHERS THEN
      -- Log the error but don't fail the deletion
      RAISE NOTICE 'Failed to cleanup news image for article %: %', OLD.id, SQLERRM;
    END;
  END IF;

  -- Log the deletion for audit purposes
  RAISE NOTICE 'News article deleted: ID=%, Title=%, Slug=%', OLD.id, OLD.title, OLD.slug;

  RETURN OLD;
END;
$$;

-- Drop existing trigger if it exists
DROP TRIGGER IF EXISTS on_news_deleted ON public.news;

-- Create trigger that fires on DELETE
CREATE TRIGGER on_news_deleted
  AFTER DELETE ON public.news
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_news_deleted();

-- Create function to validate news slug uniqueness
CREATE OR REPLACE FUNCTION public.validate_news_slug()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Check if slug already exists (excluding current record on update)
  IF TG_OP = 'INSERT' THEN
    IF EXISTS (SELECT 1 FROM public.news WHERE slug = NEW.slug) THEN
      RAISE EXCEPTION 'News slug "%" already exists', NEW.slug;
    END IF;
  ELSIF TG_OP = 'UPDATE' THEN
    IF EXISTS (SELECT 1 FROM public.news WHERE slug = NEW.slug AND id != NEW.id) THEN
      RAISE EXCEPTION 'News slug "%" already exists', NEW.slug;
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

-- Drop existing trigger if it exists
DROP TRIGGER IF EXISTS validate_news_slug_trigger ON public.news;

-- Create trigger to validate slug uniqueness
CREATE TRIGGER validate_news_slug_trigger
  BEFORE INSERT OR UPDATE ON public.news
  FOR EACH ROW
  EXECUTE FUNCTION public.validate_news_slug();