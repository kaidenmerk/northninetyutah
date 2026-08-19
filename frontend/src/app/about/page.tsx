import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { brand, northNinetyImages } from '@/lib/site'

export const metadata = {
  title: 'About North Ninety Homes',
  description: 'North Ninety Homes is a custom home builder serving Utah County and the Wasatch Front, focused on craftsmanship, communication, and follow-through.',
}

export default function About() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="bg-primary text-white py-20">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About {brand.name}</h1>
          <p className="text-xl text-gray-300">Custom homes, renovations, and remodels for Utah County and the Wasatch Front.</p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="section-title mb-6">Built on Planning and Follow-Through</h2>
              <p className="text-lg text-gray-600 mb-6">
                North Ninety Homes builds modern custom homes, whole-home renovations, and kitchen and bathroom remodels across Utah County and the Wasatch Front.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                The company is owned by Miller McMillen, who stays involved in the work rather than handing it off. That means one point of contact who knows the schedule, the budget, and the details of your project.
              </p>
              <p className="text-lg text-gray-600">
                Most construction problems are communication problems. We set expectations early, keep the project moving, and finish what we start.
              </p>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image
                src={northNinetyImages.magnoliaLiving}
                alt="A North Ninety Homes open living area"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="bg-secondary p-8 md:p-12 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-lg text-gray-600">
              {brand.mission}
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container">
          <h2 className="section-title text-center mb-12">What We Care About</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow">
              <h3 className="text-xl font-bold mb-4">Whole-Project Thinking</h3>
              <p className="text-gray-600">
                Layout, materials, systems, and finishes all have to work together. We plan around the whole home, not isolated scopes.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow">
              <h3 className="text-xl font-bold mb-4">Clear Communication</h3>
              <p className="text-gray-600">
                Construction should not feel mysterious. We set expectations, keep the project moving, and follow through.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow">
              <h3 className="text-xl font-bold mb-4">Details That Last</h3>
              <p className="text-gray-600">
                The difference between a finished home and a merely complete one is in the details. We build for the years after handoff.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Talk Through a Build?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Bring us the lot, the idea, or the problem. We will help you understand what is possible.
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
