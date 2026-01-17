
import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Dynamic Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-tr from-orange-400/30 to-sky-400/30 blur-2xl rounded-full animate-pulse" />
      
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative z-10 w-full h-full drop-shadow-md">
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f97316" /> {/* Orange */}
            <stop offset="100%" stopColor="#0ea5e9" /> {/* Cyan/Sky */}
          </linearGradient>
          <linearGradient id="stepGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f97316" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        {/* Arch Layers with Gradients */}
        <path d="M20 85 V 50 C 20 33.4315 33.4315 20 50 20 S 80 33.4315 80 50 V 85" stroke="url(#logoGradient)" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M28 85 V 50 C 28 37.8497 37.8497 28 50 28 S 72 37.8497 72 50 V 85" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
        <path d="M36 85 V 50 C 36 42.268 42.268 36 50 36 S 64 42.268 64 50 V 85" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
        <path d="M44 85 V 50 C 44 46.6863 46.6863 44 50 44 S 56 46.6863 56 50 V 85" stroke="#cbd5e1" strokeWidth="1" strokeLinecap="round" opacity="0.2" />
        
        {/* Bottom Steps with subtle gradient */}
        <line x1="20" y1="85" x2="80" y2="85" stroke="url(#stepGradient)" strokeWidth="4" strokeLinecap="round" />
        <line x1="28" y1="78" x2="72" y2="78" stroke="#64748b" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
        <line x1="36" y1="71" x2="64" y2="71" stroke="#94a3b8" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
        
        {/* Center 'A' */}
        <path d="M45 61 L 50 49 L 55 61 M 47.2 57 H 52.8" stroke="#334155" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

export default Logo;
