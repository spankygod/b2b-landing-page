'use client'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo Column */}
          <div>
            <div className="text-2xl font-bold mb-4">[Logo]</div>
          </div>

          {/* Products Column */}
          <div>
            <h4 className="font-semibold mb-4">Products</h4>
            <ul className="space-y-2 text-gray-400">
              <li>- Item 1</li>
              <li>- Item 2</li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li>- About</li>
              <li>- News</li>
            </ul>
          </div>

          {/* Support & Connect Column */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400 mb-4">
              <li>- Track Order</li>
              <li>- Portal</li>
            </ul>

            <h4 className="font-semibold mb-2">Connect</h4>
            <ul className="space-y-2 text-gray-400">
              <li>- LinkedIn</li>
              <li>- WhatsApp</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          (c) 2024 TradeCo B2B. | Privacy Policy | Terms of Trade
        </div>
      </div>
    </footer>
  )
}