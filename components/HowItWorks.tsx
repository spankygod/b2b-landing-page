'use client'

export default function HowItWorks() {
  const steps = [
    {
      title: 'Sourcing',
      description: 'Global Vendor',
      icon: '🔍'
    },
    {
      title: 'Verification',
      description: 'QA Lab Testing',
      icon: '✓'
    },
    {
      title: 'Logistics',
      description: 'Freight Mgmt',
      icon: '🚢'
    },
    {
      title: 'Delivery',
      description: 'JIT Supply',
      icon: '🏭'
    }
  ]

  return (
    <section className="py-12 sm:py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 lg:mb-12">HOW WE WORK</h2>

        {/* Desktop Layout */}
        <div className="hidden lg:grid grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center relative">
              {index < steps.length - 1 && (
                <div className="absolute top-8 left-full w-full h-0.5 bg-gray-300 -z-10" />
              )}
              <div className="text-4xl mb-4">{step.icon}</div>
              <div className="text-lg font-semibold mb-2">
                ({index + 1}) {step.title}
              </div>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden space-y-6">
          {steps.map((step, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="text-3xl">{step.icon}</div>
                <div className="text-xs text-gray-500 mt-1">({index + 1})</div>
              </div>
              <div className="flex-grow">
                <div className="text-lg font-semibold mb-1">{step.title}</div>
                <p className="text-gray-600">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="flex-shrink-0 w-8 flex justify-center">
                  <div className="w-0.5 h-8 bg-gray-300"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}