import { motion } from 'framer-motion';
import { Briefcase, Sparkles } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { EXPERIENCE } from '../data/portfolio';

export default function Experience() {
  const empty = EXPERIENCE.length === 0;

  return (
    <section id="experience" className="relative py-24 md:py-32 px-5 md:px-8 max-w-5xl mx-auto">
      <SectionHeading
        index="05"
        tag="Experience"
        title={
          <>
            Where I've <span className="text-accent2">worked.</span>
          </>
        }
      />

      {empty ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative neo-card p-10 md:p-14 text-center overflow-hidden hover:shadow-neo-yellow"
        >
          <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-accent2/10 blur-2xl" />
          <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-accent/10 blur-2xl" />

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-grid place-items-center h-16 w-16 mb-6 border-3 border-highlight rounded-neo shadow-neo-pink"
          >
            <Sparkles className="text-highlight" size={30} strokeWidth={2.4} />
          </motion.div>

          <h3 className="font-heading font-bold text-2xl md:text-4xl text-white">
            Currently Looking for <span className="text-highlight">Internship</span>
          </h3>
          <p className="mt-4 font-body text-text2 max-w-md mx-auto">
            I'm actively seeking software engineering internships for Summer 2025.
            Ready to ship, learn from the best, and contribute from day one.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 font-btn text-sm text-accent border-2 border-accent/50 rounded-full px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            Open to opportunities
          </div>
        </motion.div>
      ) : (
        <div className="relative pl-8 md:pl-12">
          <div className="absolute left-3 md:left-5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-accent2 to-highlight" />
          {EXPERIENCE.map((x, i) => (
            <motion.div
              key={x.role}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative mb-10 last:mb-0"
            >
              <div className="absolute -left-[1.65rem] md:-left-[2.15rem] top-1 h-9 w-9 grid place-items-center bg-ink border-3 border-accent2 rounded-full shadow-neo-pink">
                <Briefcase className="text-accent2" size={18} strokeWidth={2.4} />
              </div>
              <div className="neo-card p-6 md:p-7 hover:shadow-neo-pink">
                <span className="font-btn text-xs font-bold tracking-widest text-accent uppercase">
                  {x.period}
                </span>
                <h3 className="mt-2 font-heading font-bold text-xl text-white">{x.role}</h3>
                <div className="mt-1 font-body text-accent2 text-sm font-medium">{x.company}</div>
                <ul className="mt-3 space-y-1.5">
                  {x.points.map((p) => (
                    <li key={p} className="font-body text-text2 text-sm flex gap-2">
                      <span className="text-accent">▸</span> {p}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
