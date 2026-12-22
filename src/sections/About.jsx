import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Cpu,
  Cloud,
  Bot,
  Award,
  ArrowUpRight,
} from 'lucide-react';
import { IMAGES, CONTACT_URL } from '../assets/images';

const FOUNDER_ROLES = [
  { label: 'Platform Engineer', icon: Cpu },
  { label: 'Cloud Architect', icon: Cloud },
  { label: 'AI Automation Strategist', icon: Bot },
  { label: 'Engineering Leader', icon: Award },
];

export default function About() {
  const [profileImgError, setProfileImgError] = useState(false);

  return (
    <section id="about" className="relative z-10 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
        >
          {/* Section Title & Subtitle matching slice_6.png */}
          <h2 className="text-3xl sm:text-4xl md:text-[44px] font-heading font-semibold text-[#CBD5E1] tracking-tight mb-2">
            About
          </h2>

          <h3 className="text-xl sm:text-2xl md:text-[26px] font-heading font-semibold text-white mb-6">
            Founder and lead designer/developer
          </h3>

          {/* Role Positioning Badges from website build prompt.md */}
          <div className="flex flex-wrap gap-2.5 mb-8">
            {FOUNDER_ROLES.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#071528]/90 border border-[#7CFF4D]/35 text-xs sm:text-sm font-mono text-[#95FF69]"
              >
                <Icon className="w-3.5 h-3.5 text-[#7CFF4D]" />
                <span>{label}</span>
              </div>
            ))}
          </div>

          {/* Two-Column Layout matching slice_6.png & Stoiq Portfolio Site.md */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Visual Column: Glowing AI Orchestration Emblem (slice_6.png) + Founder Profile Photo Badge */}
            <div className="md:col-span-4 lg:col-span-3 flex flex-col items-center">
              <div className="relative rounded-2xl p-2 bg-[#040B16] border border-[#00D4FF]/35 shadow-[0_0_35px_rgba(0,212,255,0.18)] w-full max-w-[280px]">
                <img
                  src={IMAGES.aboutEmblem}
                  alt="Stoiq AI Workforce Orchestration Core"
                  className="w-full h-auto rounded-xl object-contain"
                />

                {/* Founder Profile Badge using LinkedIn image URL from Stoiq Portfolio Site.md */}
                <div className="mt-3 flex items-center gap-3 p-2.5 rounded-xl bg-[#071528]/95 border border-[#7CFF4D]/35">
                  {!profileImgError ? (
                    <img
                      src={IMAGES.founderProfileUrl}
                      alt="Ashneil — Founder & Lead Designer/Developer of Stoiq"
                      onError={() => setProfileImgError(true)}
                      className="w-11 h-11 rounded-full object-cover border border-[#7CFF4D]"
                    />
                  ) : (
                    <img
                      src={IMAGES.logo}
                      alt="Ashneil — Stoiq Founder"
                      className="w-10 h-10 rounded-lg object-contain bg-[#020817] p-1 border border-[#7CFF4D]/50"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="text-sm font-heading font-bold text-white truncate">
                      Ashneil
                    </div>
                    <div className="text-[11px] font-mono text-[#7CFF4D] truncate">
                      Founder &amp; Platform Architect
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Text Column: Exact Paragraphs from Stoiq Portfolio Site.md & slice_6.png */}
            <div className="md:col-span-8 lg:col-span-9 space-y-5 text-[#CBD5E1] text-base sm:text-[17px] leading-relaxed">
              <p>
                Stoiq was brought to life by Ashneil, drawing on his expertise
                in platform engineering manager and wealth of experience in
                DevOps, CI/CD, software releases delivery and cloud solutions
                via Infrastructure as Code. His vision was to bring the
                structure, use of design thinking principles disciplines,
                leading and mentoring teams and always passionate about modern
                software delivery to AI-powered workflows—making it easier to
                design agents, coordinate their work, and validate results.
                Stoiq turns that vision into a practical platform where ideas
                move from concept to execution with clarity, control, and human
                oversight.
              </p>

              <p>
                One key purpose for developing and designing Stoiq was to build,
                manage and orchestrate intelligent AI agents that automate
                business operations, customer engagement, engineering workflows
                and revenue generation. Help businesses leverage AI, automation
                and modern cloud technologies to reduce manual effort and
                accelerate growth. Combining AI agents, workflow orchestration
                and software engineering expertise, Stoiq bridges the gap
                between business processes and intelligent automation.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={CONTACT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#7CFF4D] px-5 py-2.5 text-sm font-heading font-bold text-[#020817] shadow-neon hover:bg-[#95FF69] transition-all duration-200"
                >
                  <span>Connect with Us</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <span className="text-xs font-mono text-[#94A3B8]">
                  ICTNET Solutions • Enterprise AI &amp; Cloud Engineering
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

