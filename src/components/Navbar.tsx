import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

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
    setMobileMenuOpen(false);

    if (hash) {
      e.preventDefault();
      if (location.pathname !== '/') {
        navigate('/', { replace: false });
        setTimeout(() => {
          const elem = document.querySelector(hash);
          if (elem) elem.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      } else {
        const elem = document.querySelector(hash);
        if (elem) elem.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navLinks = [
    { label: 'Home', hash: '#top', path: '/', isHome: true },
    { label: 'Gallery', path: '/gallery', isAnchor: false },
    { label: 'Games', path: '/games', isAnchor: false },
    { label: 'Stations', path: '/stations', isAnchor: false },
    { label: 'Reviews', path: '/reviews', isAnchor: false },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#090909]/96 backdrop-blur-xl border-b border-white/[.08] py-4'
          : 'bg-[#090909]/70 backdrop-blur-md py-5 border-b border-white/[.04]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">

        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 focus:outline-none" aria-label="CyberZone Home">
          <span className="font-logo text-lg sm:text-xl tracking-wider text-white uppercase">
            CYBER<span className="text-[#FF3D6E]">ZONE</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-[13px] font-nav text-[#737373]">
          {navLinks.map((link) => {
            const isHomeActive = link.isHome && location.pathname === '/' && (!location.hash || location.hash === '#top');
            const isRouteActive = !link.isHome && !link.isAnchor && location.pathname === link.path;
            const isActive = isHomeActive || isRouteActive;

            if (link.isAnchor || link.isHome) {
              return (
                <a
                  key={link.label}
                  href={link.hash}
                  onClick={(e) => handleNavClick(e, link.hash)}
                  className={`relative py-2 transition-colors duration-200 focus:outline-none ${
                    isActive ? 'text-[#F5F5F5]' : 'hover:text-[#F5F5F5]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-px bg-[#FF3D6E] rounded-full" />
                  )}
                </a>
              );
            }

            return (
              <Link
                key={link.label}
                to={link.path!}
                className={`relative py-2 transition-colors duration-200 focus:outline-none ${
                  isActive ? 'text-[#F5F5F5]' : 'hover:text-[#F5F5F5]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-px bg-[#FF3D6E] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center">
          <Link
            to="/booking"
            className="px-5 py-2.5 rounded-xl bg-[#FF3D6E] text-white font-button text-sm font-semibold tracking-wide hover:brightness-110 active:brightness-95 transition-all duration-200 shadow-[0_4px_16px_rgba(255,61,110,0.2)]"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg bg-white/[.05] border border-white/[.08] text-[#A1A1A1] hover:text-white focus:outline-none transition-colors"
          aria-label="Toggle Mobile Menu"
        >
          {mobileMenuOpen ? (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#090909]/98 backdrop-blur-2xl border-b border-white/[.08] p-6 flex flex-col gap-5">
          <nav className="flex flex-col gap-4 text-sm font-nav text-[#737373]">
            {navLinks.map((link) => {
              if (link.isAnchor || link.isHome) {
                return (
                  <a
                    key={link.label}
                    href={link.hash}
                    onClick={(e) => handleNavClick(e, link.hash)}
                    className="py-1.5 hover:text-[#F5F5F5] transition-colors"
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
                    location.pathname === link.path ? 'text-[#F5F5F5] font-semibold' : 'hover:text-[#F5F5F5]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="pt-4 border-t border-white/[.08]">
            <Link
              to="/booking"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center w-full py-3 rounded-xl bg-[#FF3D6E] text-white font-button text-sm font-semibold tracking-wide"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
