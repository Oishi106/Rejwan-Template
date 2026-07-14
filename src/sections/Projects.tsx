import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { PROJECTS, type Project } from '../data/portfolio';

const FILTERS = ['All', 'Frontend', 'Backend', 'Full Stack'] as const;

function ProjectCard({ p, i }: { p: Project; i: number }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.45, delay: i * 0.05 }}
      whileHover={{ y: -10 }}
      className="group neo-card overflow-hidden flex flex-col hover:shadow-neo-pink"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b-3 border-white">
        <img
          src={p.image}
          alt={p.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
        <span className="absolute top-3 left-3 font-btn text-xs font-bold text-ink bg-accent rounded px-2.5 py-1">
          {p.category}
        </span>
        <motion.span
          className="absolute top-3 right-3 h-10 w-10 grid place-items-center bg-ink border-2 border-white rounded-neo"
          whileHover={{ rotate: 45, scale: 1.1 }}
        >
          <ArrowUpRight className="text-accent" size={20} strokeWidth={2.5} />
        </motion.span>
      </div>

      <div className="p-5 md:p-6 flex flex-col flex-1">
        <h3 className="font-heading font-bold text-xl md:text-2xl text-white">{p.title}</h3>
        <p className="mt-2 font-body text-text2 text-sm leading-relaxed flex-1">{p.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <span
              key={t}
              className="font-btn text-xs font-semibold text-white/80 border border-white/15 rounded px-2 py-1"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 flex gap-3">
          <a
            href={p.github}
            target="_blank"
            rel="noreferrer"
            className="flex-1 neo-btn justify-center !py-2.5 !text-sm"
          >
            <Github size={16} strokeWidth={2.5} />
            GitHub
          </a>
          <a
            href={p.demo}
            target="_blank"
            rel="noreferrer"
            className="flex-1 neo-btn neo-btn-pink justify-center !py-2.5 !text-sm"
          >
            <ExternalLink size={16} strokeWidth={2.5} />
            Live Demo
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const list = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-24 md:py-32 px-5 md:px-8 max-w-7xl mx-auto">
      <SectionHeading
        index="03"
        tag="Projects"
        title={
          <>
            Things I've <span className="text-highlight">built.</span>
          </>
        }
        subtitle="Filter by domain. Hover any card for a closer look."
      />

      <div className="flex flex-wrap gap-3 mb-10">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`font-btn font-bold text-sm px-4 py-2 rounded-neo border-3 transition-all ${
              filter === f
                ? 'bg-accent text-ink border-accent shadow-neo-pink'
                : 'border-white/20 text-text2 hover:text-white hover:border-white'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <ProjectCard key={p.title} p={p} i={i} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
