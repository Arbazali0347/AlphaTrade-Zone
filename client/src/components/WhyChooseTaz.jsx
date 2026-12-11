import React from 'react';
import {
  CheckCircle2,
  ArrowRight,
  GraduationCap,
  TrendingUp,
  Zap,
  ShieldCheck,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import whyChooseBg from '../assets/why-choose-taz-bg.webp';
import mobBgWhy from '../assets/mob-bg-why.webp';

const REASONS = [
  "Expert Trading Education",
  "Advanced Trading Tools",
  "Real-Time Signals & Analysis",
  "Structured Learning Path",
  "Trusted by Growing Community",
];

const PILLARS = [
  {
    icon: GraduationCap,
    title: "Professional",
    subtitle: "Trading Education",
    link: "/academy",
  },
  {
    icon: TrendingUp,
    title: "Smart",
    subtitle: "Trading Signals",
    link: "/software/autosignal-x",
  },
  {
    icon: Zap,
    title: "Powerful",
    subtitle: "Trading Tools",
    link: "/software/autosignal-x",
  },
  {
    icon: ShieldCheck,
    title: "Trusted &",
    subtitle: "Reliable Platform",
    link: "/services",
  },
];

const WhyChooseTaz = () => {
  const navigate = useNavigate();

  return (
    <section className="relative w-full overflow-hidden bg-[#070B14] text-white py-12 md:py-20 px-4 sm:px-8 md:px-12 lg:px-16 border-t border-white/[0.06]">
      
      {/* ── DESKTOP BACKGROUND IMAGE ── */}
      <div className="hidden md:block absolute inset-0 w-full h-full z-0 pointer-events-none select-none">
        <img
          src={whyChooseBg}
          alt="Why Choose Trade Alpha Zone"
          className="w-full h-full object-cover object-right opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070B14] via-[#070B14]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-[#070B14]/45" />
      </div>

      {/* ── MOBILE BACKGROUND IMAGE (mob-bg-why) ── */}
      <div className="block md:hidden absolute inset-0 w-full h-full z-0 pointer-events-none select-none">
        <img
          src={mobBgWhy}
          alt="Why Choose Trade Alpha Zone Mobile"
          className="w-full h-full object-cover object-center opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070B14]/80 via-[#070B14]/35 to-[#070B14]/90" />
      </div>

      {/* ── MAIN CONTAINER ── */}
      <div className="relative z-10 max-w-7xl mx-auto w-full space-y-8 md:space-y-12">
        
        {/* TOP EYEBROW BADGE */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-3 px-5 py-1.5 rounded-full bg-[#0B1222]/90 border border-[#93C5FD]/35 shadow-sm">
            <span className="hidden sm:inline-block w-4 h-[1px] bg-[#93C5FD]/60" />
            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.28em] text-[#93C5FD]">
              Why Choose TAZ
            </span>
            <span className="hidden sm:inline-block w-4 h-[1px] bg-[#93C5FD]/60" />
          </div>
        </div>

        {/* MAIN CONTENT ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-10">
          
          {/* LEFT COLUMN: HEADING + LIST + CTA */}
          <div className="lg:col-span-6 space-y-4 md:space-y-5 text-left">
            <div className="space-y-2">
              <h2 className="text-[2rem] sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.08] text-white">
                Why Choose{' '}
                <span className="block md:inline text-[#60A5FA]">TAZ?</span>
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm md:text-[15px] max-w-[270px] sm:max-w-xl leading-relaxed">
                We provide the right tools, education, and technology to help you learn, analyze, and trade smarter in the financial markets.
              </p>
            </div>

            {/* 5 CHECKLIST ITEMS */}
            <ul className="space-y-2.5 md:space-y-3 pt-1">
              {REASONS.map((reason, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-2.5 md:gap-3 text-slate-200 text-xs sm:text-sm md:text-[15px] font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#60A5FA] shrink-0" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>

            {/* ACTION PILL BUTTON */}
            <div className="pt-2">
              <button
                onClick={() => navigate('/academy')}
                className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-[#0B1222]/90 hover:bg-[#93C5FD] text-white hover:text-[#070B14] border border-[#93C5FD]/50 hover:border-[#93C5FD] text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-[0.98] cursor-pointer"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: SPACE FOR BACKGROUND VISUAL */}
          <div className="hidden lg:block lg:col-span-6 min-h-[260px]" />
        </div>

        {/* BOTTOM 4-CARD FEATURE STRIP (Mobile Stacked Horizontal Bars / Desktop 4-Col Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 sm:gap-4 pt-2">
          {PILLARS.map((pillar, idx) => {
            const IconComponent = pillar.icon;
            return (
              <div
                key={idx}
                onClick={() => navigate(pillar.link)}
                className="group rounded-2xl bg-[#0B1222]/90 backdrop-blur-md border border-[#93C5FD]/30 hover:border-[#93C5FD]/60 px-4 py-3.5 sm:px-5 sm:py-4.5 flex items-center justify-between lg:justify-start gap-3.5 transition-all duration-200 cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#93C5FD]/10 border border-[#93C5FD]/25 flex items-center justify-center shrink-0">
                    <IconComponent className="w-5 h-5 text-[#60A5FA]" />
                  </div>

                  {/* MOBILE VERTICAL DIVIDER LINE */}
                  <div className="h-8 w-[1px] bg-white/15 lg:hidden shrink-0" />

                  <div className="flex flex-col text-left leading-snug min-w-0">
                    <span className="text-[13px] sm:text-[14px] font-semibold text-white truncate">
                      {pillar.title}
                    </span>
                    <span className="text-[13px] sm:text-[14px] font-semibold text-[#93C5FD] truncate">
                      {pillar.subtitle}
                    </span>
                  </div>
                </div>

                {/* MOBILE RIGHT CIRCULAR ARROW */}
                <div className="lg:hidden w-8 h-8 rounded-full border border-[#93C5FD]/40 group-hover:border-[#93C5FD] group-hover:bg-[#93C5FD] flex items-center justify-center shrink-0 transition-colors">
                  <ArrowRight className="w-4 h-4 text-[#93C5FD] group-hover:text-[#070B14]" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseTaz;