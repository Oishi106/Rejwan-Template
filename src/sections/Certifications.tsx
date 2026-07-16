import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { CERTIFICATIONS } from '../data/portfolio';

const COLOR_MAP = {
  accent: { text: 'text-accent', shadow: 'hover:shadow-neo', border: 'hover:border-accent' },
  accent2: { text: 'text-accent2', shadow: 'hover:shadow-neo-pink', border: 'hover:border-accent2' },
  highlight: { text: 'text-highlight', shadow: 'hover:shadow-neo-yellow', border: 'hover:border-highlight' },
} as const;

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 md:py-32 px-5 md:px-8 max-w-7xl mx-auto">
      <SectionHeading
        index="06"
        tag="Certifications"
        title={
          <>
            Credentials & <span className="text-highlight">certs.</span>
          </>
        }
        subtitle="Continuously learning and getting verified."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {CERTIFICATIONS.map((c, i) => {
          const col = COLOR_MAP[c.color as keyof typeof COLOR_MAP];
          return (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 30, rotate: -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              whileHover={{ scale: 1.04, rotate: i % 2 === 0 ? 2 : -2 }}
              className={`neo-card overflow-hidden ${col.shadow} ${col.border}`}
            >
              {c.image && (
                <div className={`aspect-video w-full overflow-hidden border-b-3 border-current ${col.text}`}>
                  <img
                    src={c.image}
                    alt={c.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              )}

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`h-12 w-12 grid place-items-center border-3 ${col.text} border-current rounded-neo`}>
                    <Award size={24} strokeWidth={2.4} />
                  </div>
                  <span className={`font-btn text-sm font-bold ${col.text}`}>{c.year}</span>
                </div>
                <h3 className="font-heading font-bold text-lg text-white leading-tight">{c.title}</h3>
                <p className="mt-1.5 font-body text-text2 text-sm">{c.issuer}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}