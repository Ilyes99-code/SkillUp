import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { GraduationCap, User, Menu, X } from 'lucide-react'

// The links are DATA. We render them with map() instead of copy-pasting 5 <NavLink>s.
const links = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/ressources', label: 'Ressources' },
  { to: '/favoris', label: 'Favoris' },
  { to: '/revisions', label: 'Révisions' },
  { to: '/assistant', label: 'Assistant IA', badge: 'IA' },
]

const baseLink =
  'inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-[15px] font-semibold transition-all'
const activeLink = 'bg-primary-container text-on-primary'
const idleLink = 'text-on-surface-variant hover:bg-surface-high hover:text-on-surface'

// NavLink calls this function and passes { isActive }. We return the right classes.
function linkClass({ isActive }: { isActive: boolean }) {
  return `${baseLink} ${isActive ? activeLink : idleLink}`
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 z-50 w-full bg-surface/80 shadow-[0_1px_8px_rgba(0,0,0,0.04)] backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between gap-6 px-4 lg:px-12">
        {/* LEFT: logo + links */}
        <div className="flex items-center gap-8">
          <Link to="/" className="group flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-container text-on-primary shadow-sm transition-transform group-hover:scale-95">
              <GraduationCap size={20} />
            </span>
            <span className="text-xl font-bold tracking-tight">
              Skill<span className="text-primary">Up</span>
            </span>
          </Link>

          {/* Desktop links: hidden under the md breakpoint */}
          <nav className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
                {link.label}
                {link.badge && (
                  <span className="rounded-full bg-secondary px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-on-secondary">
                    {link.badge}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* RIGHT: avatar + hamburger */}
        <div className="flex items-center gap-3">
          <span className="hidden h-8 w-8 items-center justify-center rounded-full bg-primary text-on-primary sm:flex"
                aria-hidden="true">
            <User size={18} />
          </span>

          {/* Hamburger: only visible under md */}
          <button
            type="button"
            aria-label="Ouvrir le menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="rounded-lg p-1.5 text-on-surface-variant hover:bg-surface-high md:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu: only rendered when menuOpen is true */}
      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-surface-high bg-surface px-4 py-3 md:hidden">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={linkClass}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
              {link.badge && (
                <span className="rounded-full bg-secondary px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-on-secondary">
                  {link.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
