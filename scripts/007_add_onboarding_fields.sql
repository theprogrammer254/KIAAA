-- Add comprehensive onboarding fields to profiles table
-- This migration adds all the fields needed for the member onboarding form

-- Add onboarding status
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS onboarding_completed BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS onboarding_completed_at TIMESTAMP WITH TIME ZONE;

-- Personal Information (Step 1)
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS date_of_birth DATE,
ADD COLUMN IF NOT EXISTS gender TEXT CHECK (gender IN ('male', 'female', 'other', 'prefer_not_to_say')),
ADD COLUMN IF NOT EXISTS nationality TEXT,
ADD COLUMN IF NOT EXISTS national_id TEXT,
ADD COLUMN IF NOT EXISTS location TEXT,
ADD COLUMN IF NOT EXISTS county TEXT,
ADD COLUMN IF NOT EXISTS address TEXT;

-- Education Information (Step 2)
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS education_level TEXT CHECK (education_level IN ('high_school', 'certificate', 'diploma', 'bachelors', 'masters', 'phd', 'other')),
ADD COLUMN IF NOT EXISTS institution_name TEXT,
ADD COLUMN IF NOT EXISTS course_of_study TEXT,
ADD COLUMN IF NOT EXISTS graduation_year INTEGER,
ADD COLUMN IF NOT EXISTS student_id TEXT,
ADD COLUMN IF NOT EXISTS currently_studying BOOLEAN DEFAULT FALSE;

-- Employment Information (Step 3)
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS employment_status TEXT CHECK (employment_status IN ('employed', 'self_employed', 'unemployed', 'student', 'intern', 'other')),
ADD COLUMN IF NOT EXISTS current_position TEXT,
ADD COLUMN IF NOT EXISTS company TEXT,
ADD COLUMN IF NOT EXISTS industry TEXT,
ADD COLUMN IF NOT EXISTS years_of_experience INTEGER,
ADD COLUMN IF NOT EXISTS monthly_income_range TEXT;

-- Professional Information (Step 4)
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS skills TEXT[], -- Array of skills
ADD COLUMN IF NOT EXISTS interests TEXT[], -- Array of interests
ADD COLUMN IF NOT EXISTS linkedin_url TEXT,
ADD COLUMN IF NOT EXISTS website_url TEXT,
ADD COLUMN IF NOT EXISTS resume_url TEXT,
ADD COLUMN IF NOT EXISTS career_goals TEXT;

-- Emergency Contact (Step 5)
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS emergency_contact_name TEXT,
ADD COLUMN IF NOT EXISTS emergency_contact_phone TEXT,
ADD COLUMN IF NOT EXISTS emergency_contact_relationship TEXT,
ADD COLUMN IF NOT EXISTS emergency_contact_email TEXT;

-- Preferences and Consent (Step 6)
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS receive_newsletters BOOLEAN DEFAULT TRUE,
ADD COLUMN IF NOT EXISTS receive_opportunity_alerts BOOLEAN DEFAULT TRUE,
ADD COLUMN IF NOT EXISTS receive_event_notifications BOOLEAN DEFAULT TRUE,
ADD COLUMN IF NOT EXISTS allow_profile_visibility BOOLEAN DEFAULT TRUE,
ADD COLUMN IF NOT EXISTS agreed_to_terms BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS agreed_to_privacy_policy BOOLEAN DEFAULT FALSE;

-- Add indexes for commonly queried fields
CREATE INDEX IF NOT EXISTS idx_profiles_onboarding ON public.profiles(onboarding_completed);
CREATE INDEX IF NOT EXISTS idx_profiles_county ON public.profiles(county);
CREATE INDEX IF NOT EXISTS idx_profiles_industry ON public.profiles(industry);
CREATE INDEX IF NOT EXISTS idx_profiles_education_level ON public.profiles(education_level);
CREATE INDEX IF NOT EXISTS idx_profiles_employment_status ON public.profiles(employment_status);

-- Update existing approved users to have onboarding_completed = false
-- so they also go through the onboarding process
-- Comment this out if you want existing users to skip onboarding
UPDATE public.profiles 
SET onboarding_completed = FALSE 
WHERE onboarding_completed IS NULL AND approval_status = 'approved';

-- For testing: If you want existing approved users to skip onboarding, use this instead:
-- UPDATE public.profiles 
-- SET onboarding_completed = TRUE, onboarding_completed_at = NOW() 
-- WHERE onboarding_completed IS NULL AND approval_status = 'approved';
