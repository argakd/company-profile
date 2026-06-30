import { useState, useEffect } from 'react'

interface TeamMember {
  login: { uuid: string }
  name: { first: string; last: string }
  picture: { large: string; medium: string }
  location: { city: string; country: string }
}

const roles = [
  'Master Blender',
  'Chief Executive Officer',
  'Head of Global Marketing',
  'Director of Retail Experience',
  'Chief Commercial Officer',
  'Head of Product Development',
  'Director of Sustainability',
  'Global Brand Ambassador',
]

const bios = [
  'Leads the creation of Davidoff\'s signature blends across Dominican Republic and Honduras facilities.',
  'Drives the long-term strategic vision of Oettinger Davidoff AG with focus on brand excellence.',
  'Oversees global campaigns and the Davidoff brand story across 130+ markets worldwide.',
  'Curates the in-store experience across 65 Davidoff of Geneva flagship stores globally.',
  'Manages the global sales network of appointed merchants and flagship store operations.',
  'Spearheads new product development and limited edition releases for the Davidoff portfolio.',
  'Leads Oettinger Davidoff\'s ESG commitments and Human Rights Due Diligence programme.',
  'Represents the Davidoff brand at international events, tastings, and aficionado gatherings.',
]

function Teams() {
  const [members, setMembers] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const res = await fetch('https://randomuser.me/api/?results=8&nat=ch,gb,fr,de,us&seed=davidoff2025')
        if (!res.ok) throw new Error('Network error')
        const data = await res.json()
        setMembers(data.results)
      } catch {
        setError('Unable to load team members. Please refresh the page.')
      } finally {
        setLoading(false)
      }
    }
    fetchTeam()
  }, [])

  return (
    <div>
      {/* Header */}
      <section
        className="px-6 py-32 text-center"
        style={{ background: 'linear-gradient(180deg, #080808 0%, #0C0C0C 100%)', borderBottom: '1px solid rgba(201,169,110,0.1)' }}
      >
        <div className="max-w-3xl mx-auto">
          <p className="text-xs tracking-[0.4em] uppercase mb-5" style={{ color: '#C9A96E' }}>
            The People
          </p>
          <h1
            className="font-playfair text-5xl md:text-7xl font-bold mb-6"
            style={{ color: '#FFFFFF' }}
          >
            Our Teams
          </h1>
          <div className="h-px w-20 mx-auto mb-6" style={{ backgroundColor: 'rgba(201,169,110,0.4)' }} />
          <p className="text-base leading-relaxed" style={{ color: '#666666' }}>
            The dedicated individuals who uphold the Davidoff standard — from our tobacco
            fields to our flagship stores around the world.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="px-6 py-24" style={{ backgroundColor: '#0C0C0C' }}>
        <div className="max-w-6xl mx-auto">

          {loading && (
            <div className="flex flex-col items-center justify-center py-24 gap-5">
              <div
                className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin"
                style={{ borderColor: '#C9A96E', borderTopColor: 'transparent' }}
              />
              <p className="text-sm" style={{ color: '#444444' }}>Loading our team…</p>
            </div>
          )}

          {error && (
            <p className="text-center py-16 text-sm" style={{ color: '#B05035' }}>{error}</p>
          )}

          {!loading && !error && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {members.map((m, i) => (
                <div
                  key={m.login.uuid}
                  className="p-7 text-center"
                  style={{ backgroundColor: '#141414', border: '1px solid rgba(255,255,255,0.05)' }}
                >
                  <div
                    className="mx-auto mb-5 overflow-hidden"
                    style={{
                      width: '80px',
                      height: '80px',
                      borderRadius: '50%',
                      border: '1px solid rgba(201,169,110,0.25)',
                    }}
                  >
                    <img
                      src={m.picture.medium}
                      alt={`${m.name.first} ${m.name.last}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>

                  <h3
                    className="font-playfair text-base font-semibold mb-1"
                    style={{ color: '#FFFFFF' }}
                  >
                    {m.name.first} {m.name.last}
                  </h3>
                  <p
                    className="text-xs tracking-[0.15em] uppercase mb-4"
                    style={{ color: '#C9A96E' }}
                  >
                    {roles[i % roles.length]}
                  </p>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: '#444444' }}
                  >
                    {bios[i % bios.length]}
                  </p>
                  <p className="text-xs mt-3" style={{ color: '#333333' }}>
                    {m.location.city}, {m.location.country}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Teams
