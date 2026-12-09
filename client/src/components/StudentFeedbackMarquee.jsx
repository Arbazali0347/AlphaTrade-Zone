import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star, MessageSquareQuote } from 'lucide-react';

const FEEDBACK_ITEMS = [
  {
    name: 'Kashif Nawaz',
    role: 'Price Action & Structure Batch',
    quote:
      'Chart par market structure aur risk rules bilkul seedhe aur practical tareeqay se samjhaye gaye. Pehle main random entries leta tha, ab pehle setup aur invalidation dekhta hon.',
  },
  {
    name: 'Syeda Abbas',
    role: 'Foundation to Pro Learner',
    quote:
      'Teaching style bohot clear aur structured hai. Har concept ko chart ke saath explain kiya jata hai taake beginner bhi bina confusion ke samajh sake.',
  },
  {
    name: 'Rayan Moon',
    role: 'Risk & Mindset Track',
    quote:
      'Technical analysis, risk management aur trading psychology ka balance sabse behtar laga. Position size aur patience par jo focus mila usne process badal diya.',
  },
  {
    name: 'Zobia Akbar',
    role: 'Structured Cohort Student',
    quote:
      'Basics se advanced setups tak har step organized tareeqay se cover hua. Chart review aur practical examples se confidence kaafi behtar hua.',
  },
  {
    name: 'Hamza Tariq',
    role: 'Chart Analysis & Discipline',
    quote:
      'Yahan koi shortcuts ya hype wali baatein nahi balkay proper chart reading, session timing aur disciplined trade planning sikhayi jati hai.',
  },
  {
    name: 'Bilal Ahmed',
    role: 'Market Mechanics Learner',
    quote:
      'Liquidity aur market structure ko simple language mein samjha diya gaya. Ab charts dekh kar overtrading kam aur patience zyada rehti hai.',
  },
  {
    name: 'Ayesha Siddiqui',
    role: 'Beginner Track Student',
    quote:
      'Zero background ke bawajood mujhe candle reading, support/resistance aur risk-to-reward ka concept aaram se clear ho gaya.',
  },
  {
    name: 'Usman Farooq',
    role: 'Execution & Journaling Batch',
    quote:
      'Apni mistakes journal karna aur har trade se pehle checklist follow karna sabse badi seekh rahi. Process ab pehle se zyada disciplined hai.',
  },
  {
    name: 'Zainab Raza',
    role: 'Chart Structure & Risk',
    quote:
      'Har session mein practical chart examples aur clear reasoning milti hai. Risk control seekhne ke baad market ko dekhne ka nazariya badal gaya.',
  },
];

// 3 columns ke liye cards distribute kiye gaye hain
const LEFT_COL = [FEEDBACK_ITEMS[0], FEEDBACK_ITEMS[3], FEEDBACK_ITEMS[6]];
const CENTER_COL = [FEEDBACK_ITEMS[1], FEEDBACK_ITEMS[4], FEEDBACK_ITEMS[7]];
const RIGHT_COL = [FEEDBACK_ITEMS[2], FEEDBACK_ITEMS[5], FEEDBACK_ITEMS[8]];

const getInitials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

const FeedbackCard = ({ item }) => (
  <article className="rounded-2xl bg-[#0B1222] border border-[#93C5FD]/20 hover:border-[#93C5FD]/50 p-5 sm:p-6 space-y-4 text-left transition-colors duration-200 shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-1 text-[#93C5FD]" aria-label="5 out of 5">
        {Array.from({ length: 5 }).map((_, idx) => (
          <Star key={idx} className="w-3.5 h-3.5 fill-[#60A5FA] text-[#60A5FA]" />
        ))}
      </div>
      <Quote className="w-4 h-4 text-[#93C5FD]/45 shrink-0" />
    </div>

    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
      “{item.quote}”
    </p>

    <div className="pt-3 border-t border-white/[0.08] flex items-center gap-3">
      <div className="w-9 h-9 rounded-full bg-[#93C5FD]/15 border border-[#93C5FD]/35 flex items-center justify-center text-xs font-bold text-[#93C5FD] shrink-0">
        {getInitials(item.name)}
      </div>
      <div className="min-w-0">
        <h3 className="text-xs sm:text-sm font-bold text-white truncate">
          {item.name}
        </h3>
        <p className="text-[11px] text-slate-400 truncate">{item.role}</p>
      </div>
    </div>
  </article>
);

const MovingColumn = ({ items, direction = 'up', duration = 26 }) => {
  // Seamless infinite loop ke liye cards duplicate kiye gaye hain
  const repeatedItems = [...items, ...items];
  const isUp = direction === 'up';

  return (
    <div className="group relative h-[480px] sm:h-[540px] overflow-hidden rounded-2xl">
      {/* Top & Bottom subtle fade masks */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#070B14] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#070B14] to-transparent z-10" />

      <motion.div
        className="flex flex-col gap-4 group-hover:[animation-play-state:paused]"
        initial={{ y: isUp ? '0%' : '-50%' }}
        animate={{ y: isUp ? '-50%' : '0%' }}
        transition={{
          duration,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {repeatedItems.map((item, idx) => (
          <FeedbackCard key={`${item.name}-${idx}`} item={item} />
        ))}
      </motion.div>
    </div>
  );
};

const StudentFeedbackMarquee = () => {
  return (
    <section className="relative w-full bg-[#070B14] text-white py-16 md:py-24 px-4 sm:px-8 md:px-12 lg:px-16 border-t border-white/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto w-full space-y-10 md:space-y-12">
        {/* ── HEADER ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 text-left">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0B1222] border border-[#93C5FD]/30">
              <MessageSquareQuote className="w-3.5 h-3.5 text-[#60A5FA]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#93C5FD]">
                Student Feedback
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
              What Our Learners{' '}
              <span className="text-[#60A5FA]">Say</span>
            </h2>

            <p className="text-slate-300 text-xs sm:text-sm md:text-[15px] leading-relaxed">
              Practical perspectives from students on structured chart learning, risk discipline, and steady progress.
            </p>
          </div>

          <p className="text-xs text-slate-400">
            Hover or tap any column to pause and read.
          </p>
        </div>

        {/* ── 3 MOVING LINES / COLUMNS: UP · DOWN · UP ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {/* Line 1 (Left): Moving Up */}
          <MovingColumn items={LEFT_COL} direction="up" duration={26} />

          {/* Line 2 (Center): Moving Down */}
          <MovingColumn items={CENTER_COL} direction="down" duration={30} />

          {/* Line 3 (Right): Moving Up */}
          <MovingColumn items={RIGHT_COL} direction="up" duration={28} />
        </div>
      </div>
    </section>
  );
};

export default StudentFeedbackMarquee;