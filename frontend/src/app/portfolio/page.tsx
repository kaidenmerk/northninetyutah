import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { portfolioCategories } from '@/lib/site'

export const metadata = {
  title: 'Portfolio | Akamai Builds',
  description: 'Explore Akamai Builds work across custom homes, renovations, pools, backyards, outdoor kitchens, firepits, and custom construction.',
}

export default function Portfolio() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="bg-primary text-white py-20">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Portfolio</h1>
          <p className="text-xl text-gray-300">Custom homes, renovations, pools, backyards, outdoor kitchens, firepits, and custom build work.</p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {portfolioCategories.map((project) => (
              <div key={project.title} className="group">
                <div className="relative h-72 rounded-lg overflow-hidden mb-4">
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
                <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition">{project.title}</h3>
                <p className="text-gray-600">{project.description}</p>
                {'year' in project && project.year && (
                  <p className="text-sm text-gray-500 mt-3">{project.year}</p>
                )}
                {'href' in project && project.href && (
                  <Link href={project.href} className="inline-block mt-5 font-semibold text-accent hover:underline">
                    View Project
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Built Across the Details</h2>
          <p className="text-lg text-gray-600 mb-8">
            Akamai Builds is comfortable working across custom homes, remodels, outdoor construction, design, fabrication, concrete, masonry, carpentry, tile, and finish details. That range is what lets projects feel cohesive instead of pieced together.
          </p>
          <Link href="/contact" className="inline-block btn-primary">
            Talk Through a Project
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
