import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { Shield, Lock, Eye, Users, Server, Bell, FileText, Mail } from "lucide-react"

export default function PrivacyPolicyPage() {
  const sections = [
    {
      id: "introduction",
      title: "1. Introduction",
      icon: FileText,
      content: (
        <>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Welcome to the Kenya Internship and Attachment Association (KIAAA) Privacy Policy. This policy describes how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
          </p>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mt-4">
            By using our services, you agree to the collection and use of information in accordance with this policy.
          </p>
        </>
      )
    },
    {
      id: "information-collected",
      title: "2. Information We Collect",
      icon: Eye,
      content: (
        <>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Personal Information</h3>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            We may collect personally identifiable information that you provide directly to us, including:
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2 mb-6">
            <li>Name and contact information (email, phone number)</li>
            <li>Educational background and qualifications</li>
            <li>Professional experience and skills</li>
            <li>Profile information and preferences</li>
            <li>Application materials (resumes, cover letters)</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Usage Information</h3>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            We automatically collect certain information about your device and usage of our services, including:
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
            <li>IP address and location information</li>
            <li>Browser type and version</li>
            <li>Pages visited and time spent on our site</li>
            <li>Device information and screen resolution</li>
            <li>Referral sources</li>
          </ul>
        </>
      )
    },
    {
      id: "how-we-use",
      title: "3. How We Use Your Information",
      icon: Server,
      content: (
        <>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            We use the collected information for various purposes:
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
            <li>To provide and maintain our services</li>
            <li>To process internship and job applications</li>
            <li>To communicate with you about opportunities and updates</li>
            <li>To improve our website and services</li>
            <li>To send newsletters and marketing communications (with consent)</li>
            <li>To ensure security and prevent fraud</li>
            <li>To comply with legal obligations</li>
          </ul>
        </>
      )
    },
    {
      id: "sharing",
      title: "4. Information Sharing and Disclosure",
      icon: Users,
      content: (
        <>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except in the following circumstances:
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
            <li><strong className="text-gray-900 dark:text-white">Service Providers:</strong> We may share information with trusted third-party service providers who assist us in operating our website and conducting our business.</li>
            <li><strong className="text-gray-900 dark:text-white">Employers:</strong> With your consent, we may share your profile and application materials with potential employers.</li>
            <li><strong className="text-gray-900 dark:text-white">Legal Requirements:</strong> We may disclose information if required by law or to protect our rights and safety.</li>
            <li><strong className="text-gray-900 dark:text-white">Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets, your information may be transferred.</li>
          </ul>
        </>
      )
    },
    {
      id: "security",
      title: "5. Data Security",
      icon: Lock,
      content: (
        <>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
            <li>Encryption of data in transit and at rest</li>
            <li>Regular security assessments and audits</li>
            <li>Access controls and authentication measures</li>
            <li>Employee training on data protection</li>
            <li>Incident response procedures</li>
          </ul>
        </>
      )
    },
    {
      id: "rights",
      title: "6. Your Rights",
      icon: Shield,
      content: (
        <>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            You have certain rights regarding your personal information:
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
            <li><strong className="text-gray-900 dark:text-white">Access:</strong> Request a copy of your personal data</li>
            <li><strong className="text-gray-900 dark:text-white">Correction:</strong> Request correction of inaccurate data</li>
            <li><strong className="text-gray-900 dark:text-white">Deletion:</strong> Request deletion of your data</li>
            <li><strong className="text-gray-900 dark:text-white">Portability:</strong> Request transfer of your data</li>
            <li><strong className="text-gray-900 dark:text-white">Opt-out:</strong> Unsubscribe from marketing communications</li>
          </ul>
        </>
      )
    },
    {
      id: "contact",
      title: "7. Contact Us",
      icon: Mail,
      content: (
        <>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            If you have any questions about this Privacy Policy, please contact us:
          </p>
          <div className="bg-gray-50 dark:bg-slate-800/50 rounded-xl p-6 border border-gray-200 dark:border-slate-700">
            <p className="text-gray-900 dark:text-white font-semibold">Kenya Internship and Attachment Association</p>
            <p className="text-gray-600 dark:text-gray-300 mt-2">Email: privacy@kiaa.org</p>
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
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-full blur-3xl" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-2 mb-6">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span className="text-sm font-medium text-emerald-400">Your Privacy Matters</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
                Privacy Policy
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-4">
                How we collect, use, and protect your personal information.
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
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 text-sm font-medium whitespace-nowrap transition-colors"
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
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
                      <section.icon className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{section.title}</h2>
                  </div>
                  {section.content}
                </div>
              ))}
            </div>

            {/* Related Links */}
            <div className="mt-16 p-8 bg-gradient-to-br from-emerald-50 to-cyan-50 dark:from-emerald-900/20 dark:to-cyan-900/20 rounded-2xl border border-emerald-200 dark:border-emerald-800/30">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Related Policies</h3>
              <div className="flex flex-wrap gap-4">
                <Link 
                  href="/terms-of-service" 
                  className="px-6 py-3 bg-white dark:bg-slate-800 rounded-xl text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium border border-gray-200 dark:border-slate-700 hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors"
                >
                  Terms of Service
                </Link>
                <Link 
                  href="/cookie-policy" 
                  className="px-6 py-3 bg-white dark:bg-slate-800 rounded-xl text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium border border-gray-200 dark:border-slate-700 hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors"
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
