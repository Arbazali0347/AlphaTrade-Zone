import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Terminal,
  ArrowRight,
  ShoppingCart,
  ShieldCheck,
  TrendingUp,
  Zap,
} from 'lucide-react';
import tazCadetLogo from '../assets/taz-cadet-pro.webp';
import tazCadetVideo from '../assets/cadetpro.mp4';

const SubtleGrid = () => (
  <svg
    className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <pattern
        id="taz-grid"
        width="40"
        height="40"
        patternUnits="userSpaceOnUse"
      >
        <path
          d="M 40 0 L 0 0 0 40"
          fill="none"
          stroke="#93C5FD"
          strokeWidth="0.6"
        />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#taz-grid)" />
  </svg>
);

const CornerAccent = ({ position }) => {
  const corners = {
    tl: 'top-3 left-3 border-t-2 border-l-2 rounded-tl-md',
    tr: 'top-3 right-3 border-t-2 border-r-2 rounded-tr-md',
    bl: 'bottom-3 left-3 border-b-2 border-l-2 rounded-bl-md',
    br: 'bottom-3 right-3 border-b-2 border-r-2 rounded-br-md',
  };
  return (
    <div
      className={`absolute w-4 h-4 border-[#93C5FD]/40 pointer-events-none ${corners[position]}`}
    />
  );
};

const StatPill = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#070B14]/85 border border-[#93C5FD]/20">
    <Icon className="w-3.5 h-3.5 text-[#60A5FA] shrink-0" />
    <span className="text-[11px] sm:text-xs font-medium text-slate-400">
      {label}:
    </span>
    <span className="text-[11px] sm:text-xs font-semibold text-white">
      {value}
    </span>
  </div>
);

const CourseCadetFeature = () => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const desktopVideoRef = useRef(null);

  useEffect(() => {
    if (desktopVideoRef.current) {
      if (isHovered) {
        desktopVideoRef.current.currentTime = 0;
        desktopVideoRef.current
          .play()
          .catch((err) => console.log('Hover video play blocked:', err));
      } else {
        desktopVideoRef.current.pause();
      }
    }
  }, [isHovered]);

  const handleBuyNow = () => {
    const whatsappUrl =
      'https://wa.me/923152939539?text=Hello%20Trade%20Alpha%20Zone,%20I%20want%20to%20buy%20the%20TAZ%20Cadet%20Pro%20Software.';
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="w-full py-14 md:py-20 px-4 sm:px-8 md:px-12 lg:px-16 bg-[#070B14] text-white relative overflow-hidden border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full"
        >
          {/* Main Feature Card */}
          <div className="relative w-full grid grid-cols-1 md:grid-cols-12 items-stretch bg-[#0B1222] border border-[#93C5FD]/25 rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
            <SubtleGrid />
            <CornerAccent position="tl" />
            <CornerAccent position="tr" />
            <CornerAccent position="bl" />
            <CornerAccent position="br" />

            {/* ======== LEFT MEDIA PANEL ======== */}
            <div className="md:col-span-5 relative flex flex-col items-center justify-center p-7 sm:p-10 border-b md:border-b-0 md:border-r border-[#93C5FD]/15 bg-[#070B14]/45">
              <div
                className="relative p-1.5 rounded-2xl bg-[#0B1222] border border-[#93C5FD]/30 w-full max-w-[230px] sm:max-w-[260px] aspect-square overflow-hidden cursor-pointer shadow-lg"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                {/* 1. MOBILE VIDEO VIEW */}
                <video
                  src={tazCadetVideo}
                  muted
                  loop
                  playsInline
                  autoPlay
                  className="absolute inset-0 w-full h-full object-cover rounded-xl block md:hidden z-10"
                />

                {/* 2. DESKTOP HOVER VIDEO VIEW */}
                <video
                  ref={desktopVideoRef}
                  src={tazCadetVideo}
                  muted
                  loop
                  playsInline
                  className={`absolute inset-0 w-full h-full object-cover rounded-xl transition-opacity duration-300 z-10 hidden md:block ${
                    isHovered
                      ? 'opacity-100'
                      : 'opacity-0 pointer-events-none'
                  }`}
                />

                {/* 3. DESKTOP DEFAULT IMAGE */}
                <img
                  src={tazCadetLogo}
                  alt="TAZ Cadet Pro"
                  className={`w-full h-full rounded-xl object-contain hidden md:block transition-opacity duration-300 ${
                    isHovered ? 'opacity-0' : 'opacity-100'
                  }`}
                />
              </div>

              {/* Active Status Badge */}
              <div className="relative z-10 mt-5 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#93C5FD]/10 border border-[#93C5FD]/25">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#60A5FA] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#93C5FD]" />
                </span>
                <span className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#93C5FD] uppercase">
                  System Active
                </span>
              </div>
            </div>

            {/* ======== RIGHT CONTENT PANEL ======== */}
            <div className="md:col-span-7 flex flex-col justify-center space-y-5 sm:space-y-6 p-6 sm:p-10 md:p-12 z-10 text-left">
              {/* Top Badges */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#93C5FD] bg-[#93C5FD]/10 px-3 py-1 rounded-full border border-[#93C5FD]/25">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Trading Software</span>
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-white bg-white/[0.06] border border-white/15 px-3 py-1 rounded-full">
                  <Zap className="w-3.5 h-3.5 text-[#60A5FA]" />
                  <span>Pro Edition</span>
                </span>
              </div>

              {/* Heading */}
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                  Trade Alpha Zone
                </p>
                <h2 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-[1.1] text-white">
                  TAZ CADET{' '}
                  <span className="text-[#60A5FA]">INTELLIGENCE</span>{' '}
                  <span className="text-lg sm:text-2xl font-bold text-[#93C5FD] align-middle">
                    PRO
                  </span>
                </h2>
              </div>

              {/* Clear & Easy Description */}
              <p className="text-slate-300 text-sm sm:text-[15px] leading-relaxed max-w-xl border-l-2 border-[#93C5FD] pl-4">
                Chart par lines khainchne aur confusing indicators se aage barhein.{' '}
                <span className="font-semibold text-white">TAZ Cadet Pro</span>{' '}
                aap ko clear market setups, key levels, aur disciplined trade planning mein madad deta hai taake aap aasani aur confidence ke saath chart samajh sakein.
              </p>

              {/* Key Highlights Row */}
              <div className="flex flex-wrap gap-2.5">
                <StatPill icon={TrendingUp} label="Focus" value="Market Structure" />
                <StatPill icon={ShieldCheck} label="Version" value="v2.0 Pro" />
                <StatPill icon={Zap} label="Alerts" value="Clear Setups" />
              </div>

              {/* Divider */}
              <div className="h-px bg-white/[0.08]" />

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  onClick={() => navigate('/software/autosignal-x')}
                  className="px-6 py-3 rounded-xl bg-[#070B14] hover:bg-white/[0.06] text-slate-200 hover:text-white border border-white/20 hover:border-[#93C5FD]/50 transition-all duration-200 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer"
                >
                  <span>Get More Details</span>
                  <ArrowRight className="w-4 h-4 text-[#93C5FD]" />
                </button>

                <button
                  onClick={handleBuyNow}
                  className="px-7 py-3 rounded-xl bg-[#93C5FD] hover:bg-[#7DB5FC] text-[#070B14] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(147,197,253,0.2)] transition-all duration-200 active:scale-[0.98] cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Buy Now</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CourseCadetFeature;