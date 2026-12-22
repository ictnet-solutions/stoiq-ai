import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Rocket,
  ArrowUpRight,
  Activity,
  Layers,
  ShieldCheck,
  Cpu,
} from 'lucide-react';
import { IMAGES, CONTACT_URL } from '../assets/images';
import AnimatedScreenshot from './AnimatedScreenshot';

export default function Hero() {
  const [activeView, setActiveView] = useState('hierarchy');

  const currentHeroImage =
    activeView === 'hierarchy' ? IMAGES.heroHome : IMAGES.heroLiveOperations;

  const currentHeroAlt =
    activeView === 'hierarchy'
      ? 'Stoiq AI Workforce Hierarchy Command Center (stoiq home.png)'
      : 'Stoiq Intelligent Operations Live Request Stream & Agent Fleet (Designer 6)';

  return (
    <section
      id="home"
      className="relative z-10 pt-8 pb-16 md:pt-12 md:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Command Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#071528]/90 border border-[#7CFF4D]/35 text-xs font-mono text-[#95FF69] mb-5 shadow-[0_0_20px_rgba(124,255,77,0.15)]"
        >
          <span className="w-2 h-2 rounded-full bg-[#7CFF4D] animate-pulse" />
          <span>AI WORKFORCE ORCHESTRATION PLATFORM</span>
          <span className="text-[#94A3B8]">|</span>
          <span className="text-[#00D4FF]">SYSTEM ONLINE</span>
        </motion.div>

        {/* Main Hero Headline matching stoiq website image.png & website build prompt.md */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="text-3xl sm:text-5xl lg:text-[52px] font-heading font-bold tracking-tight text-white leading-[1.12] max-w-5xl mb-5"
        >
          Build, orchestrate and manage an AI workforce{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7CFF4D] via-[#95FF69] to-[#00D4FF]">
            with the structure of a high-performing organisation.
          </span>
        </motion.h1>

        {/* Exact Home Content from Stoiq Portfolio Site.md & stoiq website image.png */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="text-base sm:text-lg md:text-[19px] text-[#E2E8F0] leading-relaxed max-w-4xl mb-4"
        >
          Stoiq has been created to help businesses leverage AI, automation and
          modern cloud technologies to reduce manual effort and accelerate
          growth. Combining AI agents, workflow orchestration and uplift
          software engineering expertise.
        </motion.p>

        {/* Subheading from website build prompt.md */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22 }}
          className="text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-3xl mb-8"
        >
          Design intelligent AI agents, connect them into digital teams,
          automate business workflows and manage execution from a unified
          command center.
        </motion.p>

        {/* CTA Buttons & Interactive View Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28 }}
          className="flex flex-wrap items-center justify-between gap-4 mb-8"
        >
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-xl bg-[#7CFF4D] px-6 py-3 text-sm font-heading font-bold text-[#020817] shadow-[0_0_25px_rgba(124,255,77,0.4)] hover:bg-[#95FF69] hover:shadow-[0_0_35px_rgba(124,255,77,0.65)] transition-all duration-200 hover:-translate-y-0.5"
            >
              <Rocket className="w-4 h-4" />
              <span>Launch Platform</span>
            </a>

            <a
              href={CONTACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#071528]/90 border border-[#7CFF4D]/40 px-6 py-3 text-sm font-heading font-semibold text-white hover:border-[#7CFF4D] hover:text-[#7CFF4D] hover:bg-[#0B1220] transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Request Demo</span>
              <ArrowUpRight className="w-4 h-4 text-[#7CFF4D]" />
            </a>
          </div>

          {/* Command Center View Switcher (Hierarchy View vs Live Request Stream) */}
          <div className="inline-flex items-center rounded-xl bg-[#071528] p-1 border border-[#7CFF4D]/25 text-xs font-mono">
            <button
              type="button"
              onClick={() => setActiveView('hierarchy')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeView === 'hierarchy'
                  ? 'bg-[#7CFF4D] text-[#020817] font-semibold shadow-[0_0_14px_rgba(124,255,77,0.4)]'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Hierarchy View</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveView('operations')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeView === 'operations'
                  ? 'bg-[#7CFF4D] text-[#020817] font-semibold shadow-[0_0_14px_rgba(124,255,77,0.4)]'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Live Stream View</span>
            </button>
          </div>
        </motion.div>

        {/* Hero Platform Screenshot (Insert Image: stoiq home.png) */}
        <div className="relative">
          <AnimatedScreenshot
            src={currentHeroImage}
            alt={currentHeroAlt}
            caption={currentHeroAlt}
            badgeText={
              activeView === 'hierarchy'
                ? 'OPERATIONS / HIERARCHY VIEW — 14 AGENTS ONLINE • 100% FLEET AVAILABILITY'
                : 'INTELLIGENT OPERATIONS — LIVE REQUEST STREAM & AGENT COMMUNICATION'
            }
            maxWidth="max-w-6xl"
          />

          {/* Floating Glassmorphic Telemetry Badges on Large Screens */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="hidden xl:flex items-center gap-3 glass-panel rounded-xl px-4 py-3 absolute -left-6 top-16 shadow-neon"
          >
            <div className="p-2 rounded-lg bg-[#7CFF4D]/15 text-[#7CFF4D]">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase text-[#94A3B8]">
                Active Fleet
              </div>
              <div className="text-sm font-mono font-bold text-[#7CFF4D]">
                14 Specialized Agents
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="hidden xl:flex items-center gap-3 glass-panel rounded-xl px-4 py-3 absolute -right-6 bottom-16 shadow-neon"
          >
            <div className="p-2 rounded-lg bg-[#00D4FF]/15 text-[#00D4FF]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase text-[#94A3B8]">
                Fleet Availability
              </div>
              <div className="text-sm font-mono font-bold text-white">
                100% Operational
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

