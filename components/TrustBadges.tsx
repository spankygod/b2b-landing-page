'use client'

export default function TrustBadges() {
  return (
    <section className="py-8 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-center items-center gap-4 lg:gap-8">
          <span className="text-sm font-medium text-gray-600 w-full text-center mb-2 sm:w-auto sm:mb-0">
            TRUSTED BY:
          </span>
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="w-20 h-10 sm:w-24 sm:h-12 bg-gray-300 rounded flex items-center justify-center text-xs text-gray-600"
            >
              Logo {i}
            </div>
          ))}
          <div className="px-3 py-1 sm:px-4 sm:py-2 bg-green-100 text-green-800 rounded text-xs sm:text-sm font-medium">
            ISO 9001 CERTIFIED
          </div>
        </div>
      </div>
    </section>
  )
}