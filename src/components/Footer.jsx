import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { IMAGES, CONTACT_URL } from '../assets/images';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home', isExternal: false },
  { label: 'Features', href: '#features', isExternal: false },
  { label: 'Case Studies', href: '#case-studies', isExternal: false },
  { label: 'About', href: '#about', isExternal: false },
  { label: 'Contact Us', href: CONTACT_URL, isExternal: true },
  { label: 'Privacy', href: '#about', isExternal: false },
  { label: 'Terms', href: '#about', isExternal: false },
];

export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#020817] pt-2 pb-12">
      {/* Top Green/Metallic Divider Line matching slice_6.png */}
      <div className="w-full h-[1.5px] bg-gradient-to-r from-[#7CFF4D]/30 via-[#7CFF4D]/80 to-[#7CFF4D]/30 mb-8 shadow-[0_0_12px_rgba(124,255,77,0.3)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-[#7CFF4D]/15">
          {/* Left: Stoiq Logo + Tagline ("Build, Automate, Orchestrate, Scale") matching slice_6.png */}
          <div className="flex flex-col items-center md:items-start">
            <a href="#home" className="flex items-center gap-3 group">
              <img
                src={IMAGES.logo}
                alt="Stoiq Logo"
                className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <span className="font-heading text-2xl sm:text-3xl font-bold text-[#7CFF4D]">
                Stoiq
              </span>
            </a>
            <p className="mt-1.5 text-xs sm:text-sm font-heading font-bold tracking-wide">
              <span className="text-[#7CFF4D]">Build, Automate, </span>
              <span className="text-white">Orchestrate, Scale</span>
            </p>
          </div>

          {/* Center / Right Navigation Links */}
          <div className="flex flex-col items-center md:items-end gap-3">
            <nav
              className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm text-[#CBD5E1]"
              aria-label="Footer Navigation"
            >
              {FOOTER_LINKS.map((item, idx) => (
                <React.Fragment key={item.label}>
                  {item.isExternal ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#7CFF4D] transition-colors inline-flex items-center gap-0.5"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#7CFF4D]" />
                    </a>
                  ) : (
                    <a
                      href={item.href}
                      className="hover:text-[#7CFF4D] transition-colors"
                    >
                      {item.label}
                    </a>
                  )}
                  {idx < FOOTER_LINKS.length - 1 && (
                    <span className="text-[#94A3B8]/50 select-none">|</span>
                  )}
                </React.Fragment>
              ))}
            </nav>

            <div className="text-center md:text-right space-y-1">
              <p className="text-xs text-[#94A3B8]">
                © 2026 STOIQ. All rights reserved. Build, orchestrate and manage
                your AI workforce.
              </p>
              <p className="text-[11px] font-mono text-[#7CFF4D]/80 tracking-wider uppercase">
                Orchestrating Intelligent Digital Workforces
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

