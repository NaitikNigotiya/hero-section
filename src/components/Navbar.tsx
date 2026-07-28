import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Zap, Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, hash?: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (location.pathname !== '/') {
      navigate('/', { replace: false });
      setTimeout(() => {
        if (hash) {
          const elem = document.querySelector(hash);
          if (elem) elem.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 150);
    } else {
      if (hash) {
        const elem = document.querySelector(hash);
        if (elem) elem.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const navLinks = [
    { label: 'HOME', hash: '#top', path: '/', isHome: true },
    { label: 'STATIONS', hash: '#stations', isAnchor: true },
    { label: 'GAMES', path: '/games', isAnchor: false },
    { label: 'GALLERY', path: '/gallery', isAnchor: false },
    { label: 'REVIEWS', path: '/reviews', isAnchor: false },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0A0F]/95 backdrop-blur-xl border-b border-white/[0.08] py-4 shadow-2xl'
          : 'bg-[#0A0A0F]/80 backdrop-blur-md py-5 border-b border-white/[0.04]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        
        {/* Brand Logo with Neon Zap Icon */}
        <Link to="/" className="flex items-center gap-2 group focus:outline-none" aria-label="CyberZone Home">
          <Zap className="w-6 h-6 text-[#FF2E63] fill-[#FF2E63] filter drop-shadow-[0_0_10px_#FF2E63]" />
          <span className="font-display text-xl font-black tracking-wider text-white uppercase">
            CYBER<span className="text-[#FF2E63]">ZONE</span>
          </span>
        </Link>

        {/* Center Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 text-xs font-mono font-bold tracking-[0.18em] uppercase text-[#8B8B9A]">
          {navLinks.map((link) => {
            const isHomeActive = link.isHome && location.pathname === '/' && (!location.hash || location.hash === '#top');
            const isRouteActive = !link.isAnchor && !link.isHome && location.pathname === link.path;
            const isActive = isHomeActive || isRouteActive;

            if (link.isAnchor || link.isHome) {
              return (
                <a
                  key={link.label}
                  href={link.hash}
                  onClick={(e) => handleNavClick(e, link.hash)}
                  className={`relative py-2 transition-colors focus:outline-none ${
                    isActive ? 'text-[#FF2E63]' : 'hover:text-[#FF2E63]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#FF2E63] rounded-full shadow-[0_0_12px_#FF2E63]" />
                  )}
                </a>
              );
            }

            return (
              <Link
                key={link.label}
                to={link.path!}
                className={`relative py-2 transition-colors focus:outline-none ${
                  isActive ? 'text-[#FF2E63]' : 'hover:text-[#FF2E63]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#FF2E63] rounded-full shadow-[0_0_12px_#FF2E63]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Action: Rectangular Glowing Pink BOOK NOW Button */}
        <div className="hidden md:flex items-center">
          <Link
            to="/booking"
            className="px-6 py-2.5 rounded-md bg-[#FF2E63] text-white font-mono font-extrabold text-xs tracking-widest uppercase shadow-[0_0_20px_rgba(255,46,99,0.7)] hover:shadow-[0_0_35px_rgba(255,46,99,0.95)] hover:bg-[#FF3D7F] hover:scale-[1.03] active:scale-[0.97] transition-all duration-300"
          >
            BOOK NOW
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg bg-[#121218] border border-white/10 text-[#8B8B9A] hover:text-white focus:outline-none"
          aria-label="Toggle Mobile Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-[#FF2E63]" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#0A0A0F]/95 backdrop-blur-2xl border-b border-[#FF2E63]/30 p-6 flex flex-col gap-5 shadow-2xl">
          <nav className="flex flex-col gap-4 text-sm font-mono uppercase tracking-wider font-bold text-[#8B8B9A]">
            {navLinks.map((link) => {
              if (link.isAnchor || link.isHome) {
                return (
                  <a
                    key={link.label}
                    href={link.hash}
                    onClick={(e) => handleNavClick(e, link.hash)}
                    className="py-1.5 hover:text-[#FF2E63] transition-colors"
                  >
                    {link.label}
                  </a>
                );
              }
              return (
                <Link
                  key={link.label}
                  to={link.path!}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-1.5 transition-colors ${
                    location.pathname === link.path ? 'text-[#FF2E63] font-extrabold' : 'hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="pt-4 border-t border-white/10">
            <Link
              to="/booking"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center w-full py-3 rounded-md bg-[#FF2E63] text-white font-mono font-extrabold text-xs tracking-widest uppercase shadow-[0_0_20px_rgba(255,46,99,0.7)]"
            >
              BOOK NOW
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
