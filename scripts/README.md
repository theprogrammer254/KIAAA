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
5. `005_hotfix_rls_policies.sql` - Fixes RLS policy issues
6. `006_create_news_trigger.sql` - Creates news article management triggers
7. `007_add_onboarding_fields.sql` - Adds comprehensive member onboarding fields

## Latest Migration: Member Onboarding Fields (007)

### What it does:

1. **Adds onboarding status tracking:**
   - `onboarding_completed` - Boolean flag to track if user completed onboarding
   - `onboarding_completed_at` - Timestamp of when onboarding was completed

2. **Personal Information fields:**
   - Date of birth, gender, nationality, national ID
   - Location, county, full address

3. **Education Information fields:**
   - Education level, institution name, course of study
   - Graduation year, student ID, currently studying status

4. **Employment Information fields:**
   - Employment status, current position, company
   - Industry, years of experience, monthly income range

5. **Professional Information fields:**
   - Skills array, interests array
   - LinkedIn URL, website URL, resume URL, career goals

6. **Emergency Contact fields:**
   - Emergency contact name, phone, relationship, email

7. **Preferences and Consent:**
   - Newsletter, opportunity alerts, event notification preferences
   - Profile visibility setting
   - Terms and privacy policy agreement tracking

### How to run:

#### Option 1: Supabase Dashboard (Recommended)
1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy and paste the contents of `007_add_onboarding_fields.sql`
4. Click "Run"

#### Option 2: Supabase CLI
```bash
supabase db push
```

---

## Previous Migration: News Article Management Triggers (006)

## Previous Migration: Member Approval Workflow with Payment (004)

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

## How the Complete Workflow Works

### 1. User Registration (pending_payment)
   - User signs up via `/auth/sign-up`
   - Profile is created with:
     - `approval_status = 'pending_payment'`
     - `payment_status = 'unpaid'`
   - User is redirected to `/auth/payment`

### 2. Payment Confirmation Page
   - User sees payment instructions (Bank Transfer & M-Pesa)
   - Payment details displayed:
     - Amount: KSH 1,000
     - Bank/Paybill information
   - User makes payment through their preferred method
   - User clicks **"I Have Paid"** button
   - System asks for confirmation with their full name
   - User confirms → Status updates to:
     - `payment_status = 'paid'`
     - `approval_status = 'pending_approval'`
     - `payment_confirmed_at` is set
   - User is redirected to `/auth/pending-approval`

### 3. Pending Approval Page
   - User sees a nice waiting screen with:
     - Payment status: ✅ Paid
     - Registration status: ⏳ Pending Approval
     - Timeline showing progress
     - Auto-refresh every 30 seconds
   - User waits for admin approval (usually < 24 hours)

### 4. Admin Review & Approval
   - Admin logs into `/admin/users`
   - Admin sees users filtered by status:
     - 💳 Pending Payment (users who haven't paid yet)
     - ⏳ Pending Approval (paid users waiting for approval)
   - Admin can only approve users who have **paid**
   - Admin clicks **"✅ Approve"** button:
     - Profile updated: `approval_status = 'approved'`
     - Membership record created in `memberships` table:
       - `user_id`: Approved user's ID
       - `membership_type`: 'student' (default)
       - `status`: 'active'
       - `start_date`: Today's date
   - User can now access the dashboard!

### 5. Dashboard Access (approved)
   - User logs in
   - Middleware checks:
     - If `payment_status = 'unpaid'` → Redirect to payment page
     - If `approval_status ≠ 'approved'` → Redirect to pending approval
     - If `approval_status = 'approved'` → Allow dashboard access ✅
   - User can now access all features!

### 6. Admin Rejection (if needed)
   - Admin clicks **"❌ Reject"** button
   - Profile updated: `approval_status = 'rejected'`
   - No membership record is created
   - User sees rejection message on pending approval page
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
