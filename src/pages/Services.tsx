import { useState } from 'react'
import { FiX } from 'react-icons/fi'

interface Collection {
  id: number
  name: string
  band: string
  origin: string
  strength: 'Mild' | 'Medium' | 'Medium-Full' | 'Full'
  wrapper: string
  description: string
  notes: string[]
  priceRange: string
  endorsement: string
  endorser: string
}

const collections: Collection[] = [
  {
    id: 1,
    name: 'Winston Churchill Collection',
    band: 'Black Band',
    origin: 'Dominican Republic, Nicaragua, Mexico',
    strength: 'Medium-Full',
    wrapper: 'Ecuador',
    description:
      'Inspired by Sir Winston Churchill\'s aristocratic passion for the finest cigars, this collection is a medium to full-bodied tribute to one of history\'s great statesmen. A multi-origin blend from Dominican Republic, Nicaragua, and Mexico tobaccos, wrapped in an oily Ecuadorian leaf, delivers harmonised notes of leather, dark coffee, and roasted wood.',
    notes: ['Leather', 'Dark Coffee', 'Roasted Wood', 'Pepper', 'Oakwood'],
    priceRange: 'USD $30 – $55 per cigar',
    endorsement: 'The Winston Churchill Robusto is the benchmark for consistency and complexity. I smoke it every week and it never disappoints.',
    endorser: 'James H., Aficionado — London',
  },
  {
    id: 2,
    name: 'Millennium Blend',
    band: 'White Band',
    origin: 'Dominican Republic',
    strength: 'Medium',
    wrapper: 'Ecuador Connecticut',
    description:
      'Crafted to mark the turn of the millennium, the Millennium Blend is a distinguished Dominican puro that showcases the finest aged Piloto Cubano and San Vicente ligero tobaccos. Smooth, refined, and beautifully complex with a long, satisfying finish — the Millennium Blend represents the height of Davidoff\'s White Band range.',
    notes: ['Cedar', 'Cream', 'Toasted Almond', 'Honey', 'Light Spice'],
    priceRange: 'USD $45 – $75 per cigar',
    endorsement: 'Nothing in the White Band range surpasses the Millennium for sheer elegance. It is cigars at their most refined.',
    endorser: 'Marco F., Collector — Geneva',
  },
  {
    id: 3,
    name: 'Grand Cru',
    band: 'White Band',
    origin: 'Dominican Republic',
    strength: 'Mild',
    wrapper: 'Ecuador Connecticut',
    description:
      'The cornerstone of the Davidoff White Band range and perhaps the most recognisable expression of the house. The Grand Cru is a light to medium-bodied smoke of impeccable construction — creamy, elegant, and perfectly balanced. It defines the archetype of Dominican craftsmanship and remains the ideal introduction to the world of premium cigars.',
    notes: ['Cream', 'Cedar', 'White Pepper', 'Honey', 'Subtle Spice'],
    priceRange: 'USD $25 – $38 per cigar',
    endorsement: 'The Grand Cru is the cigar I return to every time I want something reliable, beautiful, and unhurried.',
    endorser: 'Hiroshi T., Appointed Merchant — Tokyo',
  },
  {
    id: 4,
    name: 'Nicaragua',
    band: 'Black Band',
    origin: 'Nicaragua',
    strength: 'Full',
    wrapper: 'Nicaragua Habano',
    description:
      'A bold departure from Davidoff\'s Dominican roots, the Nicaragua collection explores the rich, volcanic soils of Nicaragua\'s Jalapa and Estelí regions. Full-bodied and complex, it delivers deep earthy notes, dark fruit, and pronounced spice — a collection that demonstrates Davidoff\'s mastery across the tobacco world\'s finest terroirs.',
    notes: ['Dark Earth', 'Black Pepper', 'Espresso', 'Dark Fruit', 'Leather'],
    priceRange: 'USD $20 – $32 per cigar',
    endorsement: 'The Davidoff Nicaragua Toro is among the finest full-bodied cigars I have ever smoked. Powerful yet incredibly refined.',
    endorser: 'Carlos R., Retailer — Miami',
  },
  {
    id: 5,
    name: 'Aniversario',
    band: 'White Band',
    origin: 'Dominican Republic',
    strength: 'Medium',
    wrapper: 'Ecuador Connecticut',
    description:
      'The Aniversario was created to celebrate an anniversary and has endured as one of Davidoff\'s most cherished expressions. Made from a proprietary blend of aged Dominican tobaccos selected for their complexity and balance, each Aniversario is a slow, contemplative smoke that rewards patience with evolving layers of flavour throughout.',
    notes: ['Toasted Nuts', 'Caramel', 'Dried Fruit', 'Cocoa', 'Gentle Spice'],
    priceRange: 'USD $50 – $100 per cigar',
    endorsement: 'The Aniversario No. 2 is a ritual. I smoke one every year on my birthday without fail. Simply magnificent.',
    endorser: 'Antoine D., Connoisseur — Paris',
  },
  {
    id: 6,
    name: 'Escurio',
    band: 'Black Band',
    origin: 'Brazil, Dominican Republic, Nicaragua',
    strength: 'Full',
    wrapper: 'Brazil Arapiraca Maduro',
    description:
      'Escurio — from the Spanish for "dark" — announces itself with a striking Brazilian Maduro wrapper that imparts deep sweetness and complexity. A multi-origin blend with tobaccos from Brazil, the Dominican Republic, and Nicaragua, Escurio delivers a bold, full-bodied experience with pronounced notes of dark chocolate, espresso, and warm spice.',
    notes: ['Dark Chocolate', 'Espresso', 'Cinnamon', 'Cedar', 'Sweet Earth'],
    priceRange: 'USD $28 – $45 per cigar',
    endorsement: 'Escurio is unlike anything else in the Davidoff portfolio. The Maduro wrapper is exquisite. An underrated masterpiece.',
    endorser: 'Sergio M., Aficionado — São Paulo',
  },
]

const strengthColor: Record<Collection['strength'], string> = {
  'Mild': '#9DC895',
  'Medium': '#C9A96E',
  'Medium-Full': '#C4864A',
  'Full': '#B05035',
}

function Services() {
  const [selected, setSelected] = useState<Collection | null>(null)

  return (
    <div>
      {/* Header */}
      <section
        className="px-6 py-32 text-center"
        style={{ background: 'linear-gradient(180deg, #080808 0%, #0C0C0C 100%)', borderBottom: '1px solid rgba(201,169,110,0.1)' }}
      >
        <div className="max-w-3xl mx-auto">
          <p className="text-xs tracking-[0.4em] uppercase mb-5" style={{ color: '#C9A96E' }}>
            The Humidor
          </p>
          <h1
            className="font-playfair text-5xl md:text-7xl font-bold mb-6"
            style={{ color: '#FFFFFF' }}
          >
            Our Collections
          </h1>
          <div className="h-px w-20 mx-auto mb-6" style={{ backgroundColor: 'rgba(201,169,110,0.4)' }} />
          <p className="text-base leading-relaxed" style={{ color: '#666666' }}>
            Six expressions of Davidoff craftsmanship. Each collection tells a story —
            of a place, a philosophy, or a person who shaped the world of premium tobacco.
            Click any collection to explore tasting notes, pricing, and aficionado endorsements.
          </p>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="px-6 py-24" style={{ backgroundColor: '#0C0C0C' }}>
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {collections.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelected(c)}
              className="text-left p-8 transition-all duration-300 group"
              style={{ backgroundColor: '#141414', border: '1px solid rgba(255,255,255,0.05)' }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(201,169,110,0.35)'
                e.currentTarget.style.backgroundColor = '#181818'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'
                e.currentTarget.style.backgroundColor = '#141414'
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <p className="text-xs tracking-[0.2em] uppercase" style={{ color: '#444444' }}>
                  {c.band}
                </p>
                <span
                  className="text-xs px-2.5 py-0.5 font-medium"
                  style={{
                    color: strengthColor[c.strength],
                    backgroundColor: `${strengthColor[c.strength]}15`,
                  }}
                >
                  {c.strength}
                </span>
              </div>

              <h3
                className="font-playfair text-xl font-semibold mb-2 group-hover:text-[#C9A96E] transition-colors leading-snug"
                style={{ color: '#FFFFFF' }}
              >
                {c.name}
              </h3>
              <p className="text-xs mb-5" style={{ color: '#444444' }}>
                {c.origin}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {c.notes.slice(0, 3).map((n) => (
                  <span
                    key={n}
                    className="text-xs px-2 py-0.5"
                    style={{ backgroundColor: 'rgba(201,169,110,0.08)', color: '#777777' }}
                  >
                    {n}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <p
                  className="font-playfair text-sm font-semibold"
                  style={{ color: '#C9A96E' }}
                >
                  {c.priceRange}
                </p>
                <span className="text-xs" style={{ color: '#333333' }}>View →</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(8px)' }}
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto p-10"
            style={{ backgroundColor: '#111111', border: '1px solid rgba(201,169,110,0.25)' }}
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-6 right-6 transition-colors text-[#444444] hover:text-white"
            >
              <FiX size={18} />
            </button>

            <p className="text-xs tracking-[0.25em] uppercase mb-1" style={{ color: '#C9A96E' }}>
              {selected.band}
            </p>
            <h2
              className="font-playfair text-3xl font-bold mb-2"
              style={{ color: '#FFFFFF' }}
            >
              {selected.name}
            </h2>
            <p className="text-xs mb-7" style={{ color: '#444444' }}>
              {selected.origin} · {selected.wrapper} wrapper
            </p>

            <p className="text-sm leading-relaxed mb-8" style={{ color: '#666666' }}>
              {selected.description}
            </p>

            <div className="space-y-3 mb-8">
              {[
                ['Strength', selected.strength],
                ['Wrapper', selected.wrapper],
                ['Origin', selected.origin],
              ].map(([l, v]) => (
                <div key={l} className="flex justify-between text-sm py-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <span style={{ color: '#333333' }}>{l}</span>
                  <span style={{ color: '#AAAAAA' }}>{v}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {selected.notes.map((n) => (
                <span
                  key={n}
                  className="text-xs px-3 py-1"
                  style={{ backgroundColor: 'rgba(201,169,110,0.1)', color: '#C9A96E' }}
                >
                  {n}
                </span>
              ))}
            </div>

            {/* Endorsement */}
            <div
              className="p-5 mb-8"
              style={{ borderLeft: '2px solid rgba(201,169,110,0.4)', backgroundColor: 'rgba(201,169,110,0.04)' }}
            >
              <p
                className="font-playfair italic text-base leading-relaxed mb-3"
                style={{ color: '#777777' }}
              >
                "{selected.endorsement}"
              </p>
              <p className="text-xs" style={{ color: '#444444' }}>
                — {selected.endorser}
              </p>
            </div>

            <div
              className="flex items-center justify-between pt-5"
              style={{ borderTop: '1px solid rgba(201,169,110,0.15)' }}
            >
              <div>
                <p className="text-xs tracking-widest uppercase mb-1" style={{ color: '#333333' }}>Price Range</p>
                <p
                  className="font-playfair text-2xl font-semibold"
                  style={{ color: '#C9A96E' }}
                >
                  {selected.priceRange}
                </p>
              </div>
              <span className="text-xs tracking-widest uppercase" style={{ color: '#333333' }}>Per Stick</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Services
