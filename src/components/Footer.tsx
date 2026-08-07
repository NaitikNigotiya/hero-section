import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Phone, Instagram, Twitter, Youtube, Disc as Discord } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-white/[.08] bg-[#090909] pt-16 pb-12 px-6 sm:px-8">

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

        {/* Column 1: Brand + Socials */}
        <div className="flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-2 focus:outline-none" aria-label="CyberZone Home">
            <span className="font-logo text-lg sm:text-xl tracking-wider text-white uppercase">
              CYBER<span className="text-[#FF3D6E]">ZONE</span>
            </span>
          </Link>

          <p className="text-xs text-[#737373] font-body leading-relaxed">
            Premier esports lounge with RTX 4080 rigs, 240Hz monitors, PS5 lounge, VR arenas &amp; artisan snacks.
          </p>

          {/* Social icons — all neutral, one accent on hover */}
          <div className="flex items-center gap-3 mt-1">
            {[
              { href: 'https://instagram.com', icon: <Instagram className="w-4 h-4" /> },
              { href: 'https://discord.com', icon: <Discord className="w-4 h-4" /> },
              { href: 'https://twitter.com', icon: <Twitter className="w-4 h-4" /> },
              { href: 'https://youtube.com', icon: <Youtube className="w-4 h-4" /> },
            ].map(({ href, icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-white/[.04] border border-white/[.08] text-[#737373] hover:text-[#F5F5F5] hover:border-white/[.18] transition-colors duration-200"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="flex flex-col gap-3">
          <h4 className="font-label font-semibold text-sm text-[#F5F5F5] uppercase tracking-[0.05em] mb-2">
            Quick navigation
          </h4>
          <div className="grid grid-cols-2 gap-2 text-xs text-[#737373] font-body">
            <Link to="/" className="hover:text-[#F5F5F5] transition-colors">Home</Link>
            <Link to="/games" className="hover:text-[#F5F5F5] transition-colors">Game library</Link>
            <Link to="/stations" className="hover:text-[#F5F5F5] transition-colors">Stations</Link>
            <Link to="/gallery" className="hover:text-[#F5F5F5] transition-colors">Inside arena</Link>
            <Link to="/booking" className="hover:text-[#F5F5F5] transition-colors">Book a session</Link>
            <Link to="/reviews" className="hover:text-[#F5F5F5] transition-colors">Reviews</Link>
          </div>
        </div>

        {/* Column 3: Hours & Address */}
        <div className="flex flex-col gap-3 text-xs text-[#737373] font-body">
          <h4 className="font-label font-semibold text-sm text-[#F5F5F5] uppercase tracking-[0.05em] mb-2">
            Location &amp; hours
          </h4>

          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#A1A1A1] shrink-0 mt-0.5" />
            <span>CyberZone Arena, 3rd Floor, Nexus Cyber Mall, MG Road, Tech District</span>
          </div>

          <div className="flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-[#A1A1A1] shrink-0" />
            <span>Mon – Sun: 10:00 AM – 02:00 AM (24/7 Weekends)</span>
          </div>

          <div className="flex items-center gap-2.5">
            <Phone className="w-4 h-4 text-[#A1A1A1] shrink-0" />
            <span>+91 98765 43210 / squad@cyberzone.gg</span>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/[.08] flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-[#737373] font-body text-center sm:text-left">
          © 2026 CyberZone Gaming Café. All rights reserved. Designed by{' '}
          <a
            href="https://github.com/NaitikNigotiya"
            target="_blank"
            rel="noreferrer"
            className="text-[#A1A1A1] hover:text-white transition-colors"
          >
            Naitik Nigotiya
          </a>
        </p>

        <div className="flex items-center gap-6 text-xs text-[#737373] font-medium">
          <a href="#" className="hover:text-[#F5F5F5] transition-colors">Privacy policy</a>
          <a href="#" className="hover:text-[#F5F5F5] transition-colors">Terms of service</a>
        </div>
      </div>
    </footer>
  );
};
