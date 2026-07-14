import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { scrollToSection } from '../hooks/useLenis';
import Magnetic from './Magnetic';

const LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certs' },
  { id: 'achievements', label: 'Awards' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.7 }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-ink/80 backdrop-blur-xl border-b-2 border-white/10'
            : 'bg-transparent border-b-2 border-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
          <Magnetic strength={0.2}>
            <button
              onClick={() => go('hero')}
              className="font-heading font-bold text-xl tracking-tight text-white"
            >
              AC<span className="text-accent">.</span>
            </button>
          </Magnetic>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-1">
            {LINKS.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => go(l.id)}
                  className={`relative font-btn font-semibold text-sm px-3 py-2 rounded-md transition-colors ${
                    active === l.id ? 'text-ink bg-accent' : 'text-text2 hover:text-white'
                  }`}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          <button
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden text-white p-2 border-2 border-white/20 rounded-md"
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            className="fixed top-0 right-0 bottom-0 w-72 z-[55] bg-card border-l-2 border-white/10 lg:hidden flex flex-col pt-20 px-6 gap-2"
          >
            {LINKS.map((l, i) => (
              <motion.button
                key={l.id}
                initial={{ x: 40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.05 * i }}
                onClick={() => go(l.id)}
                className={`text-left font-heading font-semibold text-lg py-3 border-b border-white/10 ${
                  active === l.id ? 'text-accent' : 'text-white'
                }`}
              >
                <span className="font-btn text-xs text-accent2 mr-2">0{i + 1}</span>
                {l.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
