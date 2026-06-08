import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { brand, images } from '@/lib/site'

export const metadata = {
  title: 'About Akamai Builds',
  description: 'Learn about Akamai Builds, a Southern Utah construction company focused on custom homes, remodels, outdoor construction, craft, and communication.',
}

export default function About() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="bg-primary text-white py-20">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About {brand.name}</h1>
          <p className="text-xl text-gray-300">Custom homes, remodels, outdoor living, and licensed construction support.</p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="section-title mb-6">Rooted in Homes, Expanded Outdoors</h2>
              <p className="text-lg text-gray-600 mb-6">
                Akamai Builds carries forward the original focus on modern custom homes, whole-home renovations, kitchen and bathroom remodels, and investment-ready projects. The site is now expanded with Akamai&apos;s outdoor construction work rather than replacing the home-building foundation.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                The Akamai side adds deep experience in pools, backyard environments, outdoor kitchens, firepits, 3D design, fabrication, tile, masonry, concrete, and the practical details that make construction feel finished instead of merely complete.
              </p>
              <p className="text-lg text-gray-600">
                The name Akamai comes from Hawaii, where the company was born. It means smart, clever, or skillful, and that standard shows up in how the team plans, communicates, and builds.
              </p>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image
                src={images.backyard}
                alt="Akamai Builds backyard construction project"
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
                Homes, remodels, pools, and outdoor spaces all need to work together. We plan around the full property, not isolated scopes.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow">
              <h3 className="text-xl font-bold mb-4">Clear Communication</h3>
              <p className="text-gray-600">
                Construction should not feel mysterious. We set expectations, keep the project moving, and follow through.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow">
              <h3 className="text-xl font-bold mb-4">Smarter Building</h3>
              <p className="text-gray-600">
                From custom homes to 3D backyard planning and modular steel kitchen frames, we look for better ways to design and build.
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
            Bring us the yard, the idea, or the problem. We will help you understand what is possible.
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
