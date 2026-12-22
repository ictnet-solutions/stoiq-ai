import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { IMAGES, CONTACT_URL } from '../assets/images';

const NAV_ITEMS = [
  { label: 'Home', href: '#home', isExternal: false },
  { label: 'Features', href: '#features', isExternal: false },
  { label: 'Case Studies', href: '#case-studies', isExternal: false },
  { label: 'About', href: '#about', isExternal: false },
  { label: 'Contact Us', href: CONTACT_URL, isExternal: true },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = ['home', 'features', 'case-studies', 'about'];
      for (const sec of sections.reverse()) {
        const el = document.getElementById(sec);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            setActiveSection(sec);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#020817]/88 backdrop-blur-xl shadow-[0_8px_32px_rgba(2,8,23,0.85)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between py-3.5 md:py-4 gap-2">
          {/* Brand Logo + Tagline matching stoiq website image.png */}
          <div className="flex items-center justify-between">
            <a
              href="#home"
              className="group flex flex-col focus:outline-none"
              aria-label="Stoiq Home"
            >
              <div className="flex items-center gap-3">
                <img
                  src={IMAGES.logo}
                  alt="Stoiq Logo"
                  className="h-10 sm:h-11 w-auto object-contain rounded transition-transform duration-300 group-hover:scale-105"
                />
                <span className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#7CFF4D] drop-shadow-[0_0_14px_rgba(124,255,77,0.45)]">
                  Stoiq
                </span>
              </div>
              <span className="mt-1 text-xs sm:text-sm font-medium text-white/95 tracking-wide pl-1">
                Transforming Business Operations Through AI-Powered Orchestration
              </span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-lg bg-[#071528] border border-[#7CFF4D]/30 text-[#7CFF4D] hover:bg-[#0B1220] transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Desktop Navigation Links + CTA */}
          <nav
            className="hidden md:flex items-center gap-1 lg:gap-2 pb-0.5"
            aria-label="Main Navigation"
          >
            {NAV_ITEMS.map((item, idx) => {
              const isActive =
                !item.isExternal &&
                activeSection === item.href.replace('#', '');
              return (
                <React.Fragment key={item.label}>
                  {item.isExternal ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 text-sm font-medium text-[#CBD5E1] hover:text-[#7CFF4D] underline-offset-4 hover:underline transition-colors flex items-center gap-1"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#7CFF4D]" />
                    </a>
                  ) : (
                    <a
                      href={item.href}
                      className={`px-2.5 py-1 text-sm font-medium underline-offset-4 transition-colors ${
                        isActive
                          ? 'text-[#7CFF4D] underline decoration-[#7CFF4D]'
                          : 'text-[#CBD5E1] hover:text-white hover:underline'
                      }`}
                    >
                      {item.label}
                    </a>
                  )}
                  {idx < NAV_ITEMS.length - 1 && (
                    <span
                      className="text-[#94A3B8]/60 select-none text-xs"
                      aria-hidden="true"
                    >
                      |
                    </span>
                  )}
                </React.Fragment>
              );
            })}

            <a
              href={CONTACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 inline-flex items-center gap-1.5 rounded-lg bg-[#7CFF4D] px-4 py-1.5 text-xs font-heading font-bold uppercase tracking-wider text-[#020817] shadow-[0_0_20px_rgba(124,255,77,0.4)] hover:bg-[#95FF69] hover:shadow-[0_0_28px_rgba(124,255,77,0.65)] transition-all duration-200"
            >
              <span>Get Started</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </nav>
        </div>
      </div>

      {/* Bottom Metallic / Neon Accent Line matching stoiq website image.png */}
      <div className="w-full metallic-divider" />

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-[#071528]/98 backdrop-blur-xl border-b border-[#7CFF4D]/30"
          >
            <div className="px-4 py-4 flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.isExternal ? '_blank' : undefined}
                  rel={item.isExternal ? 'noopener noreferrer' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-white hover:bg-[#0B1220] hover:text-[#7CFF4D] transition-colors"
                >
                  <span>{item.label}</span>
                  {item.isExternal && (
                    <ArrowUpRight className="w-4 h-4 text-[#7CFF4D]" />
                  )}
                </a>
              ))}
              <a
                href={CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-[#7CFF4D] px-4 py-2.5 text-sm font-heading font-bold text-[#020817] shadow-neon"
              >
                <span>Get Started</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

