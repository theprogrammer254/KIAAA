import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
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

        <Footer />
      </main>
    </>
  )
}