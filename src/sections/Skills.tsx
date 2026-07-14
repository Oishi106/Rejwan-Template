import { motion } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import * as Si from 'react-icons/si';
import * as Di from 'react-icons/di';
import type { IconType } from 'react-icons';
import SectionHeading from '../components/SectionHeading';
import { SKILLS, type SkillCategory } from '../data/portfolio';

const COLOR_MAP = {
  accent: { text: 'text-accent', shadow: 'hover:shadow-neo', bg: 'group-hover:bg-accent', border: 'group-hover:border-accent' },
  accent2: { text: 'text-accent2', shadow: 'hover:shadow-neo-pink', bg: 'group-hover:bg-accent2', border: 'group-hover:border-accent2' },
  highlight: { text: 'text-highlight', shadow: 'hover:shadow-neo-yellow', bg: 'group-hover:bg-highlight', border: 'group-hover:border-highlight' },
} as const;

function resolveIcon(name: string): IconType | null {
  const lib = (Si as Record<string, IconType>)[name] ?? (Di as Record<string, IconType>)[name];
  return lib ?? null;
}

function SkillBar({ skill, color, delay }: { skill: { name: string; level: number; icon: string }; color: SkillCategory['color']; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const Icon = resolveIcon(skill.icon);
  const c = COLOR_MAP[color];

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setShown(true),
      { threshold: 0.3 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="group">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          {Icon && <Icon className={`${c.text} text-lg`} />}
          <span className="font-heading font-semibold text-white text-sm">{skill.name}</span>
        </div>
        <span className={`font-btn text-xs font-bold ${c.text}`}>{skill.level}%</span>
      </div>
      <div className="h-2.5 bg-white/5 border border-white/10 rounded-full overflow-hidden">
        <motion.div
          className={`h-full ${c.bg.replace('group-hover:', '')} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: shown ? `${skill.level}%` : 0 }}
          transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

function CategoryCard({ cat, index }: { cat: SkillCategory; index: number }) {
  const c = COLOR_MAP[cat.color];
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6, rotate: 2 }}
      className={`group neo-card p-6 md:p-7 ${c.shadow}`}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-heading font-bold text-xl md:text-2xl text-white">{cat.category}</h3>
        <span className={`font-btn text-xs font-bold ${c.text} border-2 ${c.border} ${c.bg} ${c.border} rounded-full px-3 py-1 transition-colors`}>
          {cat.skills.length} skills
        </span>
      </div>
      <div className="space-y-4">
        {cat.skills.map((s, i) => (
          <SkillBar key={s.name} skill={s} color={cat.color} delay={i * 0.08} />
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32 px-5 md:px-8 max-w-7xl mx-auto">
      <SectionHeading
        index="02"
        tag="Skills"
        title={
          <>
            Tools I <span className="text-accent2">wield.</span>
          </>
        }
        subtitle="Categorized by domain — each card lifts, tilts, and glows on hover."
      />
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
        {SKILLS.map((cat, i) => (
          <CategoryCard key={cat.category} cat={cat} index={i} />
        ))}
      </div>
    </section>
  );
}
