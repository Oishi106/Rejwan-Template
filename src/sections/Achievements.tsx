import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Trophy } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { ACHIEVEMENTS } from '../data/portfolio';

const COLOR_MAP = {
  accent: { text: 'text-accent', shadow: 'hover:shadow-neo', glow: 'shadow-[0_0_30px_rgba(0,245,212,0.25)]' },
  accent2: { text: 'text-accent2', shadow: 'hover:shadow-neo-pink', glow: 'shadow-[0_0_30px_rgba(241,91,181,0.25)]' },
  highlight: { text: 'text-highlight', shadow: 'hover:shadow-neo-yellow', glow: 'shadow-[0_0_30px_rgba(254,228,64,0.25)]' },
} as const;

function Counter({ value, suffix, color }: { value: number; suffix: string; color: keyof typeof COLOR_MAP }) {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  const col = COLOR_MAP[color];

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !done) {
          setDone(true);
          const dur = 1600;
          const start = performance.now();
          const tick = (t: number) => {
            const p = Math.min(1, (t - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            setN(Math.round(eased * value));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value, done]);

  return (
    <div ref={ref} className={`font-heading font-bold text-4xl md:text-5xl text-white ${col.glow}`}>
      {n}
      <span className={col.text}>{suffix}</span>
    </div>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 md:py-32 px-5 md:px-8 max-w-7xl mx-auto">
      <SectionHeading
        index="07"
        tag="Achievements"
        title={
          <>
            Wins worth <span className="text-accent">celebrating.</span>
          </>
        }
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
        {ACHIEVEMENTS.map((a, i) => {
          const col = COLOR_MAP[a.color as keyof typeof COLOR_MAP];
          return (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className={`neo-card p-6 md:p-7 text-center ${col.shadow}`}
            >
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [0, 8, 0] }}
                transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut' }}
                className={`inline-grid place-items-center h-14 w-14 mb-4 border-3 ${col.text} border-current rounded-neo`}
              >
                <Trophy size={28} strokeWidth={2.2} />
              </motion.div>
              <Counter value={a.value} suffix={a.suffix} color={a.color as keyof typeof COLOR_MAP} />
              <div className="mt-2 font-body text-text2 text-sm">{a.label}</div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
