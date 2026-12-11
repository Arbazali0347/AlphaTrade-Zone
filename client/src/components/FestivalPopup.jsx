import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  User,
  Phone,
  MapPin,
  MessageSquare,
  Send,
  CheckCircle2,
  Loader2,
  GraduationCap,
  Info,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import emailjs from '@emailjs/browser';

const AdmissionPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef(null);
  const location = useLocation();

  const [formData, setFormData] = useState({
    fullName: '',
    whatsappNumber: '',
    contactNumber: '',
    city: '',
    course: 'TAZ Free Trading Course (Center Charges Apply)',
    message: '',
  });

  // Har page load / reload par popup open hoga (except /contact aur /join)
  useEffect(() => {
    if (location.pathname === '/contact' || location.pathname === '/join') {
      setIsVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isVisible]);

  const handleClose = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setIsVisible(false);
  };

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
          course: 'TAZ Free Trading Course (Center Charges Apply)',
          message: '',
        });
      },
      (error) => {
        setLoading(false);
        alert(
          'Submission failed. Please check your connection or try again.'
        );
        console.error(error.text);
      }
    );
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleClose}
          style={{ zIndex: 99999 }}
          className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-start sm:items-center justify-center pt-20 sm:pt-28 pb-4 sm:pb-6 px-3 sm:px-5 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl sm:rounded-3xl bg-[#0B1222] border border-[#93C5FD]/35 text-white p-4 sm:p-6 shadow-[0_24px_70px_rgba(0,0,0,0.85)]"
          >
            {/* Cross Close Button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close admission popup"
              title="Close"
              className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-20 w-8 h-8 rounded-xl bg-[#070B14] hover:bg-[#93C5FD] text-slate-300 hover:text-[#070B14] border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {submitted ? (
              <div className="py-7 flex flex-col items-center text-center space-y-3.5">
                <div className="w-12 h-12 rounded-full bg-[#93C5FD]/15 border border-[#93C5FD]/40 flex items-center justify-center text-[#93C5FD]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    Request Submitted
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-xs leading-relaxed">
                    Thank you! Our team will contact you shortly on WhatsApp with batch and center charges details.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-2 px-5 py-2 rounded-xl bg-[#93C5FD] hover:bg-[#7DB5FC] text-[#070B14] text-xs font-semibold transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <div className="space-y-3 text-left">
                {/* Compact Header */}
                <div className="pr-9 space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#93C5FD]/15 border border-[#93C5FD]/35 text-[#93C5FD] text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">
                    <GraduationCap className="w-3.5 h-3.5 text-[#60A5FA]" />
                    <span>Free Course · Center Charges Apply</span>
                  </div>
                  <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight text-white leading-tight">
                    Quick <span className="text-[#60A5FA]">Admission</span>
                  </h2>
                  <p className="text-[11px] sm:text-xs text-slate-300 leading-snug">
                    Zero to pro trading guidance · 1 Month structured training.
                  </p>
                </div>

                {/* Short Key Highlights Strip */}
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-[#070B14] border border-[#93C5FD]/30 py-1.5 px-1.5">
                    <span className="text-xs font-bold text-[#93C5FD] block">
                      FREE Tuition
                    </span>
                    <span className="text-[10px] text-slate-300 font-medium">
                      + Center Charges
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#070B14] border border-white/10 py-1.5 px-1.5">
                    <span className="text-xs font-bold text-white block">
                      01 Month
                    </span>
                    <span className="text-[10px] text-slate-400">Training</span>
                  </div>
                  <div className="rounded-xl bg-[#070B14] border border-white/10 py-1.5 px-1.5">
                    <span className="text-xs font-bold text-white block">
                      Zero → Pro
                    </span>
                    <span className="text-[10px] text-slate-400">Structured</span>
                  </div>
                </div>

                {/* Center Charges Clear Note */}
                <div className="rounded-xl bg-[#070B14] border border-[#93C5FD]/25 px-3 py-2 flex items-start gap-2">
                  <Info className="w-3.5 h-3.5 text-[#60A5FA] shrink-0 mt-0.5" />
                  <p className="text-[11px] text-slate-300 leading-snug">
                    <span className="text-white font-semibold">Note:</span> Course tuition is completely free; only{' '}
                    <span className="text-[#93C5FD] font-semibold">Center Charges</span> apply for campus facilities, desks & live trading floor setup.
                  </p>
                </div>

                {/* Form */}
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-2 sm:space-y-2.5">
                  <input type="hidden" name="course" value={formData.course} />

                  {/* Full Name */}
                  <div className="space-y-1">
                    <label className="text-[11px] sm:text-xs font-medium text-slate-300 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#60A5FA]" />
                      <span>Full Name</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full bg-[#070B14] border border-white/15 focus:border-[#93C5FD] rounded-xl px-3.5 py-1.5 sm:py-2 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
                    />
                  </div>

                  {/* WhatsApp & Contact */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                    <div className="space-y-1">
                      <label className="text-[11px] sm:text-xs font-medium text-slate-300 flex items-center gap-1.5">
                        <FaWhatsapp className="w-3.5 h-3.5 text-[#60A5FA]" />
                        <span>WhatsApp</span>
                      </label>
                      <input
                        type="tel"
                        name="whatsappNumber"
                        required
                        value={formData.whatsappNumber}
                        onChange={handleChange}
                        placeholder="0315 2939539"
                        className="w-full bg-[#070B14] border border-white/15 focus:border-[#93C5FD] rounded-xl px-3.5 py-1.5 sm:py-2 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] sm:text-xs font-medium text-slate-300 flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-[#60A5FA]" />
                        <span>Contact No.</span>
                      </label>
                      <input
                        type="tel"
                        name="contactNumber"
                        required
                        value={formData.contactNumber}
                        onChange={handleChange}
                        placeholder="0315 2939539"
                        className="w-full bg-[#070B14] border border-white/15 focus:border-[#93C5FD] rounded-xl px-3.5 py-1.5 sm:py-2 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* City */}
                  <div className="space-y-1">
                    <label className="text-[11px] sm:text-xs font-medium text-slate-300 flex items-center gap-1.5">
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
                      className="w-full bg-[#070B14] border border-white/15 focus:border-[#93C5FD] rounded-xl px-3.5 py-1.5 sm:py-2 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Short Message */}
                  <div className="space-y-1">
                    <label className="text-[11px] sm:text-xs font-medium text-slate-300 flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-[#60A5FA]" />
                      <span>Message</span>
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={2}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Brief note about your goal..."
                      className="w-full bg-[#070B14] border border-white/15 focus:border-[#93C5FD] rounded-xl px-3.5 py-1.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none resize-none transition-colors"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2.5 sm:py-3 rounded-xl bg-[#93C5FD] hover:bg-[#7DB5FC] text-[#070B14] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Apply for Free Course</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default AdmissionPopup;