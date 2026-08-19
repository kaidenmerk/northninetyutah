import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { brand, contact } from '@/lib/site'

export const metadata = {
  title: 'Privacy Policy | North Ninety Homes',
  description: 'Privacy policy for North Ninety Homes.',
}

export default function Privacy() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="bg-primary text-white py-20">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Privacy Policy</h1>
          <p className="text-xl text-gray-300">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="py-16 md:py-24">
        <div className="container max-w-3xl">
          <div className="prose prose-lg text-gray-600 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">1. Introduction</h2>
              <p>
                {brand.name} (&quot;we,&quot; &quot;us,&quot; &quot;our,&quot; or &quot;Company&quot;) operates this website. This Privacy Policy explains our online information practices and the choices you can make about the way your information is collected and used.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">2. Information We Collect</h2>
              <p>
                We collect information you voluntarily provide through our website, including:
              </p>
              <ul className="list-disc list-inside mt-3 space-y-2">
                <li>Contact information such as name, email, phone number, and address</li>
                <li>Information about your project or inquiry</li>
                <li>Any other information you choose to provide</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">3. How We Use Your Information</h2>
              <p>
                We use the information we collect for the following purposes:
              </p>
              <ul className="list-disc list-inside mt-3 space-y-2">
                <li>To respond to your inquiries and provide customer service</li>
                <li>To process and fulfill requests</li>
                <li>To send you marketing communications with your consent</li>
                <li>To improve our website and services</li>
                <li>To comply with legal obligations</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">4. Information Security</h2>
              <p>
                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is completely secure.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">5. Third-Party Sharing</h2>
              <p>
                We do not sell, trade, or rent your personal information to third parties. We may share information with trusted partners who assist us in operating our website and conducting our business, provided they agree to keep your information confidential.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">6. Cookies and Tracking</h2>
              <p>
                Our website may use cookies and similar tracking technologies to enhance your user experience. You can set your browser to refuse cookies or to alert you when cookies are being sent.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">7. Your Rights</h2>
              <p>
                You have the right to:
              </p>
              <ul className="list-disc list-inside mt-3 space-y-2">
                <li>Access your personal information</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your information</li>
                <li>Opt out of marketing communications</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">8. Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy or our privacy practices, please contact us at:
              </p>
              <p className="mt-3">
                Email: <a href={`mailto:${contact.email}`} className="text-accent hover:underline">{contact.email}</a><br />
                Phone: <a href={`tel:${contact.phoneHref}`} className="text-accent hover:underline">{contact.phoneDisplay}</a>
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">9. Changes to This Policy</h2>
              <p>
                We reserve the right to update this Privacy Policy at any time. Changes will be effective immediately upon posting. Your continued use of our website constitutes your acceptance of any changes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Questions?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Contact us if you have any concerns about privacy or project communication.
          </p>
          <Link href="/contact" className="inline-block btn-primary">
            Get in Touch
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
