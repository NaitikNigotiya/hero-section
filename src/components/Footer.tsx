import React from "react";
import { ShieldAlert } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#05020A]/80 backdrop-blur-lg py-10 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <ShieldAlert className="w-5 h-5 text-[#FF2D95]" />
          <span className="font-heading text-sm font-bold tracking-widest text-white uppercase">
            NEURAL<span className="text-[#FF2D95]">X</span> STUDIOS
          </span>
        </div>

        <p className="text-xs text-gray-500 font-mono text-center">
          © 2026 NEURALX INC. ALL RIGHTS RESERVED. DESIGNED FOR NEXT-GEN FRONTEND PERFORMANCE.
        </p>

        <div className="flex items-center gap-6 text-xs text-gray-400 font-medium tracking-wider">
          <a href="#" className="hover:text-white transition-colors">PRIVACY</a>
          <a href="#" className="hover:text-white transition-colors">TERMS</a>
          <a href="#" className="hover:text-white transition-colors">SYSTEM STATUS</a>
        </div>
      </div>
    </footer>
  );
};
