import React, { useState } from 'react'
import { Instagram, Heart, Mail, Phone, MapPin } from 'lucide-react'
import PolicyModal from './PolicyModal'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()
  const [openModal, setOpenModal] = useState<string | null>(null)

  const footerLinks = {
    company: [
      { name: 'About Us', href: '#' },
      { name: 'Our Story', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Press', href: '#' }
    ],
    support: [
      { name: 'Help Center', href: '#' },
      { name: 'FAQ', href: '#' },
      { name: 'Contact Us', href: '#' },
      { name: 'Community', href: '#' }
    ],
    legal: [
      { name: 'Terms of Service', key: 'terms' },
      { name: 'Privacy Policy', key: 'privacy' },
      { name: 'Cookie Policy', key: 'cookie' },
      { name: 'Refund Policy', key: 'refund' }
    ]
  }

  const socialLinks = [
    { name: 'Instagram', icon: Instagram, href: '#', color: 'hover:text-pink-500' },
    { name: 'TikTok', icon: Heart, href: '#', color: 'hover:text-black' }
  ]

  return (
    <footer className="bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <h3 className="text-3xl font-bold mb-4">
              BOARDBASE<span className="text-stone-400">®</span>
            </h3>
            <p className="text-stone-300 mb-6 leading-relaxed">
              Empowering dreamers to visualize, plan, and achieve their goals through beautiful, 
              customizable vision boards and templates.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center text-stone-300 hover:text-white transition-colors">
                <Mail className="w-4 h-4 mr-3" />
                <span>hello@boardbase.com</span>
              </div>
              <div className="flex items-center text-stone-300 hover:text-white transition-colors">
                <Phone className="w-4 h-4 mr-3" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center text-stone-300 hover:text-white transition-colors">
                <MapPin className="w-4 h-4 mr-3" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-stone-300">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-stone-400 hover:text-white transition-colors duration-200 font-medium"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-stone-300">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-stone-400 hover:text-white transition-colors duration-200 font-medium"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-stone-300">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => setOpenModal(link.key)}
                    className="text-stone-400 hover:text-white transition-colors duration-200 font-medium text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-stone-800 rounded-2xl p-8 mb-12 border border-stone-700">
          <div className="text-center">
            <h4 className="text-2xl font-bold mb-2 text-white">Stay Inspired</h4>
            <p className="text-stone-300 mb-6">
              Get weekly inspiration, tips, and new template releases delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-stone-700 border border-stone-600 rounded-lg text-white placeholder-stone-400 focus:outline-none focus:border-stone-500 focus:ring-2 focus:ring-stone-500/50"
              />
              <button className="px-6 py-3 bg-stone-600 text-white rounded-lg font-medium hover:bg-stone-500 transition-all duration-200">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-stone-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Copyright */}
            <div className="text-stone-400 mb-4 md:mb-0 font-medium">
              © {currentYear} BOARDBASE®. All rights reserved. Made with{' '}
              <Heart className="inline w-4 h-4 text-stone-500 fill-current" /> for dreamers.
            </div>

            {/* Social Links */}
            <div className="flex space-x-6">
              {socialLinks.map((social) => {
                const IconComponent = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className="text-stone-400 hover:text-white transition-all duration-200 p-2 rounded-lg hover:bg-stone-800"
                    aria-label={social.name}
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Policy Modals */}
      <PolicyModal
        isOpen={openModal === 'terms'}
        onClose={() => setOpenModal(null)}
        title="Terms of Service"
        content={
          <div className="space-y-6 text-stone-700">
            <p className="text-sm text-stone-500">Last Updated: {new Date().toLocaleDateString()}</p>
            
            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">1. Acceptance of Terms</h3>
              <p className="mb-3">
                By accessing and using BOARDBASE® ("Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
              <p className="mb-3">
                These Terms of Service constitute a legally binding agreement between you and BOARDBASE®. Your use of our Service indicates your acceptance of these terms in their entirety.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">2. Use License</h3>
              <p className="mb-3">
                Permission is granted to temporarily access the materials on BOARDBASE® for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc pl-6 mb-3 space-y-2">
                <li>Modify or copy the materials for commercial purposes</li>
                <li>Use the materials for any commercial purpose, or for any public display (commercial or non-commercial)</li>
                <li>Attempt to decompile or reverse engineer any software contained on BOARDBASE®</li>
                <li>Remove any copyright or other proprietary notations from the materials</li>
                <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
              </ul>
              <p className="mb-3">
                This license shall automatically terminate if you violate any of these restrictions and may be terminated by BOARDBASE® at any time.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">3. User Accounts and Responsibilities</h3>
              <p className="mb-3">
                You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to:
              </p>
              <ul className="list-disc pl-6 mb-3 space-y-2">
                <li>Provide accurate, current, and complete information during registration</li>
                <li>Maintain and promptly update your account information</li>
                <li>Maintain the security of your password and identification</li>
                <li>Accept all responsibility for any and all activities that occur under your account</li>
                <li>Notify us immediately of any unauthorized use of your account</li>
              </ul>
              <p className="mb-3">
                BOARDBASE® reserves the right to suspend or terminate accounts that violate these terms or engage in fraudulent, abusive, or illegal activity.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">4. Intellectual Property Rights</h3>
              <p className="mb-3">
                All content, features, and functionality of the Service, including but not limited to text, graphics, logos, icons, images, audio clips, digital downloads, and software, are the exclusive property of BOARDBASE® and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.
              </p>
              <p className="mb-3">
                You may not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, or transmit any of the material on our Service without prior written consent from BOARDBASE®.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">5. Prohibited Uses</h3>
              <p className="mb-3">You may use our Service only for lawful purposes and in accordance with these Terms. You agree not to use the Service:</p>
              <ul className="list-disc pl-6 mb-3 space-y-2">
                <li>In any way that violates any applicable federal, state, local, or international law or regulation</li>
                <li>To transmit, or procure the sending of, any advertising or promotional material without our prior written consent</li>
                <li>To impersonate or attempt to impersonate BOARDBASE®, a BOARDBASE® employee, another user, or any other person or entity</li>
                <li>In any way that infringes upon the rights of others, or in any way is illegal, threatening, fraudulent, or harmful</li>
                <li>To engage in any other conduct that restricts or inhibits anyone's use or enjoyment of the Service</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">6. Payment Terms</h3>
              <p className="mb-3">
                All purchases are subject to our Refund Policy. By making a purchase, you agree to pay all charges associated with your order, including applicable taxes and shipping fees.
              </p>
              <p className="mb-3">
                Prices are subject to change without notice. We reserve the right to modify or discontinue products or services at any time without prior notice.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">7. Disclaimer of Warranties</h3>
              <p className="mb-3">
                THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING, BUT NOT LIMITED TO, IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
              </p>
              <p className="mb-3">
                BOARDBASE® does not warrant that the Service will be uninterrupted, secure, or error-free, or that defects will be corrected.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">8. Limitation of Liability</h3>
              <p className="mb-3">
                TO THE FULLEST EXTENT PERMITTED BY LAW, BOARDBASE® SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">9. Changes to Terms</h3>
              <p className="mb-3">
                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days notice prior to any new terms taking effect.
              </p>
              <p className="mb-3">
                Your continued use of the Service after any such changes constitutes your acceptance of the new Terms.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">10. Contact Information</h3>
              <p className="mb-3">
                If you have any questions about these Terms of Service, please contact us at:
              </p>
              <p className="mb-3">
                Email: legal@boardbase.com<br />
                Address: San Francisco, CA
              </p>
            </section>
          </div>
        }
      />

      <PolicyModal
        isOpen={openModal === 'privacy'}
        onClose={() => setOpenModal(null)}
        title="Privacy Policy"
        content={
          <div className="space-y-6 text-stone-700">
            <p className="text-sm text-stone-500">Last Updated: {new Date().toLocaleDateString()}</p>
            
            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">1. Introduction</h3>
              <p className="mb-3">
                BOARDBASE® ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our Service.
              </p>
              <p className="mb-3">
                By using our Service, you consent to the data practices described in this policy. If you do not agree with the practices described in this policy, you should not use our Service.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">2. Information We Collect</h3>
              <p className="mb-3 font-semibold">Personal Information:</p>
              <ul className="list-disc pl-6 mb-3 space-y-2">
                <li>Name, email address, and contact information</li>
                <li>Billing and shipping addresses</li>
                <li>Payment information (processed securely through third-party payment processors)</li>
                <li>Account credentials and preferences</li>
              </ul>
              <p className="mb-3 font-semibold">Automatically Collected Information:</p>
              <ul className="list-disc pl-6 mb-3 space-y-2">
                <li>Device information (IP address, browser type, operating system)</li>
                <li>Usage data (pages visited, time spent, click patterns)</li>
                <li>Cookies and similar tracking technologies (see Cookie Policy)</li>
                <li>Location data (if permitted by your device settings)</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">3. How We Use Your Information</h3>
              <p className="mb-3">We use the information we collect to:</p>
              <ul className="list-disc pl-6 mb-3 space-y-2">
                <li>Process and fulfill your orders and transactions</li>
                <li>Provide, maintain, and improve our Service</li>
                <li>Send you administrative information, including updates to our terms and policies</li>
                <li>Respond to your inquiries and provide customer support</li>
                <li>Send you marketing communications (with your consent, where required)</li>
                <li>Detect, prevent, and address technical issues and fraudulent activity</li>
                <li>Comply with legal obligations and enforce our agreements</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">4. Information Sharing and Disclosure</h3>
              <p className="mb-3">We do not sell your personal information. We may share your information only in the following circumstances:</p>
              <ul className="list-disc pl-6 mb-3 space-y-2">
                <li><strong>Service Providers:</strong> With third-party vendors who perform services on our behalf (payment processing, shipping, analytics)</li>
                <li><strong>Legal Requirements:</strong> When required by law, court order, or government regulation</li>
                <li><strong>Business Transfers:</strong> In connection with any merger, sale, or acquisition of assets</li>
                <li><strong>Protection of Rights:</strong> To protect the rights, property, or safety of BOARDBASE®, our users, or others</li>
                <li><strong>With Your Consent:</strong> For any other purpose disclosed to you with your prior consent</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">5. Data Security</h3>
              <p className="mb-3">
                We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
              </p>
              <p className="mb-3">
                However, no method of transmission over the Internet or electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your information, we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">6. Your Rights and Choices</h3>
              <p className="mb-3">You have the right to:</p>
              <ul className="list-disc pl-6 mb-3 space-y-2">
                <li>Access and receive a copy of your personal information</li>
                <li>Correct inaccurate or incomplete information</li>
                <li>Request deletion of your personal information (subject to legal requirements)</li>
                <li>Object to or restrict processing of your information</li>
                <li>Data portability (receive your data in a structured format)</li>
                <li>Opt-out of marketing communications (unsubscribe links in emails)</li>
                <li>Manage cookie preferences (see Cookie Policy)</li>
              </ul>
              <p className="mb-3">
                To exercise these rights, contact us at privacy@boardbase.com. We will respond to your request within 30 days.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">7. Data Retention</h3>
              <p className="mb-3">
                We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law.
              </p>
              <p className="mb-3">
                When we no longer need your information, we will securely delete or anonymize it in accordance with our data retention policies.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">8. Children's Privacy</h3>
              <p className="mb-3">
                Our Service is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child under 13, please contact us immediately.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">9. International Data Transfers</h3>
              <p className="mb-3">
                Your information may be transferred to and processed in countries other than your country of residence. These countries may have data protection laws that differ from those in your country.
              </p>
              <p className="mb-3">
                By using our Service, you consent to the transfer of your information to these countries.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">10. Changes to This Privacy Policy</h3>
              <p className="mb-3">
                We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">11. Contact Us</h3>
              <p className="mb-3">
                If you have questions or concerns about this Privacy Policy or our data practices, please contact us at:
              </p>
              <p className="mb-3">
                Email: privacy@boardbase.com<br />
                Address: San Francisco, CA
              </p>
            </section>
          </div>
        }
      />

      <PolicyModal
        isOpen={openModal === 'cookie'}
        onClose={() => setOpenModal(null)}
        title="Cookie Policy"
        content={
          <div className="space-y-6 text-stone-700">
            <p className="text-sm text-stone-500">Last Updated: {new Date().toLocaleDateString()}</p>
            
            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">1. What Are Cookies</h3>
              <p className="mb-3">
                Cookies are small text files that are placed on your device when you visit a website. They are widely used to make websites work more efficiently and provide information to website owners.
              </p>
              <p className="mb-3">
                BOARDBASE® uses cookies and similar tracking technologies to enhance your experience, analyze usage patterns, and improve our Service.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">2. Types of Cookies We Use</h3>
              
              <div className="mb-4">
                <h4 className="font-bold text-stone-900 mb-2">Essential Cookies</h4>
                <p className="mb-2">
                  These cookies are strictly necessary for the Service to function. They enable core functionality such as security, network management, and accessibility. You cannot opt-out of these cookies.
                </p>
                <p className="text-sm text-stone-600">
                  <strong>Examples:</strong> Authentication cookies, session cookies, security cookies
                </p>
              </div>

              <div className="mb-4">
                <h4 className="font-bold text-stone-900 mb-2">Performance and Analytics Cookies</h4>
                <p className="mb-2">
                  These cookies help us understand how visitors interact with our Service by collecting and reporting information anonymously. This helps us improve the way our Service works.
                </p>
                <p className="text-sm text-stone-600">
                  <strong>Examples:</strong> Google Analytics, page view tracking, user behavior analysis
                </p>
              </div>

              <div className="mb-4">
                <h4 className="font-bold text-stone-900 mb-2">Functionality Cookies</h4>
                <p className="mb-2">
                  These cookies allow the Service to remember choices you make (such as language preferences) and provide enhanced, personalized features.
                </p>
                <p className="text-sm text-stone-600">
                  <strong>Examples:</strong> Language preferences, region selection, user interface customization
                </p>
              </div>

              <div className="mb-4">
                <h4 className="font-bold text-stone-900 mb-2">Targeting and Advertising Cookies</h4>
                <p className="mb-2">
                  These cookies are used to deliver advertisements that are relevant to you and your interests. They also help measure the effectiveness of advertising campaigns.
                </p>
                <p className="text-sm text-stone-600">
                  <strong>Examples:</strong> Ad targeting, remarketing, conversion tracking
                </p>
              </div>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">3. Third-Party Cookies</h3>
              <p className="mb-3">
                In addition to our own cookies, we may also use various third-party cookies to report usage statistics, deliver advertisements, and provide enhanced functionality.
              </p>
              <p className="mb-3">
                These third parties may include:
              </p>
              <ul className="list-disc pl-6 mb-3 space-y-2">
                <li>Analytics providers (Google Analytics, etc.)</li>
                <li>Advertising networks</li>
                <li>Social media platforms</li>
                <li>Payment processors</li>
              </ul>
              <p className="mb-3">
                These third parties may use cookies to collect information about your online activities across different websites. We do not control these third-party cookies.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">4. Cookie Duration</h3>
              <p className="mb-3">
                <strong>Session Cookies:</strong> These are temporary cookies that expire when you close your browser. They are essential for the Service to function during your visit.
              </p>
              <p className="mb-3">
                <strong>Persistent Cookies:</strong> These remain on your device for a set period or until you delete them. They help us recognize you when you return to our Service.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">5. Managing Cookies</h3>
              <p className="mb-3">
                You have the right to accept or reject cookies. Most web browsers automatically accept cookies, but you can usually modify your browser settings to decline cookies if you prefer.
              </p>
              <p className="mb-3">
                <strong>Browser Settings:</strong> You can control cookies through your browser settings. However, disabling certain cookies may impact the functionality of our Service.
              </p>
              <p className="mb-3">
                <strong>Opt-Out Tools:</strong> You can opt-out of certain third-party cookies through industry opt-out pages such as:
              </p>
              <ul className="list-disc pl-6 mb-3 space-y-2">
                <li>Network Advertising Initiative (NAI) opt-out page</li>
                <li>Digital Advertising Alliance (DAA) opt-out page</li>
                <li>Your Online Choices (EU) opt-out page</li>
              </ul>
              <p className="mb-3">
                <strong>Important:</strong> If you disable cookies, some features of our Service may not function properly, and you may not be able to access certain areas of the Service.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">6. Do Not Track Signals</h3>
              <p className="mb-3">
                Some browsers incorporate a "Do Not Track" (DNT) feature that signals to websites you visit that you do not want to have your online activity tracked. Currently, there is no standard for how DNT signals should be interpreted.
              </p>
              <p className="mb-3">
                BOARDBASE® does not currently respond to DNT browser signals or mechanisms.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">7. Updates to This Cookie Policy</h3>
              <p className="mb-3">
                We may update this Cookie Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons.
              </p>
              <p className="mb-3">
                We will notify you of any material changes by posting the updated policy on this page with a new "Last Updated" date.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">8. Contact Us</h3>
              <p className="mb-3">
                If you have questions about our use of cookies or this Cookie Policy, please contact us at:
              </p>
              <p className="mb-3">
                Email: privacy@boardbase.com<br />
                Address: San Francisco, CA
              </p>
            </section>
          </div>
        }
      />

      <PolicyModal
        isOpen={openModal === 'refund'}
        onClose={() => setOpenModal(null)}
        title="Refund Policy"
        content={
          <div className="space-y-6 text-stone-700">
            <p className="text-sm text-stone-500">Last Updated: {new Date().toLocaleDateString()}</p>
            
            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">1. Refund Eligibility</h3>
              <p className="mb-3">
                BOARDBASE® offers refunds for digital products and services under specific circumstances outlined in this policy. All refund requests are subject to review and approval at our sole discretion.
              </p>
              <p className="mb-3">
                <strong>Eligible for Refund:</strong>
              </p>
              <ul className="list-disc pl-6 mb-3 space-y-2">
                <li>Digital products that are defective or not as described</li>
                <li>Duplicate charges due to technical errors</li>
                <li>Services not delivered within the promised timeframe (where applicable)</li>
                <li>Unauthorized transactions on your account</li>
              </ul>
              <p className="mb-3">
                <strong>Not Eligible for Refund:</strong>
              </p>
              <ul className="list-disc pl-6 mb-3 space-y-2">
                <li>Change of mind or dissatisfaction with product quality (unless defective)</li>
                <li>Downloaded or accessed digital products (unless defective)</li>
                <li>Custom or personalized products that have been processed</li>
                <li>Products purchased more than 30 days ago</li>
                <li>Products obtained through promotional offers or free trials</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">2. Refund Request Process</h3>
              <p className="mb-3">
                To request a refund, you must:
              </p>
              <ol className="list-decimal pl-6 mb-3 space-y-2">
                <li>Contact our customer support at refunds@boardbase.com within 30 days of purchase</li>
                <li>Provide your order number, purchase date, and reason for refund request</li>
                <li>Include any relevant documentation (screenshots, error messages, etc.)</li>
                <li>Allow 5-7 business days for review and processing</li>
              </ol>
              <p className="mb-3">
                We reserve the right to request additional information to verify your claim before processing a refund.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">3. Refund Processing Time</h3>
              <p className="mb-3">
                Once your refund is approved:
              </p>
              <ul className="list-disc pl-6 mb-3 space-y-2">
                <li>Refunds will be processed within 5-10 business days</li>
                <li>Refunds will be issued to the original payment method used for purchase</li>
                <li>Processing time may vary depending on your financial institution</li>
                <li>You will receive email confirmation once the refund is processed</li>
              </ul>
              <p className="mb-3">
                <strong>Note:</strong> We are not responsible for delays caused by third-party payment processors or financial institutions.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">4. Digital Products - Special Conditions</h3>
              <p className="mb-3">
                Due to the nature of digital products:
              </p>
              <ul className="list-disc pl-6 mb-3 space-y-2">
                <li>Once a digital product is downloaded or accessed, refunds are generally not available unless the product is defective</li>
                <li>We may revoke access to refunded digital products</li>
                <li>Refunds for subscription services will be prorated based on unused time</li>
                <li>Annual subscriptions may be subject to different refund terms as specified at time of purchase</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">5. Physical Products</h3>
              <p className="mb-3">
                For physical products (if applicable):
              </p>
              <ul className="list-disc pl-6 mb-3 space-y-2">
                <li>Items must be returned in original, unused condition with all packaging</li>
                <li>Return shipping costs are the responsibility of the customer unless the product is defective</li>
                <li>Refunds will be issued only after we receive and inspect the returned item</li>
                <li>Custom or personalized items cannot be returned unless defective</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">6. Chargebacks and Disputes</h3>
              <p className="mb-3">
                If you initiate a chargeback or dispute with your payment provider without first contacting us, we reserve the right to:
              </p>
              <ul className="list-disc pl-6 mb-3 space-y-2">
                <li>Challenge the chargeback with supporting documentation</li>
                <li>Suspend or terminate your account</li>
                <li>Refuse future service</li>
                <li>Pursue collection of any fees associated with the chargeback</li>
              </ul>
              <p className="mb-3">
                We strongly encourage you to contact us first to resolve any issues before initiating a chargeback.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">7. Subscription Cancellations</h3>
              <p className="mb-3">
                For subscription-based services:
              </p>
              <ul className="list-disc pl-6 mb-3 space-y-2">
                <li>You may cancel your subscription at any time through your account settings</li>
                <li>Cancellation takes effect at the end of the current billing period</li>
                <li>No refunds are provided for the current billing period unless required by law</li>
                <li>You will retain access until the end of your paid period</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">8. Non-Refundable Fees</h3>
              <p className="mb-3">
                The following fees are non-refundable:
              </p>
              <ul className="list-disc pl-6 mb-3 space-y-2">
                <li>Processing fees charged by payment processors</li>
                <li>Shipping and handling fees (unless product is defective or not delivered)</li>
                <li>Customization or personalization fees</li>
                <li>Rush processing fees</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">9. Right to Refuse Refunds</h3>
              <p className="mb-3">
                BOARDBASE® reserves the right to refuse refund requests that:
              </p>
              <ul className="list-disc pl-6 mb-3 space-y-2">
                <li>Violate the terms of this Refund Policy</li>
                <li>Are submitted fraudulently or in bad faith</li>
                <li>Exceed the 30-day refund window</li>
                <li>Involve products that have been significantly used or modified</li>
                <li>Are requested for products obtained through unauthorized means</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">10. Changes to This Policy</h3>
              <p className="mb-3">
                We reserve the right to modify this Refund Policy at any time. Changes will be effective immediately upon posting to our website.
              </p>
              <p className="mb-3">
                Your continued use of our Service after changes are posted constitutes acceptance of the modified policy.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-stone-900 mb-3">11. Contact Information</h3>
              <p className="mb-3">
                For refund requests or questions about this policy, please contact us at:
              </p>
              <p className="mb-3">
                Email: refunds@boardbase.com<br />
                Phone: +1 (555) 123-4567<br />
                Address: San Francisco, CA
              </p>
              <p className="mb-3">
                <strong>Response Time:</strong> We aim to respond to all refund requests within 48 hours during business days.
              </p>
            </section>
          </div>
        }
      />
    </footer>
  )
}

export default Footer