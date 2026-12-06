import { Link } from 'react-router-dom'
import { GraduationCap } from 'lucide-react'

const links = [
  { to: '/ressources', label: 'Catalogue' },
  { to: '/revisions', label: 'Révisions' },
  { to: '/assistant', label: 'Tuteur IA' },
]

export default function Footer() {
  return (
    <footer className="mt-16 bg-surface-lowest shadow-[0_-1px_8px_rgba(0,0,0,0.02)]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row lg:px-12">
        <div className="flex items-center gap-2 text-[13px] text-on-surface-variant">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary-container text-on-primary">
            <GraduationCap size={14} />
          </span>
          © {new Date().getFullYear()} SkillUp. Conçu pour l'excellence académique.
        </div>

        <nav className="flex gap-6">
          {links.map((link) => (
            <Link key={link.to} to={link.to}
                  className="text-[13px] font-medium text-on-surface-variant transition-colors hover:text-on-surface">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
