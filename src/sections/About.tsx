import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { FolderGit2, Cpu, GraduationCap, Lightbulb } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { ABOUT } from '../data/portfolio';

const ICONS = [FolderGit2, Cpu, GraduationCap, Lightbulb];

function StatCard({ stat, i }: { stat: { label: string; value: number; suffix: string }; i: number }) {
  const Icon = ICONS[i];
  const ref = useRef<HTMLDivElement>(null);
  const [val, setVal] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !done) {
          setDone(true);
          const dur = 1400;
          const start = performance.now();
          const tick = (t: number) => {
            const p = Math.min(1, (t - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(eased * stat.value));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [stat.value, done]);

  const colors = ['text-accent', 'text-accent2', 'text-highlight', 'text-accent'];
  const shadows = ['hover:shadow-neo', 'hover:shadow-neo-pink', 'hover:shadow-neo-yellow', 'hover:shadow-neo'];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: i * 0.1 }}
      whileHover={{ y: -6, rotate: -1 }}
      className={`neo-card p-6 ${shadows[i]}`}
    >
      <Icon className={`${colors[i]} mb-4`} size={32} strokeWidth={2.2} />
      <div className="font-heading font-bold text-4xl md:text-5xl text-white">
        {val}
        <span className={colors[i]}>{stat.suffix}</span>
      </div>
      <div className="mt-2 font-body text-text2 text-sm">{stat.label}</div>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 px-5 md:px-8 max-w-7xl mx-auto">
      <SectionHeading
        index="01"
        tag="About Me"
        title={
          <>
            The person behind <span className="text-accent">the pixels.</span>
          </>
        }
      />

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <p className="font-body text-lg md:text-xl text-white/90 leading-relaxed">
            {ABOUT.intro}
          </p>
          <div className="border-l-3 border-accent pl-5">
            <p className="font-body text-base md:text-lg text-text2 leading-relaxed">
              <span className="font-heading font-semibold text-accent">Career goal — </span>
              {ABOUT.goal}
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 md:gap-5">
          {ABOUT.stats.map((s, i) => (
            <StatCard key={s.label} stat={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
