import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FiMenu, FiX, FiPhone } from 'react-icons/fi';
import { company } from '../../data/siteContent.js';
import SmartImage from '../shared/SmartImage.jsx';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/videos', label: 'Videos' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-ci-red/20'
          : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
      style={
        scrolled
          ? {
              background: 'rgba(5,5,5,0.92)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              boxShadow: '0 1px 0 rgba(200,16,46,0.15), 0 4px 32px rgba(0,0,0,0.6)',
            }
          : {}
      }
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between h-18 py-3">
        <NavLink to="/" className="flex items-center gap-2 shrink-0" onClick={() => setOpen(false)}>
          <SmartImage
            src="/images/logo/logo-without-Back.png"
            alt={`${company.shortName} logo`}
            className="h-9 w-auto max-w-75"
            imgClassName="h-9 w-auto"
            compact
          />
        </NavLink>

        <nav className="hidden md:flex items-center gap-8 font-mono text-sm uppercase tracking-wide">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative pb-1 transition-colors duration-200 ${
                  isActive ? 'text-ci-red' : 'text-white/80 hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <a
          href={`tel:${company.phones[0].replace(/\s+/g, '')}`}
          className="hidden md:inline-flex items-center gap-2 bg-ci-red hover:bg-ci-red-dark text-white font-mono text-sm uppercase tracking-wide px-5 py-2.5 transition-all duration-200 hover:shadow-[0_0_20px_rgba(200,16,46,0.4)]"
        >
          <FiPhone className="text-base" />
          Get a Quote
        </a>

        <button
          className="md:hidden text-white text-2xl hover:text-ci-red transition-colors"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {open && (
        <nav
          className="md:hidden border-t border-ci-line px-5 py-6 flex flex-col gap-5 font-mono text-sm uppercase tracking-wide"
          style={{
            background: 'rgba(5,5,5,0.97)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
          }}
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) => (isActive ? 'text-ci-red' : 'text-white/80 hover:text-white')}
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={`tel:${company.phones[0].replace(/\s+/g, '')}`}
            className="inline-flex items-center justify-center gap-2 bg-ci-red text-white px-5 py-3 mt-2 hover:bg-ci-red-dark transition-colors"
          >
            <FiPhone /> Get a Quote
          </a>
        </nav>
      )}
    </header>
  );
}
