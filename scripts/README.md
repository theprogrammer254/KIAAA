# Database Migration Scripts

This folder contains SQL migration scripts for the KIAAA platform.

## Running Migrations

You can run these scripts directly in your Supabase SQL Editor or via the Supabase CLI.

### Order of Execution

Run the scripts in numerical order:

1. `001_create_tables.sql` - Creates all base tables
2. `002_create_rls_policies.sql` - Sets up Row Level Security policies
3. `003_create_profile_trigger.sql` - Creates profile auto-creation trigger
4. `004_add_member_approval.sql` - Adds member approval workflow

## Latest Migration: Member Approval Workflow with Payment (004)

### What it does:

1. **Adds approval and payment columns to profiles table:**
   - `approval_status` - Can be 'pending_payment', 'pending_approval', 'approved', or 'rejected'
   - `payment_status` - Can be 'unpaid' or 'paid'
   - `payment_confirmed_at` - Timestamp of when user confirmed payment
   - `approved_at` - Timestamp of when admin approved/rejected
   - `approved_by` - ID of admin who approved/rejected

2. **Updates existing users:**
   - Sets all existing users to 'approved' and 'paid' status (so they're not affected)

3. **Updates the signup trigger:**
   - New users will be set to 'pending_payment' and 'unpaid' status by default

4. **Adds admin policies:**
   - Admins can now view and manage all profiles
   - Admins can view and manage all memberships

### How to run:

#### Option 1: Supabase Dashboard (Recommended)
1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy and paste the contents of `004_add_member_approval.sql`
4. Click "Run"

#### Option 2: Supabase CLI
```bash
supabase db push
```

## How the Approval Workflow Works

1. **User Registration:**
   - User signs up → Profile is created with `approval_status = 'pending'`
   - User can log in but won't have a membership yet

2. **Admin Approval:**
   - Admin goes to Admin → Users page
   - Admin sees pending users with an "Approve" button
   - Admin clicks "Approve"
   - Profile is updated to `approval_status = 'approved'`
   - A new record is created in the `memberships` table with:
     - `user_id`: The approved user's ID
     - `membership_type`: 'student' (default, can be changed later)
     - `status`: 'active'
     - `start_date`: Today's date

3. **Admin Rejection:**
   - Admin clicks "Reject"
   - Profile is updated to `approval_status = 'rejected'`
   - No membership record is created
   - Admin can re-approve later if needed

## Rollback

If you need to rollback this migration:

```sql
-- Remove the new columns
ALTER TABLE public.profiles 
DROP COLUMN IF EXISTS approval_status,
DROP COLUMN IF EXISTS approved_at,
DROP COLUMN IF EXISTS approved_by;

-- Restore original trigger
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data ->> 'full_name', ''),
    'user'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN new;
END;
$$;

-- Remove admin policies
DROP POLICY IF EXISTS "memberships_select_admin" ON public.memberships;
DROP POLICY IF EXISTS "memberships_insert_admin" ON public.memberships;
DROP POLICY IF EXISTS "memberships_update_admin" ON public.memberships;
DROP POLICY IF EXISTS "memberships_delete_admin" ON public.memberships;
DROP POLICY IF EXISTS "profiles_select_admin" ON public.profiles;
DROP POLICY IF EXISTS "profiles_update_admin" ON public.profiles;
```
