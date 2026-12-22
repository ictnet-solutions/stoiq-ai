import React from 'react';
import { motion } from 'framer-motion';
import {
  Network,
  Building2,
  Users,
  UserCheck,
  TrendingUp,
} from 'lucide-react';
import { IMAGES } from '../assets/images';
import AnimatedScreenshot from '../components/AnimatedScreenshot';
import WorkforceOrchestration from './WorkforceOrchestration';

const HIERARCHY_PILLS = [
  { label: 'Workforce Hierarchy', icon: Network },
  { label: 'Department Structures', icon: Building2 },
  { label: 'Team Collaboration', icon: Users },
  { label: 'Human Oversight', icon: UserCheck },
  { label: 'Enterprise Scalability', icon: TrendingUp },
];

export default function Features() {
  return (
    <section id="features" className="relative z-10 pt-6 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header matching stoiq website image.png (slice_0 / slice_1) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="mb-8"
        >
          <h2 className="text-3xl sm:text-4xl md:text-[44px] font-heading font-semibold text-[#CBD5E1] tracking-tight mb-3">
            Features
          </h2>

          <h3 className="text-xl sm:text-2xl md:text-[28px] font-heading font-semibold text-white leading-snug mb-3">
            Stoiq transforms AI from individual tools into a coordinated digital
            workforce
          </h3>

          <p className="text-[#CBD5E1] text-base sm:text-lg leading-relaxed max-w-5xl mb-6">
            Design reporting lines, assign responsibilities, manage workflows,
            and enable agents to collaborate across departments while
            maintaining governance, accountability, and visibility.
          </p>

          {/* Workforce Orchestration Capability Pills */}
          <div className="flex flex-wrap gap-2.5">
            {HIERARCHY_PILLS.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#071528]/90 border border-[#7CFF4D]/30 text-xs sm:text-sm font-mono text-[#95FF69]"
              >
                <Icon className="w-3.5 h-3.5 text-[#7CFF4D]" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Insert image: Features Stoiq transforms AI from individual tools into a coordinated digital workforce.png */}
        <AnimatedScreenshot
          src={IMAGES.featuresCoordinatedWorkforce}
          alt="Stoiq transforms AI from individual tools into a coordinated digital workforce"
          caption="Stoiq — Coordinated Digital Workforce & Live Hierarchy Map"
          badgeText="THE AI WORKFORCE OPERATING SYSTEM — LIVE HIERARCHY MAP"
          maxWidth="max-w-5xl"
        />
      </div>

      {/* Horizontal Metallic / Neon Divider Line matching slice_1.png */}
      <div className="my-14 md:my-20 w-full metallic-divider" />

      {/* Sub-section: Intelligent Workforce Orchestration & Display Cards */}
      <WorkforceOrchestration />
    </section>
  );
}

