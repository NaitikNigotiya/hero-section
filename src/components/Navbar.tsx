import React, { useState, useEffect } from "react";
import { Search, Menu, X, ArrowRight } from "lucide-react";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("HOME");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["HOME", "ABOUT", "GAMES", "MARKETPLACE", "COMMUNITY", "SUPPORT"];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0A0A0F]/85 backdrop-blur-2xl border-b border-[#FF2E63]/20 py-4 shadow-2xl"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-4">
          <a href="#" className="flex items-center gap-2.5 group focus:outline-none" aria-label="CYBER OF X Home">
            {/* Cyber Double X Logo Mark */}
            <div className="w-8 h-8 rounded-lg bg-[#FF2E63]/20 border border-[#FF2E63] flex items-center justify-center shadow-[0_0_15px_rgba(255,46,99,0.5)]">
              <span className="font-display font-black text-[#FF2E63] text-sm tracking-tighter">XX</span>
            </div>
            <span className="font-display text-lg font-black tracking-wider text-[#F5F5FA] uppercase">
              CYBER <span className="text-[#8B8B9A] font-normal text-xs font-mono ml-1">OF X</span>
            </span>
          </a>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 text-xs font-subheading font-bold tracking-widest uppercase text-[#8B8B9A]">
          {navItems.map((item) => {
            const isActive = activeLink === item;
            return (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setActiveLink(item)}
                className={`relative py-1.5 transition-colors focus:outline-none ${
                  isActive ? "text-[#F5F5FA]" : "hover:text-[#FF2E63]"
                }`}
              >
                {item}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FF2E63] shadow-[0_0_10px_#FF2E63]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions (Live status indicator, Search & JOIN US button) */}
        <div className="hidden md:flex items-center gap-4">
          {/* Accent Cyan Live Status Indicator */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#121218] border border-[#00E5FF]/30 text-[10px] font-tech text-[#00E5FF]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF] animate-pulse" />
            LIVE
          </div>

          <button
            type="button"
            aria-label="Search"
            className="p-2.5 rounded-full bg-[#121218] border border-white/[0.08] text-[#8B8B9A] hover:text-white hover:border-[#FF2E63]/50 transition-all focus:outline-none"
          >
            <Search className="w-4 h-4" />
          </button>
          
          {/* Vibrant Pill Join Us Button */}
          <a
            href="#join"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FF2E63] to-[#FF3D7F] text-white font-subheading font-bold text-xs tracking-wider uppercase shadow-[0_0_20px_rgba(255,46,99,0.55)] hover:shadow-[0_0_35px_rgba(255,46,99,0.85)] transition-all duration-300"
          >
            <span>JOIN US</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[#8B8B9A] hover:text-white focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#1A1A22]/95 backdrop-blur-2xl border-b border-[#FF2E63]/20 p-6 flex flex-col gap-5 shadow-2xl">
          <nav className="flex flex-col gap-4 text-sm font-subheading uppercase tracking-wider font-bold text-[#8B8B9A]">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => {
                  setActiveLink(item);
                  setMobileMenuOpen(false);
                }}
                className={`py-1 transition-colors ${
                  activeLink === item ? "text-[#FF2E63] font-extrabold" : "hover:text-white"
                }`}
              >
                {item}
              </a>
            ))}
          </nav>
          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <a
              href="#join"
              className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-gradient-to-r from-[#FF2E63] to-[#FF3D7F] text-white font-subheading font-bold text-xs tracking-wider uppercase shadow-[0_0_20px_rgba(255,46,99,0.55)]"
            >
              <span>JOIN US</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
