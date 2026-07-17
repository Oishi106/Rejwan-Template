import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart, Facebook } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { scrollToSection, scrollToTop } from '../hooks/useLenis';

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="relative border-t-3 border-white/10 mt-10">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-14">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <button
              onClick={scrollToTop}
              className="font-heading font-bold text-3xl text-white tracking-tight"
            >
              MD<span className="text-accent">.</span>Rejwan
            </button>
            <p className="mt-3 font-body text-text2 text-sm max-w-xs">
              Computer Science & Engineering student building bold, accessible web experiences.
            </p>
            <div className="mt-5 flex gap-3">
              <a href="https://github.com/AEGON34" target="_blank" rel="noreferrer" className="h-10 w-10 grid place-items-center border-2 border-white/20 rounded-neo hover:border-accent hover:text-accent transition-colors" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href="https://www.linkedin.com/in/md-rejwan-" target="_blank" rel="noreferrer" className="h-10 w-10 grid place-items-center border-2 border-white/20 rounded-neo hover:border-accent2 hover:text-accent2 transition-colors" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href="https://www.facebook.com/md.rejwan.353803" target="_blank" rel="noreferrer" className="h-10 w-10 grid place-items-center border-2 border-white/20 rounded-neo hover:border-highlight hover:text-highlight transition-colors" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="mailto:rejwan7010@gmail.com" className="h-10 w-10 grid place-items-center border-2 border-white/20 rounded-neo hover:border-highlight hover:text-highlight transition-colors" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white mb-4">Navigate</h4>
            <ul className="grid grid-cols-2 gap-2">
              {LINKS.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => scrollToSection(l.id)}
                    className="font-body text-sm text-text2 hover:text-accent transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white mb-4">Get in touch</h4>
            <a href="mailto:rejwan7010@gmail.com" className="font-body text-sm text-text2 hover:text-accent transition-colors block">
              rejwan7010@gmail.com
            </a>
            <p className="mt-2 font-body text-sm text-text2">Open for internships.</p>
            <div className="mt-4 inline-flex items-center gap-2 font-btn text-xs text-accent border-2 border-accent/40 rounded-full px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              Available
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3"
        >
          <p className="font-body text-xs text-text2">
            © {new Date().getFullYear()} MD Rejwan. All rights reserved.
          </p>
          <p className="font-body text-xs text-text2 flex items-center gap-1.5">
            Built with <Heart size={13} className="text-accent2 fill-accent2" /> using React & Tailwind
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
