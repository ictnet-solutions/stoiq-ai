import React from 'react';
import { motion } from 'framer-motion';
import { useCountUp } from '../hooks/useCountUp';

export default function MetricCard({
  numericValue,
  suffix = '',
  prefix = '',
  decimals = 0,
  staticValue,
  label,
  sublabel,
  icon: Icon,
  index = 0,
}) {
  const { count, ref } = useCountUp(numericValue || 0, 1800, decimals);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="rounded-xl bg-[#071528]/90 border border-[#7CFF4D]/30 p-4 sm:p-5 shadow-[0_0_25px_rgba(124,255,77,0.08)] hover:border-[#7CFF4D] hover:shadow-neon transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
          {sublabel || 'ENTERPRISE SLA'}
        </span>
        {Icon && <Icon className="w-4 h-4 text-[#7CFF4D]" />}
      </div>

      <div className="font-mono text-2xl sm:text-3xl font-bold text-[#7CFF4D] tracking-tight mb-1">
        {staticValue ? (
          staticValue
        ) : (
          <>
            {prefix}
            {count.toFixed(decimals)}
            {suffix}
          </>
        )}
      </div>

      <div className="text-sm font-heading font-medium text-white/95">
        {label}
      </div>
    </motion.div>
  );
}

