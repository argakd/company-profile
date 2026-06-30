import { Link } from 'react-router'

const milestones = [
  { year: '1875', event: 'Oettinger Davidoff founded in Basel, Switzerland by the Oettinger family.' },
  { year: '1906', event: 'Zino Davidoff born in Novhorod-Siverskyi. His family later moves to Geneva, where his father runs a tobacco shop.' },
  { year: '1930s', event: 'Zino travels to Cuba to study tobacco cultivation. His passion for the leaf defines the Davidoff ethos.' },
  { year: '1946', event: 'Zino opens his legendary Davidoff shop on Rue de Rive, Geneva — establishing the brand\'s home for decades.' },
  { year: '1970', event: 'The Oettinger family acquires the Davidoff brand, unifying the company under one vision.' },
  { year: '1991', event: 'Global expansion accelerates with flagship stores opening across Europe, Asia, and the Americas.' },
  { year: '2013', event: 'Cigars Davidoff named halfwheel Factory of the Year — the first of three victories in the category.' },
  { year: '2025', event: 'Oettinger Davidoff celebrates 150 years. CHF 541.7M in sales. 65 flagship stores across 130+ countries.' },
]

const values = [
  {
    title: 'Swiss Excellence',
    desc: 'Proud of our Swiss heritage, we are committed to outstanding quality and craftsmanship in every cigar we produce.',
  },
  {
    title: 'Innovation',
    desc: 'With a high level of innovation in all business areas, we constantly surprise and delight our customers around the world.',
  },
  {
    title: 'Integrity',
    desc: 'Highly aware of our responsibility towards partners, customers, and communities — we always conduct ourselves with unquestionable integrity.',
  },
  {
    title: 'Crop to Shop',
    desc: 'Vertical integration from tobacco fields in the Dominican Republic, Honduras, and Nicaragua to our global retail network.',
  },
]

function About() {
  return (
    <div>
      {/* Header */}
      <section
        className="px-6 py-32 text-center"
        style={{ background: 'linear-gradient(180deg, #080808 0%, #0C0C0C 100%)', borderBottom: '1px solid rgba(201,169,110,0.1)' }}
      >
        <div className="max-w-3xl mx-auto">
          <p className="text-xs tracking-[0.4em] uppercase mb-5" style={{ color: '#C9A96E' }}>
            Our Story
          </p>
          <h1
            className="font-playfair text-5xl md:text-7xl font-bold mb-8"
            style={{ color: '#FFFFFF' }}
          >
            About Davidoff
          </h1>
          <p className="text-base leading-relaxed" style={{ color: '#666666' }}>
            A passionate family company of brands anchored around Davidoff,
            celebrating 150 years of craftsmanship, passion, innovation, and an
            unwavering commitment to excellence.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="px-6 py-24" style={{ backgroundColor: '#0C0C0C' }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-start">
          <div>
            <p className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: '#C9A96E' }}>
              The Founding Story
            </p>
            <h2
              className="font-playfair text-3xl md:text-4xl font-bold mb-6"
              style={{ color: '#FFFFFF' }}
            >
              Zino Davidoff &amp; the Art of the Cigar
            </h2>
            <div className="space-y-4 text-sm leading-relaxed" style={{ color: '#666666' }}>
              <p>
                Zino Davidoff was born in 1906 in Novhorod-Siverskyi into a family of tobacco merchants.
                His father, Henri Davidoff, had opened a tobacco shop in Geneva, and it was here that
                Zino developed his lifelong fascination with the leaf.
              </p>
              <p>
                In the 1920s, Zino travelled to South America to study tobacco cultivation at its source.
                He spent years in Cuba, learning the secrets of the finest Havanas and developing the
                palate that would define the Davidoff standard. His philosophy was simple: only the
                best is good enough.
              </p>
              <p>
                In 1946, he opened his legendary shop on Rue de Rive, Geneva. Statesmen, artists,
                and intellectuals came to seek his counsel. Winston Churchill, King Farouk, and
                Yul Brynner were among his customers. Zino Davidoff passed away in 1994,
                leaving behind a legacy that continues to shape the world of premium cigars.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <p className="text-xs tracking-[0.35em] uppercase mb-6" style={{ color: '#C9A96E' }}>
              Our Values
            </p>
            {values.map((v) => (
              <div
                key={v.title}
                className="p-6"
                style={{ backgroundColor: '#141414', border: '1px solid rgba(255,255,255,0.05)' }}
              >
                <h3 className="text-sm font-semibold mb-2" style={{ color: '#C9A96E' }}>
                  {v.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#555555' }}>
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section
        className="px-6 py-24"
        style={{ backgroundColor: '#0A0A0A', borderTop: '1px solid rgba(201,169,110,0.1)' }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: '#C9A96E' }}>
              150 Years
            </p>
            <h2
              className="font-playfair text-4xl font-bold"
              style={{ color: '#FFFFFF' }}
            >
              Milestones
            </h2>
          </div>

          <div className="space-y-0">
            {milestones.map((m, i) => (
              <div
                key={m.year}
                className="flex gap-8 pb-8"
                style={{ borderLeft: '1px solid rgba(201,169,110,0.2)', paddingLeft: '2rem', marginLeft: '3rem' }}
              >
                <div className="flex-shrink-0 -ml-12 mt-0.5">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: i === milestones.length - 1 ? '#C9A96E' : '#1A1A1A', border: '1px solid rgba(201,169,110,0.4)' }}
                  />
                </div>
                <div className="pb-2">
                  <span
                    className="font-playfair text-xl font-semibold block mb-1"
                    style={{ color: '#C9A96E' }}
                  >
                    {m.year}
                  </span>
                  <p className="text-sm leading-relaxed" style={{ color: '#555555' }}>
                    {m.event}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture */}
      <section
        className="px-6 py-24"
        style={{ backgroundColor: '#0C0C0C', borderTop: '1px solid rgba(201,169,110,0.1)' }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs tracking-[0.35em] uppercase mb-5" style={{ color: '#C9A96E' }}>
            Our Culture
          </p>
          <h2
            className="font-playfair text-4xl font-bold mb-8"
            style={{ color: '#FFFFFF' }}
          >
            A Global Team, One Standard
          </h2>
          <p className="text-base leading-relaxed mb-5" style={{ color: '#666666' }}>
            We are a global team driven by excellence, working with innovation, passion,
            and integrity across borders to delight our customers. At Oettinger Davidoff,
            we take pride in crafting unique, premium brands and offering unrivalled retail
            experiences that embody quality and sophistication.
          </p>
          <p className="text-sm leading-relaxed mb-10" style={{ color: '#555555' }}>
            Our workplace is built on mutual respect, continuous learning, and the shared pursuit
            of perfection. From our tobacco fields in the Dominican Republic to our flagship stores
            in New York, London, and Tokyo — one standard applies everywhere.
          </p>
          <Link
            to="/teams"
            className="inline-block px-9 py-3.5 text-xs tracking-[0.25em] uppercase font-semibold transition-all hover:bg-[#D4B578]"
            style={{ backgroundColor: '#C9A96E', color: '#0C0C0C' }}
          >
            Meet Our Teams
          </Link>
        </div>
      </section>
    </div>
  )
}

export default About
