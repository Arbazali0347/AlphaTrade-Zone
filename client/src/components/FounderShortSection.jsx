import React from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  ShieldCheck,
  Building2,
  Cpu,
  Quote,
  Award,
} from 'lucide-react';
import hamzaAboutImg from '../assets/ShortAbout.jpeg';
import { useWebsiteData } from '../Context/useWebsiteData';

const ShortAbout = () => {
  const { branches } = useWebsiteData();
  const Motion = motion;
  const highlights = [
    {
      icon: TrendingUp,
      label: 'Focus Markets',
      value: 'Gold, Forex, BTC & Oil',
    },
    {
      icon: ShieldCheck,
      label: 'Methodology',
      value: 'SMC / ICT & Fixed Risk Control',
    },
    {
      icon: Building2,
      label: 'Physical Network',
      value: `${branches.length} Campuses in Karachi`,
    },
    {
      icon: Cpu,
      label: 'Core Tech',
      value: 'Cadet, Cadet Pro & AutoSignalX',
    },
  ];

  return (
    <section className="relative bg-[#070B14] text-white py-16 md:py-24 px-4 sm:px-8 md:px-12 lg:px-16 overflow-hidden border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* ── LEFT COLUMN (5 COLS): FOUNDER PORTRAIT CARD ── */}
        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5"
        >
          <div className="relative rounded-2xl sm:rounded-3xl bg-[#0B1222] border border-[#93C5FD]/30 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.65)] group">
            <div className="relative h-[420px] sm:h-[490px] md:h-[530px] w-full overflow-hidden">
              <img
                src={hamzaAboutImg}
                alt="Hamza Kayani - Founder & CEO of Trade Alpha Zone"
                className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/25 to-transparent" />
            </div>

            {/* Bottom Floating Identity Bar */}
            <div className="absolute bottom-4 inset-x-4 sm:bottom-5 sm:inset-x-5 rounded-2xl bg-[#0B1222]/90 backdrop-blur-md border border-[#93C5FD]/30 p-4 flex items-center justify-between gap-3 text-left">
              <div className="min-w-0">
                <p className="text-sm sm:text-base font-bold text-white truncate">
                  Hamza Kayani
                </p>
                <p className="text-xs text-[#93C5FD] font-medium truncate">
                  Founder & CEO · Trade Alpha Zone
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#93C5FD]/15 border border-[#93C5FD]/35 text-[10px] font-bold uppercase tracking-wider text-[#93C5FD] shrink-0">
                Karachi, PK
              </span>
            </div>
          </div>
        </Motion.div>

        {/* ── RIGHT COLUMN (7 COLS): BIO, HIGHLIGHTS & PHILOSOPHY ── */}
        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B1222] border border-[#93C5FD]/30 w-fit">
            <Award className="w-3.5 h-3.5 text-[#60A5FA]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#93C5FD]">
              The Mind Behind TAZ
            </span>
          </div>

          {/* Main Heading */}
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
              Hamza <span className="text-[#60A5FA]">Kayani</span>
            </h2>
            <p className="text-base sm:text-lg font-semibold text-[#93C5FD]">
              Founder & Chief Executive Officer — Trade Alpha Zone
            </p>
          </div>

          {/* Core Summary */}
          <div className="space-y-3.5 text-slate-300 text-sm sm:text-[15px] leading-relaxed">
            <p>
              Hamza Kayani is a Karachi-based entrepreneur, market educator, and{' '}
              <strong className="text-white font-semibold">
                second-generation trader
              </strong>{' '}
              mentored by financial industry veterans with over 25 years of live market experience.
            </p>
            <p>
              Under his leadership, Trade Alpha Zone (TAZ) was built on a clear mission:{' '}
              <span className="text-white font-semibold">
                “Financial Education for Everyone.”
              </span>{' '}
              He specializes in Gold, Currencies, Bitcoin, and Crude Oil, delivering structured mentorship through Smart Money Concepts (SMC/ICT), strict risk control, and institutional market structure.
            </p>
          </div>

          {/* 4 Structured Highlight Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-2xl bg-[#0B1222] border border-white/10 hover:border-[#93C5FD]/40 p-4 flex items-start gap-3.5 transition-colors"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#93C5FD]/10 border border-[#93C5FD]/25 flex items-center justify-center text-[#60A5FA] shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#93C5FD]">
                      {item.label}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-white mt-0.5 leading-snug">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Philosophy Quote Box */}
          <div className="rounded-2xl bg-[#0B1222] border border-[#93C5FD]/25 border-l-4 border-l-[#60A5FA] p-4 sm:p-5 flex items-start gap-3.5">
            <Quote className="w-5 h-5 text-[#60A5FA] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              “Trading is not about prediction; it is about emotional discipline, risk-to-reward planning, and consistent execution under live market conditions.”
            </p>
          </div>
        </Motion.div>
      </div>
    </section>
  );
};

export default ShortAbout;