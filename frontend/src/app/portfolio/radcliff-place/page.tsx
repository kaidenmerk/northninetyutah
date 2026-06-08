import Link from 'next/link'
import Image from 'next/image'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { projectGalleries } from '@/lib/site'
import { ArrowLeft } from 'lucide-react'

export const metadata = {
  title: 'Radcliff Place | Akamai Builds Portfolio',
  description: 'A strategic remodel concept creating a connected, modern living space.',
}

export default function RadcliffPlace() {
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
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Radcliff Place</h1>
          <p className="text-xl text-gray-300">Strategic Remodel | Coming Soon</p>
        </div>
      </section>

      {/* Featured project photo */}
      <section className="py-12">
        <div className="container">
          <div className="relative h-96 rounded-lg overflow-hidden">
            <Image
              src={projectGalleries.radcliffPlace[0].src}
              alt={projectGalleries.radcliffPlace[0].alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Coming Soon Message */}
      <section className="py-24 md:py-32">
        <div className="container text-center max-w-2xl mx-auto">
          <div className="bg-secondary p-12 rounded-lg">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Coming Soon</h2>
            <p className="text-lg text-gray-600 mb-8">
              This remodel concept preserves the original site&apos;s renovation portfolio direction while keeping the public brand under Akamai Builds. Check back for the transformation as the project becomes a connected, modern living space.
            </p>
            <Link href="/portfolio" className="inline-block btn-primary">
              View Other Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Project photo gallery */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Project Gallery</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projectGalleries.radcliffPlace.map((image) => (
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
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start a Remodel?</h2>
          <p className="text-lg text-gray-300 mb-8">
            Akamai Builds can help with full renovations, targeted remodels, and construction planning that ties the whole home together.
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
