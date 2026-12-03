import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { EVENT_DATA } from '../data/eventData';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHomeHero = pathname === '/';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whiteBar = !isHomeHero || isScrolled;

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        whiteBar
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-zinc-200 py-2'
          : 'bg-transparent py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo switches cleanly between white+yellow on dark transparent top and black+yellow on white bar */}
          <Link to="/" id="nav-logo" className="flex items-center focus:outline-none shrink-0">
            <img
              src={whiteBar ? '/logo.png' : '/logo-white.png'}
              alt={`${EVENT_DATA.name} by ${EVENT_DATA.organizer}`}
              className={`w-auto object-contain transition-all duration-300 ${
                whiteBar ? 'h-14 sm:h-16' : 'h-16 sm:h-24'
              }`}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center space-x-8">
            {EVENT_DATA.navLinks.map((link) => (
              <NavLink
                key={link.to}
                id={`nav-link-${link.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `py-1 text-sm font-bold uppercase tracking-wider transition-colors border-b-2 ${
                    whiteBar
                      ? isActive
                        ? 'text-black border-yellow-400'
                        : 'text-zinc-600 border-transparent hover:text-black'
                      : isActive
                        ? 'text-yellow-400 border-yellow-400'
                        : 'text-zinc-200 border-transparent hover:text-yellow-400'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Contact CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              id="nav-contact-btn"
              to="/about-client#contact"
              className={`inline-flex items-center gap-2 px-6 py-2.5 bg-yellow-400 text-black font-black text-xs uppercase tracking-wider transition-all duration-300 rounded-md cursor-pointer border border-transparent ${
                whiteBar
                  ? 'hover:bg-black hover:text-yellow-400 hover:border-black'
                  : 'hover:bg-black hover:text-yellow-400 hover:border-yellow-400'
              }`}
            >
              <span>Get In Touch</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden">
            <button
              id="mobile-menu-btn"
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`p-2 focus:outline-none rounded-md transition-colors duration-200 cursor-pointer ${
                whiteBar
                  ? 'text-zinc-900 hover:bg-zinc-100'
                  : 'text-white hover:bg-white/10'
              }`}
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-dropdown"
          className="lg:hidden bg-white border-t border-b border-zinc-200 px-4 pt-3 pb-5 space-y-3 mt-2 shadow-md"
        >
          <nav className="flex flex-col space-y-1">
            {EVENT_DATA.navLinks.map((link) => (
              <NavLink
                key={link.to}
                id={`mobile-link-${link.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-bold uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-zinc-50 text-black border-l-4 border-yellow-400'
                      : 'text-zinc-700 hover:text-black'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="pt-2 border-t border-zinc-100">
            <Link
              id="mobile-contact-btn"
              to="/about-client#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 bg-yellow-400 text-black hover:bg-black hover:text-yellow-400 border border-transparent hover:border-black font-black text-xs uppercase tracking-wider rounded-md transition-all duration-300 cursor-pointer"
            >
              <span>Get In Touch</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
