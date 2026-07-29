import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  CheckCircle, Monitor, Tv, Headset, Disc, Users, Calendar as CalendarIcon, 
  Clock, User, Phone, Mail, ArrowRight, ArrowLeft, ShieldCheck, Sparkles 
} from 'lucide-react';

import { useBookingStore, StationType } from '../store/useBookingStore';
import { SectionHeading } from '../components/ui/SectionHeading';
import { PageContainer } from '../components/ui/PageContainer';
import { GlassCard } from '../components/ui/GlassCard';
import { NeonButton } from '../components/ui/NeonButton';

export const Booking: React.FC = () => {
  const navigate = useNavigate();
  const {
    step, setStep, nextStep, prevStep,
    stationType, setStationType,
    date, setDate,
    timeSlot, setTimeSlot,
    durationHours, setDurationHours,
    playerCount, setPlayerCount,
    customerName, customerPhone, customerEmail, setCustomerDetails,
    resetBooking
  } = useBookingStore();

  const [formErrors, setFormErrors] = useState<{ name?: string; phone?: string; email?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingId, setBookingId] = useState<string>('');

  const stationOptions: { type: StationType; name: string; icon: React.ReactNode; rate: number; desc: string }[] = [
    { type: 'pc', name: 'PC Battle Rig', icon: <Monitor className="w-6 h-6" />, rate: 120, desc: 'RTX 4080 GPU, 240Hz Display, Mech Keyboard' },
    { type: 'ps5', name: 'PS5 OLED Lounge', icon: <Tv className="w-6 h-6" />, rate: 150, desc: '65" 4K OLED, Recliner Couch, DualSense' },
    { type: 'vr', name: 'VR Arena Pod', icon: <Headset className="w-6 h-6" />, rate: 250, desc: 'Meta Quest 3 untethered 10x10ft space' },
    { type: 'racing', name: 'Racing Sim Cockpit', icon: <Disc className="w-6 h-6" />, rate: 200, desc: 'Direct-drive wheel, 49" ultrawide display' },
    { type: 'squad', name: 'Squad LAN Pod (5 Rigs)', icon: <Users className="w-6 h-6" />, rate: 500, desc: '5 synchronized side-by-side rigs in glass pod' },
  ];

  const timeSlots = [
    { time: '10:00', label: '10:00 AM', status: 'available' },
    { time: '12:00', label: '12:00 PM', status: 'available' },
    { time: '14:00', label: '02:00 PM', status: 'available' },
    { time: '16:00', label: '04:00 PM', status: 'booked' },
    { time: '18:00', label: '06:00 PM', status: 'available' },
    { time: '20:00', label: '08:00 PM', status: 'available' },
    { time: '22:00', label: '10:00 PM', status: 'available' },
    { time: '00:00', label: '12:00 AM', status: 'available' }
  ];

  const selectedStationObj = stationOptions.find(s => s.type === stationType) || stationOptions[0];
  const totalPrice = selectedStationObj.rate * durationHours * (stationType === 'squad' ? 1 : playerCount);

  const validateForm = () => {
    const errors: { name?: string; phone?: string; email?: string } = {};
    if (!customerName.trim()) errors.name = 'Full name is required';
    if (!customerPhone.trim() || customerPhone.length < 10) errors.phone = 'Valid 10-digit phone number is required';
    if (!customerEmail.trim() || !customerEmail.includes('@')) errors.email = 'Valid email address is required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmitBooking = async () => {
    if (!validateForm()) return;
    setIsSubmitting(true);

    await new Promise((res) => setTimeout(res, 1200));

    const generatedId = `CZ-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingId(generatedId);
    setIsSubmitting(false);
    setStep(5);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-[#F5F5FA] pt-28 pb-24">
      <PageContainer>

        {/* Section Heading */}
        <SectionHeading
          kicker="RESERVE YOUR RIG"
          title="Tactical Booking Engine"
          subtitle="Lock in your station, date, duration and squad size in 5 simple steps."
        />

        {/* Stepper Header */}
        <div className="max-w-3xl mx-auto mb-12 flex items-center justify-between relative">
          <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-white/10 -translate-y-1/2 -z-0" />
          {[1, 2, 3, 4, 5].map((num) => {
            const isDone = step > num;
            const isCurrent = step === num;
            return (
              <div key={num} className="relative z-10 flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full font-mono font-bold text-xs flex items-center justify-center transition-all ${
                    isDone
                      ? 'bg-[#00E5FF] text-black shadow-[0_0_15px_#00E5FF]'
                      : isCurrent
                      ? 'bg-[#FF2E63] text-white shadow-[0_0_20px_#FF2E63] border-2 border-white'
                      : 'bg-[#121218] border border-white/20 text-[#8B8B9A]'
                  }`}
                >
                  {isDone ? '✓' : num}
                </div>
                <span className="text-[10px] font-mono text-[#8B8B9A] mt-2 hidden sm:block">
                  {['Station', 'Date/Time', 'Duration', 'Contact', 'Confirmed'][num - 1]}
                </span>
              </div>
            );
          })}
        </div>

        {/* Main Booking Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Left Interactive Form (Steps 1 to 5) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* STEP 1: SELECT STATION TYPE */}
            {step === 1 && (
              <GlassCard glow="pink" className="space-y-6">
                <h3 className="font-display font-black text-xl text-white uppercase tracking-wide">
                  Step 1: Choose Your Gaming Hardware
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {stationOptions.map((opt) => {
                    const isSelected = stationType === opt.type;
                    return (
                      <div
                        key={opt.type}
                        onClick={() => setStationType(opt.type)}
                        className={`p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? 'bg-[#FF2E63]/15 border-[#FF2E63] shadow-[0_0_20px_rgba(255,46,99,0.3)]'
                            : 'bg-[#0A0A0F] border-white/10 hover:border-white/30'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className={`p-2.5 rounded-lg ${isSelected ? 'bg-[#FF2E63] text-white' : 'bg-[#121218] text-[#8B8B9A]'}`}>
                            {opt.icon}
                          </div>
                          <span className="text-xs font-mono text-[#00E5FF] font-bold">₹{opt.rate} / hr</span>
                        </div>
                        <div>
                          <h4 className="font-display font-bold text-base text-white uppercase">{opt.name}</h4>
                          <p className="text-xs text-[#8B8B9A] mt-1 font-sans">{opt.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-end pt-4">
                  <NeonButton variant="primary" icon={<ArrowRight className="w-4 h-4" />} onClick={nextStep}>
                    NEXT: DATE & TIME
                  </NeonButton>
                </div>
              </GlassCard>
            )}

            {/* STEP 2: SELECT DATE & TIME SLOT */}
            {step === 2 && (
              <GlassCard glow="purple" className="space-y-6">
                <h3 className="font-display font-black text-xl text-white uppercase tracking-wide">
                  Step 2: Pick Date & Time Slot
                </h3>

                <div>
                  <label className="text-xs font-mono text-[#8B8B9A] uppercase block mb-2">Select Booking Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full sm:w-auto px-4 py-3 rounded-xl bg-[#0A0A0F] border border-white/20 text-sm font-mono text-white focus:border-[#9D4EDD]"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-[#8B8B9A] uppercase block mb-3">Select Start Time Slot</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {timeSlots.map((slot) => {
                      const isSelected = timeSlot === slot.time;
                      const isBooked = slot.status === 'booked';
                      return (
                        <button
                          key={slot.time}
                          disabled={isBooked}
                          onClick={() => setTimeSlot(slot.time)}
                          className={`py-3 px-2 rounded-xl text-xs font-mono transition-all border ${
                            isBooked
                              ? 'bg-[#121218]/50 border-white/5 text-gray-600 cursor-not-allowed line-through'
                              : isSelected
                              ? 'bg-[#9D4EDD] text-white border-white shadow-[0_0_15px_#9D4EDD]'
                              : 'bg-[#0A0A0F] border-white/10 text-[#8B8B9A] hover:text-white hover:border-[#9D4EDD]'
                          }`}
                        >
                          {slot.label} {isBooked && '(BOOKED)'}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <NeonButton variant="ghost" icon={<ArrowLeft className="w-4 h-4" />} onClick={prevStep}>
                    BACK
                  </NeonButton>
                  <NeonButton variant="primary" icon={<ArrowRight className="w-4 h-4" />} onClick={nextStep}>
                    NEXT: DURATION & PLAYERS
                  </NeonButton>
                </div>
              </GlassCard>
            )}

            {/* STEP 3: DURATION & PLAYERS */}
            {step === 3 && (
              <GlassCard glow="cyan" className="space-y-6">
                <h3 className="font-display font-black text-xl text-white uppercase tracking-wide">
                  Step 3: Duration & Players Count
                </h3>

                <div>
                  <label className="text-xs font-mono text-[#8B8B9A] uppercase block mb-3">Duration (Hours)</label>
                  <div className="flex flex-wrap gap-3">
                    {[1, 2, 3, 5, 8].map((hr) => (
                      <button
                        key={hr}
                        onClick={() => setDurationHours(hr)}
                        className={`px-5 py-2.5 rounded-xl font-mono text-xs font-bold border transition-all ${
                          durationHours === hr
                            ? 'bg-[#00E5FF] text-black border-white shadow-[0_0_15px_#00E5FF]'
                            : 'bg-[#0A0A0F] border-white/10 text-[#8B8B9A] hover:text-white'
                        }`}
                      >
                        {hr} {hr === 1 ? 'HOUR' : 'HOURS'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono text-[#8B8B9A] uppercase block mb-3">Number of Players / Rigs</label>
                  <div className="flex items-center gap-4">
                    {[1, 2, 3, 4, 5].map((cnt) => (
                      <button
                        key={cnt}
                        onClick={() => setPlayerCount(cnt)}
                        className={`w-12 h-12 rounded-xl font-mono text-sm font-bold border transition-all ${
                          playerCount === cnt
                            ? 'bg-[#FF2E63] text-white border-white shadow-[0_0_15px_#FF2E63]'
                            : 'bg-[#0A0A0F] border-white/10 text-[#8B8B9A] hover:text-white'
                        }`}
                      >
                        {cnt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <NeonButton variant="ghost" icon={<ArrowLeft className="w-4 h-4" />} onClick={prevStep}>
                    BACK
                  </NeonButton>
                  <NeonButton variant="primary" icon={<ArrowRight className="w-4 h-4" />} onClick={nextStep}>
                    NEXT: CONTACT DETAILS
                  </NeonButton>
                </div>
              </GlassCard>
            )}

            {/* STEP 4: CONTACT DETAILS & CONFIRM PAYMENT STUB */}
            {step === 4 && (
              <GlassCard glow="pink" className="space-y-6">
                <h3 className="font-display font-black text-xl text-white uppercase tracking-wide">
                  Step 4: Contact & Squad Details
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-mono text-[#8B8B9A] uppercase block mb-1">Full Gamer Name</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B8B9A]" />
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerDetails({ name: e.target.value, phone: customerPhone, email: customerEmail })}
                        placeholder="e.g. Vikram Sharma"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#0A0A0F] border border-white/10 text-sm text-white focus:border-[#FF2E63] font-mono"
                      />
                    </div>
                    {formErrors.name && <span className="text-[11px] font-mono text-red-500 mt-1 block">{formErrors.name}</span>}
                  </div>

                  <div>
                    <label className="text-xs font-mono text-[#8B8B9A] uppercase block mb-1">Phone Number (SMS Confirmation)</label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B8B9A]" />
                      <input
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerDetails({ name: customerName, phone: e.target.value, email: customerEmail })}
                        placeholder="e.g. 9876543210"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#0A0A0F] border border-white/10 text-sm text-white focus:border-[#FF2E63] font-mono"
                      />
                    </div>
                    {formErrors.phone && <span className="text-[11px] font-mono text-red-500 mt-1 block">{formErrors.phone}</span>}
                  </div>

                  <div>
                    <label className="text-xs font-mono text-[#8B8B9A] uppercase block mb-1">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B8B9A]" />
                      <input
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerDetails({ name: customerName, phone: customerPhone, email: e.target.value })}
                        placeholder="e.g. gamer@cyberzone.gg"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#0A0A0F] border border-white/10 text-sm text-white focus:border-[#FF2E63] font-mono"
                      />
                    </div>
                    {formErrors.email && <span className="text-[11px] font-mono text-red-500 mt-1 block">{formErrors.email}</span>}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#0A0A0F] border border-white/10 text-xs font-mono text-[#8B8B9A]">
                  🔒 256-bit Encrypted Reservation. Pay online or at venue desk upon arrival.
                </div>

                <div className="flex items-center justify-between pt-4">
                  <NeonButton variant="ghost" icon={<ArrowLeft className="w-4 h-4" />} onClick={prevStep}>
                    BACK
                  </NeonButton>
                  <NeonButton variant="primary" disabled={isSubmitting} onClick={handleSubmitBooking}>
                    {isSubmitting ? 'PROCESSING RESERVATION...' : 'CONFIRM & LOCK RIG'}
                  </NeonButton>
                </div>
              </GlassCard>
            )}

            {/* STEP 5: CONFIRMATION SCREEN */}
            {step === 5 && (
              <GlassCard glow="pink" className="text-center py-12 space-y-6">
                <div className="w-20 h-20 rounded-full bg-[#00E5FF]/20 border border-[#00E5FF] flex items-center justify-center mx-auto text-[#00E5FF] shadow-[0_0_30px_#00E5FF] animate-bounce">
                  <CheckCircle className="w-10 h-10" />
                </div>

                <div>
                  <span className="text-xs font-mono text-[#00E5FF] uppercase font-bold tracking-widest">
                    RESERVATION CONFIRMED
                  </span>
                  <h2 className="font-display font-black text-3xl sm:text-4xl text-white uppercase mt-1">
                    Rig Locked &amp; Ready
                  </h2>
                  <div className="inline-block mt-3 px-4 py-1.5 rounded-full bg-[#121218] border border-[#FF2E63] text-sm font-mono text-[#FF2E63]">
                    BOOKING ID: {bookingId}
                  </div>
                </div>

                <div className="max-w-md mx-auto p-5 rounded-2xl bg-[#0A0A0F] border border-white/10 text-left text-xs font-mono space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[#8B8B9A]">Station:</span>
                    <span className="text-white font-bold">{selectedStationObj.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8B8B9A]">Date &amp; Time:</span>
                    <span className="text-white font-bold">{date} @ {timeSlot}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8B8B9A]">Duration / Players:</span>
                    <span className="text-white font-bold">{durationHours} Hrs • {playerCount} Player(s)</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-white/10">
                    <span className="text-[#8B8B9A]">Total Amount:</span>
                    <span className="text-[#00E5FF] font-bold text-sm">₹{totalPrice}</span>
                  </div>
                </div>

                <div className="flex flex-wrap justify-center gap-4 pt-4">
                  <NeonButton variant="primary" onClick={() => navigate('/')}>
                    RETURN TO HOMEPAGE
                  </NeonButton>
                  <NeonButton variant="outline" onClick={resetBooking}>
                    BOOK ANOTHER RIG
                  </NeonButton>
                </div>
              </GlassCard>
            )}
          </div>

          {/* Right Sticky Summary Panel (Desktop) */}
          <div className="space-y-6">
            <GlassCard glow="cyan" className="sticky top-28 space-y-6">
              <h4 className="font-display font-black text-base text-white uppercase tracking-wider border-l-2 border-[#00E5FF] pl-2.5">
                Reservation Summary
              </h4>

              <div className="space-y-4 text-xs font-mono">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <span className="text-[#8B8B9A]">STATION</span>
                  <span className="text-white font-bold">{selectedStationObj.name}</span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <span className="text-[#8B8B9A]">DATE</span>
                  <span className="text-white font-bold">{date}</span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <span className="text-[#8B8B9A]">TIME SLOT</span>
                  <span className="text-[#00E5FF] font-bold">{timeSlot}</span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <span className="text-[#8B8B9A]">DURATION</span>
                  <span className="text-white font-bold">{durationHours} Hours</span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <span className="text-[#8B8B9A]">PLAYERS</span>
                  <span className="text-white font-bold">{playerCount} Player(s)</span>
                </div>

                <div className="pt-2 flex items-baseline justify-between">
                  <span className="text-sm font-bold text-white">TOTAL COST</span>
                  <span className="font-display font-black text-3xl text-[#FF2E63] text-glow-pink">
                    ₹{totalPrice}
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#0A0A0F] border border-[#00E5FF]/30 text-[11px] font-mono text-[#00E5FF] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Instant slot lock guarantee. Zero cancellation penalty up to 2 hours prior.</span>
              </div>
            </GlassCard>
          </div>
        </div>

      </PageContainer>
    </div>
  );
};
