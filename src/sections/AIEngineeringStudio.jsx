import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../assets/images';
import AnimatedScreenshot from '../components/AnimatedScreenshot';

const WORKFLOW_STAGES = [
  'Requirements Engineering',
  'Workflow Design',
  'Agent Handoffs',
  'Simulation',
  'Testing',
  'Deployment',
  'Monitoring',
  'Continuous Optimization',
];

export default function AIEngineeringStudio() {
  return (
    <section className="relative z-10 py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading & Exact Copy from Stoiq Portfolio Site.md & slice_4.png */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="mb-8"
        >
          <h3 className="text-2xl sm:text-3xl md:text-[32px] font-heading font-semibold text-white mb-3">
            Stoiq AI Engineering Studio, customize and design AI workflows
          </h3>

          <p className="text-[#CBD5E1] text-base sm:text-lg leading-relaxed max-w-6xl mb-6">
            Stoiq transforms ideas into production-ready AI solutions through a
            structured engineering workflow that begins with requirements
            discovery and agent design, followed by workflow modelling,
            knowledge integration, simulation, testing, governance validation,
            and deployment. AI agents collaborate across research, planning,
            development, quality assurance, and operations, while the Loop
            Engineering Studio continuously monitors execution, performance, and
            outcomes, enabling organizations to build, orchestrate, and scale
            intelligent digital workforces with enterprise-grade control and
            visibility.
          </p>

          {/* Animated Pulsing Workflow Pipeline Stages from website build prompt.md */}
          <div className="rounded-xl bg-[#071528]/85 border border-[#7CFF4D]/25 p-4 overflow-x-auto">
            <div className="flex items-center justify-between min-w-[780px] gap-2">
              {WORKFLOW_STAGES.map((stage, idx) => (
                <React.Fragment key={stage}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: idx * 0.06 }}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#0B1220] border border-[#7CFF4D]/35 text-xs font-mono text-white shrink-0 shadow-[0_0_15px_rgba(124,255,77,0.12)]"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#7CFF4D] animate-pulse" />
                    <span>{stage}</span>
                  </motion.div>
                  {idx < WORKFLOW_STAGES.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-[#7CFF4D] shrink-0 animate-pulse" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </motion.div>

        {/* insert image : Stoiq AI Engineering Studio, customize and design AI flows.png */}
        <AnimatedScreenshot
          src={IMAGES.aiEngineeringStudio}
          alt="Stoiq AI Engineering Studio, customize and design AI flows"
          caption="Stoiq AI Engineering Studio — AI Workforce Workflow & Loop Health (98.7% Healthy)"
          badgeText="AI WORKFORCE WORKFLOW — DESIGN • SIMULATE • LIVE LOOP HEALTH 98.7%"
          maxWidth="max-w-5xl"
        />
      </div>
    </section>
  );
}

