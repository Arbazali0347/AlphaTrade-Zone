import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, TrendingUp, Settings, ArrowRight, Play } from 'lucide-react';

import desktopHeroImg from "../assets/desktop-hero.webp";
import mobImage from "../assets/mobile-hero.webp";

const NewHero = ({ onWatchIntro }) => {
  const navigate = useNavigate();

  const highlights = [
    { icon: GraduationCap, label: "Trade", subLabel: "Education" },
    { icon: TrendingUp, label: "Smart", subLabel: "Signals" },
    { icon: Settings, label: "Advanced", subLabel: "Tools" },
  ];

  return (
    <section className="relative w-full min-h-[calc(100dvh-6rem)] flex flex-col justify-between overflow-hidden bg-[#070B14] text-white pt-3 pb-5 md:pt-8 md:pb-12 lg:pt-10 lg:pb-14 px-4 sm:px-8 md:px-12 lg:px-16">

      {/* ── DESKTOP BACKGROUND IMAGE ── */}
      <div className="hidden md:block absolute inset-0 w-full h-full z-0 pointer-events-none select-none">
        <img
          src={desktopHeroImg}
          alt="Trade Alpha Zone Desktop"
          className="w-full h-full object-cover object-[75%_center] lg:object-right opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070B14] via-[#070B14]/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-[#070B14]/35" />
      </div>

      {/* ── MOBILE BACKGROUND IMAGE ── */}
      <div className="block md:hidden absolute inset-0 w-full h-full z-0 pointer-events-none select-none">
        <img
          src={mobImage}
          alt="Trade Alpha Zone Mobile"
          className="w-full h-full object-cover object-center opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070B14]/85 via-[#070B14]/20 to-[#070B14]/90" />
      </div>

      {/* ── MAIN HERO CONTENT CONTAINER ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex-1 flex flex-col justify-between">

        {/* TOP / MAIN CONTENT BLOCK */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full md:max-w-[62%] lg:max-w-[54%] flex flex-col items-start text-left"
        >
          {/* 1. FOUR-LINE HEADLINE */}
          <h1 className="text-[1.65rem] sm:text-4xl md:text-5xl lg:text-[3.55rem] xl:text-[4rem] font-extrabold tracking-tight leading-[1.08] uppercase">
            <span className="text-[#60A5FA]">LEARN</span>{' '}
            <span className="text-white">TRADING.</span>
            <br />
            <span className="text-white">FOLLOW</span>{' '}
            <span className="text-[#60A5FA]">SIGNALS.</span>
            <br />
            <span className="text-white">USE</span>{' '}
            <span className="text-[#60A5FA]">SOFTWARE.</span>
            <br />
            <span className="whitespace-nowrap">
              <span className="text-white">TRADE WITH</span>{' '}
              <span className="text-[#60A5FA]">CONFIDENCE.</span>
            </span>
          </h1>

          {/* 2. ACCENT UNDERLINE BAR */}
          <div className="w-12 md:w-16 h-[2.5px] md:h-[3px] rounded-full bg-[#93C5FD] mt-3 mb-3.5 md:mt-5 md:mb-6" />

          {/* 3. THREE FEATURE PILLARS */}
          <div className="w-full max-w-md sm:max-w-lg grid grid-cols-3 items-center mb-4 md:mb-7">
            {highlights.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.subLabel}
                  className={`flex items-center gap-2 sm:gap-3 ${idx !== 0 ? 'pl-2.5 sm:pl-5 border-l border-white/25' : 'pr-1.5'
                    }`}
                >
                  <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full bg-[#0B1426] border border-[#93C5FD]/60 flex items-center justify-center shrink-0 shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
                    <IconComponent className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5 text-[#93C5FD] stroke-[2.2]" />
                  </div>
                  <div className="flex flex-col leading-tight">
                    <span className="text-[10px] sm:text-[12px] md:text-[13px] font-semibold text-white">
                      {item.label}
                    </span>
                    <span className="text-[10px] sm:text-[12px] md:text-[13px] font-semibold text-white">
                      {item.subLabel}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 4. DUAL CTA BUTTONS */}
          <div className="w-full sm:w-auto grid grid-cols-2 sm:flex items-center gap-2.5 sm:gap-4">
            <button
              onClick={() => navigate('/academy')}
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-7 py-2.5 sm:py-3.5 rounded-full bg-[#93C5FD] hover:bg-[#7DB5FC] text-[#070B14] text-[11px] sm:text-[14px] font-semibold transition-all duration-200 shadow-[0_8px_24px_rgba(147,197,253,0.22)] active:scale-[0.98] cursor-pointer"
            >
              <span>Explore TAZ</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>

            <button
              onClick={() => {
                if (onWatchIntro) {
                  onWatchIntro();
                } else {
                  navigate('/services');
                }
              }}
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-7 py-2.5 sm:py-3.5 rounded-full bg-[#070B14]/75 hover:bg-white/[0.07] text-white border border-white/25 hover:border-[#93C5FD]/60 text-[11px] sm:text-[14px] font-medium backdrop-blur-sm transition-all duration-200 active:scale-[0.98] cursor-pointer"
            >
              <span>Explore Services</span>
            </button>
          </div>
        </motion.div>

        {/* CENTER GAP ON MOBILE SO BACKGROUND ARTWORK SHOWS CLEANLY */}
        <div className="h-14 sm:h-16 md:hidden pointer-events-none" />

        {/* BOTTOM DESCRIPTION BLOCK (Mobile Framed Card / Desktop Clean Left-Bar Aligned) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full md:max-w-[62%] lg:max-w-[54%] md:mt-7"
        >
          <div className="w-full max-w-xl rounded-xl md:rounded-none bg-[#070B14]/85 md:bg-transparent backdrop-blur-md md:backdrop-blur-none border border-[#93C5FD]/25 md:border-0 p-3 sm:p-4 md:p-0">
            <div className="border-l-2 border-[#93C5FD] pl-3 sm:pl-4 space-y-1.5 md:space-y-2">
              <p className="text-slate-200 text-[10.5px] sm:text-xs md:text-[13.5px] leading-[1.45] md:leading-relaxed">
                <span className="font-semibold text-white">Trade Alpha Zone (TAZ)</span> is a trading-education and automated trade-research technology company founded by{' '}
                <span className="font-semibold text-[#93C5FD]">Hamza Kayani</span>. TAZ builds trade-intelligence systems, analytical software, market-learning frameworks, and structured trader-development programmes.
              </p>
              <p className="hidden sm:block text-slate-400 text-[11px] md:text-xs leading-relaxed">
                TAZ delivers education, research, tools, signals, forecasts, and analysis for knowledge development and independent trade decisions. TAZ does not hold client funds, execute trades, manage accounts, or operate as a broker.
              </p>
            </div>
          </div>

          {/* MOBILE BOTTOM BRAND ACCENT */}
          <div className="flex md:hidden items-center justify-center gap-3 pt-3.5">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#93C5FD]/50" />
            <span className="text-[10px] font-bold tracking-[0.42em] text-[#93C5FD]">
              TAZ
            </span>
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#93C5FD]/50" />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default NewHero;