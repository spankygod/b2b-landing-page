'use client'

import { Card } from '@/components/ui/card'

export default function Capabilities() {
  const metrics = [
    { icon: '📊', label: '50k Tons Shipped/Yr' },
    { icon: '🏢', label: '20+ Warehouses' },
    { icon: '🤝', label: '500+ Suppliers' }
  ]

  return (
    <section className="py-12 sm:py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8 lg:mb-12">GLOBAL LOGISTICS & CAPABILITY</h2>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Map Section */}
          <div className="lg:col-span-2">
            <Card className="p-6 sm:p-8 h-full">
              <div className="aspect-video bg-gray-200 rounded flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <span className="text-6xl mb-4 block">🗺️</span>
                  <span className="text-sm">[ MAP VISUALIZATION OF ROUTES ]</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Metrics Section */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold mb-4">KEY METRICS</h3>
            {metrics.map((metric, index) => (
              <Card key={index} className="p-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{metric.icon}</span>
                  <span className="font-medium text-sm sm:text-base">{metric.label}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}