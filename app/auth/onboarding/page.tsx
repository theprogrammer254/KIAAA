"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { 
  User, 
  GraduationCap, 
  Briefcase, 
  Star, 
  Phone, 
  Settings,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Shield,
  Loader2
} from "lucide-react"

interface FormData {
  // Personal Information (Step 1)
  full_name: string
  date_of_birth: string
  gender: string
  nationality: string
  national_id: string
  phone: string
  location: string
  county: string
  address: string
  
  // Education Information (Step 2)
  education_level: string
  institution_name: string
  course_of_study: string
  graduation_year: string
  student_id: string
  currently_studying: boolean
  
  // Employment Information (Step 3)
  employment_status: string
  current_position: string
  company: string
  industry: string
  years_of_experience: string
  monthly_income_range: string
  
  // Professional Information (Step 4)
  skills: string[]
  interests: string[]
  linkedin_url: string
  website_url: string
  career_goals: string
  
  // Emergency Contact (Step 5)
  emergency_contact_name: string
  emergency_contact_phone: string
  emergency_contact_relationship: string
  emergency_contact_email: string
  
  // Preferences (Step 6)
  receive_newsletters: boolean
  receive_opportunity_alerts: boolean
  receive_event_notifications: boolean
  allow_profile_visibility: boolean
  agreed_to_terms: boolean
  agreed_to_privacy_policy: boolean
}

const initialFormData: FormData = {
  full_name: "",
  date_of_birth: "",
  gender: "",
  nationality: "Kenyan",
  national_id: "",
  phone: "",
  location: "",
  county: "",
  address: "",
  education_level: "",
  institution_name: "",
  course_of_study: "",
  graduation_year: "",
  student_id: "",
  currently_studying: false,
  employment_status: "",
  current_position: "",
  company: "",
  industry: "",
  years_of_experience: "",
  monthly_income_range: "",
  skills: [],
  interests: [],
  linkedin_url: "",
  website_url: "",
  career_goals: "",
  emergency_contact_name: "",
  emergency_contact_phone: "",
  emergency_contact_relationship: "",
  emergency_contact_email: "",
  receive_newsletters: true,
  receive_opportunity_alerts: true,
  receive_event_notifications: true,
  allow_profile_visibility: true,
  agreed_to_terms: false,
  agreed_to_privacy_policy: false
}

const steps = [
  { id: 1, title: "Personal Info", icon: User, description: "Basic details about you" },
  { id: 2, title: "Education", icon: GraduationCap, description: "Your academic background" },
  { id: 3, title: "Employment", icon: Briefcase, description: "Your work experience" },
  { id: 4, title: "Professional", icon: Star, description: "Skills & interests" },
  { id: 5, title: "Emergency", icon: Phone, description: "Emergency contact" },
  { id: 6, title: "Preferences", icon: Settings, description: "Your preferences" }
]

const kenyanCounties = [
  "Baringo", "Bomet", "Bungoma", "Busia", "Elgeyo-Marakwet", "Embu", "Garissa", "Homa Bay",
  "Isiolo", "Kajiado", "Kakamega", "Kericho", "Kiambu", "Kilifi", "Kirinyaga", "Kisii",
  "Kisumu", "Kitui", "Kwale", "Laikipia", "Lamu", "Machakos", "Makueni", "Mandera",
  "Marsabit", "Meru", "Migori", "Mombasa", "Murang'a", "Nairobi", "Nakuru", "Nandi",
  "Narok", "Nyamira", "Nyandarua", "Nyeri", "Samburu", "Siaya", "Taita-Taveta", "Tana River",
  "Tharaka-Nithi", "Trans-Nzoia", "Turkana", "Uasin Gishu", "Vihiga", "Wajir", "West Pokot"
]

const industries = [
  "Accounting & Finance", "Agriculture", "Banking", "Construction", "Consulting",
  "Education", "Energy & Utilities", "Engineering", "Entertainment & Media",
  "Government & Public Sector", "Healthcare", "Hospitality & Tourism", "Information Technology",
  "Insurance", "Legal", "Manufacturing", "Marketing & Advertising", "NGO & Non-Profit",
  "Real Estate", "Retail & Wholesale", "Telecommunications", "Transportation & Logistics", "Other"
]

const skillOptions = [
  "Microsoft Office", "Data Analysis", "Project Management", "Communication", "Leadership",
  "Problem Solving", "Teamwork", "Time Management", "Customer Service", "Sales",
  "Marketing", "Financial Analysis", "Accounting", "Programming", "Web Development",
  "Graphic Design", "Social Media", "Public Speaking", "Research", "Writing",
  "Negotiation", "Critical Thinking", "Adaptability", "Creativity", "Technical Support"
]

const interestOptions = [
  "Career Development", "Mentorship", "Networking", "Professional Training", "Leadership Programs",
  "Entrepreneurship", "Community Service", "Technology & Innovation", "Finance & Investment",
  "Health & Wellness", "Arts & Culture", "Sports & Fitness", "Environmental Sustainability",
  "Youth Empowerment", "Education & Learning"
]

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [profile, setProfile] = useState<any>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [skillInput, setSkillInput] = useState("")
  const [interestInput, setInterestInput] = useState("")
  const router = useRouter()

  useEffect(() => {
    const checkProfile = async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) {
        router.push("/auth/login")
        return
      }

      const { data: profileData } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single()

      if (profileData) {
        setProfile(profileData)

        // Admins don't need onboarding
        if (profileData.role === "admin") {
          router.push("/admin")
          return
        }

        // Redirect if already completed onboarding
        if (profileData.onboarding_completed) {
          // Check next step in flow: payment or pending approval or dashboard
          if (profileData.payment_status === "unpaid") {
            router.push("/auth/payment")
          } else if (profileData.approval_status !== "approved") {
            router.push("/auth/pending-approval")
          } else {
            router.push("/dashboard")
          }
          return
        }

        // Pre-fill form with existing data
        setFormData(prev => ({
          ...prev,
          full_name: profileData.full_name || "",
          phone: profileData.phone || "",
          date_of_birth: profileData.date_of_birth || "",
          gender: profileData.gender || "",
          nationality: profileData.nationality || "Kenyan",
          national_id: profileData.national_id || "",
          location: profileData.location || "",
          county: profileData.county || "",
          address: profileData.address || "",
          education_level: profileData.education_level || "",
          institution_name: profileData.institution_name || "",
          course_of_study: profileData.course_of_study || "",
          graduation_year: profileData.graduation_year?.toString() || "",
          student_id: profileData.student_id || "",
          currently_studying: profileData.currently_studying || false,
          employment_status: profileData.employment_status || "",
          current_position: profileData.current_position || "",
          company: profileData.company || "",
          industry: profileData.industry || "",
          years_of_experience: profileData.years_of_experience?.toString() || "",
          monthly_income_range: profileData.monthly_income_range || "",
          skills: profileData.skills || [],
          interests: profileData.interests || [],
          linkedin_url: profileData.linkedin_url || "",
          website_url: profileData.website_url || "",
          career_goals: profileData.career_goals || "",
          emergency_contact_name: profileData.emergency_contact_name || "",
          emergency_contact_phone: profileData.emergency_contact_phone || "",
          emergency_contact_relationship: profileData.emergency_contact_relationship || "",
          emergency_contact_email: profileData.emergency_contact_email || ""
        }))
      }

      setIsLoading(false)
    }

    checkProfile()
  }, [router])

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {}

    switch (step) {
      case 1:
        if (!formData.full_name.trim()) newErrors.full_name = "Full name is required"
        if (!formData.date_of_birth) newErrors.date_of_birth = "Date of birth is required"
        if (!formData.gender) newErrors.gender = "Gender is required"
        if (!formData.phone.trim()) newErrors.phone = "Phone number is required"
        if (!formData.county) newErrors.county = "County is required"
        break
      case 2:
        if (!formData.education_level) newErrors.education_level = "Education level is required"
        if (!formData.institution_name.trim()) newErrors.institution_name = "Institution name is required"
        if (!formData.course_of_study.trim()) newErrors.course_of_study = "Course of study is required"
        break
      case 3:
        if (!formData.employment_status) newErrors.employment_status = "Employment status is required"
        break
      case 4:
        if (formData.skills.length === 0) newErrors.skills = "Please select at least one skill"
        if (formData.interests.length === 0) newErrors.interests = "Please select at least one interest"
        break
      case 5:
        if (!formData.emergency_contact_name.trim()) newErrors.emergency_contact_name = "Contact name is required"
        if (!formData.emergency_contact_phone.trim()) newErrors.emergency_contact_phone = "Contact phone is required"
        if (!formData.emergency_contact_relationship.trim()) newErrors.emergency_contact_relationship = "Relationship is required"
        break
      case 6:
        if (!formData.agreed_to_terms) newErrors.agreed_to_terms = "You must agree to the terms of service"
        if (!formData.agreed_to_privacy_policy) newErrors.agreed_to_privacy_policy = "You must agree to the privacy policy"
        break
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 6))
    }
  }

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1))
  }

  const handleSubmit = async () => {
    if (!validateStep(6)) return

    setIsSaving(true)
    const supabase = createClient()

    const updateData = {
      full_name: formData.full_name.trim(),
      date_of_birth: formData.date_of_birth || null,
      gender: formData.gender || null,
      nationality: formData.nationality.trim() || null,
      national_id: formData.national_id.trim() || null,
      phone: formData.phone.trim() || null,
      location: formData.location.trim() || null,
      county: formData.county || null,
      address: formData.address.trim() || null,
      education_level: formData.education_level || null,
      institution_name: formData.institution_name.trim() || null,
      course_of_study: formData.course_of_study.trim() || null,
      graduation_year: formData.graduation_year ? parseInt(formData.graduation_year) : null,
      student_id: formData.student_id.trim() || null,
      currently_studying: formData.currently_studying,
      employment_status: formData.employment_status || null,
      current_position: formData.current_position.trim() || null,
      company: formData.company.trim() || null,
      industry: formData.industry || null,
      years_of_experience: formData.years_of_experience ? parseInt(formData.years_of_experience) : null,
      monthly_income_range: formData.monthly_income_range || null,
      skills: formData.skills,
      interests: formData.interests,
      linkedin_url: formData.linkedin_url.trim() || null,
      website_url: formData.website_url.trim() || null,
      career_goals: formData.career_goals.trim() || null,
      emergency_contact_name: formData.emergency_contact_name.trim() || null,
      emergency_contact_phone: formData.emergency_contact_phone.trim() || null,
      emergency_contact_relationship: formData.emergency_contact_relationship.trim() || null,
      emergency_contact_email: formData.emergency_contact_email.trim() || null,
      receive_newsletters: formData.receive_newsletters,
      receive_opportunity_alerts: formData.receive_opportunity_alerts,
      receive_event_notifications: formData.receive_event_notifications,
      allow_profile_visibility: formData.allow_profile_visibility,
      agreed_to_terms: formData.agreed_to_terms,
      agreed_to_privacy_policy: formData.agreed_to_privacy_policy,
      onboarding_completed: true,
      onboarding_completed_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }

    const { error } = await supabase
      .from("profiles")
      .update(updateData)
      .eq("id", profile.id)

    if (error) {
      alert("Error saving profile: " + error.message)
      setIsSaving(false)
      return
    }

    // Redirect to payment page after completing onboarding
    router.push("/auth/payment")
  }

  const addSkill = (skill: string) => {
    if (skill && !formData.skills.includes(skill) && formData.skills.length < 10) {
      setFormData(prev => ({ ...prev, skills: [...prev.skills, skill] }))
    }
    setSkillInput("")
  }

  const removeSkill = (skill: string) => {
    setFormData(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skill) }))
  }

  const addInterest = (interest: string) => {
    if (interest && !formData.interests.includes(interest) && formData.interests.length < 10) {
      setFormData(prev => ({ ...prev, interests: [...prev.interests, interest] }))
    }
    setInterestInput("")
  }

  const removeInterest = (interest: string) => {
    setFormData(prev => ({ ...prev, interests: prev.interests.filter(i => i !== interest) }))
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-slate-100 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading your profile...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-slate-100 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-emerald-400/20 to-cyan-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-emerald-400/20 to-amber-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-2 mb-4">
              <Sparkles className="w-4 h-4 text-emerald-500" />
              <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">Welcome to KIAA</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
              Complete Your Profile
            </h1>
            <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto">
              Help us know you better so we can provide personalized opportunities and experiences.
            </p>
          </div>

          {/* Progress Steps */}
          <div className="mb-8">
            <div className="hidden md:flex items-center justify-between max-w-3xl mx-auto">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                      currentStep > step.id
                        ? "bg-emerald-500 text-white"
                        : currentStep === step.id
                        ? "bg-emerald-500 text-white ring-4 ring-emerald-500/30"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-500"
                    }`}>
                      {currentStep > step.id ? (
                        <CheckCircle2 className="w-6 h-6" />
                      ) : (
                        <step.icon className="w-5 h-5" />
                      )}
                    </div>
                    <span className={`mt-2 text-xs font-medium ${
                      currentStep >= step.id ? "text-emerald-600 dark:text-emerald-400" : "text-slate-500"
                    }`}>
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-1 mx-2 rounded-full transition-all duration-300 ${
                      currentStep > step.id ? "bg-emerald-500" : "bg-slate-200 dark:bg-slate-700"
                    }`} />
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Progress */}
            <div className="md:hidden">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-900 dark:text-white">
                  Step {currentStep} of {steps.length}
                </span>
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  {steps[currentStep - 1].title}
                </span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                <div 
                  className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(currentStep / steps.length) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Form Card */}
          <Card className="border-0 shadow-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
            <CardContent className="p-6 md:p-8">
              {/* Step 1: Personal Information */}
              {currentStep === 1 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center">
                      <User className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Personal Information</h2>
                      <p className="text-sm text-slate-500">Tell us about yourself</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <Label htmlFor="full_name">Full Name *</Label>
                      <Input
                        id="full_name"
                        value={formData.full_name}
                        onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                        placeholder="Enter your full name"
                        className={errors.full_name ? "border-red-500" : ""}
                      />
                      {errors.full_name && <p className="text-red-500 text-sm mt-1">{errors.full_name}</p>}
                    </div>

                    <div>
                      <Label htmlFor="date_of_birth">Date of Birth *</Label>
                      <Input
                        id="date_of_birth"
                        type="date"
                        value={formData.date_of_birth}
                        onChange={(e) => setFormData({ ...formData, date_of_birth: e.target.value })}
                        className={errors.date_of_birth ? "border-red-500" : ""}
                      />
                      {errors.date_of_birth && <p className="text-red-500 text-sm mt-1">{errors.date_of_birth}</p>}
                    </div>

                    <div>
                      <Label htmlFor="gender">Gender *</Label>
                      <select
                        id="gender"
                        value={formData.gender}
                        onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                        className={`w-full h-9 px-3 rounded-md border bg-transparent text-sm ${
                          errors.gender ? "border-red-500" : "border-input"
                        } focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                      >
                        <option value="">Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                        <option value="prefer_not_to_say">Prefer not to say</option>
                      </select>
                      {errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender}</p>}
                    </div>

                    <div>
                      <Label htmlFor="nationality">Nationality</Label>
                      <Input
                        id="nationality"
                        value={formData.nationality}
                        onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
                        placeholder="e.g., Kenyan"
                      />
                    </div>

                    <div>
                      <Label htmlFor="national_id">National ID Number</Label>
                      <Input
                        id="national_id"
                        value={formData.national_id}
                        onChange={(e) => setFormData({ ...formData, national_id: e.target.value })}
                        placeholder="Enter your ID number"
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+254 7XX XXX XXX"
                        className={errors.phone ? "border-red-500" : ""}
                      />
                      {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                    </div>

                    <div>
                      <Label htmlFor="county">County *</Label>
                      <select
                        id="county"
                        value={formData.county}
                        onChange={(e) => setFormData({ ...formData, county: e.target.value })}
                        className={`w-full h-9 px-3 rounded-md border bg-transparent text-sm ${
                          errors.county ? "border-red-500" : "border-input"
                        } focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                      >
                        <option value="">Select county</option>
                        {kenyanCounties.map(county => (
                          <option key={county} value={county}>{county}</option>
                        ))}
                      </select>
                      {errors.county && <p className="text-red-500 text-sm mt-1">{errors.county}</p>}
                    </div>

                    <div>
                      <Label htmlFor="location">City/Town</Label>
                      <Input
                        id="location"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder="e.g., Nairobi"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <Label htmlFor="address">Full Address</Label>
                      <Input
                        id="address"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        placeholder="Enter your full address"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Education Information */}
              {currentStep === 2 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                      <GraduationCap className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Education Background</h2>
                      <p className="text-sm text-slate-500">Your academic qualifications</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="education_level">Highest Education Level *</Label>
                      <select
                        id="education_level"
                        value={formData.education_level}
                        onChange={(e) => setFormData({ ...formData, education_level: e.target.value })}
                        className={`w-full h-9 px-3 rounded-md border bg-transparent text-sm ${
                          errors.education_level ? "border-red-500" : "border-input"
                        } focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                      >
                        <option value="">Select education level</option>
                        <option value="high_school">High School (KCSE)</option>
                        <option value="certificate">Certificate</option>
                        <option value="diploma">Diploma</option>
                        <option value="bachelors">Bachelor's Degree</option>
                        <option value="masters">Master's Degree</option>
                        <option value="phd">PhD/Doctorate</option>
                        <option value="other">Other</option>
                      </select>
                      {errors.education_level && <p className="text-red-500 text-sm mt-1">{errors.education_level}</p>}
                    </div>

                    <div>
                      <Label htmlFor="institution_name">Institution Name *</Label>
                      <Input
                        id="institution_name"
                        value={formData.institution_name}
                        onChange={(e) => setFormData({ ...formData, institution_name: e.target.value })}
                        placeholder="e.g., University of Nairobi"
                        className={errors.institution_name ? "border-red-500" : ""}
                      />
                      {errors.institution_name && <p className="text-red-500 text-sm mt-1">{errors.institution_name}</p>}
                    </div>

                    <div>
                      <Label htmlFor="course_of_study">Course/Field of Study *</Label>
                      <Input
                        id="course_of_study"
                        value={formData.course_of_study}
                        onChange={(e) => setFormData({ ...formData, course_of_study: e.target.value })}
                        placeholder="e.g., Bachelor of Commerce"
                        className={errors.course_of_study ? "border-red-500" : ""}
                      />
                      {errors.course_of_study && <p className="text-red-500 text-sm mt-1">{errors.course_of_study}</p>}
                    </div>

                    <div>
                      <Label htmlFor="graduation_year">Graduation Year</Label>
                      <Input
                        id="graduation_year"
                        type="number"
                        min="1970"
                        max="2030"
                        value={formData.graduation_year}
                        onChange={(e) => setFormData({ ...formData, graduation_year: e.target.value })}
                        placeholder="e.g., 2024"
                      />
                    </div>

                    <div>
                      <Label htmlFor="student_id">Student ID (if applicable)</Label>
                      <Input
                        id="student_id"
                        value={formData.student_id}
                        onChange={(e) => setFormData({ ...formData, student_id: e.target.value })}
                        placeholder="Enter student ID"
                      />
                    </div>

                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        id="currently_studying"
                        checked={formData.currently_studying}
                        onChange={(e) => setFormData({ ...formData, currently_studying: e.target.checked })}
                        className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                      />
                      <Label htmlFor="currently_studying" className="cursor-pointer">
                        I am currently studying
                      </Label>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Employment Information */}
              {currentStep === 3 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex items-center justify-center">
                      <Briefcase className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Employment Information</h2>
                      <p className="text-sm text-slate-500">Your work experience</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <Label htmlFor="employment_status">Employment Status *</Label>
                      <select
                        id="employment_status"
                        value={formData.employment_status}
                        onChange={(e) => setFormData({ ...formData, employment_status: e.target.value })}
                        className={`w-full h-9 px-3 rounded-md border bg-transparent text-sm ${
                          errors.employment_status ? "border-red-500" : "border-input"
                        } focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                      >
                        <option value="">Select status</option>
                        <option value="employed">Employed Full-time</option>
                        <option value="self_employed">Self-employed</option>
                        <option value="unemployed">Unemployed</option>
                        <option value="student">Student</option>
                        <option value="intern">Intern/Attachee</option>
                        <option value="other">Other</option>
                      </select>
                      {errors.employment_status && <p className="text-red-500 text-sm mt-1">{errors.employment_status}</p>}
                    </div>

                    {(formData.employment_status === "employed" || formData.employment_status === "self_employed") && (
                      <>
                        <div>
                          <Label htmlFor="current_position">Job Title/Position</Label>
                          <Input
                            id="current_position"
                            value={formData.current_position}
                            onChange={(e) => setFormData({ ...formData, current_position: e.target.value })}
                            placeholder="e.g., Software Engineer"
                          />
                        </div>

                        <div>
                          <Label htmlFor="company">Company/Organization</Label>
                          <Input
                            id="company"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            placeholder="e.g., Safaricom PLC"
                          />
                        </div>

                        <div>
                          <Label htmlFor="industry">Industry</Label>
                          <select
                            id="industry"
                            value={formData.industry}
                            onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                            className="w-full h-9 px-3 rounded-md border border-input bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                          >
                            <option value="">Select industry</option>
                            {industries.map(ind => (
                              <option key={ind} value={ind}>{ind}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <Label htmlFor="years_of_experience">Years of Experience</Label>
                          <Input
                            id="years_of_experience"
                            type="number"
                            min="0"
                            max="50"
                            value={formData.years_of_experience}
                            onChange={(e) => setFormData({ ...formData, years_of_experience: e.target.value })}
                            placeholder="e.g., 5"
                          />
                        </div>

                        <div className="md:col-span-2">
                          <Label htmlFor="monthly_income_range">Monthly Income Range (KES)</Label>
                          <select
                            id="monthly_income_range"
                            value={formData.monthly_income_range}
                            onChange={(e) => setFormData({ ...formData, monthly_income_range: e.target.value })}
                            className="w-full h-9 px-3 rounded-md border border-input bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                          >
                            <option value="">Prefer not to say</option>
                            <option value="below_30000">Below 30,000</option>
                            <option value="30000_50000">30,000 - 50,000</option>
                            <option value="50000_100000">50,000 - 100,000</option>
                            <option value="100000_200000">100,000 - 200,000</option>
                            <option value="above_200000">Above 200,000</option>
                          </select>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* Step 4: Professional Information */}
              {currentStep === 4 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                      <Star className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Skills & Interests</h2>
                      <p className="text-sm text-slate-500">What you're good at and interested in</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {/* Skills */}
                    <div>
                      <Label>Skills * (Select up to 10)</Label>
                      <div className="mt-2 flex flex-wrap gap-2 mb-3">
                        {formData.skills.map(skill => (
                          <span
                            key={skill}
                            className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full text-sm"
                          >
                            {skill}
                            <button
                              type="button"
                              onClick={() => removeSkill(skill)}
                              className="ml-1 hover:text-red-500"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                        {skillOptions.filter(s => !formData.skills.includes(s)).map(skill => (
                          <button
                            key={skill}
                            type="button"
                            onClick={() => addSkill(skill)}
                            className="px-3 py-1 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-full text-sm hover:bg-emerald-50 dark:hover:bg-emerald-900/20 hover:border-emerald-300 transition-colors"
                          >
                            + {skill}
                          </button>
                        ))}
                      </div>
                      {errors.skills && <p className="text-red-500 text-sm mt-1">{errors.skills}</p>}
                    </div>

                    {/* Interests */}
                    <div>
                      <Label>Areas of Interest * (Select up to 10)</Label>
                      <div className="mt-2 flex flex-wrap gap-2 mb-3">
                        {formData.interests.map(interest => (
                          <span
                            key={interest}
                            className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm"
                          >
                            {interest}
                            <button
                              type="button"
                              onClick={() => removeInterest(interest)}
                              className="ml-1 hover:text-red-500"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                        {interestOptions.filter(i => !formData.interests.includes(i)).map(interest => (
                          <button
                            key={interest}
                            type="button"
                            onClick={() => addInterest(interest)}
                            className="px-3 py-1 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-full text-sm hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 transition-colors"
                          >
                            + {interest}
                          </button>
                        ))}
                      </div>
                      {errors.interests && <p className="text-red-500 text-sm mt-1">{errors.interests}</p>}
                    </div>

                    {/* Social Links */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="linkedin_url">LinkedIn Profile URL</Label>
                        <Input
                          id="linkedin_url"
                          value={formData.linkedin_url}
                          onChange={(e) => setFormData({ ...formData, linkedin_url: e.target.value })}
                          placeholder="https://linkedin.com/in/yourprofile"
                        />
                      </div>

                      <div>
                        <Label htmlFor="website_url">Personal Website/Portfolio</Label>
                        <Input
                          id="website_url"
                          value={formData.website_url}
                          onChange={(e) => setFormData({ ...formData, website_url: e.target.value })}
                          placeholder="https://yourwebsite.com"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="career_goals">Career Goals</Label>
                      <textarea
                        id="career_goals"
                        value={formData.career_goals}
                        onChange={(e) => setFormData({ ...formData, career_goals: e.target.value })}
                        rows={3}
                        className="w-full px-3 py-2 rounded-md border border-input bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                        placeholder="Tell us about your career aspirations and goals..."
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 5: Emergency Contact */}
              {currentStep === 5 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center">
                      <Phone className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Emergency Contact</h2>
                      <p className="text-sm text-slate-500">Someone we can contact in case of emergency</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="emergency_contact_name">Contact Name *</Label>
                      <Input
                        id="emergency_contact_name"
                        value={formData.emergency_contact_name}
                        onChange={(e) => setFormData({ ...formData, emergency_contact_name: e.target.value })}
                        placeholder="Full name of contact"
                        className={errors.emergency_contact_name ? "border-red-500" : ""}
                      />
                      {errors.emergency_contact_name && <p className="text-red-500 text-sm mt-1">{errors.emergency_contact_name}</p>}
                    </div>

                    <div>
                      <Label htmlFor="emergency_contact_relationship">Relationship *</Label>
                      <select
                        id="emergency_contact_relationship"
                        value={formData.emergency_contact_relationship}
                        onChange={(e) => setFormData({ ...formData, emergency_contact_relationship: e.target.value })}
                        className={`w-full h-9 px-3 rounded-md border bg-transparent text-sm ${
                          errors.emergency_contact_relationship ? "border-red-500" : "border-input"
                        } focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                      >
                        <option value="">Select relationship</option>
                        <option value="parent">Parent</option>
                        <option value="spouse">Spouse</option>
                        <option value="sibling">Sibling</option>
                        <option value="relative">Other Relative</option>
                        <option value="friend">Friend</option>
                        <option value="colleague">Colleague</option>
                        <option value="other">Other</option>
                      </select>
                      {errors.emergency_contact_relationship && <p className="text-red-500 text-sm mt-1">{errors.emergency_contact_relationship}</p>}
                    </div>

                    <div>
                      <Label htmlFor="emergency_contact_phone">Phone Number *</Label>
                      <Input
                        id="emergency_contact_phone"
                        value={formData.emergency_contact_phone}
                        onChange={(e) => setFormData({ ...formData, emergency_contact_phone: e.target.value })}
                        placeholder="+254 7XX XXX XXX"
                        className={errors.emergency_contact_phone ? "border-red-500" : ""}
                      />
                      {errors.emergency_contact_phone && <p className="text-red-500 text-sm mt-1">{errors.emergency_contact_phone}</p>}
                    </div>

                    <div>
                      <Label htmlFor="emergency_contact_email">Email Address (Optional)</Label>
                      <Input
                        id="emergency_contact_email"
                        type="email"
                        value={formData.emergency_contact_email}
                        onChange={(e) => setFormData({ ...formData, emergency_contact_email: e.target.value })}
                        placeholder="email@example.com"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 6: Preferences */}
              {currentStep === 6 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-cyan-100 dark:bg-cyan-900/30 rounded-xl flex items-center justify-center">
                      <Settings className="w-5 h-5 text-cyan-600" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Preferences & Consent</h2>
                      <p className="text-sm text-slate-500">Customize your experience</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {/* Communication Preferences */}
                    <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6">
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Communication Preferences</h3>
                      <div className="space-y-4">
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.receive_newsletters}
                            onChange={(e) => setFormData({ ...formData, receive_newsletters: e.target.checked })}
                            className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                          />
                          <div>
                            <span className="text-slate-900 dark:text-white font-medium">Newsletters</span>
                            <p className="text-sm text-slate-500">Receive our monthly newsletter with updates and insights</p>
                          </div>
                        </label>

                        <label className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.receive_opportunity_alerts}
                            onChange={(e) => setFormData({ ...formData, receive_opportunity_alerts: e.target.checked })}
                            className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                          />
                          <div>
                            <span className="text-slate-900 dark:text-white font-medium">Opportunity Alerts</span>
                            <p className="text-sm text-slate-500">Get notified about new internships and job opportunities</p>
                          </div>
                        </label>

                        <label className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.receive_event_notifications}
                            onChange={(e) => setFormData({ ...formData, receive_event_notifications: e.target.checked })}
                            className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                          />
                          <div>
                            <span className="text-slate-900 dark:text-white font-medium">Event Notifications</span>
                            <p className="text-sm text-slate-500">Stay informed about upcoming events and workshops</p>
                          </div>
                        </label>
                      </div>
                    </div>

                    {/* Privacy Settings */}
                    <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6">
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Privacy Settings</h3>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.allow_profile_visibility}
                          onChange={(e) => setFormData({ ...formData, allow_profile_visibility: e.target.checked })}
                          className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                        />
                        <div>
                          <span className="text-slate-900 dark:text-white font-medium">Public Profile</span>
                          <p className="text-sm text-slate-500">Allow other members and employers to view your profile</p>
                        </div>
                      </label>
                    </div>

                    {/* Terms and Privacy */}
                    <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-6 border border-emerald-200 dark:border-emerald-800">
                      <div className="flex items-center gap-2 mb-4">
                        <Shield className="w-5 h-5 text-emerald-600" />
                        <h3 className="font-semibold text-slate-900 dark:text-white">Legal Agreements</h3>
                      </div>
                      <div className="space-y-4">
                        <label className="flex items-start gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.agreed_to_terms}
                            onChange={(e) => setFormData({ ...formData, agreed_to_terms: e.target.checked })}
                            className={`w-4 h-4 mt-1 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 ${
                              errors.agreed_to_terms ? "border-red-500" : ""
                            }`}
                          />
                          <div>
                            <span className="text-slate-900 dark:text-white font-medium">
                              I agree to the <a href="/terms-of-service" target="_blank" className="text-emerald-600 hover:underline">Terms of Service</a> *
                            </span>
                            <p className="text-sm text-slate-500">You must agree to continue</p>
                            {errors.agreed_to_terms && <p className="text-red-500 text-sm">{errors.agreed_to_terms}</p>}
                          </div>
                        </label>

                        <label className="flex items-start gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.agreed_to_privacy_policy}
                            onChange={(e) => setFormData({ ...formData, agreed_to_privacy_policy: e.target.checked })}
                            className={`w-4 h-4 mt-1 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 ${
                              errors.agreed_to_privacy_policy ? "border-red-500" : ""
                            }`}
                          />
                          <div>
                            <span className="text-slate-900 dark:text-white font-medium">
                              I agree to the <a href="/privacy-policy" target="_blank" className="text-emerald-600 hover:underline">Privacy Policy</a> *
                            </span>
                            <p className="text-sm text-slate-500">You must agree to continue</p>
                            {errors.agreed_to_privacy_policy && <p className="text-red-500 text-sm">{errors.agreed_to_privacy_policy}</p>}
                          </div>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentStep === 1}
                  className="gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Previous
                </Button>

                {currentStep < 6 ? (
                  <Button
                    type="button"
                    onClick={handleNext}
                    className="gap-2 bg-emerald-600 hover:bg-emerald-700"
                  >
                    Next
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isSaving}
                    className="gap-2 bg-emerald-600 hover:bg-emerald-700 min-w-[150px]"
                  >
                    {isSaving ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        Complete Profile
                      </>
                    )}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Help Text */}
          <p className="text-center text-sm text-slate-500 mt-6">
            Need help? Contact us at <a href="mailto:support@kiaa.org" className="text-emerald-600 hover:underline">support@kiaa.org</a>
          </p>
        </div>
      </div>
    </div>
  )
}
