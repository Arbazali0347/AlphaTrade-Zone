import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

// Ek hi common banner image jo har inner page par default use hogi
import defaultBannerImg from '../assets/page-banner.webp';

const PageBannerHero = ({
  badge = 'Trade Alpha Zone',
  title = 'Structured Trading',
  highlight = 'Education.',
  description = 'Explore our practical learning frameworks, market research tools, and structured mentorship built for disciplined traders.',
  breadcrumb = 'Overview',
  bgImage = defaultBannerImg,
  mobBgImage = null,
}) => {
  return (
    <section className="relative w-full min-h-[290px] sm:min-h-[340px] md:min-h-[380px] flex items-center overflow-hidden bg-[#070B14] text-white py-12 md:py-16 px-4 sm:px-8 md:px-12 lg:px-16 border-b border-white/[0.08]">
      {/* ── DESKTOP / DEFAULT BANNER BACKGROUND IMAGE ── */}
      <div
        className={`${
          mobBgImage ? 'hidden md:block' : 'block'
        } absolute inset-0 w-full h-full z-0 pointer-events-none select-none`}
      >
        <img
          src={bgImage}
          alt={title}
          className="w-full h-full object-cover object-right opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070B14] via-[#070B14]/85 to-[#070B14]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-[#070B14]/40" />
      </div>

      {/* ── OPTIONAL MOBILE BANNER IMAGE ── */}
      {mobBgImage && (
        <div className="block md:hidden absolute inset-0 w-full h-full z-0 pointer-events-none select-none">
          <img
            src={mobBgImage}
            alt={title}
            className="w-full h-full object-cover object-center opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070B14]/85 via-[#070B14]/65 to-[#070B14]/95" />
        </div>
      )}

      {/* ── LEFT-ALIGNED CONTENT CONTAINER ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full md:max-w-[65%] lg:max-w-[58%] flex flex-col items-start text-left space-y-4"
        >
          {/* Breadcrumb + Pill Eyebrow */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0B1222]/90 border border-[#93C5FD]/30">
              <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#93C5FD]">
                {badge}
              </span>
            </div>

            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs text-slate-400"
            >
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-[#93C5FD] font-medium">{breadcrumb}</span>
            </nav>
          </div>

          {/* Page Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.1] text-white">
            {title}{' '}
            {highlight && <span className="text-[#60A5FA]">{highlight}</span>}
          </h1>

          {/* Accent Divider */}
          <div className="w-14 h-[3px] rounded-full bg-[#93C5FD]" />

          {/* Description */}
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed border-l-2 border-[#93C5FD]/60 pl-4">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default PageBannerHero;