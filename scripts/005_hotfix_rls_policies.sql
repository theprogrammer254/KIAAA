-- HOTFIX: Fix infinite recursion in RLS policies
-- Run this immediately to fix the "infinite recursion detected" error

-- First, drop ALL existing policies on profiles table to start fresh
DO $$ 
DECLARE 
    r RECORD;
BEGIN
    FOR r IN (SELECT policyname FROM pg_policies WHERE tablename = 'profiles' AND schemaname = 'public') LOOP
        EXECUTE 'DROP POLICY IF EXISTS ' || quote_ident(r.policyname) || ' ON public.profiles';
    END LOOP;
END $$;

-- Drop membership policies
DROP POLICY IF EXISTS "memberships_select_admin" ON public.memberships;
DROP POLICY IF EXISTS "memberships_select_own" ON public.memberships;
DROP POLICY IF EXISTS "memberships_insert_admin" ON public.memberships;
DROP POLICY IF EXISTS "memberships_insert_own" ON public.memberships;
DROP POLICY IF EXISTS "memberships_update_admin" ON public.memberships;
DROP POLICY IF EXISTS "memberships_update_own" ON public.memberships;
DROP POLICY IF EXISTS "memberships_delete_admin" ON public.memberships;
DROP POLICY IF EXISTS "memberships_delete_own" ON public.memberships;

-- Create a helper function to check if a user is an admin (SECURITY DEFINER to bypass RLS)
CREATE OR REPLACE FUNCTION public.is_admin(user_id UUID)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN (SELECT role FROM public.profiles WHERE id = user_id) = 'admin';
END;
$$;

-- Now recreate profiles policies using the helper function (NO RECURSION!)
CREATE POLICY "profiles_select_policy" ON public.profiles 
FOR SELECT USING (
  auth.uid() = id OR public.is_admin(auth.uid())
);

CREATE POLICY "profiles_insert_policy" ON public.profiles 
FOR INSERT WITH CHECK (
  auth.uid() = id
);

CREATE POLICY "profiles_update_policy" ON public.profiles 
FOR UPDATE USING (
  auth.uid() = id OR public.is_admin(auth.uid())
);

CREATE POLICY "profiles_delete_policy" ON public.profiles 
FOR DELETE USING (
  public.is_admin(auth.uid())
);

-- Recreate memberships policies using the helper function
CREATE POLICY "memberships_select_policy" ON public.memberships 
FOR SELECT USING (
  auth.uid() = user_id OR public.is_admin(auth.uid())
);

CREATE POLICY "memberships_insert_policy" ON public.memberships 
FOR INSERT WITH CHECK (
  auth.uid() = user_id OR public.is_admin(auth.uid())
);

CREATE POLICY "memberships_update_policy" ON public.memberships 
FOR UPDATE USING (
  auth.uid() = user_id OR public.is_admin(auth.uid())
);

CREATE POLICY "memberships_delete_policy" ON public.memberships 
FOR DELETE USING (
  public.is_admin(auth.uid())
);
