import React from "react";
import { GradientBackground } from "./components/GradientBackground";
import { FloatingParticles } from "./components/FloatingParticles";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./sections/HeroSection";
import { Footer } from "./components/Footer";

export const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#0A0A0F] text-[#F5F5FA] selection:bg-[#FF2E63] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Ambient Background & Particles */}
      <GradientBackground />
      <FloatingParticles />

      {/* Main UI Layout */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
