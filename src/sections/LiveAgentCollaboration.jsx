import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquareCode, GitPullRequestArrow, CheckCircle, Radio } from 'lucide-react';
import { IMAGES } from '../assets/images';
import AnimatedScreenshot from '../components/AnimatedScreenshot';

const COLLABORATION_FLOWS = [
  {
    from: 'developer',
    to: 'platform-manager',
    status: 'Implementation Complete',
    summary:
      'Updated agent-command-center & server validation routes; requesting automated QA handoff to test-specialist.',
    icon: MessageSquareCode,
  },
  {
    from: 'platform-manager',
    to: 'test-specialist',
    status: 'Task Delegated',
    summary:
      'Routed canvas-tabs validation and end-to-end Playwright suite across 20 test scenarios.',
    icon: GitPullRequestArrow,
  },
  {
    from: 'test-specialist',
    to: 'platform-manager',
    status: '20/20 PASS • 0 Defects',
    summary:
      'All checks passed; company profile pointer and real CEO delegation flow verified intact.',
    icon: CheckCircle,
  },
];

export default function LiveAgentCollaboration() {
  return (
    <section className="relative z-10 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#071528] border border-[#7CFF4D]/35 text-xs font-mono text-[#7CFF4D] mb-3">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>REAL-TIME AGENT TELEMETRY & HANDOFF STREAM</span>
          </div>

          <h3 className="text-2xl sm:text-3xl md:text-[32px] font-heading font-semibold text-white mb-3">
            Live Agent Collaboration & Operations Stream
          </h3>

          <p className="text-[#CBD5E1] text-base sm:text-lg leading-relaxed max-w-5xl">
            Watch autonomous agents communicate, delegate tasks, validate build
            artifacts, and record persistent audit logs in real time across your
            digital workforce.
          </p>
        </motion.div>

        {/* Live Agent Messaging Flow Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {COLLABORATION_FLOWS.map(
            ({ from, to, status, summary, icon: Icon }, idx) => (
              <motion.div
                key={`${from}-${to}-${idx}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="rounded-xl bg-[#071528]/90 border border-[#7CFF4D]/30 p-5 shadow-[0_0_20px_rgba(124,255,77,0.08)]"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#7CFF4D]">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>
                      {from} → {to}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-[#7CFF4D]/15 border border-[#7CFF4D]/40 text-[11px] font-mono text-[#95FF69]">
                    {status}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                  {summary}
                </p>
              </motion.div>
            )
          )}
        </div>

        {/* Full Live Operations Stream Screenshot (Designer (6).png from Stoiq files/Images) */}
        <AnimatedScreenshot
          src={IMAGES.heroLiveOperations}
          alt="Stoiq Intelligent Operations — Live Request Stream, Agent Fleet, Agent Communication & Activity History"
          caption="Stoiq Intelligent Operations — Real Outcomes (Live Request Stream & Inter-Agent Communication)"
          badgeText="LIVE SSE STREAM ACTIVE — AGENT FLEET & PERSISTENT ACTIVITY HISTORY"
          maxWidth="max-w-5xl"
        />
      </div>
    </section>
  );
}

