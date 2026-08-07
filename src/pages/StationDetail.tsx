import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft, Monitor, Tv, Headset, Disc, Users, Trophy,
  CheckCircle2, ShieldCheck, Cpu, HardDrive, MonitorCheck,
  Headphones, Sparkles, ArrowRight, Image as ImageIcon, MapPin, Zap
} from 'lucide-react';

import { STATIONS_DATA, Station } from '../data/stationsData';
import { PageContainer } from '../components/ui/PageContainer';
import { SectionHeading } from '../components/ui/SectionHeading';
import { GlassCard } from '../components/ui/GlassCard';
import { NeonButton } from '../components/ui/NeonButton';
import { Modal } from '../components/ui/Modal';
import { StationCard } from '../components/ui/StationCard';

export const StationDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [station, setStation] = useState<Station | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    window.scrollTo(0, 0);
    const found = STATIONS_DATA.find((s) => s.id === id);
    if (found) {
      setStation(found);
      document.title = `${found.title} — CyberZone Gaming Cafe`;
    } else {
      setStation(null);
    }

    return () => {
      document.title = 'CyberZone Gaming Cafe — Game Beyond Reality';
    };
  }, [id]);

  if (!station) {
    return (
      <div className="min-h-screen bg-[#090909] pt-32 pb-24 text-center text-[#F5F5FA]">
        <PageContainer className="max-w-lg">
          <Zap className="w-12 h-12 text-[#FF2E63] mx-auto mb-4 " />
          <h2 className="font-display font-black text-2xl text-white uppercase">Station Telemetry Not Found</h2>
          <p className="text-xs text-[#8B8B9A] mt-2 font-mono">The requested gaming station slug could not be located in our hardware arsenal.</p>
          <button
            onClick={() => navigate('/stations')}
            className="mt-6 px-6 py-2.5 rounded-full bg-[#FF2E63] text-white text-xs font-subheading font-bold uppercase"
          >
            RETURN TO ARSENAL
          </button>
        </PageContainer>
      </div>
    );
  }

  const renderIcon = () => {
    switch (station.iconName) {
      case 'Monitor': return <Monitor className="w-6 h-6" />;
      case 'Tv': return <Tv className="w-6 h-6" />;
      case 'Headset': return <Headset className="w-6 h-6" />;
      case 'Disc': return <Disc className="w-6 h-6" />;
      case 'Users': return <Users className="w-6 h-6" />;
      case 'Trophy': return <Trophy className="w-6 h-6" />;
      default: return <Monitor className="w-6 h-6" />;
    }
  };

  const otherStations = STATIONS_DATA.filter((s) => s.id !== station.id);

  let accentBorder = "border-[#FF3D6E]";
  let accentText = "text-[#FF3D6E]";
  let accentBg = "bg-[#FF3D6E]";

  if (station.glow === 'purple') {
    accentBorder = "border-white/[.10]";
    accentText = "text-[#A1A1A1]";
    accentBg = "bg-[#FF3D6E]";
  } else if (station.glow === 'cyan') {
    accentBorder = "border-white/[.10]";
    accentText = "text-[#A1A1A1]";
    accentBg = "bg-[#FF3D6E]";
  }

  return (
    <div className="min-h-screen bg-[#090909] text-[#F5F5FA] pt-28 pb-24">
      <PageContainer>

        {/* Back Navigation Button */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/stations')}
            className="inline-flex items-center gap-2 text-xs font-mono text-[#8B8B9A] hover:text-[#FF2E63] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> BACK TO ALL STATIONS
          </button>
        </div>

        {/* Section Heading matching Game Details */}
        <SectionHeading
          align="left"
          kicker="STATION TELEMETRY"
          title={station.title}
          subtitle={station.tagline}
        />

        {/* Main Hero Showcase GlassCard */}
        <GlassCard glow={station.glow} className="mb-12 p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row gap-8 items-start">

            {/* Station Hero Image */}
            <div className="w-full lg:w-1/2 shrink-0 h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden border-2 border-white/10 relative group">
              <img
                src={station.heroImage}
                alt={station.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-transparent to-transparent pointer-events-none" />
              <button
                onClick={() => setSelectedImage(station.heroImage)}
                className="absolute bottom-4 right-4 px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-md border border-white/20 text-xs font-mono text-white flex items-center gap-1.5 hover:border-[#FF2E63] transition-colors"
              >
                <ImageIcon className="w-4 h-4" /> EXPAND PHOTO
              </button>
            </div>

            {/* Station Telemetry & Actions */}
            <div className="flex-1 space-y-5">
              
              {/* Badges Row */}
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                <span className={`px-3 py-1 rounded-full bg-[#151515] border ${accentBorder} ${accentText} font-bold`}>
                  {station.category}
                </span>

                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white font-bold">
                  {station.price}
                </span>

                <span className="px-3 py-1 rounded-full bg-white/[.06] border border-white/[.10]">
                  {station.availability}
                </span>
              </div>

              {/* Short & Full Summary */}
              <div>
                <h3 className="font-display font-black text-2xl text-white uppercase tracking-tight mb-2">
                  {station.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#8B8B9A] font-sans leading-relaxed">
                  {station.fullDescription}
                </p>
              </div>

              {/* Quick Specs Highlight Chips */}
              <div className="pt-2">
                <span className="text-[11px] font-mono text-[#8B8B9A] uppercase tracking-wider block mb-2 font-bold">
                  KEY HARDWARE HIGHLIGHTS
                </span>
                <div className="flex flex-wrap gap-2">
                  {station.specs.slice(0, 4).map((spec, idx) => (
                    <div key={idx} className="px-3 py-1.5 rounded-xl bg-[#151515] border border-white/10 text-xs font-mono flex items-center gap-2">
                      <span className="text-[#8B8B9A]">{spec.label}:</span>
                      <span className="text-white font-bold">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-4 border-t border-white/10">
                <NeonButton
                  variant="primary"
                  className="py-3 px-6 text-xs"
                  icon={<ArrowRight className="w-4 h-4" />}
                  onClick={() => navigate('/booking')}
                >
                  RESERVE THIS STATION NOW
                </NeonButton>

                <NeonButton
                  variant="outline"
                  className="py-3 px-6 text-xs border-white/[.10]"
                  icon={<ImageIcon className="w-4 h-4" />}
                  onClick={() => navigate('/gallery')}
                >
                  VIEW ARENA GALLERY
                </NeonButton>
              </div>

            </div>

          </div>
        </GlassCard>

        {/* 2-Column Content Grid matching Game Details Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left Column (2 Cols): Specs Table & Key Features */}
          <div className="lg:col-span-2 space-y-8">

            {/* Complete Specs Sheet GlassCard */}
            <GlassCard glow={station.glow} className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="font-display font-black text-xl text-white uppercase tracking-wide flex items-center gap-2">
                  <Cpu className={`w-5 h-5 ${accentText}`} /> Station Hardware Specifications
                </h3>
                <span className="text-xs font-mono text-[#A1A1A1]">VERIFIED 2026 SPECS</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {station.specs.map((spec, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-[#151515] border border-white/10 flex flex-col justify-between">
                    <span className="text-[11px] font-mono text-[#8B8B9A] uppercase tracking-wider block mb-1">
                      {spec.label}
                    </span>
                    <span className="text-xs font-mono text-white font-bold leading-snug">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Station Features & Amenities */}
            <GlassCard glow="cyan" className="space-y-4">
              <h3 className="font-display font-black text-xl text-white uppercase tracking-wide flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#A1A1A1]" /> Station Amenities &amp; Vibe
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {station.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-[#151515] border border-white/10">
                    <CheckCircle2 className="w-4 h-4 text-[#A1A1A1] shrink-0 mt-0.5" />
                    <span className="text-xs text-[#F5F5FA] font-sans leading-relaxed">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Photo Gallery Grid */}
            {station.gallery && station.gallery.length > 0 && (
              <GlassCard glow="purple" className="space-y-4">
                <h3 className="font-display font-black text-xl text-white uppercase tracking-wide flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-[#A1A1A1]" /> Station Photo Gallery
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {station.gallery.map((imgUrl, idx) => (
                    <div
                      key={idx}
                      onClick={() => setSelectedImage(imgUrl)}
                      className="h-40 rounded-xl overflow-hidden border border-white/10 hover:border-white/[.10] transition-all cursor-pointer group relative"
                    >
                      <img src={imgUrl} alt={`Station Gallery ${idx}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-xs font-mono text-white">
                        ENLARGE
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            )}

          </div>

          {/* Right Column: Station Booking Sidebar */}
          <div className="space-y-6">

            {/* Booking Sidebar GlassCard */}
            <GlassCard glow={station.glow} className="space-y-6">
              <h4 className="font-card-heading font-bold text-base text-white uppercase tracking-wider border-l-2 border-[#FF2E63] pl-2.5">
                Reserve Station
              </h4>

              <div className="space-y-4 text-xs">
                <div className="p-3 rounded-xl bg-[#090909] border border-white/10 flex items-center justify-between">
                  <span className="text-[#8B8B9A] font-small-label">RATE</span>
                  <span className="text-[#FF2E63] font-price text-sm">{station.price}</span>
                </div>

                <div className="p-3 rounded-xl bg-[#090909] border border-white/10 flex items-center justify-between">
                  <span className="text-[#8B8B9A] font-small-label">AVAILABILITY</span>
                  <span className="text-[#A1A1A1] font-small-label font-bold">{station.availability}</span>
                </div>

                <div className="p-3 rounded-xl bg-[#090909] border border-white/10 flex items-center justify-between">
                  <span className="text-[#8B8B9A] font-small-label">LOCATION</span>
                  <span className="text-white font-small-label font-bold">CyberZone Arena, Bangalore</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-3">
                <NeonButton variant="primary" className="w-full" onClick={() => navigate('/booking')}>
                  BOOK THIS RIG NOW
                </NeonButton>
                <NeonButton variant="outline" className="w-full text-xs" onClick={() => navigate('/stations')}>
                  EXPLORE OTHER STATIONS
                </NeonButton>
              </div>
            </GlassCard>

            {/* Location & Support */}
            <GlassCard glow="cyan" className="space-y-3 text-xs font-mono text-[#8B8B9A]">
              <div className="flex items-center gap-2 text-white font-bold font-display text-sm uppercase">
                <MapPin className="w-4 h-4 text-[#A1A1A1]" /> Station Walk-in Info
              </div>
              <p>
                Walk-ins are welcome daily from 10:00 AM to 02:00 AM. Advance online reservations guarantee zero wait time during peak evening hours (6 PM – 11 PM).
              </p>
            </GlassCard>

          </div>

        </div>

        {/* Explore Other Stations Section */}
        <div className="mt-16 pt-12 border-t border-white/10 space-y-6">
          <SectionHeading
            align="left"
            kicker="EXPLORE ARSENAL"
            title="Other Gaming Stations"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherStations.slice(0, 3).map((st) => (
              <StationCard key={st.id} station={st} />
            ))}
          </div>
        </div>

      </PageContainer>

      {/* Lightbox Modal */}
      <Modal isOpen={Boolean(selectedImage)} onClose={() => setSelectedImage(null)} maxWidth="4xl">
        {selectedImage && (
          <div className="text-center">
            <img src={selectedImage} alt="Station" className="w-full h-auto rounded-xl object-contain max-h-[85vh] mx-auto" />
          </div>
        )}
      </Modal>
    </div>
  );
};

