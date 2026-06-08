'use client'

import Link from 'next/link'
import { brand, contact } from '@/lib/site'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-white py-12">
      <div className="container">
        <div className="text-center mb-8 max-w-2xl mx-auto">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4">{brand.name}</h3>
            <p className="text-gray-300 text-sm">
              {brand.mission}
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center text-sm text-gray-300">
              <a href={`tel:${contact.phoneHref}`} className="hover:text-accent">{contact.phoneDisplay}</a>
              <a href={`mailto:${contact.email}`} className="hover:text-accent">{contact.email}</a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
          <p>&copy; {currentYear} {brand.name}. All rights reserved | <Link href="/privacy" className="hover:text-accent">Privacy Policy</Link></p>
        </div>
      </div>
    </footer>
  )
}
