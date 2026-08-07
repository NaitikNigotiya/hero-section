import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageTransition } from './components/layout/PageTransition';
import { PwaInstallPrompt } from './components/pwa/PwaInstallPrompt';
import { Modal } from './components/ui/Modal';
import { NeonButton } from './components/ui/NeonButton';
import { GradientBackground } from './components/GradientBackground';

import { Home } from './pages/Home';
import { Games } from './pages/Games';
import { GameDetail } from './pages/GameDetail';
import { Stations } from './pages/Stations';
import { StationDetail } from './pages/StationDetail';
import { Gallery } from './pages/Gallery';
import { Booking } from './pages/Booking';
import { Reviews } from './pages/Reviews';

import { Preloader } from './components/Preloader';

import { useUIStore } from './store/useUIStore';

// Automatically scroll to the top of the page on route change
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <Home />
            </PageTransition>
          }
        />
        <Route
          path="/games"
          element={
            <PageTransition>
              <Games />
            </PageTransition>
          }
        />
        <Route
          path="/games/:id"
          element={
            <PageTransition>
              <GameDetail />
            </PageTransition>
          }
        />
        <Route
          path="/stations"
          element={
            <PageTransition>
              <Stations />
            </PageTransition>
          }
        />
        <Route
          path="/stations/:id"
          element={
            <PageTransition>
              <StationDetail />
            </PageTransition>
          }
        />
        <Route
          path="/gallery"
          element={
            <PageTransition>
              <Gallery />
            </PageTransition>
          }
        />
        <Route
          path="/booking"
          element={
            <PageTransition>
              <Booking />
            </PageTransition>
          }
        />
        <Route
          path="/reviews"
          element={
            <PageTransition>
              <Reviews />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
};

export const AppContent: React.FC = () => {
  const { toasts, removeToast, tournamentModalOpen, activeTournamentName, closeTournamentModal, addToast } = useUIStore();

  const handleTournamentRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    closeTournamentModal();
    addToast(`Registered squad for ${activeTournamentName}! Check email for match lobby details.`, 'success');
  };

  return (
    <div className="relative min-h-screen bg-[#0A0A0F] text-[#F5F5FA] selection:bg-[#FF2E63] selection:text-[#FFFFFF] font-sans antialiased overflow-x-hidden">
      {/* Site Opening Preloader */}
      <Preloader />

      <ScrollToTop />
      {/* Decorative vertical red rail on far left edge */}
      <div className="fixed top-0 bottom-0 left-0 w-[2px] bg-gradient-to-b from-[#FF2E63] via-[#9D4EDD] to-transparent z-40 opacity-70 shadow-[0_0_10px_#FF2E63]" />

      {/* Ambient Background */}
      <GradientBackground />

      {/* Navigation */}
      <Navbar />

      {/* Main Page Viewport */}
      <main className="relative z-10 flex-1 min-h-screen">
        <AnimatedRoutes />
      </main>

      {/* Footer */}
      <Footer />

      {/* PWA Install Banner */}
      <PwaInstallPrompt />

      {/* Toast Notification Container */}
      <div className="fixed top-20 right-6 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            onClick={() => removeToast(t.id)}
            className="pointer-events-auto px-4 py-3 rounded-xl bg-[#121218]/95 border border-[#FF2E63]/40 text-xs font-mono text-white shadow-[0_0_20px_rgba(255,46,99,0.4)] backdrop-blur-md flex items-center gap-3 cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-[#FF2E63] animate-pulse" />
            <span>{t.message}</span>
          </div>
        ))}
      </div>

      {/* Tournament Sign-In Modal */}
      <Modal isOpen={tournamentModalOpen} onClose={closeTournamentModal} title="Tournament Squad Registration">
        <form onSubmit={handleTournamentRegisterSubmit} className="space-y-4">
          <p className="text-xs text-[#8B8B9A] font-mono">
            Registering fireteam for: <span className="text-[#00E5FF] font-bold">{activeTournamentName}</span>
          </p>

          <div>
            <label className="text-xs font-mono text-[#8B8B9A] uppercase block mb-1">Squad / Team Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Apex Predators"
              className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0F] border border-white/10 text-sm text-white focus:border-[#FF2E63]"
            />
          </div>

          <div>
            <label className="text-xs font-mono text-[#8B8B9A] uppercase block mb-1">Captain Discord / Tag</label>
            <input
              type="text"
              required
              placeholder="e.g. Captain#1337"
              className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0F] border border-white/10 text-sm text-white focus:border-[#FF2E63]"
            />
          </div>

          <div className="pt-2 flex justify-end gap-3">
            <NeonButton variant="ghost" type="button" onClick={closeTournamentModal}>
              CANCEL
            </NeonButton>
            <NeonButton variant="primary" type="submit">
              COMPLETE REGISTRATION
            </NeonButton>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
