import React from 'react';
import { motion } from 'framer-motion';
import { IMAGES } from '../assets/images';
import CaseStudyCard from '../components/CaseStudyCard';

const CASE_STUDIES_DATA = [
  {
    title: 'Transforming Lead Capture into Autonomous Growth',
    client: 'ICTNET Solutions',
    impactHeadline: 'Reduced Lead Response Time by 90%: Manual email handling',
    paragraphs: [
      'Powered by the Stoiq platform, our end-to-end architecture turns manual customer acquisition into a fully automated, lightning-fast engine. By combining secure Flutter interfaces, high-performance FastAPI backends, and intelligent background workers, we eliminate lost inquiries, slash response times, and guarantee instant customer acknowledgements. The result is a resilient, scalable ecosystem that nurtures leads 24/7, synchronizes your CRM data effortlessly, and scales seamlessly from simple contact forms into advanced AI-driven customer journeys.',
      <>
        Built, automated, and scaled by ICTNET Solutions, the{' '}
        <strong className="text-white font-semibold">
          Stoiq Lead Management &amp; Agent Orchestration Architecture
        </strong>{' '}
        seamlessly bridges high-performance client interfaces with robust
        back-end intelligence. Powered by a{' '}
        <strong className="text-[#95FF69] font-semibold">Flutter Web</strong>{' '}
        front-end secured via{' '}
        <strong className="text-[#95FF69] font-semibold">Cloudflare</strong>,
        requests route instantly through a high-speed{' '}
        <strong className="text-[#95FF69] font-semibold">API Gateway</strong>{' '}
        handling validation, authentication, and rate limiting.
      </>,
      <>
        A scalable MQ Event Bus then dispatches asynchronous tasks across
        dedicated background workers—including{' '}
        <strong className="text-white font-semibold">Lead Qualification</strong>
        , <strong className="text-white font-semibold">Email Delivery</strong>,{' '}
        <strong className="text-white font-semibold">
          CRM Synchronization
        </strong>
        , and{' '}
        <strong className="text-white font-semibold">
          AI Response Generation
        </strong>
        . Backed by{' '}
        <strong className="text-[#95FF69] font-semibold">PostgreSQL</strong>{' '}
        storage and{' '}
        <strong className="text-[#95FF69] font-semibold">
          Microsoft 365 / Mail
        </strong>{' '}
        integration, this end-to-end framework automates customer journeys and
        follow-up workflows, evolving effortlessly from standard lead capture
        into a full AI-driven multi-agent orchestration platform.
      </>,
    ],
    architectureHighlights: [
      'Flutter Web',
      'Cloudflare',
      'FastAPI Gateway',
      'RabbitMQ Event Bus',
      'PostgreSQL',
      'Microsoft 365 / Mail',
      'Multi-Agent Workers',
    ],
    imageSrc: IMAGES.caseStudyLeadCapture,
    imageAlt:
      'Stoiq Lead Management & Agent Orchestration Architecture for ICTNET Solutions',
  },
  {
    title: 'Live Agentic chat integration',
    client: 'MervLabs',
    impactHeadline:
      'Reduced Manual chat handling and increased response rate by 80%',
    paragraphs: [
      'Powered by real-time generative AI integrated securely behind your backend infrastructure, this solution turns standard website chat channels into an around-the-clock engagement engine that answers queries instantly, qualifies prospects, and captures vital lead details.',
      'By integrating real-time generative AI directly into your live chat channels, your web application transforms into an autonomous, 24/7 sales and support powerhouse. This secure architecture ensures that customer inquiries are met with instant, contextual responses informed by your proprietary business knowledge—covering pricing, services, and local operating hours. Simultaneously, the system automatically captures vital visitor details (name, email, and phone), converting casual web traffic into qualified leads while protecting sensitive API credentials completely behind a secure backend gateway.',
    ],
    architectureHighlights: [
      'Secure AI Agent Live Chat (/api/chat)',
      'Encrypted API Key Vault',
      'Proprietary RAG Knowledge Base',
      '24/7 Lead Qualification',
      'Automated Follow-Up Queue',
    ],
    imageSrc: IMAGES.caseStudyLiveChat,
    imageAlt: 'Stoiq Secure AI Agent Live Chat Architecture for MervLabs',
  },
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="relative z-10 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading matching slice_4.png & Stoiq Portfolio Site.md */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="mb-10"
        >
          <h2 className="text-3xl sm:text-4xl md:text-[44px] font-heading font-semibold text-[#CBD5E1] tracking-tight mb-2">
            Case Studies
          </h2>
          <p className="text-sm sm:text-base font-mono text-[#7CFF4D] uppercase tracking-wider">
            Real World Production Architectures &amp; Outcomes
          </p>
        </motion.div>

        <div className="space-y-12">
          {CASE_STUDIES_DATA.map((study, idx) => (
            <CaseStudyCard key={study.title} {...study} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

