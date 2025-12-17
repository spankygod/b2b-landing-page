'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function Inquiry() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    product: '',
    quantity: ''
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
  }

  return (
    <section className="py-12 sm:py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 lg:mb-12">START YOUR INQUIRY</h2>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {/* Request Quote Form */}
          <Card className="p-6 sm:p-8">
            <h3 className="text-xl font-bold mb-6">REQUEST A QUOTE</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleInputChange}
              />
              <Input
                name="email"
                type="email"
                placeholder="Company Email"
                value={formData.email}
                onChange={handleInputChange}
              />
              <Input
                name="product"
                placeholder="Product/CAS Number"
                value={formData.product}
                onChange={handleInputChange}
              />
              <Input
                name="quantity"
                placeholder="Quantity"
                value={formData.quantity}
                onChange={handleInputChange}
              />
              <Button type="submit" className="w-full">SUBMIT INQUIRY</Button>
            </form>
          </Card>

          {/* Contact Sales */}
          <Card className="p-6 sm:p-8">
            <h3 className="text-xl font-bold mb-6">CONTACT SALES</h3>
            <p className="text-gray-600 mb-6">
              Need a custom contract?
            </p>
            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3">
                <span className="text-xl">📞</span>
                <span className="text-lg">+1-800-555-0199</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xl">✉️</span>
                <span className="text-lg">sales@tradeco.com</span>
              </div>
            </div>
            <div className="p-4 bg-green-50 text-green-800 rounded text-sm">
              "Response within 24 hours guaranteed"
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}