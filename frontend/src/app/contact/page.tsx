'use client'

import { FormEvent, useState } from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { brand, contact } from '@/lib/site'
import { Mail, MapPin, Phone } from 'lucide-react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="bg-primary text-white py-20">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Get In Touch</h1>
          <p className="text-xl text-gray-300">Tell us about your custom home, remodel, pool, backyard, outdoor kitchen, or construction project.</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Contact Information</h2>

              <div className="mb-8 flex gap-4">
                <Phone className="text-accent flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-xl font-bold mb-2">Call or Text</h3>
                  <a href={`tel:${contact.phoneHref}`} className="text-accent hover:underline text-lg">
                    {contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="mb-8 flex gap-4">
                <Mail className="text-accent flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-xl font-bold mb-2">Email</h3>
                  <a href={`mailto:${contact.email}`} className="text-accent hover:underline text-lg">
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="mb-8 flex gap-4">
                <MapPin className="text-accent flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-xl font-bold mb-2">Service Area</h3>
                  <p className="text-gray-600">
                    {contact.area}
                  </p>
                </div>
              </div>

              <div className="bg-secondary p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-3">{brand.name}</h3>
                <p className="text-gray-600">
                  Licensed general construction support for custom homes, renovations, pools, backyards, outdoor kitchens, firepits, remodels, and custom build work.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Send Us a Message</h2>

              {submitted && (
                <div className="mb-6 rounded-lg bg-secondary p-4 text-gray-700">
                  Thanks for reaching out. This demo form is static, so please call, text, or email Akamai Builds directly for the fastest response.
                </div>
              )}

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-accent"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-accent"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-accent"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold mb-2">
                    Project Type
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-accent"
                    required
                  >
                    <option value="">Select a project type</option>
                    <option value="custom-home">Custom Home Build</option>
                    <option value="whole-home-renovation">Whole Home Renovation</option>
                    <option value="kitchen-bath-remodel">Kitchen or Bathroom Remodel</option>
                    <option value="custom-pool">Custom Pool</option>
                    <option value="outdoor-kitchen-firepit">Outdoor Kitchen or Firepit</option>
                    <option value="complete-backyard">Complete Backyard</option>
                    <option value="project-management">Project Management</option>
                    <option value="general-construction">General Construction</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-accent"
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary w-full">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container max-w-2xl">
          <h2 className="section-title text-center mb-12">Frequently Asked Questions</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold mb-3">How do I schedule a consultation?</h3>
              <p className="text-gray-600">
                Call, text, email, or send the form above. We will talk through the project, the property, and whether the fit is right before moving into design.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">What areas do you serve?</h3>
              <p className="text-gray-600">
                Akamai Builds serves St. George, Washington County, and surrounding Southern Utah communities.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">Do you build more than pools?</h3>
              <p className="text-gray-600">
                Yes. Pools are a major focus, but Akamai also supports custom homes, renovations, kitchen and bathroom remodels, outdoor kitchens, firepits, full backyard environments, and custom construction scopes.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">Do you offer design help?</h3>
              <p className="text-gray-600">
                Yes. For custom backyard work, Akamai can help shape layouts, refine ideas, and think through the details before construction begins.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
