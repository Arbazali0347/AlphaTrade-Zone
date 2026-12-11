import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import tazLogo from "/logo2.webp";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Academy', href: '/academy' },
    { name: 'Feast', href: '/festivals' },
    { name: 'Taz-Softwares', href: '/software/autosignal-x' },
    { name: 'Services', href: '/services' },
  ];

  const isActive = (href) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] w-full transition-all duration-300 ${
          scrolled
            ? 'bg-[#070B14]/95 backdrop-blur-md border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
            : 'bg-[#070B14] border-b border-white/[0.06]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex justify-between items-center h-24">
            
            {/* FULL LOGO ONLY */}
            <div
              onClick={() => navigate('/')}
              className="flex items-center cursor-pointer select-none shrink-0"
            >
              <img
                src={tazLogo}
                alt="Trade Alpha Zone"
                className="h-13 md:h-20 w-auto object-contain transition-transform duration-300 hover:scale-[1.02]"
              />
            </div>

            {/* DESKTOP NAVIGATION + RIGHT PILL CTA */}
            <div className="hidden md:flex items-center gap-7 lg:gap-9">
              <div className="flex items-center gap-2 lg:gap-3">
                {navLinks.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.name}
                      to={link.href}
                      className={`relative px-3.5 py-2 rounded-lg text-[14px] font-medium transition-all duration-200 ${
                        active
                          ? 'text-[#93C5FD] bg-white/[0.05]'
                          : 'text-slate-300 hover:text-white hover:bg-white/[0.03]'
                      }`}
                    >
                      {link.name}
                      {active && (
                        <span className="absolute bottom-1 left-3.5 right-3.5 h-[2px] rounded-full bg-[#93C5FD]" />
                      )}
                    </Link>
                  );
                })}
              </div>

              <button
                onClick={() => navigate('/contact')}
                className={`px-6 py-2.5 rounded-lg text-[14px] font-semibold tracking-normal transition-all duration-200 active:scale-[0.98] cursor-pointer ${
                  location.pathname === '/contact'
                    ? 'bg-[#7DB5FC] text-[#070B14] ring-2 ring-[#93C5FD]/40'
                    : 'bg-[#93C5FD] hover:bg-[#7DB5FC] text-[#070B14]'
                }`}
              >
                Contact Us
              </button>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
              className="md:hidden text-slate-200 hover:text-white p-2 rounded-lg hover:bg-white/5 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU PANEL */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden w-full bg-[#070B14] border-t border-white/10 shadow-2xl overflow-hidden"
            >
              <div className="flex flex-col px-6 py-5 space-y-1.5">
                {navLinks.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.name}
                      to={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center justify-between px-3.5 py-3 rounded-lg text-[15px] font-medium transition-colors ${
                        active
                          ? 'text-[#93C5FD] bg-white/[0.06] border-l-2 border-[#93C5FD]'
                          : 'text-slate-300 hover:text-white hover:bg-white/[0.03]'
                      }`}
                    >
                      <span>{link.name}</span>
                      {active && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#93C5FD]" />
                      )}
                    </Link>
                  );
                })}

                <div className="pt-4">
                  <button
                    onClick={() => {
                      navigate('/contact');
                      setIsOpen(false);
                    }}
                    className={`w-full py-3 rounded-lg text-[#070B14] text-[15px] font-semibold transition-colors ${
                      location.pathname === '/contact'
                        ? 'bg-[#7DB5FC] ring-2 ring-[#93C5FD]/40'
                        : 'bg-[#93C5FD] hover:bg-[#7DB5FC]'
                    }`}
                  >
                    Contact Us
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* CLEAN SPACER FOR HERO SECTION */}
      <div className="h-24 w-full bg-[#070B14]" />
    </>
  );
};

export default Navbar;