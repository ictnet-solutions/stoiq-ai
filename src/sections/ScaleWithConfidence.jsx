import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Shield,
  Activity,
  Infinity as InfinityIcon,
  Lock,
  FileCheck2,
  Eye,
  EyeOff,
} from 'lucide-react';
import { IMAGES } from '../assets/images';
import MetricCard from '../components/MetricCard';
import AnimatedScreenshot from '../components/AnimatedScreenshot';

const SCALE_METRICS = [
  {
    numericValue: 99.9,
    decimals: 1,
    suffix: '%',
    label: 'Availability',
    sublabel: 'FLEET UPTIME',
    icon: Activity,
  },
  {
    staticValue: 'Unlimited',
    label: 'Agent Workforces',
    sublabel: 'ELASTIC SCALE',
    icon: InfinityIcon,
  },
  {
    staticValue: 'Enterprise',
    label: 'Governance',
    sublabel: 'POLICY ENGINE',
    icon: Shield,
  },
  {
    staticValue: 'Zero-Trust',
    label: 'Secure Collaboration',
    sublabel: 'ISOLATED CONTEXT',
    icon: Lock,
  },
  {
    numericValue: 100,
    decimals: 0,
    suffix: '%',
    label: 'Full Audit Trail',
    sublabel: 'TRACEABILITY',
    icon: FileCheck2,
  },
];

export default function ScaleWithConfidence() {
  const [showOverlayCard, setShowOverlayCard] = useState(true);

  return (
    <section className="relative z-10 py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading & Description matching Stoiq Portfolio Site.md & slice_2.png */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
        >
          <div>
            <h3 className="text-2xl sm:text-3xl md:text-[32px] font-heading font-semibold text-white mb-2.5">
              Scale with Confidence
            </h3>
            <p className="text-[#CBD5E1] text-base sm:text-lg leading-relaxed max-w-4xl">
              Whether managing 5 agents or 5,000, Stoiq provides the visibility,
              accountability, and orchestration required to operate an
              AI-powered organisation at scale.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowOverlayCard((prev) => !prev)}
            className="self-start md:self-end inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#071528] border border-[#7CFF4D]/35 text-xs font-mono text-[#95FF69] hover:border-[#7CFF4D] transition-colors shrink-0"
          >
            {showOverlayCard ? (
              <>
                <EyeOff className="w-3.5 h-3.5" />
                <span>Hide Glass Callout</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" />
                <span>Show Glass Callout</span>
              </>
            )}
          </button>
        </motion.div>

        {/* Highlighted Gradient Metric Strip from website build prompt.md */}
        <div
          className="rounded-2xl p-4 sm:p-6 mb-10 border border-[#7CFF4D]/25"
          style={{
            background:
              'linear-gradient(to right, rgba(124,255,77,0.1), rgba(0,212,255,0.05))',
          }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SCALE_METRICS.map((m, i) => (
              <MetricCard key={m.label} {...m} index={i} />
            ))}
          </div>
        </div>

        {/* insert picture: Scale with Confidence.png with the exact neon headline & glassmorphic callout from slice_2.png / slice_3.png */}
        <AnimatedScreenshot
          src={IMAGES.scaleWithConfidence}
          alt="Scale with Confidence — 24 Active Agents, 147 Tasks Processed, 99.98% Fleet Availability"
          caption="Scale with Confidence — Enterprise Multi-Department AI Workforce Hierarchy"
          maxWidth="max-w-6xl"
        >
          {/* Top Neon Tagline Overlay matching slice_2.png */}
          <div className="pointer-events-none hidden md:flex justify-center w-full absolute top-[6.5%] left-0 right-0 z-10 px-4">
            <span className="px-4 py-1 rounded-full bg-[#020817]/85 backdrop-blur-md border border-[#7CFF4D]/40 font-heading text-sm lg:text-xl font-bold text-[#7CFF4D] drop-shadow-[0_0_12px_rgba(124,255,77,0.6)]">
              One platform. One workforce. One Dream. Unlimited intelligent
              execution.
            </span>
          </div>

          {/* Center-Right Glassmorphic Callout Card matching slice_2.png / slice_3.png */}
          {showOverlayCard && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="hidden lg:flex flex-col justify-between absolute top-[28%] left-[48%] w-[360px] rounded-2xl p-6 bg-[#071824]/90 backdrop-blur-xl border border-[#7CFF4D]/50 shadow-[0_0_40px_rgba(2,8,23,0.9)] z-10"
            >
              <div>
                <h4 className="text-2xl font-heading font-bold text-[#7CFF4D] mb-3">
                  Scale with Confidence
                </h4>
                <p className="text-xs sm:text-sm text-white/95 leading-relaxed mb-4">
                  Whether managing 5 agents or 5,000, Agent Stoiq provides the
                  visibility, accountability, and orchestration required to
                  operate an AI-powered organisation at scale.
                </p>
                <div className="space-y-1 font-heading font-semibold text-sm text-[#7CFF4D]">
                  <div>One platform.</div>
                  <div>One workforce.</div>
                  <div>Unlimited intelligent execution.</div>
                </div>
              </div>
            </div>
          )}
        </AnimatedScreenshot>
      </div>
    </section>
  );
}

