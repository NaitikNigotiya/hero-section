import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, X, ShieldCheck } from 'lucide-react';
import { NeonButton } from '../ui/NeonButton';

export const PwaInstallPrompt: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      // Delay prompt slightly for non-intrusive feel
      setTimeout(() => setShowPrompt(true), 3000);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setShowPrompt(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setShowPrompt(false);
  };

  return (
    <AnimatePresence>
      {showPrompt && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          className="fixed bottom-6 right-6 z-50 max-w-sm w-full p-5 rounded-2xl bg-[#121218]/95 border border-[#FF2E63]/40 shadow-[0_0_35px_rgba(255,46,99,0.35)] backdrop-blur-2xl"
        >
          <button
            onClick={handleDismiss}
            className="absolute top-3 right-3 p-1.5 rounded-full text-[#8B8B9A] hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#FF2E63]/20 border border-[#FF2E63] flex items-center justify-center text-[#FF2E63] shrink-0">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-xs font-tech text-[#00E5FF] uppercase">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>PWA INSTALLABLE</span>
              </div>
              <h4 className="font-display font-black text-base text-[#F5F5FA] uppercase tracking-wide mt-0.5">
                Install CyberZone App
              </h4>
              <p className="text-xs text-[#8B8B9A] mt-1 leading-relaxed">
                Add CyberZone to your home screen for instantaneous offline access & quick rig booking.
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <NeonButton variant="primary" onClick={handleInstallClick} className="w-full text-[11px] py-2">
              INSTALL APP
            </NeonButton>
            <button
              onClick={handleDismiss}
              className="px-3 py-2 text-xs font-mono text-[#8B8B9A] hover:text-white transition-colors"
            >
              NOT NOW
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
