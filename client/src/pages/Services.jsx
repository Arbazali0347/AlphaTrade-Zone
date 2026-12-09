import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  TrendingUp,
  Monitor,
  Layers,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Clock,
  Headphones,
} from 'lucide-react';
import PageBannerHero from '../components/PageBannerHero';
import TazProgramAndAdmission from '../components/TazProgramAndAdmission';
import useSEO from '../components/SEO';

const SERVICE_OFFERINGS = [
  {
    number: '01',
    icon: GraduationCap,
    tag: 'Flagship Education',
    title: 'Trading Academy & Mentorship',
    description:
      'A structured learning path taking you from basic chart reading to disciplined market execution with practical mentorship.',
    features: [
      'Market Structure & Liquidity Concepts',
      'Session Timing & Price Action',
      'Strict Risk Management Rules',
      'Live Chart Reviews & Guided Practice',
    ],
    ctaLabel: 'Explore Academy',
    ctaLink: '/academy',
  },
  {
    number: '02',
    icon: TrendingUp,
    tag: 'Live Market Guidance',
    title: 'Trading Signals & Analysis',
    description:
      'Clear, structured trade ideas backed by multi-timeframe context so you understand the reasoning behind every setup.',
    features: [
      'Defined Entry, Stop-Loss & Take-Profit Levels',
      'Clear Setup Invalidation Rules',
      'Multi-Timeframe Market Context',
      'Real-Time Trade Management Updates',
    ],
    ctaLabel: 'View Signal Tools',
    ctaLink: '/software/autosignal-x',
  },
  {
    number: '03',
    icon: Monitor,
    tag: 'Proprietary Tools',
    title: 'Trading Softwares & Indicators',
    description:
      'Purpose-built TradingView tools including AutoSignalX, TAZ Cadet Pro, and TAZ Course Cadets v1.30 for cleaner chart analysis.',
    features: [
      'Automated Key Level & Setup Mapping',
      'Beginner & Pro Editions Available',
      'Step-by-Step PDF Setup Guides',
      'Disciplined Risk & Target Tracking',
    ],
    ctaLabel: 'Explore Softwares',
    ctaLink: '/software/autosignal-x',
  },
  {
    number: '04',
    icon: Layers,
    tag: 'Broker & Setup Support',
    title: 'Platform Selection Guidance',
    description:
      'Hands-on guidance to help you choose reliable trading platforms with competitive spreads, fast execution, and suitable account types.',
    features: [
      'Trusted Partner Platform Ecosystem',
      'Execution Speed & Spread Comparison',
      'Account Type Selection Guidance',
      'Ongoing Technical Setup Assistance',
    ],
    ctaLabel: 'Apply for Guidance',
    ctaLink: '#service-admission-form',
  },
];

const SERVICE_STANDARDS = [
  {
    icon: ShieldCheck,
    title: 'Risk-First Approach',
    desc: 'Every service, tool, and lesson prioritizes capital preservation and defined invalidation before profit targets.',
  },
  {
    icon: Clock,
    title: 'Structured & Practical',
    desc: 'No confusing packages or hype — clear processes designed for real-world chart analysis and consistent execution.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    desc: 'Direct guidance from the Trade Alpha Zone team for onboarding, software setup, and learning queries.',
  },
];

const ServicesPage = () => {
  useSEO({
    title: 'Services | Trading Education, Signals & Software | Trade Alpha Zone',
    description:
      'Explore Trade Alpha Zone services including structured trading education, live market signals, proprietary trading softwares, and platform selection guidance.',
    canonical: 'https://tradealphazone.com/services',
  });

  return (
    <>
      <PageBannerHero
        badge="TAZ Ecosystem"
        title="Our Trading"
        highlight="Services."
        description="Everything you need to learn, analyze, and execute with discipline — from structured academy training to trading softwares, signals, and platform guidance."
        breadcrumb="Services"
      />

      <div className="bg-[#070B14] text-white font-sans">
        {/* ── 1. CORE SERVICES GRID (4 CLEAN CARDS) ── */}
        <section className="max-w-7xl mx-auto py-14 md:py-20 px-4 sm:px-8 md:px-12 lg:px-16 space-y-10">
          <div className="max-w-2xl text-left space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#93C5FD] block">
              What We Offer
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.12] text-white">
              Complete Support for{' '}
              <span className="text-[#60A5FA]">Disciplined Traders</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-[15px] leading-relaxed">
              Four focused pillars built to give traders practical education, analytical clarity, and reliable execution infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
            {SERVICE_OFFERINGS.map((service, index) => {
              const IconComponent = service.icon;
              const isHashLink = service.ctaLink.startsWith('#');

              return (
                <motion.div
                  key={service.number}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="rounded-2xl sm:rounded-3xl bg-[#0B1222] border border-[#93C5FD]/25 hover:border-[#93C5FD]/55 p-6 sm:p-8 flex flex-col justify-between space-y-6 text-left transition-all duration-200"
                >
                  <div className="space-y-5">
                    {/* Top Row: Icon + Number Badge */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-[#93C5FD]/10 border border-[#93C5FD]/25 flex items-center justify-center shrink-0">
                          <IconComponent className="w-5 h-5 text-[#60A5FA]" />
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
                          {service.tag}
                        </span>
                      </div>

                      <span className="text-xs font-bold text-[#93C5FD] bg-[#070B14] border border-[#93C5FD]/30 px-3 py-1 rounded-full">
                        {service.number}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <div className="space-y-2">
                      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {service.title}
                      </h3>
                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-white/[0.08]" />

                    {/* Checklist */}
                    <ul className="space-y-2.5">
                      {service.features.map((feat, idx) => (
                        <li
                          key={idx}
                          className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#60A5FA] shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Footer Action */}
                  <div className="pt-2">
                    {isHashLink ? (
                      <a
                        href={service.ctaLink}
                        className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#93C5FD] hover:text-white transition-colors"
                      >
                        <span>{service.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    ) : (
                      <Link
                        to={service.ctaLink}
                        className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#93C5FD] hover:text-white transition-colors"
                      >
                        <span>{service.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ── 2. SERVICE STANDARDS STRIP (3 CLEAN PILLARS) ── */}
        <section className="max-w-7xl mx-auto py-12 px-4 sm:px-8 md:px-12 lg:px-16 border-t border-white/[0.08]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICE_STANDARDS.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-[#0B1222] border border-white/10 p-6 space-y-3 text-left"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#93C5FD]/10 border border-[#93C5FD]/25 flex items-center justify-center">
                    <IconComponent className="w-5 h-5 text-[#60A5FA]" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── 3. ADMISSION & DIRECT CONTACT COMPONENT (AlphaZoneContactForm) ── */}
        <div id="service-admission-form" className="scroll-mt-20">
          <TazProgramAndAdmission />
        </div>
      </div>
    </>
  );
};

export default ServicesPage;