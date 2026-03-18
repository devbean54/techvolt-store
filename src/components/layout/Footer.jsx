import { Link } from 'react-router-dom'
import { Zap, Twitter, Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <Zap size={18} className="text-white" />
              </div>
              <span className="font-display font-bold text-xl text-white">TechVolt</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Premium electronics for those who demand the best. Curated, tested, delivered.
            </p>
            <div className="flex gap-3 mt-5">
              {[Twitter, Github, Linkedin, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: 'Shop', links: [['All Products', '/products'], ['Laptops', '/products?category=laptops'], ['Smartphones', '/products?category=smartphones'], ['Audio', '/products?category=audio'], ['Gaming', '/products?category=gaming']] },
            { title: 'Support', links: [['FAQ', '#'], ['Shipping Info', '#'], ['Returns', '#'], ['Warranty', '#'], ['Contact Us', '#']] },
            { title: 'Company', links: [['About', '#'], ['Careers', '#'], ['Press', '#'], ['Privacy Policy', '#'], ['Terms', '#']] },
          ].map(({ title, links }) => (
            <div key={title}>
              <h4 className="font-display font-semibold text-white mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map(([label, to]) => (
                  <li key={label}>
                    <Link to={to} className="text-sm text-gray-400 hover:text-white transition-colors">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">© {new Date().getFullYear()} TechVolt. All rights reserved.</p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Secure payments by</span>
            <span className="font-display font-semibold text-gray-300">Stripe</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
