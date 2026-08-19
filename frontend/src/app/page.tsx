import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { brand, northNinetyImages, process, portfolioCategories, serviceCards } from '@/lib/site'
import { ArrowRight, BarChart3, Clipboard, Hammer, Home as HomeIcon } from 'lucide-react'

const serviceIcons = [HomeIcon, Hammer, Clipboard, BarChart3]

export default function HomePage() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="relative text-white py-14 md:py-16 overflow-hidden">
        <Image
          src={northNinetyImages.magnoliaExterior}
          alt="A North Ninety Homes custom home exterior"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/65" />
        <div className="container relative">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase mb-4 text-gray-200">Utah County Custom Home Builder</p>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              {brand.name} builds custom homes made to live in, not just to look at.
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8">
              Careful planning. Clear communication. Details that hold up.
            </p>
            <p className="text-lg text-gray-200 mb-8 max-w-2xl">
              Custom home builds, whole-home renovations, and kitchen and bathroom remodels across Utah County and the Wasatch Front.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="inline-flex items-center justify-center btn-primary">
                Start Your Project <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link href="/portfolio" className="inline-flex items-center justify-center bg-white text-primary px-8 py-3 rounded font-semibold hover:bg-gray-100 transition">
                View Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container">
          <h2 className="section-title text-center mb-6">What We Build</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto text-lg">
            Custom homes, whole-home renovations, and remodels led by a hands-on builder.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {serviceCards.map((service, index) => {
              const Icon = serviceIcons[index]

              return (
                <div key={service.title} className="bg-white p-8 rounded-lg shadow hover:shadow-lg transition">
                  <Icon className="text-accent mb-4" size={32} />
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              )
            })}
          </div>

          <div className="text-center">
            <Link href="/services" className="inline-block btn-primary">
              View Services
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title mb-6">One Builder, Start to Finish</h2>
              <p className="text-gray-600 mb-6 text-lg">
                North Ninety Homes focuses on design-forward custom homes, whole-home renovations, and remodels that respect the house they start from.
              </p>
              <p className="text-gray-600 mb-8 text-lg">
                Every project runs through careful planning, clean execution, and a builder who stays reachable from the first meeting to the final walkthrough.
              </p>
              <Link href="/about" className="inline-block btn-primary">
                About North Ninety
              </Link>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image
                src={northNinetyImages.magnoliaKitchen}
                alt="A North Ninety Homes kitchen"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container">
          <h2 className="section-title text-center mb-12">Featured Work</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {portfolioCategories.map((project) => (
              <div key={project.title} className="group">
                <div className="relative h-64 rounded-lg overflow-hidden mb-4">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    loading="eager"
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <p className="text-sm text-accent font-semibold mb-2">{project.category}</p>
                <h3 className="text-2xl font-bold group-hover:text-accent transition">{project.title}</h3>
                <p className="text-gray-600 mt-3">{project.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/portfolio" className="inline-block btn-primary">
              Explore Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="section-title text-center mb-6">From First Meeting to Final Walkthrough</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto text-lg">
            Our process keeps design, permitting, construction, and communication moving together.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {process.map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-accent text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">{item.step}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/contact" className="inline-block btn-primary">
              Schedule a Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Let&apos;s Build Something Worth Living In</h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Whether you are planning a custom home, a full renovation, or a kitchen and bath remodel, North Ninety Homes can help shape it and build it right.
          </p>
          <Link href="/contact" className="inline-block bg-white text-primary px-8 py-3 rounded font-semibold hover:bg-gray-100 transition">
            Get in Touch
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
