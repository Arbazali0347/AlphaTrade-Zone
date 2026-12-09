import React from 'react';
import { motion } from 'framer-motion';
import {
  Target,
  Layers,
  TrendingUp,
  ShoppingCart,
  FileText,
  Download,
  Cpu,
  ArrowDownRight,
} from 'lucide-react';
import PageBannerHero from '../components/PageBannerHero';
import useSEO from '../components/SEO';

import tazcadet from '../assets/TazCadet.mp4';
import cadetPdf from '../assets/taz-cadet-guide.pdf';
import cadetpro from '../assets/TAZ_CADET_PRO.pdf';
import tazprime from '../assets/Taz_Cadet_Pro.mp4';
import tazProLogo from '../assets/taz-cadet-pro.webp';
import autoSignalImage from '../assets/tazAuto.webp';

const CORE_MODULES = [
  {
    icon: Target,
    title: 'TAZ Scout',
    useCase: 'Market Structure & Flow Mapping',
    desc: 'Helps identify key price levels, liquidity zones, and structural shifts on charts so traders can spot high-context setups faster.',
  },
  {
    icon: Layers,
    title: 'TAZ Tratry',
    useCase: 'Rule-Based Strategy Structure',
    desc: 'Turns chart ideas into a clear, repeatable rule checklist with defined entry zones, invalidation levels, and targets.',
  },
  {
    icon: TrendingUp,
    title: 'Auto Trading',
    useCase: 'Disciplined Trade Execution',
    desc: 'Supports automated signal and order execution based on predefined rules, helping reduce emotional hesitation and manual errors.',
  },
];

const PRIME_FEATURES = [
  {
    num: '01',
    title: 'Liquidity & Structure Detection',
    desc: 'Highlights key liquidity areas and structural shifts so traders avoid chasing late entries in noisy price action.',
  },
  {
    num: '02',
    title: 'Multi-Point Setup Validation',
    desc: 'Checks alignment across market context and price levels before highlighting a trade setup.',
  },
  {
    num: '03',
    title: 'Clear Invalidation & Risk Levels',
    desc: 'Keeps stop-loss logic and invalidation zones visible so risk stays defined on every trade.',
  },
  {
    num: '04',
    title: 'Structured Execution Workflow',
    desc: 'Supports consistent trade planning and disciplined follow-through across active trading sessions.',
  },
];

const CADET_FEATURES = [
  {
    num: '01',
    title: 'Easy Chart Settings',
    desc: 'Adjust basic inputs easily and see how signals and chart levels update right away.',
  },
  {
    num: '02',
    title: 'Step-by-Step Trade Tracking',
    desc: 'Follow a setup from entry level to target zones and review how price reacts along the way.',
  },
  {
    num: '03',
    title: 'Practical Risk Habits',
    desc: 'Practice using stop-loss levels, take-profit targets (TP1, TP2), and sensible risk-to-reward ratios.',
  },
  {
    num: '04',
    title: 'Patience & Consistency',
    desc: 'Build steady daily habits by waiting for complete setups instead of taking impulsive trades.',
  },
];

const CORE_PILLARS = [
  { label: 'Analyze', desc: 'Market Structure & Context' },
  { label: 'Validate', desc: 'Clear Rules & Risk Levels' },
  { label: 'Execute', desc: 'Disciplined Trade Flow' },
  { label: 'Review', desc: 'Consistent Improvement' },
];

const TazAutoSignal = () => {
  useSEO({
    title: 'TAZ Trading Softwares | AutoSignalX, Cadet Pro & Cadets v1.30',
    description:
      'Explore Trade Alpha Zone trading softwares including AutoSignalX, TAZ Cadet Pro, and TAZ Course Cadets v1.30 built to support structured market analysis and trading.',
    canonical: 'https://tradealphazone.com/software/autosignal-x',
  });

  const handleBuyNow = (softwareName) => {
    const text = encodeURIComponent(
      `Hello Trade Alpha Zone, I would like details and pricing for ${softwareName}.`
    );
    window.open(
      `https://api.whatsapp.com/send/?phone=03152939539&text=${text}&type=phone_number&app_absent=0`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <>
      <PageBannerHero
        badge="TAZ Trading Softwares"
        title="Trading Tools &"
        highlight="Softwares."
        description="Explore our trading software lineup designed to support market structure analysis, setup tracking, risk awareness, and disciplined execution."
        breadcrumb="TAZ-Softwares"
      />

      <div className="bg-[#070B14] text-white font-sans">
        <div className="max-w-7xl mx-auto py-12 md:py-16 px-4 sm:px-8 md:px-12 lg:px-16 space-y-16 md:space-y-20">
          {/* --- 1. AUTOSIGNALX SUITE OVERVIEW --- */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0B1222] border border-[#93C5FD]/30">
                <Cpu className="w-3.5 h-3.5 text-[#60A5FA]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#93C5FD]">
                  AutoSignalX Software Suite
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
                Smart Tools Built for{' '}
                <span className="text-[#60A5FA]">Disciplined Trading</span>
              </h2>

              <p className="text-slate-300 text-sm sm:text-[15px] leading-relaxed max-w-2xl">
                Traders use our software tools to read market structure more clearly, organize entry and invalidation levels, and follow a consistent trading process without guesswork.
              </p>

              {/* Quick Software Jump Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <a
                  href="#prime-indicator"
                  className="rounded-2xl bg-[#0B1222] border border-[#93C5FD]/25 hover:border-[#93C5FD]/60 p-4 flex items-center justify-between gap-3 transition-colors"
                >
                  <div>
                    <span className="text-[11px] font-semibold text-[#93C5FD] block">
                      Software 01
                    </span>
                    <span className="text-sm sm:text-base font-bold text-white">
                      TAZ Cadet Pro
                    </span>
                  </div>
                  <ArrowDownRight className="w-4 h-4 text-[#60A5FA] shrink-0" />
                </a>

                <a
                  href="#cadets-suite"
                  className="rounded-2xl bg-[#0B1222] border border-white/10 hover:border-[#93C5FD]/50 p-4 flex items-center justify-between gap-3 transition-colors"
                >
                  <div>
                    <span className="text-[11px] font-semibold text-slate-400 block">
                      Software 02
                    </span>
                    <span className="text-sm sm:text-base font-bold text-white">
                      TAZ Course Cadets v1.30
                    </span>
                  </div>
                  <ArrowDownRight className="w-4 h-4 text-[#60A5FA] shrink-0" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-[360px] aspect-square rounded-3xl bg-[#0B1222] border border-[#93C5FD]/25 p-5 flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
              >
                <img
                  src={autoSignalImage}
                  alt="TAZ AutoSignalX Trading Software"
                  className="w-full h-full object-contain rounded-2xl"
                />
              </motion.div>
            </div>
          </section>

          {/* --- 2. HOW TRADERS USE THESE MODULES (3 CLEAN CARDS) --- */}
          <section className="space-y-6 border-t border-white/[0.08] pt-12">
            <div className="max-w-2xl text-left space-y-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#93C5FD] block">
                How Traders Use Them
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Core Trading <span className="text-[#60A5FA]">Capabilities</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CORE_MODULES.map((mod) => {
                const IconComponent = mod.icon;
                return (
                  <div
                    key={mod.title}
                    className="rounded-2xl bg-[#0B1222] border border-[#93C5FD]/20 hover:border-[#93C5FD]/50 p-6 space-y-3.5 text-left transition-colors"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#93C5FD]/10 border border-[#93C5FD]/25 flex items-center justify-center">
                      <IconComponent className="w-5 h-5 text-[#60A5FA]" />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold text-[#93C5FD] block">
                        {mod.useCase}
                      </span>
                      <h3 className="text-lg font-bold text-white mt-0.5">
                        {mod.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {mod.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* --- 3. SOFTWARE 1: TAZ CADET PRO --- */}
          <section
            id="prime-indicator"
            className="scroll-mt-24 border-t border-white/[0.08] pt-14 space-y-8"
          >
            <div className="rounded-2xl sm:rounded-3xl bg-[#0B1222] border border-[#93C5FD]/25 p-6 sm:p-8 md:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-7 space-y-5 text-left">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-[#070B14] border border-[#93C5FD]/30 p-1.5 flex items-center justify-center shrink-0">
                      <img
                        src={tazProLogo}
                        alt="TAZ Cadet Pro Logo"
                        className="w-full h-full object-contain rounded-lg"
                      />
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#93C5FD] block">
                        Advanced Edition
                      </span>
                      <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                        TAZ <span className="text-[#60A5FA]">Cadet Pro</span>
                      </h2>
                    </div>
                  </div>

                  <p className="text-slate-300 text-sm sm:text-[15px] leading-relaxed">
                    Built for traders who want clearer market structure levels, setup confirmation, and defined invalidation zones on their charts to support structured trade decisions.
                  </p>

                  <div className="rounded-xl bg-[#070B14] border-l-2 border-[#93C5FD] p-4">
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Helps traders spot key price areas and manage risk rules consistently instead of reacting to random chart noise.
                    </p>
                  </div>

                  {/* Actions: Buy Now + PDF Guide */}
                  <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                    <button
                      onClick={() => handleBuyNow('TAZ Cadet Pro')}
                      className="px-6 py-3.5 rounded-xl bg-[#93C5FD] hover:bg-[#7DB5FC] text-[#070B14] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Buy Now</span>
                    </button>

                    <a
                      href={cadetpro}
                      download="TAZ_CADET_PRO.pdf"
                      className="flex-1 group flex items-center justify-between px-4 py-3 rounded-xl bg-[#070B14] hover:bg-white/[0.04] border border-white/15 hover:border-[#93C5FD]/50 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <FileText className="w-4 h-4 text-[#60A5FA] shrink-0" />
                        <div className="text-left min-w-0">
                          <p className="text-xs sm:text-sm font-semibold text-white truncate">
                            Download Cadet Pro Guide
                          </p>
                          <p className="text-[11px] text-slate-400 truncate">
                            Setup & Usage Manual (PDF)
                          </p>
                        </div>
                      </div>
                      <Download className="w-4 h-4 text-[#93C5FD] shrink-0 ml-2" />
                    </a>
                  </div>
                </div>

                {/* Video Preview */}
                <div className="lg:col-span-5 w-full">
                  <div className="w-full aspect-video rounded-2xl overflow-hidden bg-[#070B14] border border-white/10">
                    <video
                      className="w-full h-full object-cover"
                      controls
                      preload="metadata"
                    >
                      <source src={tazprime} type="video/mp4" />
                    </video>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Cadet Pro Points */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PRIME_FEATURES.map((item) => (
                <div
                  key={item.num}
                  className="rounded-2xl bg-[#0B1222] border border-white/10 p-5 flex items-start gap-4 text-left"
                >
                  <span className="text-xs font-bold text-[#070B14] bg-[#93C5FD] px-2.5 py-1 rounded-lg shrink-0 mt-0.5">
                    {item.num}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-sm sm:text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* --- 4. SOFTWARE 2: TAZ COURSE CADETS v1.30 --- */}
          <section
            id="cadets-suite"
            className="scroll-mt-24 border-t border-white/[0.08] pt-14 space-y-8"
          >
            <div className="rounded-2xl sm:rounded-3xl bg-[#0B1222] border border-white/10 p-6 sm:p-8 md:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-7 space-y-5 text-left">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#93C5FD] block">
                      Student & Beginner Friendly
                    </span>
                    <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white mt-1">
                      TAZ Course <span className="text-[#60A5FA]">Cadets v1.30</span>
                    </h2>
                  </div>

                  <p className="text-slate-300 text-sm sm:text-[15px] leading-relaxed">
                    A clean, easy-to-follow chart tool made for students and newer traders to practice reading market setups, track trade levels, and build steady habits.
                  </p>

                  <div className="rounded-xl bg-[#070B14] border-l-2 border-[#60A5FA] p-4">
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Designed to keep chart learning straightforward while helping traders practice patience, stop-loss placement, and target tracking.
                    </p>
                  </div>

                  {/* Actions: Buy Now + PDF Guide */}
                  <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                    <button
                      onClick={() => handleBuyNow('TAZ Course Cadets v1.30')}
                      className="px-6 py-3.5 rounded-xl bg-[#93C5FD] hover:bg-[#7DB5FC] text-[#070B14] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Buy Now</span>
                    </button>

                    <a
                      href={cadetPdf}
                      download="taz-cadet-guide.pdf"
                      className="flex-1 group flex items-center justify-between px-4 py-3 rounded-xl bg-[#070B14] hover:bg-white/[0.04] border border-white/15 hover:border-[#93C5FD]/50 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <FileText className="w-4 h-4 text-[#60A5FA] shrink-0" />
                        <div className="text-left min-w-0">
                          <p className="text-xs sm:text-sm font-semibold text-white truncate">
                            Download Cadet Guide
                          </p>
                          <p className="text-[11px] text-slate-400 truncate">
                            Beginner Setup Guide (PDF)
                          </p>
                        </div>
                      </div>
                      <Download className="w-4 h-4 text-[#93C5FD] shrink-0 ml-2" />
                    </a>
                  </div>
                </div>

                {/* Video Preview */}
                <div className="lg:col-span-5 w-full">
                  <div className="w-full aspect-video rounded-2xl overflow-hidden bg-[#070B14] border border-white/10">
                    <video
                      className="w-full h-full object-cover"
                      controls
                      preload="metadata"
                    >
                      <source src={tazcadet} type="video/mp4" />
                    </video>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Cadet v1.30 Points */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CADET_FEATURES.map((item) => (
                <div
                  key={item.num}
                  className="rounded-2xl bg-[#0B1222] border border-white/10 p-5 flex items-start gap-4 text-left"
                >
                  <span className="text-xs font-bold text-[#070B14] bg-[#93C5FD] px-2.5 py-1 rounded-lg shrink-0 mt-0.5">
                    {item.num}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-sm sm:text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* --- 5. BOTTOM WORKFLOW PILLARS --- */}
          <section className="pt-8 border-t border-white/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-4">
            {CORE_PILLARS.map((pillar) => (
              <div
                key={pillar.label}
                className="rounded-2xl bg-[#0B1222] border border-white/10 p-4 sm:p-5 text-left"
              >
                <p className="text-xs text-slate-400">{pillar.desc}</p>
                <h3 className="text-base sm:text-lg font-extrabold text-white mt-1">
                  {pillar.label}
                </h3>
              </div>
            ))}
          </section>
        </div>
      </div>
    </>
  );
};

export default TazAutoSignal;