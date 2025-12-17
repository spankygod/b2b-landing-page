'use client'

import { Button } from '@/components/ui/button'
import { useState } from 'react'

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="w-full">
      {/* Top Bar */}
      <div className="bg-gray-900 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-sm">
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
            <span>Call: +1-800-555-0199</span>
            <span>Email: sales@tradeco.com</span>
          </div>
          <Button variant="ghost" size="sm" className="text-white hover:text-gray-300">
            Client Portal Login
          </Button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-bold">LOGO</div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <a href="#" className="text-gray-700 hover:text-gray-900">Products</a>
            <a href="#" className="text-gray-700 hover:text-gray-900">Industries</a>
            <a href="#" className="text-gray-700 hover:text-gray-900">Services</a>
            <a href="#" className="text-gray-700 hover:text-gray-900">About Us</a>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm">Q</Button>
            <Button size="sm" className="hidden sm:inline">REQUEST QUOTE</Button>
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              ☰
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col gap-4">
              <a href="#" className="text-gray-700 hover:text-gray-900">Products</a>
              <a href="#" className="text-gray-700 hover:text-gray-900">Industries</a>
              <a href="#" className="text-gray-700 hover:text-gray-900">Services</a>
              <a href="#" className="text-gray-700 hover:text-gray-900">About Us</a>
              <Button size="sm" className="w-full">REQUEST QUOTE</Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}