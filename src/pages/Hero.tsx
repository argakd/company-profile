import { Link } from 'react-router'

const featured = [
  {
    name: 'Winston Churchill Collection',
    subtitle: 'The Original Series',
    body: 'Inspired by Sir Winston Churchill\'s aristocratic taste and love of the finest cigars. A medium to full-bodied blend of Dominican Republic, Nicaragua, and Mexico tobaccos with an Ecuadorian wrapper.',
    to: '/services',
  },
  {
    name: 'Millennium Blend',
    subtitle: 'White Band Collection',
    body: 'Crafted to mark the turn of the millennium, this distinguished blend of aged Dominican tobaccos delivers a refined, complex smoke that has stood the test of time.',
    to: '/services',
  },
  {
    name: 'Grand Cru',
    subtitle: 'White Band Collection',
    body: 'The cornerstone of the Davidoff White Band range. Smooth, creamy, and perfectly balanced — the Grand Cru defines the archetype of elegant Dominican craftsmanship.',
    to: '/services',
  },
]

const testimonials = [
  {
    quote: 'The Winston Churchill Robusto is my benchmark for every medium cigar I smoke. Nothing comes close to its consistency and depth.',
    name: 'James H.',
    role: 'Aficionado since 2009, London',
  },
  {
    quote: 'Davidoff\'s attention to construction is unmatched. Every cigar draws and burns perfectly. The Millennium Blend is extraordinary.',
    name: 'Marco F.',
    role: 'Collector, Geneva',
  },
  {
    quote: 'The Grand Cru No. 2 is the cigar I reach for when I want something refined and unhurried. A true classic from a world-class house.',
    name: 'Hiroshi T.',
    role: 'Appointed Merchant, Tokyo',
  },
]

function Home() {
  return (
    <div>
      <section
        className="relative min-h-screen flex flex-col items-center justify-center text-center px-6"
        style={{
          backgroundImage: 'url(/hero-bg.avif)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, #C9A96E 50%, transparent)' }}
        />

        <div className="max-w-3xl mx-auto">
          <p
            className="text-xs tracking-[0.5em] uppercase mb-10"
            style={{ color: 'white' }}
          >
            Since 1875 · Basel, Switzerland
          </p>

          <h1
            className="font-playfair text-7xl md:text-9xl font-bold tracking-[0.2em] uppercase mb-6"
            style={{ color: '#FFFFFF', letterSpacing: '0.25em' }}
          >
            Davidoff
          </h1>

          <div className="flex items-center gap-5 justify-center mb-8">
            <div className="h-px w-16" style={{ backgroundColor: 'rgba(201,169,110,0.4)' }} />
            <p
              className="font-playfair italic text-lg md:text-xl"
              style={{ color: '#C9A96E' }}
            >
              Time Beautifully Filled
            </p>
            <div className="h-px w-16" style={{ backgroundColor: 'rgba(201,169,110,0.4)' }} />
          </div>

          <p className="text-base leading-relaxed mb-12 max-w-xl mx-auto" style={{ color: 'white' }}>
            The world's leading manufacturer of premium handmade cigars.
            From the tobacco fields of the Dominican Republic to 65 flagship stores worldwide.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/services"
              className="px-9 py-3.5 text-xs tracking-[0.25em] uppercase font-semibold transition-all duration-300 hover:bg-[#D4B578]"
              style={{ backgroundColor: '#C9A96E', color: '#0C0C0C' }}
            >
              Explore Collections
            </Link>
            <Link
              to="/about"
              className="px-9 py-3.5 text-xs tracking-[0.25em] uppercase font-semibold transition-all duration-300 hover:border-white hover:text-white"
              style={{ border: '1px solid rgba(201,169,110,0.4)', color: 'white' }}
            >
              Our Story
            </Link>
          </div>
        </div>

        {/* Bottom gold rule */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, #C9A96E 50%, transparent)' }}
        />
      </section>

      {/* ── Products & Services (Brief) ── */}
      <section
        className="px-6 py-20"
        style={{ backgroundColor: '#0A0A0A', borderBottom: '1px solid rgba(201,169,110,0.1)' }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-6 mb-10">
            {[
              {
                title: 'Premium Cigars',
                body: 'Handmade puros crafted from the finest Dominican, Nicaraguan, and Honduran tobaccos.',
              },
              {
                title: 'Accessories & Humidors',
                body: 'Cutters, lighters, ashtrays, and humidors designed to complement every collection.',
              },
              {
                title: 'Retail Experience',
                body: '65 flagship stores worldwide offering tastings, expert guidance, and a true Davidoff atmosphere.',
              },
            ].map((s) => (
              <div
                key={s.title}
                className="p-7"
                style={{ backgroundColor: '#141414', border: '1px solid rgba(255,255,255,0.05)' }}
              >
                <h3
                  className="font-playfair text-lg font-semibold mb-2"
                  style={{ color: '#C9A96E' }}
                >
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#666666' }}>
                  {s.body}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link
              to="/services"
              className="inline-block px-8 py-3 text-xs tracking-[0.25em] uppercase font-semibold transition-all hover:bg-[#D4B578]"
              style={{ backgroundColor: '#C9A96E', color: '#0C0C0C' }}
            >
              View All Products &amp; Services
            </Link>
          </div>
        </div>
      </section>

      {/* ── Company Overview ── */}
      <section className="px-6 py-28" style={{ backgroundColor: '#0C0C0C' }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div>
            <p className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: '#C9A96E' }}>
              Our Philosophy
            </p>
            <h2
              className="font-playfair text-4xl md:text-5xl font-bold mb-6 leading-tight"
              style={{ color: '#FFFFFF' }}
            >
              From Crop to Shop
            </h2>
            <p className="text-sm leading-relaxed mb-5" style={{ color: '#666666' }}>
              Oettinger Davidoff AG traces its roots to 1875 and remains family-owned to this day.
              Our business is anchored in a strong "crop-to-shop" philosophy — vertical integration
              from the tobacco fields in the Dominican Republic, Honduras, and Nicaragua to our
              worldwide network of 65 Davidoff of Geneva flagship stores.
            </p>
            <p className="text-sm leading-relaxed mb-8" style={{ color: '#555555' }}>
              With nearly 4,000 employees across more than 130 countries and CHF 541.7 million
              in sales in 2024, we remain committed to outstanding quality, Swiss craftsmanship,
              and an unwavering passion for the art of the premium handmade cigar.
            </p>
            <Link
              to="/about"
              className="text-xs tracking-[0.2em] uppercase font-medium transition-colors"
              style={{ color: '#C9A96E' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#E5C98A')}
              onMouseLeave={e => (e.currentTarget.style.color = '#C9A96E')}
            >
              Read Our History →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {[
              { value: '1875', label: 'Year Founded' },
              { value: '65', label: 'Flagship Stores' },
              { value: '130+', label: 'Countries' },
              { value: '4,000', label: 'Employees' },
            ].map(({ value, label }) => (
              <div
                key={label}
                className="p-7 text-center"
                style={{ backgroundColor: '#141414', border: '1px solid rgba(255,255,255,0.05)' }}
              >
                <p
                  className="font-playfair text-3xl font-bold mb-2"
                  style={{ color: '#C9A96E' }}
                >
                  {value}
                </p>
                <p className="text-xs tracking-widest uppercase" style={{ color: '#444444' }}>
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Collections ── */}
      <section
        className="px-6 py-28"
        style={{ backgroundColor: '#0A0A0A', borderTop: '1px solid rgba(201,169,110,0.1)' }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: '#C9A96E' }}>
              Our Cigars
            </p>
            <h2
              className="font-playfair text-4xl md:text-5xl font-bold"
              style={{ color: '#FFFFFF' }}
            >
              Featured Collections
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featured.map((c) => (
              <Link
                key={c.name}
                to={c.to}
                className="group block p-9 transition-all duration-300"
                style={{ backgroundColor: '#141414', border: '1px solid rgba(255,255,255,0.05)' }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(201,169,110,0.35)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'
                }}
              >
                <p className="text-xs tracking-[0.25em] uppercase mb-2" style={{ color: '#C9A96E' }}>
                  {c.subtitle}
                </p>
                <h3
                  className="font-playfair text-xl font-semibold mb-4 leading-snug group-hover:text-[#C9A96E] transition-colors"
                  style={{ color: '#FFFFFF' }}
                >
                  {c.name}
                </h3>
                <p className="text-sm leading-relaxed mb-7" style={{ color: '#555555' }}>
                  {c.body}
                </p>
                <span className="text-xs tracking-[0.2em] uppercase" style={{ color: '#333333' }}>
                  Discover →
                </span>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/services"
              className="inline-block px-8 py-3 text-xs tracking-[0.25em] uppercase font-medium transition-all"
              style={{ border: '1px solid rgba(201,169,110,0.3)', color: '#888888' }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#C9A96E'
                e.currentTarget.style.color = '#C9A96E'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(201,169,110,0.3)'
                e.currentTarget.style.color = '#888888'
              }}
            >
              View All Collections
            </Link>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section
        className="px-6 py-28"
        style={{ backgroundColor: '#0C0C0C', borderTop: '1px solid rgba(201,169,110,0.1)' }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: '#C9A96E' }}>
              Aficionados
            </p>
            <h2
              className="font-playfair text-4xl md:text-5xl font-bold"
              style={{ color: '#FFFFFF' }}
            >
              Voices of Appreciation
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="p-9 flex flex-col gap-8"
                style={{ backgroundColor: '#141414', border: '1px solid rgba(255,255,255,0.05)' }}
              >
                <p
                  className="font-playfair italic text-lg leading-relaxed flex-1"
                  style={{ color: '#777777' }}
                >
                  "{t.quote}"
                </p>
                <div style={{ borderTop: '1px solid rgba(201,169,110,0.15)', paddingTop: '1.5rem' }}>
                  <p className="text-sm font-medium" style={{ color: '#C9A96E' }}>{t.name}</p>
                  <p className="text-xs mt-0.5" style={{ color: '#444444' }}>{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        className="px-6 py-24 text-center"
        style={{ backgroundColor: '#0A0A0A', borderTop: '1px solid rgba(201,169,110,0.1)' }}
      >
        <div className="max-w-2xl mx-auto">
          <p className="text-xs tracking-[0.4em] uppercase mb-5" style={{ color: '#C9A96E' }}>
            The Journal
          </p>
          <h2
            className="font-playfair text-4xl md:text-5xl font-bold mb-6"
            style={{ color: '#FFFFFF' }}
          >
            Stories from the World of Davidoff
          </h2>
          <p className="text-sm leading-relaxed mb-10" style={{ color: '#555555' }}>
            Insights, tastings, and stories from our global community of aficionados,
            master blenders, and appointed merchants.
          </p>
          <Link
            to="/blog"
            className="inline-block px-9 py-3.5 text-xs tracking-[0.25em] uppercase font-semibold transition-all hover:bg-[#D4B578]"
            style={{ backgroundColor: '#C9A96E', color: '#0C0C0C' }}
          >
            Read the Journal
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
