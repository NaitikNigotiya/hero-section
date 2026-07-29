import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  Monitor, Tv, Headset, Disc, Users, Trophy, ChevronRight,
  MapPin, Clock, Phone, ArrowRight, ShieldCheck, Star, Sparkles, Coffee, ExternalLink,
  Check, Play, Film
} from 'lucide-react';

import { useMouseParallax } from '../hooks/useMouseParallax';
import { SectionHeading } from '../components/ui/SectionHeading';
import { GlassCard } from '../components/ui/GlassCard';
import { NeonButton } from '../components/ui/NeonButton';
import { StatCounter } from '../components/ui/StatCounter';
import { Modal } from '../components/ui/Modal';
import { PRICING_PLANS } from '../data/mockPricing';
import { GALLERY_ITEMS } from '../data/mockGallery';
import { MOCK_REVIEWS } from '../data/mockReviews';
import { MOCK_GAMES } from '../data/mockGames';
import { useBookingStore } from '../store/useBookingStore';
import { useUIStore } from '../store/useUIStore';
import { GameMarqueeSection } from '../sections/GameMarqueeSection';
import { InsideArenaSection, StationItem } from '../sections/InsideArenaSection';

export const Home: React.FC = () => {
  const parallax = useMouseParallax(0.025);
  const navigate = useNavigate();
  const setPreselectedPlan = useBookingStore((state) => state.setPreselectedPlan);
  const openTournamentModal = useUIStore((state) => state.openTournamentModal);

  const [tourModalOpen, setTourModalOpen] = useState(false);

  // Compute live open status
  const isOpenNow = () => {
    const hour = new Date().getHours();
    return hour >= 10 || hour < 2; // Open 10 AM to 2 AM
  };

  const insideArenaItems: StationItem[] = [
    {
      id: 'inside-1',
      category: 'RIGS & SPECS',
      title: 'Esports Battle Rigs',
      desc: 'RTX 4080 GPUs, 240Hz ZOWIE monitors & custom mechanical keyboards built for zero-latency competition.',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
      stats: '24 Rigs • 240Hz'
    },
    {
      id: 'inside-2',
      category: 'VR ZONE',
      title: '10x10ft VR Arena Pods',
      desc: 'Untethered Meta Quest 3 free-roam pods for physical squad tactical shooters and full-body immersion.',
      image: 'https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?auto=format&fit=crop&w=800&q=80',
      stats: '4 Pods • Meta Quest 3'
    },
    {
      id: 'inside-3',
      category: 'CONSOLES',
      title: '4K OLED Couch Suites',
      desc: '65" 4K OLED screens with plush recliner couches for FIFA 25, Tekken 8, and couch co-op tournaments.',
      image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=800&q=80',
      stats: '6 Suites • DualSense'
    },
    {
      id: 'inside-4',
      category: 'CAFE & BAR',
      title: 'Cyber Bar & Nitro Brews',
      desc: 'High-caffeine cold brews, Overclock energy infusions, smash burgers & pizzas delivered directly to your rig desk.',
      image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80',
      stats: 'In-Desk Ordering'
    },
    {
      id: 'inside-5',
      category: 'SQUAD LAN',
      title: 'LAN Squad Soundproof Pod',
      desc: '5 synchronized side-by-side rigs in a sound-isolated glass room built for competitive team scrims.',
      image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=800&q=80',
      stats: '5 Rigs • Glass Pod'
    },
    {
      id: 'inside-6',
      category: 'SIMULATORS',
      title: 'Racing Simulator Cockpit',
      desc: 'Direct-drive force feedback wheel, load-cell pedals & 49" ultrawide curved racing cockpit setup.',
      image: 'https://images.unsplash.com/photo-1547394765-185e1e68f34e?auto=format&fit=crop&w=800&q=80',
      stats: 'Direct Drive • 49" Ultrawide'
    },
    {
      id: 'inside-7',
      category: 'TOURNAMENTS',
      title: 'Esports Championship Arena',
      desc: 'Main stage with LED broadcast wall, spectator seating & caster desk for weekend LAN cups.',
      image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80',
      stats: 'Main Stage • 4K Stream'
    },
    {
      id: 'inside-8',
      category: 'STREAMING',
      title: 'Streamer & Creator Studio',
      desc: 'Acoustically treated booth equipped with Shure SM7B mics, dual PC streaming rigs & Elgato Key Lights.',
      image: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=800&q=80',
      stats: 'Dual PC • 4K Camera'
    },
    {
      id: 'inside-9',
      category: 'RETRO & BAR',
      title: 'Retro Arcade & Pool Lounge',
      desc: 'Full-size tournament pool table, retro arcade cabinets & ambient neon bar seating for squad chillouts.',
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
      stats: 'Pool Table • Arcade'
    },
    {
      id: 'inside-10',
      category: 'VIP LOUNGE',
      title: 'VIP Squad Penthouse',
      desc: 'Exclusive private lounge suite with custom food service, 75" screens & private gaming stations.',
      image: 'https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=800&q=80',
      stats: 'Private Suite • Dedicated Host'
    }
  ];

  return (
    <div className="relative min-h-screen bg-[#0A0A0F] text-[#F5F5FA] overflow-x-hidden">

      {/* 
        ========================================================
        1. HERO SECTION (id="top")
        ========================================================
      */}
      <section id="top" className="relative w-full flex flex-col justify-between pt-24 pb-0 px-4 sm:px-8 max-w-[1600px] mx-auto overflow-hidden z-10">

        {/* Tagline / Subtitle Badge */}
        <div className="relative z-20 flex flex-col items-center justify-center pt-2 sm:pt-4">
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-1.5 sm:gap-2.5 px-3 sm:px-5 py-2 rounded-full bg-[#121218]/90 border border-[#FF2E63]/40 text-[10px] sm:text-xs font-mono tracking-widest text-[#F5F5FA] uppercase shadow-[0_0_20px_rgba(255,46,99,0.3)] backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-[#FF2E63] shadow-[0_0_8px_#FF2E63] animate-pulse shrink-0" />
            <span className="hidden xs:inline">CYBERZONE GAMING CAFE</span>
            <span className="xs:hidden">CYBERZONE</span>
            <span className="text-[#8B8B9A]">•</span>
            <span className="text-[#00E5FF] font-semibold">GAME BEYOND REALITY</span>
          </motion.div>
        </div>

        {/* MOBILE HERO */}
        <div className="flex lg:hidden flex-col items-center gap-6 pt-6 pb-8">
          <div className="relative w-full flex items-center justify-center overflow-hidden pointer-events-none select-none">
            <motion.span
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-black tracking-tighter text-[#F5F5FA]/20 leading-none uppercase text-center whitespace-nowrap absolute"
              style={{ fontSize: "clamp(3rem, 22vw, 6rem)" }}
              aria-hidden="true"
            >
              METAVERSE
            </motion.span>

            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.1, ease: "easeOut" }}
              className="relative w-[280px] xs:w-[320px] sm:w-[380px] z-10"
            >
              <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[80%] h-[70%] rounded-full bg-[#FF2E63]/30 blur-[80px] -z-10" />
              <img
                src="/character.png"
                alt="CyberZone Esports Character"
                className="w-full h-auto object-contain filter drop-shadow-[0_15px_40px_rgba(255,46,99,0.5)]"
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="w-full max-w-sm flex flex-col gap-3 text-center items-center px-2"
          >
            <div>
              <span className="text-[11px] font-mono text-[#FF2E63] uppercase tracking-widest block font-bold">
                PREMIUM GAMING CAFE
              </span>
              <h2 className="font-display font-black text-3xl xs:text-4xl text-white uppercase tracking-tight leading-none mt-1 text-glow-pink">
                ENTER THE<br />ARENA
              </h2>
            </div>

            <p className="text-xs text-[#8B8B9A] font-sans leading-relaxed max-w-[280px]">
              High-end RTX PCs, PlayStation 5, high-speed internet, and esports-ready setups.
            </p>

            <ul className="flex flex-col gap-1.5 text-xs font-mono text-white w-fit">
              <li className="flex items-center gap-2 text-[#F5F5FA]">
                <Check className="w-3.5 h-3.5 text-[#FF2E63] shrink-0" />
                <span>120+ Games</span>
              </li>
              <li className="flex items-center gap-2 text-[#F5F5FA]">
                <Check className="w-3.5 h-3.5 text-[#FF2E63] shrink-0" />
                <span>RTX Gaming PCs</span>
              </li>
              <li className="flex items-center gap-2 text-[#F5F5FA]">
                <Check className="w-3.5 h-3.5 text-[#FF2E63] shrink-0" />
                <span>PS5 Stations</span>
              </li>
            </ul>

            <div className="flex flex-col xs:flex-row gap-3 w-full justify-center pt-1">
              <NeonButton variant="primary" className="text-xs py-2.5 px-5 w-full xs:w-auto" icon={<ArrowRight className="w-3.5 h-3.5" />} onClick={() => navigate('/booking')}>
                RESERVE YOUR SLOT
              </NeonButton>
              <NeonButton variant="outline" className="text-xs py-2.5 px-5 w-full xs:w-auto border-[#00E5FF]/50 text-[#00E5FF] hover:bg-[#00E5FF]/10" icon={<Play className="w-3.5 h-3.5 fill-current text-[#00E5FF]" />} onClick={() => setTourModalOpen(true)}>
                WATCH TOUR
              </NeonButton>
            </div>
          </motion.div>

        </div>

        {/* DESKTOP HERO */}
        <div className="relative hidden lg:flex w-full flex-1 flex-row justify-between items-center min-h-[500px] lg:min-h-[580px]">

          <div className="absolute inset-0 flex items-start justify-center pt-6 sm:pt-8 lg:pt-10 pointer-events-none select-none z-0 overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-black tracking-tighter text-[#F5F5FA]/90 leading-none uppercase text-center text-stroke-cyber text-glow-pink whitespace-nowrap glitch-hover cursor-default select-none"
              style={{
                fontSize: "clamp(3.5rem, 14vw, 11.5rem)",
              }}
            >
              METAVERSE
            </motion.h1>
          </div>

          <div className="absolute inset-0 flex items-end justify-center pointer-events-none z-10 overflow-visible">
            <motion.div
              style={{
                x: parallax.x * 1.8,
                y: parallax.y * 1.8,
              }}
              initial={{ opacity: 0, y: 80, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.1, ease: "easeOut" }}
              className="relative w-full max-w-[750px] lg:max-w-[950px] xl:max-w-[1050px] h-[92%] lg:h-[100%] flex items-end justify-center bottom-0"
            >
              <div className="absolute top-1/4 w-[85%] h-[75%] rounded-full bg-[#FF2E63]/35 blur-[140px] -z-10" />

              <img
                src="/character.png"
                alt="CyberZone Esports Character"
                className="w-full h-full object-contain object-bottom filter drop-shadow-[0_25px_60px_rgba(10,10,15,0.95)]"
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative lg:absolute lg:left-12 xl:left-24 lg:bottom-10 xl:bottom-12 z-30 max-w-xs sm:max-w-[310px] w-full flex flex-col gap-2.5 text-left mb-6 lg:mb-0"
          >
            <div>
              <span className="text-[11px] font-mono text-[#FF2E63] uppercase tracking-widest block font-bold">
                PREMIUM GAMING CAFE
              </span>
              <h3 className="font-display font-black text-xl sm:text-2xl lg:text-3xl text-white uppercase tracking-tight leading-none mt-1 text-glow-pink">
                ENTER THE<br />ARENA
              </h3>
            </div>

            <p className="text-xs text-[#8B8B9A] font-sans leading-relaxed">
              Experience the ultimate gaming destination with high-end RTX PCs, PlayStation 5, high-speed internet, and esports-ready setups.
            </p>

            <ul className="flex flex-col gap-1 text-xs font-mono text-white pt-0.5">
              <li className="flex items-center gap-2 text-[#F5F5FA]">
                <Check className="w-3.5 h-3.5 text-[#FF2E63] shrink-0" />
                <span>120+ Games</span>
              </li>
              <li className="flex items-center gap-2 text-[#F5F5FA]">
                <Check className="w-3.5 h-3.5 text-[#FF2E63] shrink-0" />
                <span>RTX Gaming PCs</span>
              </li>
              <li className="flex items-center gap-2 text-[#F5F5FA]">
                <Check className="w-3.5 h-3.5 text-[#FF2E63] shrink-0" />
                <span>PS5 Stations</span>
              </li>
            </ul>

            <div className="pt-1">
              <NeonButton variant="primary" className="text-xs py-2.5 px-5" icon={<ArrowRight className="w-3.5 h-3.5" />} onClick={() => navigate('/booking')}>
                RESERVE YOUR SLOT
              </NeonButton>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative lg:absolute lg:right-12 xl:right-24 lg:bottom-10 xl:bottom-12 z-30 max-w-xs sm:max-w-[310px] w-full flex flex-col gap-2.5 text-left mb-6 lg:mb-0"
          >
            <div>
              <span className="text-[11px] font-mono text-[#00E5FF] uppercase tracking-widest block font-bold">
                EXPLORE INSIDE
              </span>
              <h3 className="font-display font-black text-xl sm:text-2xl lg:text-3xl text-white uppercase tracking-tight leading-none mt-1">
                TAKE A<br /><span className="text-[#00E5FF]">TOUR</span>
              </h3>
            </div>

            <p className="text-xs text-[#8B8B9A] font-sans leading-relaxed">
              Walk through our gaming arena, explore every station, and see the setup before booking.
            </p>

            <div className="text-xs font-mono text-[#00E5FF] font-bold py-0.5">
              30 SECOND TOUR
            </div>

            <div className="pt-1">
              <NeonButton variant="outline" className="text-xs py-2.5 px-5 border-[#00E5FF]/50 text-[#00E5FF] hover:bg-[#00E5FF]/10" icon={<Play className="w-3.5 h-3.5 fill-current text-[#00E5FF]" />} onClick={() => setTourModalOpen(true)}>
                WATCH CAFE TOUR
              </NeonButton>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 
        ========================================================
        2. INSIDE CYBERZONE CAFE/GALLERY 3D CAROUSEL SECTION (id="inside-arena")
        ========================================================
      */}
      <InsideArenaSection
        items={insideArenaItems}
        onOpenTourModal={() => setTourModalOpen(true)}
      />

      {/* 
        ========================================================
        3. GAMES SECTION (id="games")
        ========================================================
      */}
      <GameMarqueeSection />

      {/* 
        ========================================================
        4. HARDWARE ARSENAL STATIONS SECTION (id="stations")
        ========================================================
      */}
      <section id="stations" className="py-20 px-6 sm:px-8 max-w-7xl mx-auto border-t border-white/[0.06]">
        <SectionHeading
          kicker="OUR ARSENAL"
          title="Built For Peak Performance"
          subtitle="Equipped with top-tier hardware specs to deliver zero latency, ultra-high refresh rates & max FPS."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Station 1: PC Battle Stations */}
          <GlassCard glow="pink">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-[#FF2E63]/20 border border-[#FF2E63] text-[#FF2E63]">
                <Monitor className="w-6 h-6" />
              </div>
              <span className="px-3 py-1 rounded-full bg-[#FF2E63]/10 border border-[#FF2E63]/30 text-xs font-mono text-[#FF2E63]">
                from ₹120 / hr
              </span>
            </div>
            <h3 className="font-display font-black text-xl text-[#F5F5FA] uppercase tracking-wide">
              PC Battle Rigs
            </h3>
            <p className="text-xs text-[#8B8B9A] mt-2 leading-relaxed">
              RTX 4080 Super GPUs, Intel i9 processors, 240Hz ZOWIE esports monitors & custom mechanical switches.
            </p>
            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
              <span className="text-[#00E5FF]">24 Rigs Available</span>
              <Link to="/booking" className="text-[#FF2E63] hover:underline flex items-center gap-1 font-bold">
                Book PC <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </GlassCard>

          {/* Station 2: PS5 Lounge */}
          <GlassCard glow="purple">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-[#9D4EDD]/20 border border-[#9D4EDD] text-[#9D4EDD]">
                <Tv className="w-6 h-6" />
              </div>
              <span className="px-3 py-1 rounded-full bg-[#9D4EDD]/10 border border-[#9D4EDD]/30 text-xs font-mono text-[#9D4EDD]">
                from ₹150 / hr
              </span>
            </div>
            <h3 className="font-display font-black text-xl text-[#F5F5FA] uppercase tracking-wide">
              PS5 OLED Lounge
            </h3>
            <p className="text-xs text-[#8B8B9A] mt-2 leading-relaxed">
              Plush recliner seating, 65" 4K OLED screens, DualSense controllers & FIFA 25 / Tekken couch co-op setups.
            </p>
            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
              <span className="text-[#00E5FF]">6 Lounges</span>
              <Link to="/booking" className="text-[#9D4EDD] hover:underline flex items-center gap-1 font-bold">
                Book PS5 <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </GlassCard>

          {/* Station 3: VR Arena */}
          <GlassCard glow="cyan">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-[#00E5FF]/20 border border-[#00E5FF] text-[#00E5FF]">
                <Headset className="w-6 h-6" />
              </div>
              <span className="px-3 py-1 rounded-full bg-[#00E5FF]/10 border border-[#00E5FF]/30 text-xs font-mono text-[#00E5FF]">
                from ₹250 / hr
              </span>
            </div>
            <h3 className="font-display font-black text-xl text-[#F5F5FA] uppercase tracking-wide">
              VR Free-Roam Zone
            </h3>
            <p className="text-xs text-[#8B8B9A] mt-2 leading-relaxed">
              Untethered Meta Quest 3 headsets with dedicated 10x10ft play area for full physical tactical shooter immersion.
            </p>
            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
              <span className="text-[#00E5FF]">4 Play Pods</span>
              <Link to="/booking" className="text-[#00E5FF] hover:underline flex items-center gap-1 font-bold">
                Book VR <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </GlassCard>

          {/* Station 4: Racing Simulator */}
          <GlassCard glow="pink">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-[#FF2E63]/20 border border-[#FF2E63] text-[#FF2E63]">
                <Disc className="w-6 h-6" />
              </div>
              <span className="px-3 py-1 rounded-full bg-[#FF2E63]/10 border border-[#FF2E63]/30 text-xs font-mono text-[#FF2E63]">
                from ₹200 / hr
              </span>
            </div>
            <h3 className="font-display font-black text-xl text-[#F5F5FA] uppercase tracking-wide">
              Racing Simulator Rig
            </h3>
            <p className="text-xs text-[#8B8B9A] mt-2 leading-relaxed">
              Direct-drive force feedback wheel, load-cell pedals, racing bucket seat & 49" curved ultrawide display.
            </p>
            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
              <span className="text-[#00E5FF]">2 Simulator Cockpits</span>
              <Link to="/booking" className="text-[#FF2E63] hover:underline flex items-center gap-1 font-bold">
                Book Racing <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </GlassCard>

          {/* Station 5: Squad Room */}
          <GlassCard glow="purple">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-[#9D4EDD]/20 border border-[#9D4EDD] text-[#9D4EDD]">
                <Users className="w-6 h-6" />
              </div>
              <span className="px-3 py-1 rounded-full bg-[#9D4EDD]/10 border border-[#9D4EDD]/30 text-xs font-mono text-[#9D4EDD]">
                from ₹1,999 / 5 hrs
              </span>
            </div>
            <h3 className="font-display font-black text-xl text-[#F5F5FA] uppercase tracking-wide">
              Squad Private Pod
            </h3>
            <p className="text-xs text-[#8B8B9A] mt-2 leading-relaxed">
              5 synchronized side-by-side rigs in a sound-isolated glass room. Built specifically for team scrims & tournaments.
            </p>
            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
              <span className="text-[#00E5FF]">2 Squad Rooms</span>
              <Link to="/booking" className="text-[#9D4EDD] hover:underline flex items-center gap-1 font-bold">
                Book Squad <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </GlassCard>

          {/* Station 6: Pool & Arcade Hangout */}
          <GlassCard glow="cyan">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-[#00E5FF]/20 border border-[#00E5FF] text-[#00E5FF]">
                <Trophy className="w-6 h-6" />
              </div>
              <span className="px-3 py-1 rounded-full bg-[#00E5FF]/10 border border-[#00E5FF]/30 text-xs font-mono text-[#00E5FF]">
                Free for Members
              </span>
            </div>
            <h3 className="font-display font-black text-xl text-[#F5F5FA] uppercase tracking-wide">
              Pool & Retro Arcade
            </h3>
            <p className="text-xs text-[#8B8B9A] mt-2 leading-relaxed">
              Full-size tournament pool table, retro arcade cabinets, ambient neon bar seating & community lounge.
            </p>
            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
              <span className="text-[#00E5FF]">Chill Corner</span>
              <Link to="/gallery" className="text-[#00E5FF] hover:underline flex items-center gap-1 font-bold">
                View Photos <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* 
        ========================================================
        5. COMMUNITY REVIEWS SECTION (id="reviews-preview")
        ========================================================
      */}
      <section id="reviews-preview" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto border-t border-white/[0.06]">
        <SectionHeading
          kicker="COMMUNITY REVIEWS"
          title="Loved By Local Gamers"
          subtitle="Read real unedited feedback from gamers, esports teams and birthday squads."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MOCK_REVIEWS.slice(0, 3).map((review) => (
            <GlassCard key={review.id} glow="pink" className="flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-[#FF2E63] mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-[#F5F5FA] font-sans leading-relaxed italic">
                  "{review.text}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-3">
                <img src={review.avatar} alt={review.name} className="w-9 h-9 rounded-full object-cover border border-[#FF2E63]" />
                <div>
                  <h5 className="font-display font-bold text-xs text-[#F5F5FA] uppercase">{review.name}</h5>
                  <span className="text-[10px] font-mono text-[#8B8B9A] block">{review.gameTag}</span>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <NeonButton variant="outline" onClick={() => navigate('/reviews')}>
            READ ALL REVIEWS & WRITE YOUR OWN
          </NeonButton>
        </div>
      </section>

      {/* 
        ========================================================
        6. CAFE & SNACKS MENU (id="cafe")
        ========================================================
      */}
      <section id="cafe" className="py-20 px-6 sm:px-8 max-w-7xl mx-auto border-t border-white/[0.06]">
        <SectionHeading
          kicker="FUEL UP"
          title="Cyber Bar & Cafe Menu"
          subtitle="Delivered directly to your rig desk without pausing your match."
        />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-[#121218] border border-white/10 text-center">
            <span className="text-2xl block mb-2">⚡</span>
            <h4 className="font-display font-bold text-sm text-white uppercase">Overclock Energy Brew</h4>
            <p className="text-[11px] text-[#8B8B9A] mt-1">₹140 • Iced Matcha Energy</p>
          </div>
          <div className="p-5 rounded-2xl bg-[#121218] border border-white/10 text-center">
            <span className="text-2xl block mb-2">🍔</span>
            <h4 className="font-display font-bold text-sm text-white uppercase">Cyber Smash Burger</h4>
            <p className="text-[11px] text-[#8B8B9A] mt-1">₹220 • Double Patty & Fries</p>
          </div>
          <div className="p-5 rounded-2xl bg-[#121218] border border-white/10 text-center">
            <span className="text-2xl block mb-2">🍕</span>
            <h4 className="font-display font-bold text-sm text-white uppercase">LAN Squad Pizza</h4>
            <p className="text-[11px] text-[#8B8B9A] mt-1">₹399 • 12" Pepperoni</p>
          </div>
          <div className="p-5 rounded-2xl bg-[#121218] border border-white/10 text-center">
            <span className="text-2xl block mb-2">☕</span>
            <h4 className="font-display font-bold text-sm text-white uppercase">Cold Nitro Coffee</h4>
            <p className="text-[11px] text-[#8B8B9A] mt-1">₹160 • High Caffeine Boost</p>
          </div>
        </div>
      </section>

      {/* 
        ========================================================
        7. LOCATION & HOURS SECTION (id="visit")
        ========================================================
      */}
      <section id="visit" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto border-t border-white/[0.06]">
        <SectionHeading
          kicker="VISIT US"
          title="Location & Operational Hours"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <GlassCard glow="cyan" className="flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#121218] border border-[#00E5FF]/40 text-xs font-mono text-[#00E5FF] mb-6">
                <span className={`w-2 h-2 rounded-full ${isOpenNow() ? 'bg-emerald-400 animate-ping' : 'bg-red-500'}`} />
                <span>{isOpenNow() ? 'OPEN NOW • READY FOR GAMING' : 'CLOSED NOW • OPENS 10 AM'}</span>
              </div>

              <div className="space-y-6 text-sm text-[#F5F5FA]">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#FF2E63] shrink-0 mt-1" />
                  <div>
                    <h5 className="font-display font-bold text-base uppercase">Arena Address</h5>
                    <p className="text-xs text-[#8B8B9A] mt-1">
                      CyberZone Arena, 3rd Floor, Nexus Cyber Mall, MG Road, Tech District, Bangalore
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-[#00E5FF] shrink-0 mt-1" />
                  <div>
                    <h5 className="font-display font-bold text-base uppercase">Daily Hours</h5>
                    <p className="text-xs text-[#8B8B9A] mt-1">
                      Monday – Thursday: 10:00 AM – 02:00 AM<br />
                      Friday – Sunday: 24 Hours Non-stop Gaming
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#9D4EDD] shrink-0 mt-1" />
                  <div>
                    <h5 className="font-display font-bold text-base uppercase">Front Desk Contact</h5>
                    <p className="text-xs text-[#8B8B9A] mt-1">
                      +91 98765 43210 • squad@cyberzone.gg
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <NeonButton variant="primary" className="w-full" onClick={() => navigate('/booking')}>
                BOOK RIG IN ADVANCE
              </NeonButton>
            </div>
          </GlassCard>

          <div className="relative rounded-2xl overflow-hidden border border-[#00E5FF]/40 shadow-[0_0_30px_rgba(0,229,255,0.2)] bg-[#121218] min-h-[350px] flex items-center justify-center p-8 text-center">
            <div className="absolute inset-0 bg-cyber-grid opacity-30" />
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-full bg-[#FF2E63]/20 border border-[#FF2E63] flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_#FF2E63]">
                <MapPin className="w-8 h-8 text-[#FF2E63] animate-bounce" />
              </div>
              <h4 className="font-display font-black text-xl text-white uppercase">CYBERZONE BANGALORE ARENA</h4>
              <p className="text-xs text-[#8B8B9A] max-w-sm mx-auto mt-2 font-mono">
                Nexus Cyber Mall, 3rd Floor • Underground Parking Available
              </p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 mt-6 text-xs font-mono text-[#00E5FF] hover:underline"
              >
                Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 
        ========================================================
        8. FINAL CTA BANNER (id="cta-final")
        ========================================================
      */}
      <section id="cta-final" className="py-20 px-6 sm:px-8 max-w-7xl mx-auto border-t border-white/[0.06]">
        <div className="relative rounded-3xl p-10 sm:p-16 bg-gradient-to-r from-[#FF2E63]/20 via-[#121218] to-[#9D4EDD]/20 border border-[#FF2E63]/50 shadow-[0_0_50px_rgba(255,46,99,0.3)] text-center overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase tracking-tight text-glow-pink">
              READY TO LEVEL UP?
            </h2>
            <p className="text-xs sm:text-sm text-[#8B8B9A] mt-3 font-sans leading-relaxed">
              Reserve your RTX 4080 rig or PS5 OLED lounge in less than 60 seconds. Instant confirmation & slot lock.
            </p>
            <div className="mt-8 flex justify-center">
              <NeonButton variant="primary" icon={<ArrowRight className="w-4 h-4" />} onClick={() => navigate('/booking')}>
                BOOK YOUR GAMING RIG NOW
              </NeonButton>
            </div>
          </div>
        </div>
      </section>

      {/* 30-Second Arena Virtual Tour Modal */}
      <Modal isOpen={tourModalOpen} onClose={() => setTourModalOpen(false)} title="30-Second CyberZone Arena Tour" maxWidth="2xl">
        <div className="space-y-4">
          <div className="relative rounded-xl overflow-hidden border border-[#00E5FF]/40 shadow-2xl bg-black aspect-video flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80"
              alt="Arena Tour Preview"
              className="w-full h-full object-cover filter brightness-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-transparent to-transparent flex flex-col justify-end p-6">
              <span className="px-3 py-1 rounded-full bg-[#00E5FF] text-black font-mono text-[10px] font-bold w-fit mb-2">
                4K VIRTUAL TOUR ACTIVE
              </span>
              <h4 className="font-display font-black text-xl text-white uppercase">
                Welcome to CyberZone Arena
              </h4>
              <p className="text-xs text-[#8B8B9A] mt-1">
                48 RTX 4080 Rigs • PS5 OLED Lounge • VR Free-Roam Pods • Cyber Bar
              </p>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <NeonButton variant="primary" onClick={() => { setTourModalOpen(false); navigate('/booking'); }}>
              RESERVE YOUR SLOT
            </NeonButton>
          </div>
        </div>
      </Modal>

    </div>
  );
};
