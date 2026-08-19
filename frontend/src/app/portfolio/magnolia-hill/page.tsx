import Link from 'next/link'
import Image from 'next/image'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { projectGalleries } from '@/lib/site'
import { ArrowLeft } from 'lucide-react'

export const metadata = {
  title: 'Magnolia Hill | North Ninety Homes Portfolio',
  description: 'A modern custom home concept featuring open living, high-end finishes, and outdoor connection.',
}

export default function MagnoliaHill() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="bg-primary text-white py-20">
        <div className="container">
          <Link href="/portfolio" className="inline-flex items-center text-accent hover:text-white transition mb-4">
            <ArrowLeft size={20} className="mr-2" />
            Back to Portfolio
          </Link>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Magnolia Hill</h1>
          <p className="text-xl text-gray-300">Custom Home Build | 2024</p>
        </div>
      </section>

      {/* Featured project photo */}
      <section className="py-12">
        <div className="container">
          <div className="relative h-96 rounded-lg overflow-hidden mb-12">
            <Image
              src={projectGalleries.magnoliaHill[0].src}
              alt={projectGalleries.magnoliaHill[0].alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Project Overview */}
      <section className="py-16 md:py-24">
        <div className="container max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Project Overview</h2>

          <p className="text-lg text-gray-600 mb-6">
            Magnolia Hill preserves the original site&apos;s custom-home portfolio concept: a modern residence with timeless appeal, open living areas, strong natural light, and careful finish selections.
          </p>

          <p className="text-lg text-gray-600 mb-12">
            The project reflects how North Ninety Homes approaches a custom build, where layout, livability, materials, and indoor-outdoor connection all need to work together.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div>
              <p className="text-sm text-gray-600 mb-1">Bedrooms</p>
              <p className="text-3xl font-bold">4</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Bathrooms</p>
              <p className="text-3xl font-bold">3</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Square Feet</p>
              <p className="text-3xl font-bold">3,500</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Year</p>
              <p className="text-3xl font-bold">2024</p>
            </div>
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Key Features</h2>

          <div className="space-y-6">
            {[
              ['Modern Open Floor Plan', 'The main living areas flow from kitchen to dining to living room for comfortable everyday use.'],
              ['Luxury Kitchen', 'Custom cabinetry, premium surfaces, and a large island create a practical center for the home.'],
              ['Primary Suite', 'A private suite concept with a spa-like bathroom, walk-in closet, and outdoor connection.'],
              ['Energy Efficiency', 'Modern systems and thoughtful building practices support long-term comfort and performance.'],
              ['Outdoor Living', 'Patios, decks, and landscape planning extend the usable living area beyond the walls.'],
            ].map(([title, description]) => (
              <div key={title}>
                <h3 className="text-xl font-bold mb-2">{title}</h3>
                <p className="text-gray-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project photo gallery */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Project Gallery</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projectGalleries.magnoliaHill.map((image) => (
              <div key={image.src} className="relative h-64 rounded-lg overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  loading="eager"
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Planning a Custom Home?</h2>
          <p className="text-lg text-gray-300 mb-8">
            North Ninety Homes can help shape the plan, the finishes, the schedule, and the path from idea to final walkthrough.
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
