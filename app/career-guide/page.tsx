import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function CareerGuidePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-white py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Career Guide
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
                Your comprehensive guide to launching and advancing your career in Kenya. From internships to full-time roles.
              </p>
            </div>
          </div>
        </section>

        {/* Career Stages */}
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-12">
              Career Journey Stages
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {[
                {
                  stage: "01",
                  title: "Getting Started",
                  description: "Build your foundation with education and basic skills",
                  icon: "🎓",
                  items: ["Choose your field", "Build basic skills", "Create portfolio"]
                },
                {
                  stage: "02",
                  title: "Internship Phase",
                  description: "Gain practical experience through internships",
                  icon: "💼",
                  items: ["Find opportunities", "Apply strategically", "Learn from mentors"]
                },
                {
                  stage: "03",
                  title: "Professional Growth",
                  description: "Develop expertise and expand your network",
                  icon: "📈",
                  items: ["Continuous learning", "Network building", "Skill development"]
                },
                {
                  stage: "04",
                  title: "Career Advancement",
                  description: "Move into senior roles and leadership positions",
                  icon: "🏆",
                  items: ["Leadership skills", "Industry expertise", "Career planning"]
                }
              ].map((stage, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                      {stage.icon}
                    </div>
                    <div className="text-blue-600 font-bold text-sm mb-2">STAGE {stage.stage}</div>
                    <CardTitle className="text-lg sm:text-xl">{stage.title}</CardTitle>
                    <CardDescription>{stage.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-gray-600">
                      {stage.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-center gap-2">
                          <span className="text-blue-500">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Popular Industries */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-12">
              Popular Industries in Kenya
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {[
                {
                  industry: "Technology",
                  description: "Software development, IT, cybersecurity, and digital innovation",
                  growth: "High Growth",
                  opportunities: ["Software Developer", "Data Analyst", "UX Designer"],
                  color: "from-blue-500 to-cyan-500"
                },
                {
                  industry: "Finance & Banking",
                  description: "Banking, fintech, investment, and financial services",
                  growth: "Stable Growth",
                  opportunities: ["Financial Analyst", "Bank Officer", "Investment Advisor"],
                  color: "from-green-500 to-emerald-500"
                },
                {
                  industry: "Healthcare",
                  description: "Medical, pharmaceutical, and healthcare administration",
                  growth: "Growing",
                  opportunities: ["Medical Officer", "Pharmacist", "Healthcare Admin"],
                  color: "from-red-500 to-pink-500"
                },
                {
                  industry: "Marketing & Communications",
                  description: "Digital marketing, PR, content creation, and advertising",
                  growth: "High Growth",
                  opportunities: ["Digital Marketer", "Content Creator", "PR Specialist"],
                  color: "from-purple-500 to-indigo-500"
                },
                {
                  industry: "Education",
                  description: "Teaching, educational administration, and EdTech",
                  growth: "Stable",
                  opportunities: ["Teacher", "Education Consultant", "EdTech Developer"],
                  color: "from-orange-500 to-yellow-500"
                },
                {
                  industry: "Agriculture & Agribusiness",
                  description: "Farming, food processing, and agricultural technology",
                  growth: "Growing",
                  opportunities: ["Agribusiness Manager", "Agritech Specialist", "Supply Chain"],
                  color: "from-green-600 to-lime-500"
                }
              ].map((industry, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className={`w-full h-20 bg-gradient-to-r ${industry.color} rounded-lg mb-4 flex items-center justify-center`}>
                      <CardTitle className="text-white text-lg">{industry.industry}</CardTitle>
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                        {industry.growth}
                      </span>
                    </div>
                    <CardDescription className="text-sm">{industry.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <h4 className="font-medium text-sm text-gray-900">Popular Roles:</h4>
                      <ul className="space-y-1 text-xs text-gray-600">
                        {industry.opportunities.map((role, roleIndex) => (
                          <li key={roleIndex} className="flex items-center gap-2">
                            <span className="text-blue-500">•</span>
                            {role}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Essential Skills */}
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-12">
              Essential Skills for Success
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {[
                {
                  category: "Technical Skills",
                  skills: ["Programming", "Data Analysis", "Digital Tools", "Industry Software"],
                  icon: "💻"
                },
                {
                  category: "Soft Skills",
                  skills: ["Communication", "Problem Solving", "Teamwork", "Adaptability"],
                  icon: "🤝"
                },
                {
                  category: "Business Skills",
                  skills: ["Project Management", "Strategic Thinking", "Leadership", "Entrepreneurship"],
                  icon: "📊"
                },
                {
                  category: "Digital Skills",
                  skills: ["Social Media", "Content Creation", "Online Marketing", "Digital Literacy"],
                  icon: "🌐"
                }
              ].map((skillCategory, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300">
                  <CardHeader className="text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl mb-4">
                      {skillCategory.icon}
                    </div>
                    <CardTitle className="text-lg">{skillCategory.category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-gray-600">
                      {skillCategory.skills.map((skill, skillIndex) => (
                        <li key={skillIndex} className="flex items-center gap-2">
                          <span className="text-blue-500">•</span>
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Career Resources */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-12">
              Career Development Resources
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {[
                {
                  title: "Resume Writing Guide",
                  description: "Learn how to create a compelling resume that gets noticed",
                  type: "Guide",
                  readTime: "10 min read"
                },
                {
                  title: "Interview Preparation",
                  description: "Master the art of interviewing with our comprehensive guide",
                  type: "Course",
                  readTime: "15 min read"
                },
                {
                  title: "Networking Strategies",
                  description: "Build meaningful professional connections in Kenya",
                  type: "Guide",
                  readTime: "8 min read"
                },
                {
                  title: "Salary Negotiation",
                  description: "Learn to negotiate competitive compensation packages",
                  type: "Guide",
                  readTime: "12 min read"
                },
                {
                  title: "Career Transition Tips",
                  description: "Successfully switch industries or roles",
                  type: "Guide",
                  readTime: "9 min read"
                },
                {
                  title: "Mentorship Program",
                  description: "Connect with experienced professionals in your field",
                  type: "Program",
                  readTime: "5 min read"
                }
              ].map((resource, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300 cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                        {resource.type}
                      </span>
                      <span className="text-xs text-gray-500">{resource.readTime}</span>
                    </div>
                    <CardTitle className="text-lg">{resource.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm">{resource.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Ready to Start Your Career Journey?
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of professionals who have launched successful careers with KIAAA's guidance and support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/sign-up">
                <Button size="lg" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white">
                  Create Your Profile
                </Button>
              </Link>
              <Link href="/opportunities">
                <Button size="lg" variant="outline" className="px-8 py-3">
                  Explore Opportunities
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-10 mb-8 sm:mb-12">
              <div className="space-y-3 sm:space-y-4 col-span-2 md:col-span-1">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg sm:rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-base sm:text-lg">K</span>
                  </div>
                  <span className="font-bold text-lg sm:text-xl text-gray-900">KIAAA</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Kenya Internship and Attachment Association - Connecting talent with opportunity across Kenya.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base text-gray-900">Quick Links</h4>
                <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                  <li>
                    <Link href="/opportunities" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span>→</span> Opportunities
                    </Link>
                  </li>
                  <li>
                    <Link href="/events" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span>→</span> Events
                    </Link>
                  </li>
                  <li>
                    <Link href="/news" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span>→</span> News
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span>→</span> About Us
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base text-gray-900">Resources</h4>
                <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                  <li>
                    <Link href="/dashboard" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span>→</span> Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link href="/help-center" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span>→</span> Help Center
                    </Link>
                  </li>
                  <li>
                    <Link href="/career-guide" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span>→</span> Career Guide
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span>→</span> Blog
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base text-gray-900">Legal</h4>
                <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                  <li>
                    <Link href="/privacy-policy" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span>→</span> Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link href="/terms-of-service" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span>→</span> Terms of Service
                    </Link>
                  </li>
                  <li>
                    <Link href="/cookie-policy" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2">
                      <span>→</span> Cookie Policy
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6 sm:pt-8">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-xs sm:text-sm text-gray-600 text-center md:text-left">
                  &copy; 2025 Kenya Internship and Attachment Association. All rights reserved.
                </p>
                <div className="flex gap-3 sm:gap-4">
                  <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-100 hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center text-gray-600">
                    <span className="text-base sm:text-lg">𝕏</span>
                  </a>
                  <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-100 hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center text-gray-600">
                    <span className="text-base sm:text-lg">in</span>
                  </a>
                  <a href="#" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-100 hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center text-gray-600">
                    <span className="text-base sm:text-lg">f</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}