import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronDown, ChevronUp, Maximize2 } from 'lucide-react';
import ImageLightbox from './ImageLightbox';

export default function CaseStudyCard({
  title,
  client,
  impactHeadline,
  paragraphs = [],
  architectureHighlights = [],
  imageSrc,
  imageAlt,
  index = 0,
}) {
  const [expanded, setExpanded] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        className="rounded-2xl border border-[#7CFF4D]/25 bg-gradient-to-b from-[#071528]/70 to-[#020817]/90 p-6 sm:p-8 lg:p-10 shadow-[0_0_35px_rgba(124,255,77,0.08)] hover:border-[#7CFF4D]/55 transition-all duration-300"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Case Study Narrative matching slice_5.png */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            <div>
              {client && (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B1220] border border-[#7CFF4D]/35 text-xs font-mono text-[#7CFF4D] mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7CFF4D]" />
                  <span>{client}</span>
                </div>
              )}

              <h3 className="text-2xl sm:text-[26px] font-heading font-semibold text-white leading-snug mb-2">
                {title}
              </h3>

              {impactHeadline && (
                <div className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#95FF69] bg-[#7CFF4D]/10 border border-[#7CFF4D]/30 rounded-lg px-3.5 py-2 mb-4">
                  <CheckCircle2 className="w-4 h-4 text-[#7CFF4D] shrink-0" />
                  <span>{impactHeadline}</span>
                </div>
              )}

              {/* Primary Paragraph */}
              {paragraphs[0] && (
                <p className="text-[#CBD5E1] text-sm sm:text-[15px] leading-relaxed mb-4">
                  {paragraphs[0]}
                </p>
              )}

              {/* Expandable / Collapsible Detailed Architecture Narrative */}
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4 overflow-hidden"
                  >
                    {paragraphs.slice(1).map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-[#CBD5E1] text-sm sm:text-[15px] leading-relaxed"
                      >
                        {para}
                      </p>
                    ))}

                    {architectureHighlights.length > 0 && (
                      <div className="pt-2 flex flex-wrap gap-2">
                        {architectureHighlights.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md bg-[#0B1220] border border-[#7CFF4D]/25 text-xs font-mono text-[#95FF69]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {paragraphs.length > 1 && (
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono text-[#7CFF4D] hover:text-[#95FF69] transition-colors"
                >
                  <span>
                    {expanded
                      ? 'Collapse Architecture Details'
                      : 'Read Full Architecture Breakdown'}
                  </span>
                  {expanded ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Architecture Diagram Screenshot matching slice_5.png */}
          <div className="lg:col-span-7">
            <div
              onClick={() => setLightboxOpen(true)}
              className="group relative cursor-pointer rounded-xl overflow-hidden border border-[#7CFF4D]/35 bg-[#040B16] shadow-neon hover:shadow-neon-strong transition-all duration-300"
            >
              <div className="flex items-center justify-between px-4 py-2 bg-[#071528]/90 border-b border-[#7CFF4D]/20 text-xs font-mono">
                <span className="text-[#95FF69] truncate">{title} — Architecture</span>
                <span className="flex items-center gap-1 text-[#94A3B8] group-hover:text-[#7CFF4D] transition-colors shrink-0">
                  <span>Click to Zoom</span>
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>
              <img
                src={imageSrc}
                alt={imageAlt || title}
                loading="lazy"
                className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </motion.article>

      <ImageLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        src={imageSrc}
        alt={imageAlt || title}
        caption={`${title} (${client || 'Stoiq Case Study'})`}
      />
    </>
  );
}

