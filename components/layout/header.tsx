'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/prayers', label: 'Prayers' },
    { href: '/meditation', label: 'Meditation' },
    { href: '/mantras', label: 'Mantras' },
    { href: '/calendar', label: 'Calendar' },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-saffron-100 bg-white/95 backdrop-blur">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl">🙏</span>
            <span className="text-xl font-bold bg-gradient-to-r from-saffron-600 to-red-800 bg-clip-text text-transparent">
              Satsang
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-saffron-600',
                  pathname === item.href
                    ? 'text-saffron-600 border-b-2 border-saffron-600 pb-1'
                    : 'text-foreground/80'
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-saffron-100">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'block py-2 px-4 text-base font-medium transition-colors hover:bg-saffron-50',
                  pathname === item.href
                    ? 'text-saffron-600 bg-saffron-50'
                    : 'text-foreground/80'
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
