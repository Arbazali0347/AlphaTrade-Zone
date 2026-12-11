import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  SearchCheck,
  TrendingUp,
  ChevronsRight,
  ChevronDown,
} from 'lucide-react';

// Apni images yahan set kar lena:
import howItWorksBg from '../assets/how-taz-works.webp';
import mobHowItWorksBg from '../assets/mob-bg-why.webp';

const STEPS = [
  {
    number: '01',
    title: 'Learn',
    description: 'Get structured trading education and market fundamentals.',
    icon: GraduationCap,
  },
  {
    number: '02',
    title: 'Analyze',
    description: 'Use analytical tools and clear setups to study market context.',
    icon: SearchCheck,
  },
  {
    number: '03',
    title: 'Trade',
    description: 'Execute planned trades with disciplined risk management.',
    icon: TrendingUp,
  },
];

const HowTazWorks = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#070B14] text-white py-14 md:py-20 px-4 sm:px-8 md:px-12 lg:px-16 border-t border-white/[0.06]">
      {/* ── DESKTOP BACKGROUND IMAGE ── */}
      {howItWorksBg && (
        <div className="hidden md:block absolute inset-0 w-full h-full z-0 pointer-events-none select-none">
          <img
            src={howItWorksBg}
            alt="How Trade Alpha Zone Works"
            className="w-full h-full object-cover object-right opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070B14] via-[#070B14]/75 to-[#070B14]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-[#070B14]/45" />
        </div>
      )}

      {/* ── MOBILE BACKGROUND IMAGE (TOP ARTWORK FOCUS) ── */}
      {mobHowItWorksBg && (
        <div className="block md:hidden absolute inset-0 w-full h-full z-0 pointer-events-none select-none">
          <img
            src={mobHowItWorksBg}
            alt="How Trade Alpha Zone Works Mobile"
            className="w-full h-full object-cover object-top opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070B14]/60 via-[#070B14]/35 to-[#070B14]/95" />
        </div>
      )}

      {/* ── MAIN CONTENT CONTAINER ── */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col justify-between space-y-8 md:space-y-12">
        {/* TOP HEADER & SPACE FOR MOBILE BULL ARTWORK */}
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="inline-flex items-center gap-3 px-5 py-1.5 rounded-full bg-[#0B1222]/90 border border-[#93C5FD]/35">
            <span className="w-4 h-[1px] bg-[#93C5FD]/60" />
            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.28em] text-[#93C5FD]">
              How TAZ Works
            </span>
            <span className="w-4 h-[1px] bg-[#93C5FD]/60" />
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.12] text-white">
            Learn <span className="text-[#60A5FA]">·</span> Analyze{' '}
            <span className="text-[#60A5FA]">·</span> Trade
          </h2>

          <p className="text-slate-300 text-xs sm:text-sm md:text-[15px] max-w-xl leading-relaxed">
            A clear, disciplined process designed to help you build market understanding and trade with confidence.
          </p>
        </div>

        {/* MOBILE GAP SO BULL / CHART IMAGE ON TOP SHOWS CLEARLY */}
        <div className="h-36 sm:h-44 md:hidden pointer-events-none" />

        {/* ── 3 STEPS ROW (CARDS BELOW ON MOBILE & DESKTOP) ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-stretch relative">
          {STEPS.map((step, index) => {
            const IconComponent = step.icon;
            const isLast = index === STEPS.length - 1;

            return (
              <div key={step.number} className="relative flex flex-col md:flex-row items-stretch">
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="relative flex-1 rounded-2xl bg-[#0B1222]/92 backdrop-blur-md border border-[#93C5FD]/25 hover:border-[#93C5FD]/55 pt-7 pb-6 px-5 sm:px-6 flex flex-col items-center text-center transition-all duration-200"
                >
                  {/* TOP FLOATING STEP NUMBER BADGE */}
                  <div className=" -mt-10 mb-3 w-8 h-8 rounded-full bg-[#070B14] border border-[#93C5FD]/60 flex items-center justify-center text-xs font-bold text-[#93C5FD]">
                    {step.number}
                  </div>

                  {/* ICON */}
                  <div className="w-12 h-12 rounded-2xl bg-[#93C5FD]/10 border border-[#93C5FD]/25 flex items-center justify-center mb-3.5">
                    <IconComponent className="w-6 h-6 text-[#60A5FA]" />
                  </div>

                  {/* TITLE & DESCRIPTION */}
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </motion.div>

                {/* CONNECTOR BETWEEN CARDS */}
                {!isLast && (
                  <>
                    {/* Desktop Right Chevrons */}
                    <div className="hidden md:flex items-center justify-center px-1.5 text-[#60A5FA]/80 shrink-0">
                      <ChevronsRight className="w-5 h-5" />
                    </div>

                    {/* Mobile Down Chevron */}
                    <div className="flex md:hidden items-center justify-center py-1.5 text-[#60A5FA]/80">
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowTazWorks;