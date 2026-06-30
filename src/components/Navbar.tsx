import { NavLink, Link } from 'react-router'
import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { useAuth } from '../stores/useAuth'

const navLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Collections', to: '/services' },
  { label: 'Teams', to: '/teams' },
  { label: 'Journal', to: '/blog' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const { isAuthenticated, logout } = useAuth()

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        backgroundColor: 'rgba(12, 12, 12, 0.96)',
        borderBottom: '1px solid rgba(201,169,110,0.15)',
        backdropFilter: 'blur(12px)',
      }}
    >
      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">

        <Link to="/" className="flex items-center gap-3">
          <img src="/favicon.svg" alt="Davidoff" className="h-9 w-9" />
          <span
            className="font-playfair text-2xl font-bold tracking-[0.25em] uppercase hidden sm:inline"
            style={{ color: '#C9A96E', letterSpacing: '0.3em' }}
          >
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-xs tracking-[0.2em] uppercase font-medium transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-[#666666] hover:text-[#CCCCCC]'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}

          {isAuthenticated ? (
            <button
              onClick={() => logout()}
              className="text-xs tracking-[0.2em] uppercase font-medium transition-colors text-[#666666] hover:text-[#CCCCCC]"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="text-xs tracking-[0.2em] uppercase font-medium px-5 py-2.5 transition-all hover:bg-[#C9A96E] hover:text-[#0C0C0C]"
              style={{ border: '1px solid #C9A96E', color: '#C9A96E' }}
            >
              Login
            </Link>
          )}
        </nav>

        <button
          className="md:hidden text-[#666666] hover:text-white transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {open && (
        <div
          className="md:hidden px-8 py-6 flex flex-col gap-6"
          style={{ borderTop: '1px solid rgba(201,169,110,0.12)', backgroundColor: '#0C0C0C' }}
        >
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `text-xs tracking-[0.2em] uppercase font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-[#666666]'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          {isAuthenticated ? (
            <button
              onClick={() => { logout(); setOpen(false) }}
              className="text-xs tracking-[0.2em] uppercase text-left text-[#666666]"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="text-xs tracking-[0.2em] uppercase text-[#C9A96E]"
            >
              Login
            </Link>
          )}
        </div>
      )}
    </header>
  )
}

export default Navbar
