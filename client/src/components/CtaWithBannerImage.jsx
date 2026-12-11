import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap, CheckCircle2 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { CONTACT_INFO } from '../data/data';
import heroBannerImg from '../assets/page-banner.webp'; // Apni hero banner wali image ka exact path yahan set karein

const CtaWithBannerImage = ({
  badge = 'Free Course · Limited Seats',
  title = 'Start Your Trading Journey',
  highlight = 'From Zero to Pro.',
  description = 'Join our structured 1-month training program with live chart mentorship, clear risk management, and direct guidance from the Trade Alpha Zone team.',
  primaryLabel = 'Apply for Free Course',
  primaryTo = '/join',
  imageSrc = heroBannerImg,
  imageAlt = 'Trade Alpha Zone Trading & Mentorship Banner',
}) => {
  const cleanWhatsApp = (
    CONTACT_INFO?.whatsappPhone ||
    CONTACT_INFO?.phone ||
    '+92 315 2939539'
  ).replace(/[^\d]/g, '');

  const whatsappUrl = `https://wa.me/${cleanWhatsApp}?text=${encodeURIComponent(
    'Hello Trade Alpha Zone, I want details about the Free Course and admissions.'
  )}`;

  return (
    <section className="w-full bg-[#070B14] text-white py-14 md:py-20 px-4 sm:px-8 md:px-12 lg:px-16 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="relative rounded-2xl sm:rounded-3xl bg-[#0B1222] border border-[#93C5FD]/30 overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.65)] grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          {/* LEFT CONTENT (7 COLS) */}
          <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-between space-y-6 text-left relative z-10">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#93C5FD]/15 border border-[#93C5FD]/35 text-[#93C5FD] text-[11px] font-bold uppercase tracking-wider">
                <GraduationCap className="w-3.5 h-3.5 text-[#60A5FA]" />
                <span>{badge}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-[1.15] text-white">
                {title}{' '}
                <span className="text-[#60A5FA] block sm:inline">
                  {highlight}
                </span>
              </h2>

              <p className="text-slate-300 text-xs sm:text-sm md:text-[15px] leading-relaxed max-w-2xl">
                {description}
              </p>

              {/* Short Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs">
                <div className="flex items-center gap-2 rounded-xl bg-[#070B14]/85 border border-white/10 px-3 py-2">
                  <CheckCircle2 className="w-4 h-4 text-[#60A5FA] shrink-0" />
                  <span className="text-slate-200 font-medium">
                    Free Tuition
                  </span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-[#070B14]/85 border border-white/10 px-3 py-2">
                  <CheckCircle2 className="w-4 h-4 text-[#60A5FA] shrink-0" />
                  <span className="text-slate-200 font-medium">
                    01 Month Batch
                  </span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-[#070B14]/85 border border-white/10 px-3 py-2">
                  <CheckCircle2 className="w-4 h-4 text-[#60A5FA] shrink-0" />
                  <span className="text-slate-200 font-medium">
                    Karachi Campuses
                  </span>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <Link
                to={primaryTo}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#93C5FD] hover:bg-[#7DB5FC] text-[#070B14] font-bold text-xs sm:text-sm transition-colors shadow-[0_10px_25px_rgba(147,197,253,0.2)]"
              >
                <span>{primaryLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#070B14] hover:bg-white/[0.06] text-slate-200 border border-white/15 hover:border-[#93C5FD]/50 font-semibold text-xs sm:text-sm transition-colors"
              >
                <FaWhatsapp className="w-4 h-4 text-[#60A5FA]" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>

          {/* RIGHT BANNER IMAGE (5 COLS) */}
          <div className="lg:col-span-5 relative min-h-[230px] sm:min-h-[280px] lg:min-h-full bg-[#070B14] overflow-hidden">
            <img
              src={imageSrc}
              alt={imageAlt}
              className="w-full h-full object-cover object-right"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0B1222] via-[#0B1222]/30 to-transparent pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaWithBannerImage;