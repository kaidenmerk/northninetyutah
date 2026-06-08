'use client'

import Link from 'next/link'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { brand, navigation } from '@/lib/site'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(href)
  }

  return (
    <header className="sticky top-0 z-50" style={{ backgroundColor: '#09080A' }}>
      <div className="container flex justify-between items-center py-6 gap-8">
        <Link href="/" className="flex flex-col leading-none flex-shrink-0">
          <span className="text-white text-2xl font-bold">{brand.name}</span>
          <span className="text-gray-400 text-xs uppercase mt-1">Construction</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex gap-6 text-white flex-1 justify-center text-sm xl:text-base">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`hover:text-accent transition whitespace-nowrap ${isActive(item.href) ? 'underline underline-offset-4' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Contact Us Button - Desktop */}
        <Link href="/contact" className="hidden lg:flex items-center px-6 py-2 rounded-md bg-gray-300 text-gray-800 hover:bg-gray-400 transition font-medium flex-shrink-0">
          Contact Us
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-white flex-shrink-0"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav className="lg:hidden bg-secondary py-4 px-4 space-y-4 text-primary">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block hover:text-accent transition ${isActive(item.href) ? 'underline underline-offset-4' : ''}`}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className={`block hover:text-accent transition ${isActive('/contact') ? 'underline underline-offset-4' : ''}`} onClick={() => setIsOpen(false)}>Contact</Link>
        </nav>
      )}
    </header>
  )
}
