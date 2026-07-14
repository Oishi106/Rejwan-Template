import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { EDUCATION } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="relative py-24 md:py-32 px-5 md:px-8 max-w-5xl mx-auto">
      <SectionHeading
        index="04"
        tag="Education"
        title={
          <>
            My academic <span className="text-accent">journey.</span>
          </>
        }
      />

      <div className="relative pl-8 md:pl-12">
        {/* vertical connector */}
        <div className="absolute left-3 md:left-5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-accent via-accent2 to-highlight" />

        {EDUCATION.map((e, i) => (
          <motion.div
            key={e.title}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative mb-10 last:mb-0"
          >
            {/* marker */}
            <div className="absolute -left-[1.65rem] md:-left-[2.15rem] top-1 h-9 w-9 grid place-items-center bg-ink border-3 border-accent rounded-full shadow-neo">
              <GraduationCap className="text-accent" size={18} strokeWidth={2.4} />
            </div>

            <div className="neo-card p-6 md:p-7 hover:shadow-neo">
              <span className="font-btn text-xs font-bold tracking-widest text-accent2 uppercase">
                {e.period}
              </span>
              <h3 className="mt-2 font-heading font-bold text-xl md:text-2xl text-white">{e.title}</h3>
              <div className="mt-1 font-body text-accent text-sm font-medium">{e.place}</div>
              <p className="mt-3 font-body text-text2 text-sm leading-relaxed">{e.detail}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
