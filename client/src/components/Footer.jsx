import React from 'react';
import { ExternalLink } from 'lucide-react';
import {
  FaWhatsapp,
  FaYoutube,
  FaFacebookF,
  FaInstagram,
  FaTiktok,
} from 'react-icons/fa';
import logo from '/logo2.webp';
import { Link } from 'react-router-dom';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Academy', href: '/academy' },
  { name: 'Feast', href: '/festivals' },
  { name: 'Taz-Softwares', href: '/software/autosignal-x' },
  { name: 'Services', href: '/services' },
];

const SOCIAL_LINKS = [
  {
    name: 'WhatsApp',
    href: 'https://api.whatsapp.com/send/?phone=03152939539&text&type=phone_number&app_absent=0',
    icon: FaWhatsapp,
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@tradealphazone',
    icon: FaYoutube,
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/p/Trade-Alpha-Zone-100068397378000/',
    icon: FaFacebookF,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/trade_alpha_zone/',
    icon: FaInstagram,
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@trade_alpha_zone',
    icon: FaTiktok,
  },
];

const Footer = () => {
  return (
    <footer className="relative bg-[#070B14] text-slate-300 pt-14 pb-8 px-4 sm:px-8 md:px-12 lg:px-16 border-t border-white/[0.08] font-sans">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* --- MAIN FOOTER GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 items-start">
          {/* COLUMN 1: FULL LOGO ONLY (NO EXTRA TEXT, NO BOX BG) (4 COLS) */}
          <div className="md:col-span-4 space-y-4 text-left">
            <Link to="/" className="inline-flex items-center group select-none">
              <img
                src={logo}
                alt="Trade Alpha Zone"
                className="h-16 sm:h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </Link>

            <p className="text-slate-400 text-xs sm:text-sm max-w-md leading-relaxed">
              Trading education, analytical tools, and market research frameworks built to help traders develop disciplined decision-making.
            </p>
          </div>

          {/* COLUMN 2: EXACT NAV LINKS + CONTACT (4 COLS) */}
          <div className="md:col-span-4 space-y-3 text-left">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#93C5FD] block">
              Navigation
            </span>

            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-xs sm:text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  className="text-xs sm:text-sm text-[#93C5FD] hover:text-white font-medium transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: CONNECT HUB & CREDIT (4 COLS) */}
          <div className="md:col-span-4 space-y-5 text-left">
            <div className="space-y-2.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#93C5FD] block">
                Connect Hub
              </span>

              <div className="flex flex-wrap items-center gap-2.5">
                {SOCIAL_LINKS.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className="w-9 h-9 rounded-xl bg-[#0B1222] border border-white/10 hover:border-[#93C5FD]/60 flex items-center justify-center text-slate-300 hover:text-[#93C5FD] transition-all duration-200"
                    >
                      <IconComponent className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-3">
              <div>
                <span className="text-[11px] text-slate-400 block">
                  Engineered By
                </span>
                <a
                  href="https://arbaz-aro.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white hover:text-[#93C5FD] font-semibold text-xs sm:text-sm mt-0.5 transition-colors"
                >
                  <span>Arbaz Ali</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#93C5FD]" />
                </a>
              </div>
              <span className="text-xs font-medium text-slate-500">
                v2.0.26
              </span>
            </div>
          </div>
        </div>

        {/* --- BOTTOM COPYRIGHT & RISK BAR --- */}
        <div className="w-full pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-slate-400">
          <p>© 2026 Trade Alpha Zone. All rights reserved.</p>
          <p className="text-slate-500">
            Trading involves risk. Past performance does not guarantee future results.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;