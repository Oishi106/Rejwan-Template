import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface Props {
  index: string;
  tag: string;
  title: ReactNode;
  subtitle?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({ index, tag, title, subtitle, align = 'left' }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center mx-auto max-w-2xl' : ''}`}
    >
      <div className={`flex items-center gap-3 mb-3 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="font-btn font-bold text-sm text-accent2">{index}</span>
        <span className="h-px w-8 bg-accent" />
        <span className="section-tag">{tag}</span>
      </div>
      <h2 className="font-heading font-bold text-4xl md:text-6xl leading-[1.05] tracking-tight text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 font-body text-text2 text-base md:text-lg max-w-xl">{subtitle}</p>
      )}
    </motion.div>
  );
}
