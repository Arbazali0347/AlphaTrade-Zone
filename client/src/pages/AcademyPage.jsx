import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Monitor,
  Users,
  GraduationCap,
  MessageSquare,
  Video,
} from 'lucide-react';

import campusVid1 from '../assets/campus1.mp4';
import campusVid2 from '../assets/campus2.mp4';
import useSEO from '../components/SEO';
import PageBannerHero from '../components/PageBannerHero';
import StudentFeedbackMarquee from '../components/StudentFeedbackMarquee';

const STATS = [
  { value: '500+', label: 'Active Students Trained' },
  { value: '5+', label: 'Years of Market Practice' },
  { value: '01', label: 'Flagship Program Path' },
  { value: '24/7', label: 'Community Support' },
];

const PERKS = [
  {
    icon: Monitor,
    title: 'Practical Chart Sessions',
    desc: 'Learn through guided chart breakdowns, structured setups, and hands-on market review instead of confusing theory.',
  },
  {
    icon: ShieldCheck,
    title: 'Risk First Discipline',
    desc: 'Every lesson emphasizes position sizing, stop-loss logic, and capital protection before looking at profit targets.',
  },
  {
    icon: Users,
    title: 'Focused Trading Community',
    desc: 'Grow alongside serious learners focused on consistency, trade journaling, and disciplined execution.',
  },
];

const SESSION_FEEDS = [
  {
    videoSrc: campusVid1,
    tag: 'Session Feed 01',
    title: 'Market Structure & Price Context',
    summary:
      'Practical walkthrough on reading trend direction, key levels, and session timing on live charts.',
  },
  {
    videoSrc: campusVid2,
    tag: 'Session Feed 02',
    title: 'Risk Planning & Trade Execution',
    summary:
      'Step-by-step review of invalidation points, risk-to-reward structure, and disciplined trade management.',
  },
];

const AcademyPage = () => {
  useSEO({
    title: 'Trading Academy | Trade Alpha Zone',
    description:
      'Join Trade Alpha Zone Academy to learn professional trading through structured lessons, practical guidance, risk management, and clear market education.',
    canonical: 'https://tradealphazone.com/academy',
  });

  return (
    <>
      <PageBannerHero
        badge="TAZ Trading Academy"
        title="Structured Market"
        highlight="Education."
        description="Learn how financial markets move through practical chart analysis, disciplined risk management, and clear step-by-step mentorship designed for every skill level."
        breadcrumb="Academy"
      />

      <div className="bg-[#070B14] text-white font-sans">
        {/* --- ACADEMY OVERVIEW & METHODOLOGY (LEFT-ALIGNED, NO EMPTY GAPS) --- */}
        <section className="py-12 md:py-16 px-4 sm:px-8 md:px-12 lg:px-16 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 space-y-4 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0B1222] border border-[#93C5FD]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#93C5FD]">
                  Execution Over Guesswork
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.12] text-white">
                Our Strategy Is Rooted in{' '}
                <span className="text-[#60A5FA]">Practical Clarity.</span>
              </h2>

              <p className="text-slate-300 text-sm sm:text-[15px] leading-relaxed">
                Many traders struggle because charts are overloaded with conflicting indicators and random signals. At Trade Alpha Zone Academy, we focus on clean market structure, liquidity context, defined risk, and repeatable decision-making.
              </p>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#0B1222] border border-[#93C5FD]/25 p-6 space-y-3 text-left">
              <div className="w-10 h-10 rounded-xl bg-[#93C5FD]/10 border border-[#93C5FD]/25 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-[#60A5FA]" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
                Mentorship Approach
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Disciplined Process & Mindset
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Guided by experienced analysts who help students review setups, avoid emotional overtrading, and build consistent habits from day one.
              </p>
            </div>
          </div>
        </section>

        {/* --- STATS STRIP --- */}
        <section className="py-10 px-4 sm:px-8 md:px-12 lg:px-16 max-w-7xl mx-auto border-y border-white/[0.08]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {STATS.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="rounded-2xl bg-[#0B1222] border border-white/10 p-5 text-left space-y-1"
              >
                <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {stat.value}
                </h3>
                <p className="text-xs text-slate-400 font-medium">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* --- PRACTICAL SESSION VIDEO CARDS (2 CLEAN CARDS, LEFT TEXT) --- */}
        <section className="py-12 md:py-16 px-4 sm:px-8 md:px-12 lg:px-16 max-w-7xl mx-auto space-y-8">
          <div className="max-w-2xl text-left space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
              <Video className="w-4 h-4 text-[#60A5FA]" />
              <span>Inside the Learning Sessions</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              Practical Chart <span className="text-[#60A5FA]">Walkthroughs</span>
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Short session previews showing how we break down price action, structure, and risk rules clearly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {SESSION_FEEDS.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl bg-[#0B1222] border border-[#93C5FD]/25 p-5 sm:p-6 flex flex-col sm:flex-row items-start gap-5 text-left"
              >
                <div className="w-full sm:w-44 aspect-[9/16] rounded-xl overflow-hidden bg-[#070B14] border border-white/10 shrink-0">
                  <video
                    src={item.videoSrc}
                    className="w-full h-full object-cover"
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                </div>

                <div className="space-y-2.5 flex-1">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#93C5FD] bg-[#93C5FD]/10 border border-[#93C5FD]/25 px-3 py-1 rounded-full">
                    {item.tag}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- STUDENT FEEDBACK VIDEO SPLIT SECTION --- */}
        <section className="py-12 md:py-16 px-4 sm:px-8 md:px-12 lg:px-16 max-w-7xl mx-auto border-t border-white/[0.08]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 w-full flex justify-center lg:justify-start">
              <div className="w-full max-w-[320px] aspect-[9/16] rounded-3xl overflow-hidden border border-[#93C5FD]/30 bg-[#0B1222] shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
                <iframe
                  src="https://www.youtube.com/embed/Bg0ji6344pk"
                  title="Trade Alpha Zone Student Feedback"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  style={{ border: 0 }}
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0B1222] border border-[#93C5FD]/30">
                <MessageSquare className="w-3.5 h-3.5 text-[#60A5FA]" />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#93C5FD]">
                  Student Perspective
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.12] text-white">
                Real Feedback From{' '}
                <span className="text-[#60A5FA]">Our Learners</span>
              </h2>

              <p className="text-slate-300 text-sm sm:text-[15px] leading-relaxed max-w-2xl">
                Hear directly from students about how structured guidance, clear chart explanations, and disciplined risk habits helped them approach market analysis with greater confidence.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <div className="px-4 py-2 rounded-xl bg-[#0B1222] border border-white/10 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#60A5FA]" />
                  <span className="text-xs font-medium text-slate-200">
                    Structured Chart Sessions
                  </span>
                </div>
                <div className="px-4 py-2 rounded-xl bg-[#0B1222] border border-white/10 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#93C5FD]" />
                  <span className="text-xs font-medium text-slate-200">
                    Practical Mentor Review
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- CORE ACADEMY PILLARS (LEFT TEXT, NO EMPTY SPACE) --- */}
        <section className="py-12 md:py-20 px-4 sm:px-8 md:px-12 lg:px-16 max-w-7xl mx-auto border-t border-white/[0.08] space-y-8">
          <div className="max-w-2xl text-left space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#93C5FD]">
              Why Learn With TAZ
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              Core Learning <span className="text-[#60A5FA]">Pillars</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PERKS.map((perk, i) => {
              const IconComponent = perk.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-2xl bg-[#0B1222] border border-[#93C5FD]/20 hover:border-[#93C5FD]/50 p-6 space-y-4 text-left transition-all duration-200"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#93C5FD]/10 border border-[#93C5FD]/25 flex items-center justify-center">
                    <IconComponent className="w-5 h-5 text-[#60A5FA]" />
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    {perk.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {perk.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </section>
      </div>
      <StudentFeedbackMarquee/>
    </>
  );
};

export default AcademyPage;