import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, MapPin, Clock, Phone, Instagram, Twitter, Youtube, Disc as Discord, Zap } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-[#FF2E63]/20 bg-[#05020A]/95 backdrop-blur-xl pt-16 pb-12 px-6 sm:px-8">
      {/* Neon pink top border glow hairline */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF2E63] to-transparent shadow-[0_0_15px_#FF2E63]" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        {/* Column 1: Brand Blurb & Socials */}
        <div className="flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-2 group focus:outline-none" aria-label="CyberZone Home">
            <Zap className="w-6 h-6 text-[#FF2E63] fill-[#FF2E63] filter drop-shadow-[0_0_10px_#FF2E63]" />
            <span className="font-display text-xl font-black tracking-wider text-white uppercase">
              CYBER<span className="text-[#FF2E63]">ZONE</span>
            </span>
          </Link>

          <p className="text-xs text-[#8B8B9A] font-sans leading-relaxed">
            The premier high-performance esports lounge & tactical gaming hub. RTX 4080 rigs, 240Hz monitors, PS5 lounge, VR arenas & artisan cyber snacks. Game Beyond Reality.
          </p>

          <div className="flex items-center gap-4 mt-2">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-[#121218] border border-white/10 text-[#8B8B9A] hover:text-[#FF2E63] hover:border-[#FF2E63] transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://discord.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-[#121218] border border-white/10 text-[#8B8B9A] hover:text-[#00E5FF] hover:border-[#00E5FF] transition-colors">
              <Discord className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-[#121218] border border-white/10 text-[#8B8B9A] hover:text-[#9D4EDD] hover:border-[#9D4EDD] transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-[#121218] border border-white/10 text-[#8B8B9A] hover:text-[#FF2E63] hover:border-[#FF2E63] transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="flex flex-col gap-3">
          <h4 className="font-display font-black text-sm uppercase text-[#F5F5FA] tracking-wider mb-2 border-l-2 border-[#FF2E63] pl-2.5">
            Quick Navigation
          </h4>
          <div className="grid grid-cols-2 gap-2.5 text-xs text-[#8B8B9A] font-subheading uppercase font-semibold">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <Link to="/games" className="hover:text-white transition-colors">Game Library</Link>
            <Link to="/stations" className="hover:text-white transition-colors">Stations</Link>
            <Link to="/gallery" className="hover:text-white transition-colors">Inside Arena</Link>
            <Link to="/booking" className="hover:text-white transition-colors">Book a Rig</Link>
            <Link to="/reviews" className="hover:text-white transition-colors">Reviews</Link>
          </div>
        </div>

        {/* Column 3: Hours & Address */}
        <div className="flex flex-col gap-3 text-xs text-[#8B8B9A]">
          <h4 className="font-display font-black text-sm uppercase text-[#F5F5FA] tracking-wider mb-2 border-l-2 border-[#00E5FF] pl-2.5">
            Location & Hours
          </h4>

          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#FF2E63] shrink-0 mt-0.5" />
            <span>CyberZone Arena, 3rd Floor, Nexus Cyber Mall, MG Road, Tech District</span>
          </div>

          <div className="flex items-center gap-2.5 mt-1">
            <Clock className="w-4 h-4 text-[#00E5FF] shrink-0" />
            <span>Mon – Sun: 10:00 AM – 02:00 AM (24/7 Weekend Scrims)</span>
          </div>

          <div className="flex items-center gap-2.5 mt-1">
            <Phone className="w-4 h-4 text-[#9D4EDD] shrink-0" />
            <span>+91 98765 43210 / squad@cyberzone.gg</span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-gray-500 font-mono text-center sm:text-left">
          © 2026 CYBERZONE GAMING CAFE. ALL RIGHTS RESERVED. • DESIGNED BY{' '}
          <a
            href="https://github.com/NaitikNigotiya"
            target="_blank"
            rel="noreferrer"
            className="text-[#FF2E63] font-bold hover:underline"
          >
            NAITIK NIGOTIYA
          </a>
        </p>

        <div className="flex items-center gap-6 text-xs text-gray-400 font-medium tracking-wider">
          <a href="#" className="hover:text-white transition-colors">PRIVACY POLICY</a>
          <a href="#" className="hover:text-white transition-colors">TERMS OF SERVICE</a>
        </div>
      </div>
    </footer>
  );
};
