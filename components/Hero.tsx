'use client'

import { Button } from '@/components/ui/button'

export default function Hero() {
  return (
    <section className="relative h-[400px] sm:h-[500px] lg:h-[600px] bg-gray-200 flex items-center">
      {/* Hero Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/hero.png)' }}
      />

      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40 z-10"></div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 w-full">
        <div className="max-w-2xl">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            GLOBAL INDUSTRIAL<br />SUPPLY CHAIN PARTNER
          </h1>
          <p className="text-lg sm:text-xl text-white mb-8">
            Bulk sourcing & logistics for raw<br className="sm:hidden" /> materials and heavy machinery.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto">
              REQUEST A QUOTE
            </Button>
            <Button variant="outline" size="lg" className="text-white border-white hover:bg-white hover:text-black w-full sm:w-auto">
              DOWNLOAD CATALOG
            </Button>
          </div>
        </div>
      </div>

      </section>
  )
}