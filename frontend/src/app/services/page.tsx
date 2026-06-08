import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { serviceCards } from '@/lib/site'
import { CheckCircle } from 'lucide-react'

export const metadata = {
  title: 'Services | Akamai Builds',
  description: 'Explore Akamai Builds services for custom pools, outdoor kitchens, firepits, complete backyards, and general construction in Southern Utah.',
}

export default function Services() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="bg-primary text-white py-20">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Services</h1>
          <p className="text-xl text-gray-300">Custom homes, remodels, outdoor construction, and project management for Southern Utah homes.</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="space-y-16">
            {serviceCards.map((service, index) => (
              <div key={service.title} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                  <p className="text-sm text-accent font-semibold mb-3">Akamai Builds</p>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">{service.title}</h2>
                  <p className="text-lg text-gray-600 mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.details.map((detail) => (
                      <li key={detail} className="flex items-start">
                        <CheckCircle className="text-accent mr-3 mt-1 flex-shrink-0" size={18} />
                        <span className="text-gray-600">{detail}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={service.href} className="inline-block btn-primary">
                    {service.href === '/outdoor-construction' ? 'Explore Outdoor Construction' : 'Learn More'}
                  </Link>
                </div>
                <div className={`relative h-80 rounded-lg overflow-hidden ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container">
          <h2 className="section-title text-center mb-6">How We Approach the Work</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto text-lg">
            The best construction projects are clear before they are loud. Whether the work is inside, outside, or ground-up, we plan, communicate, and build with that in mind.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {['Consult', 'Design', 'Prepare', 'Build'].map((step, index) => (
              <div key={step} className="text-center">
                <div className="w-20 h-20 bg-accent text-white rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-bold">{index + 1}</div>
                <h3 className="text-xl font-bold mb-3">{step}</h3>
                <p className="text-gray-600">
                  {[
                    'Understand the property, project goals, and fit.',
                    'Shape the plan, layout, materials, and scope.',
                    'Align permitting, scheduling, and site expectations.',
                    'Execute the work with clear updates and final review.',
                  ][index]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Let&apos;s Discuss Your Project</h2>
          <p className="text-lg text-gray-600 mb-8">
            Tell us what you want to build and where you are in the process.
          </p>
          <Link href="/contact" className="inline-block btn-primary">
            Schedule a Consultation
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
