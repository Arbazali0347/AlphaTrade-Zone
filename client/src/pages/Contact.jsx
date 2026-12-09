import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone,
  Mail,
  Clock,
  Building2,
  Globe,
  MapPin,
  ExternalLink,
  CheckCircle2,
  Crown,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import PageBannerHero from '../components/PageBannerHero';
import useSEO from '../components/SEO';
import { CONTACT_INFO } from '../data/data';
import { useWebsiteData } from '../Context/useWebsiteData';

const ContactPage = () => {
  useSEO({
    title: 'Contact Trade Alpha Zone | Get in Touch',
    description:
      'Contact Trade Alpha Zone for academy admissions, trading support, mentorship inquiries, partnerships, or general questions. Our team is ready to help.',
    canonical: 'https://tradealphazone.com/contact',
  });

  const { branches, loading, error } = useWebsiteData();
  const Motion = motion;
  const [selectedCampusId, setSelectedCampusId] = useState('');
  const selectedCampus =
    branches.find((campus) => (campus._id || campus.id) === selectedCampusId) ||
    branches.find((campus) => campus.isMain) ||
    branches[0] ||
    null;

  const handleCampusWhatsApp = (campus) => {
    if (!campus) return;
    const cleanNumber = (
      campus.phone ||
      CONTACT_INFO.defaultDeskPhone ||
      CONTACT_INFO.phone
    ).replace(/[^\d]/g, '');
    const text = encodeURIComponent(
      `Hello Trade Alpha Zone, I would like to inquire about ${campus.title}.`
    );
    window.open(
      `https://wa.me/${cleanNumber}?text=${text}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <>
      <PageBannerHero
        badge="Connect With TAZ"
        title="Contact Our"
        highlight="Admissions Desk."
        description="Reach our support team directly or explore our Karachi campus locations, operational hours, and live directions below."
        breadcrumb="Contact"
      />

      <div className="bg-[#070B14] text-white font-sans">
        <div className="max-w-7xl mx-auto py-12 md:py-16 px-4 sm:px-8 md:px-12 lg:px-16 space-y-16 md:space-y-20">
          {/* ════════════════════════════════════════════════════════════ */}
          {/* SECTION 1: DIRECT CONTACT CHANNELS (SEPARATE 4-CARD ROW)    */}
          {/* ════════════════════════════════════════════════════════════ */}
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-white/[0.08] pb-4 text-left">
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#93C5FD] block">
                  Official Support
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  Direct Contact <span className="text-[#60A5FA]">Channels</span>
                </h2>
              </div>

              <a
                href={`https://api.whatsapp.com/send/?phone=${CONTACT_INFO.whatsappPhone}&text&type=phone_number&app_absent=0`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#93C5FD] hover:bg-[#7DB5FC] text-[#070B14] font-semibold text-xs sm:text-sm transition-colors w-fit"
              >
                <FaWhatsapp className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {/* Card 1: Phone */}
              <a
                href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                className="group rounded-2xl bg-[#0B1222] border border-[#93C5FD]/25 hover:border-[#93C5FD]/60 p-5 flex flex-col justify-between space-y-4 text-left transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#93C5FD]/10 border border-[#93C5FD]/25 flex items-center justify-center text-[#60A5FA]">
                    <Phone className="w-4 h-4" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-[#93C5FD] transition-colors" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-slate-400">
                    Central Helpline
                  </p>
                  <p className="text-sm sm:text-base font-bold text-white group-hover:text-[#93C5FD] transition-colors">
                    {CONTACT_INFO.phone}
                  </p>
                </div>
              </a>

              {/* Card 2: Email */}
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="group rounded-2xl bg-[#0B1222] border border-[#93C5FD]/25 hover:border-[#93C5FD]/60 p-5 flex flex-col justify-between space-y-4 text-left transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#93C5FD]/10 border border-[#93C5FD]/25 flex items-center justify-center text-[#60A5FA]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-[#93C5FD] transition-colors" />
                </div>
                <div className="space-y-1 min-w-0">
                  <p className="text-xs font-medium text-slate-400">
                    Official Email
                  </p>
                  <p className="text-sm sm:text-base font-bold text-white group-hover:text-[#93C5FD] transition-colors break-all">
                    {CONTACT_INFO.email}
                  </p>
                </div>
              </a>

              {/* Card 3: Working Hours */}
              <div className="rounded-2xl bg-[#0B1222] border border-white/10 p-5 flex flex-col justify-between space-y-4 text-left">
                <div className="w-10 h-10 rounded-xl bg-[#93C5FD]/10 border border-[#93C5FD]/25 flex items-center justify-center text-[#60A5FA]">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-slate-400">
                    Desk & Campus Hours
                  </p>
                  <p className="text-sm sm:text-base font-bold text-white">
                    {CONTACT_INFO.deskHours}
                  </p>
                  <p className="text-xs text-slate-400">
                    {CONTACT_INFO.defaultTiming}
                  </p>
                </div>
              </div>

              {/* Card 4: Social & Web */}
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-[#0B1222] border border-white/10 hover:border-[#93C5FD]/50 p-5 flex flex-col justify-between space-y-4 text-left transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#93C5FD]/10 border border-[#93C5FD]/25 flex items-center justify-center text-[#60A5FA]">
                    <FaInstagram className="w-4 h-4" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-[#93C5FD] transition-colors" />
                </div>
                <div className="space-y-1 min-w-0">
                  <p className="text-xs font-medium text-slate-400">
                    Official Social & Web
                  </p>
                  <p className="text-sm font-bold text-white group-hover:text-[#93C5FD] transition-colors truncate">
                    {CONTACT_INFO.instagram}
                  </p>
                  <p className="text-xs text-slate-400 flex items-center gap-1.5 truncate">
                    <Globe className="w-3 h-3 text-[#60A5FA] shrink-0" />
                    <span>{CONTACT_INFO.website}</span>
                  </p>
                </div>
              </a>
            </div>
          </section>

          {/* ════════════════════════════════════════════════════════════ */}
          {/* SECTION 2: CAMPUS LOCATIONS & LIVE MAP (SEPARATE SECTION)   */}
          {/* ════════════════════════════════════════════════════════════ */}
          <section className="space-y-8 border-t border-white/[0.08] pt-14">
            <div className="max-w-2xl text-left space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0B1222] border border-[#93C5FD]/30">
                <Building2 className="w-3.5 h-3.5 text-[#60A5FA]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#93C5FD]">
                  Karachi Branches
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                Our Campus <span className="text-[#60A5FA]">Locations</span>
              </h2>

              <p className="text-slate-300 text-xs sm:text-sm md:text-[15px] leading-relaxed">
                Select a campus on the left to view its exact address, operational timing, and live map directions.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
              {/* LEFT SIDE (5 COLS): CLEAN VERTICAL CAMPUS LIST */}
              <div className="lg:col-span-5 flex flex-col gap-3.5">
                {branches.map((campus) => {
                  const campusId = campus._id || campus.id;
                  const isSelected =
                    selectedCampus?._id === campusId ||
                    selectedCampus?.id === campusId;
                  return (
                    <button
                      key={campusId}
                      type="button"
                      onClick={() => setSelectedCampusId(campusId)}
                      className={`w-full p-4 sm:p-5 rounded-2xl border text-left transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer ${
                        isSelected
                          ? 'bg-[#0B1222] border-[#93C5FD] shadow-[0_12px_32px_rgba(0,0,0,0.45)]'
                          : 'bg-[#0B1222]/55 border-white/10 hover:border-[#93C5FD]/40 hover:bg-[#0B1222]/85'
                      }`}
                    >
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {campus.isMain && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#93C5FD]/15 text-[#93C5FD] border border-[#93C5FD]/40">
                              <Crown className="w-3 h-3 text-[#60A5FA]" />
                              <span>Main Headquarters</span>
                            </span>
                          )}
                          {campus.isNew && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-400/15 text-sky-300 border border-sky-400/40">
                              <Sparkles className="w-3 h-3 text-sky-300" />
                              <span>New Branch</span>
                            </span>
                          )}
                        </div>

                        <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                          {campus.title}
                        </h3>

                        <p
                          className={`text-xs truncate ${
                            isSelected ? 'text-[#93C5FD]' : 'text-slate-400'
                          }`}
                        >
                          {campus.subtitle}
                        </p>
                      </div>

                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-[#93C5FD] text-[#070B14]'
                            : 'bg-white/5 text-slate-500'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                    </button>
                  );
                })}
                {!branches.length && (
                  <p className="rounded-2xl border border-white/10 bg-[#0B1222] p-5 text-sm text-slate-400">
                    {loading ? 'Loading branch locations…' : error || 'No branches have been added yet.'}
                  </p>
                )}
              </div>

              {/* RIGHT SIDE (7 COLS): ACTIVE CAMPUS DETAILS + FULL MAP */}
              <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl bg-[#0B1222] border border-[#93C5FD]/25 overflow-hidden flex flex-col justify-between shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
                {selectedCampus ? (
                <>
                {/* Top Details Header */}
                <AnimatePresence mode="wait">
                  <Motion.div
                    key={selectedCampus._id || selectedCampus.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="p-5 sm:p-7 border-b border-white/[0.08] space-y-4 text-left"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg sm:text-xl font-bold text-white">
                            {selectedCampus.title}
                          </h3>
                          {selectedCampus.isMain && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#93C5FD]/15 text-[#93C5FD] border border-[#93C5FD]/40">
                              <Crown className="w-3 h-3 text-[#60A5FA]" />
                              <span>Main Headquarters</span>
                            </span>
                          )}
                          {selectedCampus.isNew && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-400/15 text-sky-300 border border-sky-400/40">
                              <Sparkles className="w-3 h-3 text-sky-300" />
                              <span>New Branch</span>
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#93C5FD] font-medium">
                          {selectedCampus.subtitle}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        {selectedCampus.directionsUrl && (
                          <a
                            href={selectedCampus.directionsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#070B14] hover:bg-white/[0.06] text-slate-200 border border-white/15 hover:border-[#93C5FD]/50 text-xs font-semibold transition-colors"
                          >
                            <span>Directions</span>
                            <ExternalLink className="w-3.5 h-3.5 text-[#93C5FD]" />
                          </a>
                        )}

                        {selectedCampus.phone && (
                          <button
                            type="button"
                            onClick={() => handleCampusWhatsApp(selectedCampus)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#93C5FD] hover:bg-[#7DB5FC] text-[#070B14] text-xs font-semibold transition-colors cursor-pointer"
                          >
                            <FaWhatsapp className="w-3.5 h-3.5" />
                            <span>Campus Desk</span>
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
                        <div>
                          <span className="text-slate-400 block">Address</span>
                          <span className="text-slate-200 font-medium leading-snug block mt-0.5">
                            {selectedCampus.address}, {selectedCampus.city}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <Clock className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
                        <div>
                          <span className="text-slate-400 block">Timing</span>
                          <span className="text-slate-200 font-medium block mt-0.5">
                            {selectedCampus.timing || CONTACT_INFO.defaultTiming}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <Phone className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
                        <div>
                          <span className="text-slate-400 block">Desk Line</span>
                          <span className="text-slate-200 font-medium block mt-0.5">
                            {selectedCampus.phone || CONTACT_INFO.defaultDeskPhone}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Motion.div>
                </AnimatePresence>

                {/* Live Map Area */}
                <div className="relative w-full h-[300px] sm:h-[340px] bg-[#070B14]">
                  <AnimatePresence mode="wait">
                    {selectedCampus.mapSrc && <Motion.iframe
                      key={selectedCampus._id || selectedCampus.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.92 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      title={selectedCampus.title}
                      src={selectedCampus.mapSrc}
                      width="100%"
                      height="100%"
                      style={{
                        border: 0,
                        filter: 'grayscale(1) invert(0.9) contrast(1.15)',
                      }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full"
                    />}
                  </AnimatePresence>
                </div>
                </>
                ) : (
                  <div className="flex min-h-[420px] items-center justify-center p-8 text-center text-sm text-slate-400">
                    {loading ? 'Loading branch details…' : error || 'Branch details and map will appear here once a branch is added.'}
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default ContactPage;