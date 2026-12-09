import React, { useState, useRef } from 'react';
import {
  Calendar,
  Volume2,
  VolumeX,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Images,
  Sparkles,
} from 'lucide-react';
import PageBannerHero from '../components/PageBannerHero';
import useSEO from '../components/SEO';
import { useWebsiteData } from '../Context/useWebsiteData';

import image_1 from '../assets/past-fetival-1.webp';
import image_2 from '../assets/past-fetival-2.webp';
import image_3 from '../assets/past-fetival-3.webp';
import image_4 from '../assets/past-fetival-4.webp';
import festivalVideo from '../assets/festival-video.mp4';

const PAST_FESTIVALS = [
  {
    id: 1,
    img: image_1,
    year: '2025',
    title: 'Annual Meetup Snapshot 01',
  },
  {
    id: 2,
    img: image_2,
    year: '2025',
    title: 'Annual Meetup Snapshot 02',
  },
  {
    id: 3,
    img: image_3,
    year: '2025',
    title: 'Annual Meetup Snapshot 03',
  },
  {
    id: 4,
    img: image_4,
    year: '2025',
    title: 'Annual Meetup Snapshot 04',
  },
];

const FestivalsPage = () => {
  useSEO({
    title: 'Festivals & Events | Trade Alpha Zone',
    description:
      'Explore Trade Alpha Zone festivals, community meetups, event highlights, and past memories.',
    canonical: 'https://tradealphazone.com/festivals',
  });

  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activePhotoId, setActivePhotoId] = useState(null);
  const videoRef = useRef(null);
  const { gallery, loading, error } = useWebsiteData();

  const totalSlides = gallery.length;
  const activeIndex = Math.max(
    0,
    gallery.findIndex((image) => (image._id || image.url) === activePhotoId)
  );

  const handlePrev = () => {
    if (!totalSlides) return;
    const index = activeIndex === 0 ? totalSlides - 1 : activeIndex - 1;
    setActivePhotoId(gallery[index]._id || gallery[index].url);
  };

  const handleNext = () => {
    if (!totalSlides) return;
    const index = activeIndex === totalSlides - 1 ? 0 : activeIndex + 1;
    setActivePhotoId(gallery[index]._id || gallery[index].url);
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const currentPhoto = gallery[activeIndex];

  return (
    <>
      <PageBannerHero
        badge="TAZ Events & Feast"
        title="Festival & Community"
        highlight="Highlights."
        description="Watch our event showcase, browse latest festival photos with quick arrow controls, and revisit memories from our past gatherings."
        breadcrumb="Feast"
      />

      <div className="bg-[#070B14] text-white font-sans">
        <div className="max-w-7xl mx-auto py-12 md:py-16 px-4 sm:px-8 md:px-12 lg:px-16 space-y-16">
          {/* --- 1. COMPACT EVENT VIDEO SHOWCASE --- */}
          <section className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2.5 text-left">
                <Sparkles className="w-4 h-4 text-[#60A5FA] shrink-0" />
                <h2 className="text-lg sm:text-xl font-bold text-white">
                  Event Showcase Video
                </h2>
              </div>

              <div className="inline-flex items-center gap-2 text-xs text-slate-400 bg-[#0B1222] px-3.5 py-1.5 rounded-full border border-white/10 w-fit">
                <Calendar className="w-3.5 h-3.5 text-[#93C5FD]" />
                <span>June 15, 2026</span>
              </div>
            </div>

            <div className="relative w-full max-h-[400px] sm:max-h-[440px] aspect-video rounded-2xl overflow-hidden border border-[#93C5FD]/25 bg-[#0B1222] shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
              <video
                ref={videoRef}
                src={festivalVideo}
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted={isMuted}
                playsInline
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/85 via-transparent to-transparent pointer-events-none" />

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex items-end justify-between gap-4 z-10">
                <div className="space-y-1 text-left">
                  <span className="inline-block text-[11px] font-semibold text-[#93C5FD] bg-[#070B14]/80 border border-[#93C5FD]/30 px-2.5 py-0.5 rounded-full">
                    Showcase Clip
                  </span>
                  <h3 className="text-sm sm:text-lg font-bold text-white">
                    Trade Alpha Zone Festival Experience
                  </h3>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause video' : 'Play video'}
                    className="w-10 h-10 rounded-xl bg-[#0B1222]/90 hover:bg-[#93C5FD] text-white hover:text-[#070B14] border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4" />
                    )}
                  </button>

                  <button
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                    className="w-10 h-10 rounded-xl bg-[#0B1222]/90 hover:bg-[#93C5FD] text-[#93C5FD] hover:text-[#070B14] border border-[#93C5FD]/35 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* --- 2. ARROW GALLERY (LATEST IMAGE FIRST, FULL PROPORTIONS PRESERVED) --- */}
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-white/[0.08] pb-4 text-left">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
                  <Images className="w-4 h-4 text-[#60A5FA]" />
                  <span>Latest Event Gallery</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  Event Photos <span className="text-[#60A5FA]">Viewer</span>
                </h2>
              </div>

              {totalSlides > 0 && (
                <span className="text-xs font-medium text-slate-400">
                  Photo {activeIndex + 1} of {totalSlides} · Use arrows to browse
                </span>
              )}
            </div>

            {loading ? (
              <p className="rounded-2xl bg-[#0B1222] p-8 text-center text-sm text-slate-400">
                Loading event photos…
              </p>
            ) : error ? (
              <p role="alert" className="rounded-2xl border border-red-300/20 bg-red-300/10 p-5 text-sm text-red-200">
                {error}
              </p>
            ) : currentPhoto ? (
              <div className="rounded-2xl sm:rounded-3xl bg-[#0B1222] border border-[#93C5FD]/25 p-4 sm:p-6 space-y-5">
              {/* Main Photo Frame + Left/Right Arrows */}
              <div className="relative w-full h-[360px] sm:h-[460px] md:h-[500px] rounded-2xl overflow-hidden bg-[#070B14] border border-white/10 flex items-center justify-center p-2 sm:p-4">
                <img
                  key={activeIndex}
                  src={currentPhoto.url}
                  alt={currentPhoto.name}
                  className="max-w-full max-h-full w-auto h-auto object-contain rounded-xl transition-opacity duration-200"
                />

                {/* Left Arrow Button */}
                {totalSlides > 1 && (
                  <button
                    onClick={handlePrev}
                    aria-label="Previous photo"
                    className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#070B14]/85 hover:bg-[#93C5FD] text-white hover:text-[#070B14] border border-[#93C5FD]/40 flex items-center justify-center shadow-lg transition-colors cursor-pointer z-10"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                )}

                {/* Right Arrow Button */}
                {totalSlides > 1 && (
                  <button
                    onClick={handleNext}
                    aria-label="Next photo"
                    className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#070B14]/85 hover:bg-[#93C5FD] text-white hover:text-[#070B14] border border-[#93C5FD]/40 flex items-center justify-center shadow-lg transition-colors cursor-pointer z-10"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                )}

                {/* Bottom Caption Bar */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/80 to-transparent p-4 sm:px-6 flex items-center justify-between gap-3 pointer-events-none">
                  <p className="text-xs sm:text-sm font-semibold text-white">
                    {currentPhoto.name}
                  </p>
                  <span className="text-[11px] font-medium text-[#93C5FD] shrink-0">
                    {activeIndex + 1} / {totalSlides}
                  </span>
                </div>
              </div>

              {/* Thumbnail Strip for Quick Selection */}
              {totalSlides > 1 && <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                {gallery.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={idx}
                      onClick={() => setActivePhotoId(item._id || item.url)}
                      aria-label={`Select photo ${idx + 1}`}
                      className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-[#070B14] border shrink-0 transition-all cursor-pointer ${
                        isActive
                          ? 'border-[#93C5FD] ring-2 ring-[#93C5FD]/40 scale-[1.02]'
                          : 'border-white/10 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={item.url}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>}
            </div>
            ) : (
              <p className="rounded-2xl bg-[#0B1222] p-8 text-center text-sm text-slate-400">
                No event photos have been uploaded yet.
              </p>
            )}
          </section>

          {/* --- 3. PAST FESTIVAL HIGHLIGHTS (2025) --- */}
          <section className="space-y-6 border-t border-white/[0.08] pt-10">
            <div className="space-y-1.5 text-left">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#93C5FD] block">
                Past Archive
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Past Festival <span className="text-[#60A5FA]">Highlights (2025)</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                Selected moments from last year’s community meetup and event sessions.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PAST_FESTIVALS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-[#0B1222] border border-white/10 hover:border-[#93C5FD]/45 overflow-hidden transition-all duration-200 flex flex-col"
                >
                  <div className="relative w-full aspect-[4/5] bg-[#070B14] overflow-hidden">
                    <span className="absolute top-3 left-3 z-10 text-xs font-semibold text-[#93C5FD] bg-[#070B14]/85 border border-[#93C5FD]/30 px-2.5 py-0.5 rounded-full">
                      {item.year}
                    </span>
                    <img
                      src={item.img}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4 text-left">
                    <p className="text-xs sm:text-sm font-semibold text-white">
                      {item.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default FestivalsPage;