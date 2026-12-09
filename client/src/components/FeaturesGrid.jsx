import React from 'react';
import {
  GraduationCap,
  TrendingUp,
  Monitor,
  Layers,
  CheckCircle2,
  ArrowRight,
  Globe,
  ShieldAlert,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SERVICES = [
  {
    icon: GraduationCap,
    titleWhite: "JOIN TRADING",
    titleBlue: "ACADEMY",
    subtitle: "From Basics to Advanced",
    points: [
      "Market Structure",
      "Sessions & Liquidity",
      "Risk & Price Action",
      "Risk Management",
      "Live Classes & Workshops",
    ],
    link: "/join",
  },
  {
    icon: TrendingUp,
    titleWhite: "GET TRADING",
    titleBlue: "SIGNALS",
    subtitle: "Live Trade Guidance",
    points: [
      "High Probability Setups",
      "Entries, SL & TP Levels",
      "Invalidations & Confidence",
      "Multi-Timeframe Context",
      "Real-Time Updates",
    ],
    link: "/software/autosignal-x",
  },
  {
    icon: Monitor,
    titleWhite: "ENTRY – TARGETS",
    titleBlue: "BY SOFTWARES",
    subtitle: "Tools That Empower",
    points: [
      "TradingView Based",
      "Auto Entry & Targets",
      "Smart Alerts",
      "Trade Management",
      "Performance Tracking",
    ],
    link: "/software/autosignal-x",
  },
  {
    icon: Layers,
    titleWhite: "PLATFORM SELECTION",
    titleBlue: "GUIDANCE",
    subtitle: "Trade with the Right Platform",
    points: [
      "Partner Exchange Ecosystem",
      "Platform Infrastructure",
      "Execution Speed & Spreads",
      "Account Types Guidance",
      "Ongoing Infrastructure Support",
    ],
    link: "/academy",
  },
];

const FeaturesGrid = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-[#070B14] text-white py-14 md:py-16 px-4 sm:px-8 md:px-12 lg:px-16 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto w-full space-y-10">
        
        {/* ── MAIN 4-COLUMN CARDS GRID (PLAIN THEME, NO BG IMAGES) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                onClick={() => navigate(service.link)}
                className="group relative rounded-2xl bg-[#0B1222] border border-[#93C5FD]/20 hover:border-[#93C5FD]/55 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:bg-[#0D1629] cursor-pointer"
              >
                <div>
                  {/* TOP ROW: ICON + CIRCULAR ARROW */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#93C5FD]/10 border border-[#93C5FD]/25 flex items-center justify-center">
                      <IconComponent className="w-5 h-5 text-[#60A5FA]" />
                    </div>

                    <div className="w-8 h-8 rounded-full border border-[#93C5FD]/35 group-hover:border-[#93C5FD] group-hover:bg-[#93C5FD] flex items-center justify-center transition-all duration-200">
                      <ArrowRight className="w-4 h-4 text-[#93C5FD] group-hover:text-[#070B14] transition-colors" />
                    </div>
                  </div>

                  {/* TWO-TONE HEADING + SUBTITLE */}
                  <div className="space-y-1.5">
                    <h3 className="text-[15px] font-extrabold uppercase tracking-tight leading-snug">
                      <span className="text-white block">{service.titleWhite}</span>
                      <span className="text-[#60A5FA] block">{service.titleBlue}</span>
                    </h3>
                    <p className="text-xs text-slate-400 font-medium">
                      {service.subtitle}
                    </p>
                  </div>

                  {/* SUBTLE DIVIDER */}
                  <div className="w-full h-[1px] bg-white/[0.07] my-5" />

                  {/* CHECKLIST ITEMS */}
                  <ul className="space-y-3">
                    {service.points.map((point, ptIdx) => (
                      <li
                        key={ptIdx}
                        className="flex items-center gap-2.5 text-slate-300 text-[13px]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#60A5FA] shrink-0" />
                        <span className="font-normal">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── FOOTER SUB-BAR DETAILS ── */}
        <div className="pt-6 border-t border-white/[0.06] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-left text-xs text-slate-400 font-medium">
          <div className="flex items-center gap-2 text-[#93C5FD]">
            <Globe className="w-4 h-4 shrink-0" />
            <span>
              Trade Alpha Zone — Trading Education, Signals, Software & Partner Platforms
            </span>
          </div>

          <div className="flex items-start gap-2 max-w-md lg:max-w-xl text-slate-500">
            <ShieldAlert className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              Trading involves risk. Past performance is not indicative of future results.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default FeaturesGrid;