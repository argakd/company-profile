import { Link } from 'react-router'

function Footer() {
  return (
    <footer style={{ backgroundColor: '#080808', borderTop: '1px solid rgba(201,169,110,0.15)' }}>
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-12 mb-14">

          {/* Brand */}
          <div className="md:col-span-2">
            <p
              className="font-playfair text-3xl font-bold tracking-[0.3em] uppercase mb-4"
              style={{ color: '#C9A96E' }}
            >
              Davidoff
            </p>
            <p className="font-playfair italic text-base mb-5" style={{ color: '#555555' }}>
              Time Beautifully Filled
            </p>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: '#444444' }}>
              Since 1875, Davidoff has been the world's leading manufacturer of
              premium handmade cigars, anchored in Swiss excellence and a
              crop-to-shop philosophy.
            </p>
          </div>

          {/* Navigate */}
          <div>
            <p className="text-xs tracking-[0.25em] uppercase font-medium mb-6" style={{ color: '#C9A96E' }}>
              Explore
            </p>
            <nav className="flex flex-col gap-3">
              {[
                { label: 'About Us', to: '/about' },
                { label: 'Collections', to: '/services' },
                { label: 'Our Teams', to: '/teams' },
                { label: 'Journal', to: '/blog' },
              ].map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="text-sm transition-colors hover:text-white"
                  style={{ color: '#555555' }}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs tracking-[0.25em] uppercase font-medium mb-6" style={{ color: '#C9A96E' }}>
              Contact
            </p>
            <div className="space-y-2 text-sm" style={{ color: '#444444' }}>
              <p>Nauenstrasse 73</p>
              <p>4002 Basel, Switzerland</p>
              <p className="mt-4">
                <a
                  href="https://www.davidoff.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#C9A96E]"
                >
                  davidoff.com
                </a>
              </p>
            </div>
          </div>
        </div>

        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(201,169,110,0.1)' }}
        >
          <p className="text-xs" style={{ color: '#333333' }}>
            © {new Date().getFullYear()} Oettinger Davidoff AG. All rights reserved.
          </p>
          <p className="font-playfair italic text-xs" style={{ color: '#333333' }}>
            Est. Basel, 1875
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
