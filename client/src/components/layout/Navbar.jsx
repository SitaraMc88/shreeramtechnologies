import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FiMenu, FiX, FiSmartphone } from 'react-icons/fi'
import { companyInfo } from '../../data/sampleData'
import logoImg from '../../assets/logo.svg'

const links = [
  { path: '/', label: 'Home' },
  { path: '/products', label: 'Products' },
  { path: '/services', label: 'Services' },
  { path: '/projects', label: 'Projects' },
  { path: '/demo-videos', label: 'Demo Videos' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' }
]

const Navbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#020617]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link to="/" className="flex items-center gap-3 text-white">
          <img src={logoImg} alt="Shreeram Technologies logo" className="h-12 w-auto rounded-2xl border border-white/10 bg-slate-950/10 p-1 object-contain" />
          <div className="hidden sm:block">
            <p className="text-sm text-slate-300">SRIRAM TECHNOLOGIES</p>
            <p className="text-xs text-slate-500">Reliable WiFi. Smart Security.</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `transition hover:text-accent ${isActive ? 'text-accent' : 'text-slate-300'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={`https://wa.me/${companyInfo.whatsapp.replace(/\D/g, '')}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-sm font-semibold text-slate-950 transition hover:brightness-110"
          >
            <FiSmartphone className="h-4 w-4" /> WhatsApp
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white lg:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#020617]/95 px-6 py-4 lg:hidden">
          <nav className="grid gap-3">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block rounded-2xl px-4 py-3 transition ${isActive ? 'bg-primary/10 text-accent' : 'text-slate-300 hover:bg-white/5'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}

export default Navbar
