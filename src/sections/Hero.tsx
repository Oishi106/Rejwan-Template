import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { SiReact, SiGit, SiJavascript } from 'react-icons/si';
import { Download, ArrowDown, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { scrollToSection } from '../hooks/useLenis';
import Magnetic from '../components/Magnetic';

function useTyping(words: string[], typeSpeed = 90, deleteSpeed = 45, pause = 1400) {
  const [text, setText] = useState('');
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && text === word) {
      t = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === '') {
      setDeleting(false);
      setI((p) => p + 1);
    } else {
      t = setTimeout(
        () => {
          setText((prev) =>
            deleting ? word.slice(0, prev.length - 1) : word.slice(0, prev.length + 1)
          );
        },
        deleting ? deleteSpeed : typeSpeed
      );
    }
    return () => clearTimeout(t);
  }, [text, deleting, i, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

const STICKERS = [
  { label: '</>', className: 'top-6 left-6 text-accent', icon: null },
  { label: '{}', className: 'bottom-10 left-2 text-accent2', icon: null },
  { label: 'React', className: 'top-2 right-6 text-accent', icon: SiReact },
  { label: 'Git', className: 'bottom-2 right-10 text-highlight', icon: SiGit },
  { label: 'JS', className: 'top-1/2 left-0 text-highlight', icon: SiJavascript },
];

export default function Hero() {
  const typed = useTyping(PROFILE.roles);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 px-5 md:px-8 max-w-7xl mx-auto"
    >
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center w-full">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 1.8 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.9 }}
            className="inline-flex items-center gap-2 border-2 border-accent/40 rounded-full px-4 py-1.5 mb-6"
          >
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span className="font-btn text-xs tracking-widest text-accent uppercase">
              Available for Internship
            </span>
          </motion.div>

          <h1 className="font-heading font-bold text-5xl sm:text-6xl md:text-7xl xl:text-8xl leading-[0.95] tracking-tight text-white">
            Hi, I'm <span className="text-accent">Alex</span>
            <br />
            Carter.
          </h1>

          <div className="mt-6 h-9 md:h-11 flex items-center">
            <span className="font-heading font-semibold text-2xl md:text-4xl text-white">
              {typed}
            </span>
            <span className="type-caret h-7 md:h-9" />
          </div>

          <p className="mt-6 font-body text-text2 text-base md:text-lg max-w-md">
            {PROFILE.tagline} I craft fast, accessible, and memorable web experiences.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Magnetic strength={0.25}>
              <a
                href={PROFILE.resume}
                download
                className="neo-btn"
              >
                <Download size={18} strokeWidth={2.5} />
                Download Resume
              </a>
            </Magnetic>
            <Magnetic strength={0.25}>
              <button
                onClick={() => scrollToSection('contact')}
                className="neo-btn neo-btn-pink"
              >
                <Mail size={18} strokeWidth={2.5} />
                Contact Me
              </button>
            </Magnetic>
          </div>

          <motion.button
            onClick={() => scrollToSection('about')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.6 }}
            className="mt-12 flex items-center gap-2 font-btn text-sm text-text2 hover:text-accent transition-colors group"
          >
            <span className="tracking-widest uppercase">Scroll</span>
            <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
              <ArrowDown size={18} />
            </motion.span>
          </motion.button>
        </motion.div>

        {/* Right — profile frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 2 }}
          className="relative mx-auto w-full max-w-sm lg:max-w-md"
        >
          <div className="relative aspect-[4/5] border-3 border-white rounded-neo bg-card overflow-hidden shadow-neo-pink">
            {/* Abstract shapes */}
            <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-accent/20 blur-xl" />
            <div className="absolute -bottom-10 -left-6 h-40 w-40 rounded-full bg-accent2/20 blur-xl" />
            <div className="absolute top-6 right-6 h-3 w-3 bg-highlight rounded-full" />
            <div className="absolute bottom-8 left-6 h-4 w-4 border-2 border-accent rotate-45" />

            <img
              src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=700"
              alt="Alex Carter"
              loading="eager"
              className="absolute inset-0 h-full w-full object-cover grayscale-[0.2] contrast-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <span className="font-heading font-bold text-white text-lg">Alex Carter</span>
              <span className="font-btn text-xs text-accent border border-accent/50 rounded px-2 py-0.5">
                CSE '26
              </span>
            </div>
          </div>

          {/* Floating stickers */}
          {STICKERS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                className={`absolute ${s.className} font-heading font-bold text-sm md:text-base border-2 border-white/20 bg-ink/80 backdrop-blur rounded-md px-2.5 py-1.5 flex items-center gap-1.5`}
                animate={{ y: [0, -14, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
              >
                {Icon && <Icon className={s.className.split(' ')[0]} />}
                {s.label}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
