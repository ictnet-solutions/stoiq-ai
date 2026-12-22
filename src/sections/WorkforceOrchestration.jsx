import React from 'react';
import { motion } from 'framer-motion';
import { GitBranch, Database, BarChart3 } from 'lucide-react';
import { IMAGES } from '../assets/images';
import FeatureCard from '../components/FeatureCard';

const DISPLAY_CARDS = [
  {
    title: 'Real-Time Organisational Visibility',
    description:
      'Monitor your AI workforce through a live hierarchical view that mirrors how modern businesses operate. Instantly see:',
    bullets: [
      'Active requests and workloads',
      'Agent availability and health',
      'Queue status and task distribution',
      'Department performance metrics',
      'Workflow bottlenecks and dependencies',
    ],
    imageSrc: IMAGES.displayCard1Visibility,
    imageAlt: 'Real-Time Organisational Visibility',
  },
  {
    title: 'Structured Agent Collaboration',
    description:
      'Enable agents to communicate, delegate, escalate, and complete work across teams without manual intervention.',
    secondaryDescription:
      'A single request moves seamlessly through planning, development, validation, and documentation while maintaining full auditability.',
    bullets: [],
    imageSrc: IMAGES.displayCard2Collaboration,
    imageAlt: 'Structured Agent Collaboration',
  },
  {
    title: 'Governance and Control',
    description: 'Maintain enterprise-grade oversight with:',
    bullets: [
      'Role-based agent permissions',
      'Workflow approval gates',
      'Human-in-the-loop reviews',
      'Complete activity tracking',
      'Operational health monitoring',
    ],
    imageSrc: IMAGES.displayCard3Governance,
    imageAlt: 'Governance and Control',
  },
];

const ADDITIONAL_CAPABILITIES = [
  {
    title: 'Workflow Management',
    description:
      'Design and orchestrate complex multi-department AI workflows with deterministic handoffs and automated SLA tracking.',
    icon: GitBranch,
  },
  {
    title: 'Knowledge Integration',
    description:
      'Integrate enterprise systems, proprietary databases, RAG pipelines, and domain knowledge sources securely.',
    icon: Database,
  },
  {
    title: 'Performance Analytics',
    description:
      'Measure outcomes, token utilization, productivity, queue latency, and end-to-end agent effectiveness in real time.',
    icon: BarChart3,
  },
];

export default function WorkforceOrchestration() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Heading & Description matching Stoiq Portfolio Site.md & slice_1.png */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.55 }}
        className="mb-10"
      >
        <h3 className="text-2xl sm:text-3xl md:text-[32px] font-heading font-semibold text-white mb-3">
          Intelligent Workforce Orchestration
        </h3>
        <p className="text-[#CBD5E1] text-base sm:text-lg leading-relaxed max-w-5xl">
          Create specialized AI agents for operations, engineering, quality
          assurance, research, customer service, marketing, documentation, and
          more. Every agent has a defined role, objectives, task queues, and
          performance metrics.
        </p>
      </motion.div>

      {/* 3 Primary Display Cards matching Stoiq Portfolio Site.md & slice_1 / slice_2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-10">
        {DISPLAY_CARDS.map((card, idx) => (
          <FeatureCard key={card.title} {...card} index={idx} />
        ))}
      </div>

      {/* Additional 3 Enterprise Capabilities from website build prompt.md */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {ADDITIONAL_CAPABILITIES.map(({ title, description, icon: Icon }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="rounded-xl bg-[#071528]/80 border border-[#7CFF4D]/30 p-5 hover:border-[#7CFF4D] hover:shadow-neon transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-2.5">
              <div className="p-2 rounded-lg bg-[#7CFF4D]/15 text-[#7CFF4D]">
                <Icon className="w-5 h-5" />
              </div>
              <h4 className="font-heading font-semibold text-lg text-white">
                {title}
              </h4>
            </div>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              {description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

