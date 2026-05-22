import { companyInfo } from '../../data/sampleData'
import { FiMapPin, FiPhone, FiMail, FiChevronRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const Footer = () => (
  <footer className="border-t border-white/10 bg-[#081026] py-12 text-slate-300">
    <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1.3fr_1fr_1fr] lg:px-8">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.24em] text-accent">SRIRAM TECHNOLOGIES</p>
        <h2 className="text-2xl font-semibold text-white">Reliable WiFi. Smart Security.</h2>
        <p className="max-w-sm leading-relaxed text-slate-400">
          Premium CCTV, WiFi camera, networking, and smart security solutions designed for commercial and residential spaces in T. Arjapuram.
        </p>
      </div>
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-accent">Contact</p>
        <ul className="mt-6 space-y-3 text-sm text-slate-300">
          <li className="flex items-start gap-3">
            <FiMapPin className="mt-1 text-accent" />
            <span>{companyInfo.address}</span>
          </li>
          <li className="flex items-start gap-3">
            <FiPhone className="mt-1 text-accent" />
            <a href={`tel:${companyInfo.phone}`} className="transition hover:text-white">{companyInfo.phone}</a>
          </li>
          <li className="flex items-start gap-3">
            <FiMail className="mt-1 text-accent" />
            <a href="mailto:contact@sriramtech.com" className="transition hover:text-white">contact@sriramtech.com</a>
          </li>
        </ul>
      </div>
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-accent">Quick Links</p>
        <ul className="mt-6 space-y-3 text-sm">
          {['Home', 'Products', 'Services', 'Projects', 'About', 'Contact'].map((link) => (
            <li key={link}>
              <Link to={link === 'Home' ? '/' : `/${link.toLowerCase().replace(' ', '-')}`} className="inline-flex items-center gap-2 transition hover:text-white">
                <FiChevronRight className="text-accent" />
                {link}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
    <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-500">
      © {new Date().getFullYear()} SRIRAM TECHNOLOGIES. All rights reserved.
    </div>
  </footer>
)

export default Footer
