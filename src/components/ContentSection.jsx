import React from 'react';
import { motion } from 'framer-motion';

export default function ContentSection({
  id,
  eyebrow,
  title,
  subtitle,
  description,
  children,
  className = '',
  showDivider = false,
}) {
  return (
    <section id={id} className={`relative z-10 py-14 md:py-20 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {(eyebrow || title || subtitle || description) && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="mb-8 md:mb-10"
          >
            {eyebrow && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#071528] border border-[#7CFF4D]/35 text-[#7CFF4D] text-xs font-mono uppercase tracking-widest mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7CFF4D] animate-ping" />
                <span>{eyebrow}</span>
              </div>
            )}

            {title && (
              <h2 className="text-3xl sm:text-4xl md:text-[42px] font-heading font-semibold tracking-tight text-white/95 leading-tight mb-3">
                {title}
              </h2>
            )}

            {subtitle && (
              <h3 className="text-xl sm:text-2xl md:text-[26px] font-heading font-semibold text-white leading-snug mb-3">
                {subtitle}
              </h3>
            )}

            {description && (
              <p className="text-[#CBD5E1] text-base md:text-lg leading-relaxed max-w-5xl">
                {description}
              </p>
            )}
          </motion.div>
        )}

        {children}
      </div>

      {showDivider && (
        <div className="mt-14 md:mt-20 w-full metallic-divider" />
      )}
    </section>
  );
}

