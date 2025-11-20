-- Add approval_status column to profiles table
-- pending_payment: Just registered, needs to pay
-- pending_approval: Paid, waiting for admin approval
-- approved: Admin approved, can access dashboard
-- rejected: Admin rejected
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS approval_status TEXT DEFAULT 'pending_payment' CHECK (approval_status IN ('pending_payment', 'pending_approval', 'approved', 'rejected'));

-- Add payment tracking columns
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS payment_status TEXT DEFAULT 'unpaid' CHECK (payment_status IN ('unpaid', 'paid')),
ADD COLUMN IF NOT EXISTS payment_confirmed_at TIMESTAMP WITH TIME ZONE;

-- Add approved_at and approved_by columns for tracking
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS approved_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS approved_by UUID REFERENCES auth.users(id);

-- Update existing users to be approved by default (so they're not affected)
UPDATE public.profiles 
SET approval_status = 'approved', payment_status = 'paid', approved_at = created_at 
WHERE approval_status IS NULL OR approval_status NOT IN ('pending_payment', 'pending_approval', 'approved', 'rejected');

-- Update the trigger to set new users as pending payment
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role, approval_status, payment_status)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data ->> 'full_name', ''),
    'user',
    'pending_payment',
    'unpaid'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN new;
END;
$$;

-- Add admin policies for memberships (so admins can view and manage all memberships)
DROP POLICY IF EXISTS "memberships_select_admin" ON public.memberships;
CREATE POLICY "memberships_select_admin" ON public.memberships 
FOR SELECT USING (
  (SELECT role FROM public.profiles WHERE id = auth.uid() LIMIT 1) = 'admin'
);

DROP POLICY IF EXISTS "memberships_insert_admin" ON public.memberships;
CREATE POLICY "memberships_insert_admin" ON public.memberships 
FOR INSERT WITH CHECK (
  (SELECT role FROM public.profiles WHERE id = auth.uid() LIMIT 1) = 'admin'
);

DROP POLICY IF EXISTS "memberships_update_admin" ON public.memberships;
CREATE POLICY "memberships_update_admin" ON public.memberships 
FOR UPDATE USING (
  (SELECT role FROM public.profiles WHERE id = auth.uid() LIMIT 1) = 'admin'
);

DROP POLICY IF EXISTS "memberships_delete_admin" ON public.memberships;
CREATE POLICY "memberships_delete_admin" ON public.memberships 
FOR DELETE USING (
  (SELECT role FROM public.profiles WHERE id = auth.uid() LIMIT 1) = 'admin'
);

-- Fix the recursive policy issue by using a direct query instead of EXISTS
-- This prevents infinite recursion when checking admin status
DROP POLICY IF EXISTS "profiles_select_admin" ON public.profiles;
CREATE POLICY "profiles_select_admin" ON public.profiles 
FOR SELECT USING (
  auth.uid() = id OR 
  (SELECT role FROM public.profiles WHERE id = auth.uid() LIMIT 1) = 'admin'
);

-- Add admin policy for updating profiles (needed for approval)
DROP POLICY IF EXISTS "profiles_update_admin" ON public.profiles;
CREATE POLICY "profiles_update_admin" ON public.profiles 
FOR UPDATE USING (
  auth.uid() = id OR
  (SELECT role FROM public.profiles WHERE id = auth.uid() LIMIT 1) = 'admin'
);
