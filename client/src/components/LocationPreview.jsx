import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Clock,
  Phone,
  Building2,
  ExternalLink,
  CheckCircle2,
  Crown,
  Sparkles,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { CONTACT_INFO } from '../data/data';
import { useWebsiteData } from '../Context/useWebsiteData';

const LocationPreview = () => {
  const { branches, loading, error } = useWebsiteData();
  const Motion = motion;
  const [activeCampusId, setActiveCampusId] = useState('');
  const activeCampus =
    branches.find((campus) => (campus._id || campus.id) === activeCampusId) ||
    branches.find((campus) => campus.isMain) ||
    branches[0] ||
    null;

  const handleWhatsAppRedirect = (phoneNumber) => {
    if (!activeCampus) return;
    const cleanNumber = (
      phoneNumber ||
      CONTACT_INFO.defaultDeskPhone ||
      CONTACT_INFO.phone
    ).replace(/[^\d]/g, '');
    const message = encodeURIComponent(
      `Hello Trade Alpha Zone, I want to visit the ${activeCampus.title}.`
    );
    window.open(
      `https://wa.me/${cleanNumber}?text=${message}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section className="relative bg-[#070B14] text-white py-16 md:py-24 px-4 sm:px-8 md:px-12 lg:px-16 border-t border-white/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto w-full relative z-10 space-y-10 md:space-y-12">
        {/* ── HEADER SECTION ── */}
        <div className="max-w-2xl text-left space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B1222] border border-[#93C5FD]/30">
            <Building2 className="w-3.5 h-3.5 text-[#60A5FA]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#93C5FD]">
              Regional Campuses · Karachi
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
            Our Trading <span className="text-[#60A5FA]">Locations</span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Visit any of our Karachi training campuses for in-person mentorship, live chart sessions, and admissions guidance.
          </p>
        </div>

        {/* ── MAIN 2-COLUMN LAYOUT ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* LEFT COLUMN (5 COLS): CAMPUS SELECTOR + DETAILS */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            {/* Campus Tabs */}
            <div className="space-y-3">
              {branches.map((campus) => {
                const campusId = campus._id || campus.id;
                const selected = activeCampus?._id === campusId || activeCampus?.id === campusId;
                return (
                  <button
                    key={campusId}
                    type="button"
                    onClick={() => setActiveCampusId(campusId)}
                    className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer ${
                      selected
                        ? 'bg-[#0B1222] border-[#93C5FD]/60 shadow-[0_10px_30px_rgba(0,0,0,0.4)]'
                        : 'bg-[#0B1222]/55 border-white/10 hover:border-[#93C5FD]/30 hover:bg-[#0B1222]/85'
                    }`}
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {campus.isMain && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#93C5FD]/15 text-[#93C5FD] border border-[#93C5FD]/40">
                            <Crown className="w-3 h-3 text-[#60A5FA]" />
                            <span>Main Headquarters</span>
                          </span>
                        )}
                        {campus.isNew && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-400/15 text-sky-300 border border-sky-400/40">
                            <Sparkles className="w-3 h-3 text-sky-300" />
                            <span>New Branch</span>
                          </span>
                        )}
                      </div>

                      <p
                        className={`text-xs font-semibold ${
                          selected ? 'text-[#93C5FD]' : 'text-slate-400'
                        }`}
                      >
                        {campus.subtitle}
                      </p>
                      <h3 className="text-base sm:text-lg font-bold text-white truncate">
                        {campus.title}
                      </h3>
                    </div>

                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        selected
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

            {/* Active Campus Details Card */}
            {activeCampus && <AnimatePresence mode="wait">
              <Motion.div
                key={activeCampus._id || activeCampus.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl bg-[#0B1222] border border-[#93C5FD]/25 p-5 sm:p-6 space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#60A5FA] shrink-0 mt-1" />
                    <div className="space-y-0.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Campus Address
                      </p>
                      <p className="text-sm font-semibold text-white leading-snug">
                        {activeCampus.address}
                      </p>
                      <p className="text-xs text-slate-400">
                        {activeCampus.city}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    {activeCampus.isMain && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#93C5FD]/15 text-[#93C5FD] border border-[#93C5FD]/40">
                        <Crown className="w-3 h-3 text-[#60A5FA]" />
                        <span>Main Headquarters</span>
                      </span>
                    )}
                    {activeCampus.isNew && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-sky-400/15 text-sky-300 border border-sky-400/40">
                        <Sparkles className="w-3 h-3 text-sky-300" />
                        <span>New Branch</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="h-px bg-white/[0.08]" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Operational Hours
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-white mt-0.5">
                        {activeCampus.timing || CONTACT_INFO.defaultTiming}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Admissions Desk
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-white mt-0.5">
                        {activeCampus.phone || CONTACT_INFO.defaultDeskPhone}
                      </p>
                    </div>
                  </div>
                </div>
              </Motion.div>
            </AnimatePresence>}
          </div>

          {/* RIGHT COLUMN (7 COLS): INTERACTIVE MAP FRAME */}
          <div className="lg:col-span-7 w-full flex flex-col">
            {activeCampus ? (
            <div className="relative flex-1 rounded-2xl sm:rounded-3xl overflow-hidden border border-[#93C5FD]/25 bg-[#0B1222] shadow-[0_24px_60px_rgba(0,0,0,0.6)] min-h-[360px] sm:min-h-[430px] flex flex-col">
              {/* Map Embed */}
              <div className="relative flex-1 w-full min-h-[280px]">
                <AnimatePresence mode="wait">
                  {activeCampus.mapSrc && <Motion.iframe
                    key={activeCampus._id || activeCampus.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.9 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    src={activeCampus.mapSrc}
                    title={activeCampus.title}
                    className="w-full h-full min-h-[280px] grayscale invert contrast-[1.1] brightness-[0.88] hover:opacity-100 transition-opacity duration-300"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />}
                </AnimatePresence>
              </div>

              {/* Clean Bottom Action Bar */}
              <div className="bg-[#0B1222] border-t border-white/10 p-4 sm:px-6 sm:py-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="text-left">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <p className="text-xs font-bold text-white">
                      {activeCampus.title}
                    </p>
                    {activeCampus.isMain && (
                      <span className="text-[10px] font-semibold text-[#93C5FD]">
                        · Main Headquarters
                      </span>
                    )}
                    {activeCampus.isNew && (
                      <span className="text-[10px] font-semibold text-sky-300">
                        · New Branch
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Trading Hall & Learning Desk Open
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  {activeCampus.directionsUrl && (
                    <a
                      href={activeCampus.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#070B14] hover:bg-white/[0.06] text-slate-200 border border-white/15 hover:border-[#93C5FD]/50 text-xs font-semibold transition-colors"
                    >
                      <span>Directions</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#93C5FD]" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => handleWhatsAppRedirect(activeCampus.phone)}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#93C5FD] hover:bg-[#7DB5FC] text-[#070B14] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                    <span>WhatsApp Desk</span>
                  </button>
                </div>
                </div>
            </div>
                ) : (
                  <div className="flex min-h-[360px] items-center justify-center rounded-2xl border border-white/10 bg-[#0B1222] p-6 text-center text-sm text-slate-400">
                    {loading ? 'Loading branch map…' : error || 'Branch map will appear here once a branch is added.'}
                  </div>
                )}
              </div>
            </div>
          </div>
    </section>
  );
};

export default LocationPreview;