import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  MessageSquare,
  Send,
  CheckCircle2,
  MapPin,
  Phone,
  GraduationCap,
  Loader2,
  Clock,
  Award,
  TrendingUp,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import useSEO from './SEO';

const CURRICULUM = [
  {
    step: '01',
    title: 'Basics (Zero Scratch)',
    desc: 'Market introduction, terminal setup, and candlestick anatomy.',
  },
  {
    step: '02',
    title: 'Technical Edge',
    desc: 'SMC fundamentals, liquidity concepts, and clean market structure.',
  },
  {
    step: '03',
    title: 'Psychology Mastery',
    desc: 'Developing a calm mindset, patience, and mechanical discipline.',
  },
  {
    step: '04',
    title: 'Pro Execution',
    desc: 'Institutional order flow, entries, and strict risk management.',
  },
];

const TazProgramAndAdmission = () => {
  useSEO({
    title: 'Join Trade Alpha Zone | Flagship Trading Program & Admission',
    description:
      'Enroll in Trade Alpha Zone’s single flagship trading program. Learn from zero scratch to pro level with structured mentorship and apply directly online.',
    canonical: 'https://tradealphazone.com/join',
  });

  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    whatsappNumber: '',
    contactNumber: '',
    city: '',
    course: 'TAZ Flagship Trading Program',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const SERVICE_ID = 'service_7z0p1z8';
    const TEMPLATE_ID = 'template_yewxa8r';
    const PUBLIC_KEY = 'icVUwuq2CGvQBhAq3';

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY).then(
      () => {
        setLoading(false);
        setSubmitted(true);
        setFormData({
          fullName: '',
          whatsappNumber: '',
          contactNumber: '',
          city: '',
          course: 'TAZ Flagship Trading Program',
          message: '',
        });
      },
      (error) => {
        setLoading(false);
        alert(
          'Submission failed. Please verify your internet connection or try again shortly.'
        );
        console.error(error.text);
      }
    );
  };

  return (
    <section
      id="admission"
      className="w-full bg-[#070B14] text-white py-16 md:py-24 px-4 sm:px-8 md:px-12 lg:px-16 relative overflow-hidden border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto relative z-10 space-y-12">
        {/* ── SECTION HEADER ── */}
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0B1222] border border-[#93C5FD]/30">
            <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#93C5FD]">
              One Flagship Program · Direct Admission
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
            TAZ Flagship{' '}
            <span className="text-[#60A5FA]">Trading Program</span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            We offer one complete, structured path to mastery no confusing tiers or hidden packages. Learn everything from zero scratch to professional execution and apply below.
          </p>
        </div>

        {/* ── COMBINED 2-COLUMN LAYOUT: PROGRAM DETAILS (LEFT) + ADMISSION FORM (RIGHT) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* =============================================================== */}
          {/* LEFT COLUMN (7 COLS): SINGLE PROGRAM DETAILS & CURRICULUM       */}
          {/* =============================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Main Program Overview Card */}
            <div className="rounded-2xl sm:rounded-3xl bg-[#0B1222] border border-[#93C5FD]/25 p-6 sm:p-8 md:p-10 space-y-7">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#93C5FD] bg-[#93C5FD]/10 border border-[#93C5FD]/25 px-3 py-1 rounded-full">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Zero Scratch to Pro Operator</span>
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    Limited Batch Seats
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Complete Trading Mastery Onsite & Guided Training
                </h3>

                <p className="text-slate-300 text-sm sm:text-[15px] leading-relaxed">
                  Our signature program eliminates market noise and teaches you how financial markets actually move combining technical structure, live chart sessions, and disciplined risk control.
                </p>
              </div>

              {/* 3 KEY PROGRAM HIGHLIGHTS (FEE, DURATION, LEVEL) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {/* Tuition Fee */}
                <div className="rounded-2xl bg-[#070B14] border border-[#93C5FD]/30 p-4 sm:p-5 flex flex-col justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#93C5FD]">
                    Tuition Fee
                  </span>
                  <div className="my-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl sm:text-3xl font-extrabold text-white">
                        FREE
                      </span>
                      <span className="text-xs text-slate-500 line-through">
                        $499
                      </span>
                    </div>
                  </div>
                  <p className="text-[11.5px] text-slate-400 leading-snug">
                    Pay only <span className="text-white font-medium">Center Charges</span> for facility & desks.
                  </p>
                </div>

                {/* Duration */}
                <div className="rounded-2xl bg-[#070B14] border border-white/10 p-4 sm:p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Duration
                    </span>
                    <Clock className="w-4 h-4 text-[#60A5FA]" />
                  </div>
                  <div className="my-2">
                    <span className="text-2xl sm:text-3xl font-extrabold text-white">
                      01 Month
                    </span>
                  </div>
                  <p className="text-[11.5px] text-slate-400 leading-snug">
                    Intensive practical training phase.
                  </p>
                </div>

                {/* Skill Level */}
                <div className="rounded-2xl bg-[#070B14] border border-white/10 p-4 sm:p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Skill Level
                    </span>
                    <Award className="w-4 h-4 text-[#60A5FA]" />
                  </div>
                  <div className="my-2">
                    <span className="text-2xl sm:text-3xl font-extrabold text-white">
                      Pro Level
                    </span>
                  </div>
                  <p className="text-[11.5px] text-slate-400 leading-snug">
                    From beginner basics to institutional flow.
                  </p>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-white/[0.08]" />

              {/* 4-PHASE CURRICULUM */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#93C5FD]">
                  What You Will Learn (4 Core Modules)
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {CURRICULUM.map((item) => (
                    <div
                      key={item.step}
                      className="rounded-xl bg-[#070B14]/80 border border-white/[0.08] p-4 flex items-start gap-3.5"
                    >
                      <span className="text-xs font-bold text-[#070B14] bg-[#93C5FD] px-2 py-0.5 rounded-md shrink-0 mt-0.5">
                        {item.step}
                      </span>
                      <div className="space-y-1">
                        <h5 className="text-sm font-bold text-white">
                          {item.title}
                        </h5>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Community & Risk Bar */}
              <div className="pt-4 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs text-slate-300">
                <div className="flex items-center gap-2.5">
                  <TrendingUp className="w-4 h-4 text-[#60A5FA] shrink-0" />
                  <span>Join 3,000+ traders who started from zero with TAZ.</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#60A5FA] shrink-0" />
                  <span>Structured risk management & practical mentorship.</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* =============================================================== */}
          {/* RIGHT COLUMN (5 COLS): ADMISSION APPLICATION FORM               */}
          {/* =============================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-5 lg:sticky lg:top-28 rounded-2xl sm:rounded-3xl bg-[#0B1222] border border-[#93C5FD]/30 p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 flex flex-col items-center justify-center text-center space-y-4"
              >
                <div className="w-14 h-14 rounded-full bg-[#93C5FD]/15 border border-[#93C5FD]/40 flex items-center justify-center text-[#93C5FD]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-xl font-bold text-white">
                    Application Received
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm max-w-xs leading-relaxed">
                    Thank you! Your admission request has been sent to the Trade Alpha Zone team. We will contact you shortly on WhatsApp.
                  </p>
                </div>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 px-5 py-2.5 rounded-xl bg-[#070B14] border border-white/15 text-slate-300 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Submit Another Form
                </button>
              </motion.div>
            ) : (
              <div className="space-y-5">
                <div className="space-y-1 border-b border-white/[0.08] pb-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    Apply for Admission
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-400">
                    Fill in your details below to reserve your seat in the upcoming batch.
                  </p>
                </div>

                <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#60A5FA]" />
                      <span>Full Name</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g., Muhammad Ali"
                      className="w-full bg-[#070B14] border border-white/15 focus:border-[#93C5FD] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
                    />
                  </div>

                  {/* WhatsApp & Contact Numbers */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                        <FaWhatsapp className="w-3.5 h-3.5 text-[#60A5FA]" />
                        <span>WhatsApp Number</span>
                      </label>
                      <input
                        type="tel"
                        name="whatsappNumber"
                        required
                        value={formData.whatsappNumber}
                        onChange={handleChange}
                        placeholder="+92 315 2939539"
                        className="w-full bg-[#070B14] border border-white/15 focus:border-[#93C5FD] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-[#60A5FA]" />
                        <span>Contact Number</span>
                      </label>
                      <input
                        type="tel"
                        name="contactNumber"
                        required
                        value={formData.contactNumber}
                        onChange={handleChange}
                        placeholder="0315 2939539"
                        className="w-full bg-[#070B14] border border-white/15 focus:border-[#93C5FD] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* City */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#60A5FA]" />
                      <span>City</span>
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="e.g., Karachi"
                      className="w-full bg-[#070B14] border border-white/15 focus:border-[#93C5FD] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Fixed Single Program Badge */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                      <GraduationCap className="w-4 h-4 text-[#60A5FA]" />
                      <span>Selected Program</span>
                    </label>
                    <div className="w-full bg-[#070B14] border border-[#93C5FD]/30 rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold text-white flex items-center justify-between gap-2">
                      <span className="truncate">TAZ Flagship Trading Program</span>
                      <span className="text-[10px] font-semibold text-[#070B14] bg-[#93C5FD] px-2.5 py-0.5 rounded-full shrink-0">
                        Only Program
                      </span>
                    </div>
                    <input type="hidden" name="course" value={formData.course} />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-[#60A5FA]" />
                      <span>Your Background / Message</span>
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us briefly about your trading experience or goals..."
                      className="w-full bg-[#070B14] border border-white/15 focus:border-[#93C5FD] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none resize-none transition-colors"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl bg-[#93C5FD] hover:bg-[#7DB5FC] text-[#070B14] font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(147,197,253,0.2)] disabled:opacity-50 disabled:pointer-events-none transition-all duration-200 active:scale-[0.99] cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting Application...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Admission Form</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TazProgramAndAdmission;