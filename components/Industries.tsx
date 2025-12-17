'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function Industries() {
  const [selectedIndustry, setSelectedIndustry] = useState('CONSTRUCTION')

  const industries = ['OIL & GAS', 'AUTOMOTIVE', 'CONSTRUCTION', 'PHARMA', 'AEROSPACE']

  const industryContent = {
    'OIL & GAS': {
      title: 'Solutions for Oil & Gas Industry',
      description: 'Specialized equipment and materials for extraction, refining, and distribution operations.'
    },
    'AUTOMOTIVE': {
      title: 'Automotive Manufacturing Solutions',
      description: 'Raw materials, components, and machinery for vehicle production and assembly.'
    },
    'CONSTRUCTION': {
      title: 'Solutions for Heavy Construction',
      description: 'High-grade steel, cement additives, and machinery parts delivered to site.'
    },
    'PHARMA': {
      title: 'Pharmaceutical Industry Solutions',
      description: 'Medical-grade materials and equipment for pharmaceutical manufacturing.'
    },
    'AEROSPACE': {
      title: 'Aerospace Industry Solutions',
      description: 'Specialized alloys, composites, and precision components for aerospace applications.'
    }
  }

  return (
    <section className="py-12 sm:py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8">INDUSTRIES SERVED</h2>

        {/* Industry Pills */}
        <div className="flex flex-wrap gap-3 mb-8 lg:mb-12">
          {industries.map((industry) => (
            <Button
              key={industry}
              variant={selectedIndustry === industry ? "default" : "outline"}
              className={`rounded-full ${selectedIndustry === industry ? 'bg-blue-600' : ''}`}
              onClick={() => setSelectedIndustry(industry)}
            >
              {industry}
            </Button>
          ))}
        </div>

        {/* Content Card */}
        <Card className="p-6 sm:p-8">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-center">
            <div className="aspect-square bg-gray-200 rounded flex items-center justify-center text-gray-400 order-2 lg:order-1">
              <span className="text-6xl">🏗️</span>
            </div>
            <div className="order-1 lg:order-2">
              <h3 className="text-xl sm:text-2xl font-bold mb-4">
                {industryContent[selectedIndustry].title}
              </h3>
              <p className="text-gray-600 mb-6">
                {industryContent[selectedIndustry].description}
              </p>
              <Button>READ CASE STUDY</Button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}