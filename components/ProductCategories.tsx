'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function ProductCategories() {
  const categories = [
    { name: 'Raw Materials', id: 1 },
    { name: 'Industrial Chem', id: 2 },
    { name: 'Heavy Machinery', id: 3 },
    { name: 'MRO', id: 4 }
  ]

  return (
    <section className="py-12 sm:py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 lg:mb-12 gap-4">
          <h2 className="text-2xl sm:text-3xl font-bold">PRODUCT CATEGORIES</h2>
          <Button variant="link" className="text-blue-600 p-0 h-auto">
            View All Products &gt;
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {categories.map((category) => (
            <Card key={category.id} className="p-4 sm:p-6 hover:shadow-lg transition-shadow">
              <div className="aspect-square bg-gray-200 rounded mb-4 flex items-center justify-center text-gray-400">
                <span className="text-4xl">📦</span>
              </div>
              <h3 className="text-base sm:text-lg font-semibold mb-2">{category.name}</h3>
              <Button variant="link" className="p-0 h-auto text-blue-600 text-sm">
                &gt; View Catalog
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}