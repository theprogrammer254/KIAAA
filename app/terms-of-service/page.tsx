import { Navbar } from "@/components/navbar"
import Link from "next/link"

export default function TermsOfServicePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-white py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Terms of Service
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
                The rules and guidelines for using KIAAA services and platform.
              </p>
              <p className="text-sm text-gray-500 mt-4">
                Last updated: March 15, 2024
              </p>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 space-y-8">

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
                <p className="text-gray-600 leading-relaxed">
                  By accessing and using the Kenya Internship and Attachment Association (KIAAA) website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Description of Service</h2>
                <p className="text-gray-600 leading-relaxed">
                  KIAAA provides a platform that connects students, graduates, and job seekers with internship and attachment opportunities in Kenya. Our services include:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2 mt-4">
                  <li>Job and internship listings</li>
                  <li>Profile creation and management</li>
                  <li>Application tracking and management</li>
                  <li>Networking events and resources</li>
                  <li>Career development tools and guides</li>
                  <li>Community forums and discussions</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. User Accounts</h2>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">Account Creation</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  To access certain features of our service, you must create an account. You agree to:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
                  <li>Provide accurate and complete information</li>
                  <li>Maintain the confidentiality of your account credentials</li>
                  <li>Be responsible for all activities under your account</li>
                  <li>Notify us immediately of any unauthorized use</li>
                </ul>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">Account Termination</h3>
                <p className="text-gray-600 leading-relaxed">
                  We reserve the right to terminate or suspend your account at our discretion, with or without cause, and with or without notice.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. User Conduct</h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  You agree to use our services responsibly and in compliance with applicable laws. Prohibited activities include:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Posting false or misleading information</li>
                  <li>Harassing, abusing, or threatening others</li>
                  <li>Violating intellectual property rights</li>
                  <li>Transmitting harmful code or viruses</li>
                  <li>Attempting to gain unauthorized access</li>
                  <li>Using the service for illegal purposes</li>
                  <li>Impersonating others or providing false information</li>
                  <li>Spamming or sending unsolicited communications</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Content and Intellectual Property</h2>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">User Content</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  You retain ownership of content you submit to our platform. By submitting content, you grant us a non-exclusive, worldwide, royalty-free license to use, display, and distribute your content in connection with our services.
                </p>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">KIAAA Content</h3>
                <p className="text-gray-600 leading-relaxed">
                  All content on our platform, including text, graphics, logos, and software, is owned by KIAAA or our licensors and is protected by intellectual property laws. You may not reproduce, distribute, or create derivative works without our permission.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Privacy and Data Protection</h2>
                <p className="text-gray-600 leading-relaxed">
                  Your privacy is important to us. Our collection and use of personal information is governed by our Privacy Policy, which is incorporated into these Terms by reference. By using our services, you consent to the collection and use of your information as outlined in our Privacy Policy.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Disclaimers and Limitations</h2>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">Service Availability</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  We strive to provide reliable service but cannot guarantee uninterrupted or error-free operation. We reserve the right to modify or discontinue services at any time.
                </p>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Employment Guarantee</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  KIAAA facilitates connections between job seekers and employers but does not guarantee employment or internship placement. We are not responsible for the actions or omissions of employers or other users.
                </p>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">Limitation of Liability</h3>
                <p className="text-gray-600 leading-relaxed">
                  To the maximum extent permitted by law, KIAAA shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our services.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Indemnification</h2>
                <p className="text-gray-600 leading-relaxed">
                  You agree to indemnify and hold KIAAA, its officers, directors, employees, and agents harmless from any claims, damages, losses, or expenses arising from your use of our services, violation of these terms, or infringement of any rights of another party.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Governing Law</h2>
                <p className="text-gray-600 leading-relaxed">
                  These Terms shall be governed by and construed in accordance with the laws of Kenya. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts of Kenya.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Changes to Terms</h2>
                <p className="text-gray-600 leading-relaxed">
                  We reserve the right to modify these Terms at any time. We will notify users of material changes by posting the updated terms on our website and updating the "Last updated" date. Your continued use of our services after such changes constitutes acceptance of the new terms.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Severability</h2>
                <p className="text-gray-600 leading-relaxed">
                  If any provision of these Terms is found to be unenforceable or invalid, that provision will be limited or eliminated to the minimum extent necessary, and the remaining provisions will remain in full force and effect.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Contact Information</h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  If you have any questions about these Terms of Service, please contact us:
                </p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-600">
                    <strong>Email:</strong> legal@kiaaa.org<br />
                    <strong>Phone:</strong> +254 XXX XXX XXX<br />
                    <strong>Address:</strong> Nairobi, Kenya
                  </p>
                </div>
              </div>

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