import React from 'react';
import { motion } from 'framer-motion';
import {
  LayoutTemplate,
  Terminal,
  BookOpen,
  UserCog,
  Wrench,
  Gauge,
} from 'lucide-react';
import { IMAGES } from '../assets/images';
import AnimatedScreenshot from '../components/AnimatedScreenshot';

const DESIGNER_FEATURES = [
  { label: 'Agent Templates', icon: LayoutTemplate },
  { label: 'Prompt Configuration', icon: Terminal },
  { label: 'Knowledge Sources', icon: BookOpen },
  { label: 'Role Assignment', icon: UserCog },
  { label: 'Tools & Permissions', icon: Wrench },
  { label: 'Performance Monitoring', icon: Gauge },
];

export default function AgentDesigner() {
  return (
    <section className="relative z-10 py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading & Exact Copy from Stoiq Portfolio Site.md & slice_3.png */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="mb-8"
        >
          <h3 className="text-2xl sm:text-3xl md:text-[32px] font-heading font-semibold text-white mb-3">
            Stoiq Agent Designer, customize and design your own agents
          </h3>
          <p className="text-[#CBD5E1] text-base sm:text-lg leading-relaxed max-w-5xl mb-6">
            Design, govern and execute enterprise workflows through autonomous
            AI teams. Stoiq offers custom Agent skills, instructions and
            boundaries to create specialized AI agents for operations,
            engineering, quality assurance, research, customer service,
            marketing, documentation, and more. Every agent has a defined role,
            objectives, task queues, and performance metrics.
          </p>

          {/* Feature Capabilities from website build prompt.md */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {DESIGNER_FEATURES.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#071528]/85 border border-[#7CFF4D]/30 text-xs sm:text-sm font-mono text-white hover:border-[#7CFF4D] hover:text-[#7CFF4D] transition-colors"
              >
                <Icon className="w-4 h-4 text-[#7CFF4D] shrink-0" />
                <span className="truncate">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* insert image: Stoiq Agent Designer, customize and design your own agents.png */}
        <AnimatedScreenshot
          src={IMAGES.agentDesigner}
          alt="Stoiq Agent Designer, customize and design your own agents"
          caption="Stoiq Agent Designer — Configure Agent Profile, Foundation Model, RAG, Skills & Tool Integrations"
          badgeText="AGENT DESIGNER > CONFIGURE AGENT — PRODUCT MANAGER TEMPLATE v1.0.0"
          maxWidth="max-w-3xl"
        />
      </div>
    </section>
  );
}

