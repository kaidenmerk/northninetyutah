import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { images, outdoorProcess } from '@/lib/site'
import { ArrowRight, CheckCircle } from 'lucide-react'

export const metadata = {
  title: 'Outdoor Construction | Akamai Builds',
  description:
    'Custom pools, outdoor kitchens, firepits, and complete backyard construction by Akamai Builds in Southern Utah.',
}

const poolDetails = [
  'Custom pool and spa planning',
  '3D yard scans and design concepts',
  'Engineering, permitting, layout, and pre-construction coordination',
  'Shotcrete, equipment, plumbing, tile, coping, decking, plaster, and startup',
]

const kitchenDetails = [
  'Welded 1 inch square steel tube frames',
  'Cement backer board ready for stucco, stone, tile, brick, or solid surfaces',
  'Modules for grills, fridges, sinks, storage, counters, and bars',
  'Custom design and full build support for clients who want Akamai to handle the work',
]

export default function OutdoorConstruction() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="relative text-white py-20 md:py-32 overflow-hidden">
        <Image
          src={images.backyard}
          alt="Akamai Builds complete backyard and pool construction"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/65" />
        <div className="container relative">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase mb-4 text-gray-200">Outdoor Construction</p>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Pools, kitchens, firepits, and backyards built as one complete environment.
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl">
              Akamai Builds brings design, fabrication, concrete, masonry, finish work, and clear project coordination together for Southern Utah outdoor living.
            </p>
            <Link href="/contact" className="inline-flex items-center btn-primary">
              Start an Outdoor Project <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="section-title mb-6">Backyards Designed to Be Used</h2>
            <p className="text-lg text-gray-600">
              A great backyard is not a collection of disconnected features. The pool, shade, kitchen, fire, decking, circulation, and seating all need to work together. Akamai Builds plans outdoor spaces around how you cook, swim, host, relax, and move through the yard.
            </p>
          </div>
        </div>
      </section>

      {/* Pools */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm text-accent font-semibold mb-3">Custom Pools & Backyards</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">From Yard Scan to First Swim</h2>
              <p className="text-lg text-gray-600 mb-6">
                Custom pools are a major focus for Akamai Builds. We start with a sit-down meeting, study the yard, and shape a design that fits the property instead of forcing a stock layout into it.
              </p>
              <ul className="space-y-3">
                {poolDetails.map((detail) => (
                  <li key={detail} className="flex items-start">
                    <CheckCircle className="text-accent mr-3 mt-1 flex-shrink-0" size={18} />
                    <span className="text-gray-600">{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image
                src={images.poolDetail}
                alt="Akamai Builds custom pool project"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Kitchens */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-lg overflow-hidden md:order-1">
              <Image
                src={images.kitchen}
                alt="Akamai Builds outdoor kitchen module construction"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="md:order-2">
              <p className="text-sm text-accent font-semibold mb-3">Outdoor Kitchens & Firepits</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Stronger Frames, Faster Yard Recovery</h2>
              <p className="text-lg text-gray-600 mb-6">
                Akamai developed a steel-framed modular approach after seeing conventional outdoor kitchen and firepit framing fall short. Frames are fabricated off site, delivered, and connected so your yard spends less time torn apart.
              </p>
              <ul className="space-y-3">
                {kitchenDetails.map((detail) => (
                  <li key={detail} className="flex items-start">
                    <CheckCircle className="text-accent mr-3 mt-1 flex-shrink-0" size={18} />
                    <span className="text-gray-600">{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Firepits */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm text-accent font-semibold mb-3">Fire Features</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">A Gathering Point That Fits the Plan</h2>
              <p className="text-lg text-gray-600 mb-6">
                Firepits can be built in standard sizes or considered as custom pieces when the layout calls for something more specific. The goal is simple: a durable, good-looking feature that belongs in the yard instead of feeling dropped into it.
              </p>
              <Link href="/contact" className="inline-block btn-primary">
                Ask About Firepits
              </Link>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image
                src={images.firepit}
                alt="Akamai Builds outdoor firepit and kitchen construction"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container">
          <h2 className="section-title text-center mb-6">Outdoor Build Process</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto text-lg">
            Every project varies, but the rhythm stays clear: fit, design, preparation, construction, and handoff.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {outdoorProcess.map((item) => (
              <div key={item.step} className="bg-white p-8 rounded-lg shadow">
                <div className="w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center mb-4 text-xl font-bold">{item.step}</div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Build Outside?</h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Tell us about the pool, kitchen, firepit, or full backyard you have in mind. We will help you sort the right next step.
          </p>
          <Link href="/contact" className="inline-block bg-white text-primary px-8 py-3 rounded font-semibold hover:bg-gray-100 transition">
            Contact Akamai Builds
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
