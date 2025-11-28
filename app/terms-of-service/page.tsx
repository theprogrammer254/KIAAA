import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { Scale, FileCheck, User, AlertTriangle, Copyright, ShieldAlert, Gavel, Mail } from "lucide-react"

export default function TermsOfServicePage() {
  const sections = [
    {
      id: "acceptance",
      title: "1. Acceptance of Terms",
      icon: FileCheck,
      content: (
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          By accessing and using the Kenya Internship and Attachment Association (KIAAA) website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
        </p>
      )
    },
    {
      id: "description",
      title: "2. Description of Service",
      icon: Scale,
      content: (
        <>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            KIAAA provides a platform that connects students, graduates, and job seekers with internship and attachment opportunities in Kenya. Our services include:
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
            <li>Job and internship listings</li>
            <li>Profile creation and management</li>
            <li>Application tracking and management</li>
            <li>Networking events and resources</li>
            <li>Career development tools and guides</li>
            <li>Community forums and discussions</li>
          </ul>
        </>
      )
    },
    {
      id: "accounts",
      title: "3. User Accounts",
      icon: User,
      content: (
        <>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Account Creation</h3>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            To access certain features of our service, you must create an account. You agree to:
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2 mb-6">
            <li>Provide accurate and complete information</li>
            <li>Maintain the confidentiality of your account credentials</li>
            <li>Be responsible for all activities under your account</li>
            <li>Notify us immediately of any unauthorized use</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Account Termination</h3>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            We reserve the right to terminate or suspend your account at our discretion, with or without cause, and with or without notice.
          </p>
        </>
      )
    },
    {
      id: "conduct",
      title: "4. User Conduct",
      icon: AlertTriangle,
      content: (
        <>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            You agree to use our services responsibly and in compliance with applicable laws. Prohibited activities include:
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
            <li>Posting false or misleading information</li>
            <li>Harassing, abusing, or threatening others</li>
            <li>Violating intellectual property rights</li>
            <li>Transmitting harmful code or viruses</li>
            <li>Attempting to gain unauthorized access</li>
            <li>Using the service for illegal purposes</li>
            <li>Impersonating others or providing false information</li>
            <li>Spamming or sending unsolicited communications</li>
          </ul>
        </>
      )
    },
    {
      id: "intellectual-property",
      title: "5. Content and Intellectual Property",
      icon: Copyright,
      content: (
        <>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">User Content</h3>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
            You retain ownership of content you submit to our platform. By submitting content, you grant us a non-exclusive, worldwide, royalty-free license to use, display, and distribute your content in connection with our services.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">KIAAA Content</h3>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            All content on our website, including text, graphics, logos, and software, is the property of KIAAA or its content suppliers and is protected by intellectual property laws.
          </p>
        </>
      )
    },
    {
      id: "liability",
      title: "6. Limitation of Liability",
      icon: ShieldAlert,
      content: (
        <>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            To the fullest extent permitted by law, KIAAA shall not be liable for:
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
            <li>Any indirect, incidental, special, or consequential damages</li>
            <li>Loss of profits, data, or business opportunities</li>
            <li>Actions of third parties, including employers and other users</li>
            <li>Service interruptions or technical issues</li>
            <li>Content posted by users or third parties</li>
          </ul>
        </>
      )
    },
    {
      id: "governing-law",
      title: "7. Governing Law",
      icon: Gavel,
      content: (
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          These Terms shall be governed by and construed in accordance with the laws of Kenya, without regard to its conflict of law provisions. Any disputes arising from these terms shall be resolved in the courts of Kenya.
        </p>
      )
    },
    {
      id: "contact",
      title: "8. Contact Us",
      icon: Mail,
      content: (
        <>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            If you have any questions about these Terms of Service, please contact us:
          </p>
          <div className="bg-gray-50 dark:bg-slate-800/50 rounded-xl p-6 border border-gray-200 dark:border-slate-700">
            <p className="text-gray-900 dark:text-white font-semibold">Kenya Internship and Attachment Association</p>
            <p className="text-gray-600 dark:text-gray-300 mt-2">Email: legal@kiaa.org</p>
            <p className="text-gray-600 dark:text-gray-300">Phone: +254 700 123 456</p>
            <p className="text-gray-600 dark:text-gray-300">Address: Nairobi, Kenya</p>
          </div>
        </>
      )
    }
  ]

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white dark:bg-slate-950">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 py-20 sm:py-28 overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(148 163 184 / 0.3) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} />
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-full blur-3xl" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-2 mb-6">
                <Scale className="w-4 h-4 text-amber-400" />
                <span className="text-sm font-medium text-amber-400">Legal Agreement</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
                Terms of Service
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-4">
                The rules and guidelines for using KIAAA services and platform.
              </p>
              <p className="text-sm text-gray-400">
                Last updated: March 15, 2024
              </p>
            </div>
          </div>
        </section>

        {/* Quick Navigation */}
        <section className="sticky top-16 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 overflow-x-auto py-4 scrollbar-hide">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-slate-800 hover:bg-amber-50 dark:hover:bg-amber-900/20 text-gray-700 dark:text-gray-300 hover:text-amber-600 dark:hover:text-amber-400 text-sm font-medium whitespace-nowrap transition-colors"
                >
                  <section.icon className="w-4 h-4" />
                  {section.title.split('. ')[1]}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-12">
              {sections.map((section) => (
                <div
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-40 bg-gray-50 dark:bg-slate-900/50 rounded-2xl p-8 border border-gray-200 dark:border-slate-800"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                      <section.icon className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{section.title}</h2>
                  </div>
                  {section.content}
                </div>
              ))}
            </div>

            {/* Related Links */}
            <div className="mt-16 p-8 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-2xl border border-amber-200 dark:border-amber-800/30">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Related Policies</h3>
              <div className="flex flex-wrap gap-4">
                <Link 
                  href="/privacy-policy" 
                  className="px-6 py-3 bg-white dark:bg-slate-800 rounded-xl text-gray-700 dark:text-gray-300 hover:text-amber-600 dark:hover:text-amber-400 font-medium border border-gray-200 dark:border-slate-700 hover:border-amber-300 dark:hover:border-amber-700 transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link 
                  href="/cookie-policy" 
                  className="px-6 py-3 bg-white dark:bg-slate-800 rounded-xl text-gray-700 dark:text-gray-300 hover:text-amber-600 dark:hover:text-amber-400 font-medium border border-gray-200 dark:border-slate-700 hover:border-amber-300 dark:hover:border-amber-700 transition-colors"
                >
                  Cookie Policy
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
