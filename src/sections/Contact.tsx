import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, User, MessageSquare, Send, CheckCircle2, Github, Linkedin, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import SectionHeading from '../components/SectionHeading';
import { PROFILE } from '../data/portfolio';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [focused, setFocused] = useState<string | null>(null);

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;
    setStatus('sending');
    try {
      await emailjs.sendForm(
        'service_portfolio',
        'template_contact',
        formRef.current,
        { publicKey: 'YOUR_PUBLIC_KEY' }
      );
      setStatus('success');
      formRef.current.reset();
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  const fieldBase =
    'w-full bg-transparent border-3 rounded-neo px-4 py-3 font-body text-white placeholder:text-text2/60 outline-none transition-all';

  return (
    <section id="contact" className="relative py-24 md:py-32 px-5 md:px-8 max-w-5xl mx-auto">
      <SectionHeading
        index="08"
        tag="Contact"
        title={
          <>
            Let's build <span className="text-accent2">together.</span>
          </>
        }
        subtitle="Have an internship, project, or idea? My inbox is open."
      />

      <div className="grid md:grid-cols-5 gap-6">
        {/* Left info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="md:col-span-2 space-y-4"
        >
          <a
            href="mailto:rejwan7010@gmail.com"
            className="neo-card p-5 flex items-center gap-4 hover:shadow-neo block"
          >
            <div className="h-11 w-11 grid place-items-center border-3 border-accent text-accent rounded-neo">
              <Mail size={20} strokeWidth={2.4} />
            </div>
            <div>
              <div className="font-btn text-xs text-text2 uppercase tracking-wider">Email</div>
              <div className="font-heading font-semibold text-white text-sm break-all">rejwan7010@gmail.com</div>
            </div>
          </a>

          <a href="https://github.com/AEGON34" target="_blank" rel="noreferrer" className="neo-card p-5 flex items-center gap-4 hover:shadow-neo-pink block">
            <div className="h-11 w-11 grid place-items-center border-3 border-accent2 text-accent2 rounded-neo">
              <Github size={20} strokeWidth={2.4} />
            </div>
            <div>
              <div className="font-btn text-xs text-text2 uppercase tracking-wider">GitHub</div>
              <div className="font-heading font-semibold text-white text-sm">/AEGON34</div>
            </div>
          </a>

          <a href="https://www.linkedin.com/in/md-rejwan-" target="_blank" rel="noreferrer" className="neo-card p-5 flex items-center gap-4 hover:shadow-neo-yellow block">
            <div className="h-11 w-11 grid place-items-center border-3 border-highlight text-highlight rounded-neo">
              <Linkedin size={20} strokeWidth={2.4} />
            </div>
            <div>
              <div className="font-btn text-xs text-text2 uppercase tracking-wider">LinkedIn</div>
              <div className="font-heading font-semibold text-white text-sm">/in/md-rejwan-</div>
            </div>
          </a>
        </motion.div>

        {/* Form */}
        <motion.form
          ref={formRef}
          onSubmit={send}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="md:col-span-3 neo-card p-6 md:p-8 space-y-5"
        >
          <div>
            <label className="font-btn text-xs text-text2 uppercase tracking-wider mb-2 flex items-center gap-2">
              <User size={14} /> Name
            </label>
            <input
              name="user_name"
              required
              onFocus={() => setFocused('name')}
              onBlur={() => setFocused(null)}
              className={`${fieldBase} ${
                focused === 'name' ? 'border-accent shadow-neo-sm' : 'border-white/15'
              }`}
              placeholder="Jane Doe"
            />
          </div>

          <div>
            <label className="font-btn text-xs text-text2 uppercase tracking-wider mb-2 flex items-center gap-2">
              <Mail size={14} /> Email
            </label>
            <input
              name="user_email"
              type="email"
              required
              onFocus={() => setFocused('email')}
              onBlur={() => setFocused(null)}
              className={`${fieldBase} ${
                focused === 'email' ? 'border-accent2 shadow-neo-pink' : 'border-white/15'
              }`}
              placeholder="jane@company.com"
            />
          </div>

          <div>
            <label className="font-btn text-xs text-text2 uppercase tracking-wider mb-2 flex items-center gap-2">
              <MessageSquare size={14} /> Message
            </label>
            <textarea
              name="message"
              required
              rows={4}
              onFocus={() => setFocused('msg')}
              onBlur={() => setFocused(null)}
              className={`${fieldBase} resize-none ${
                focused === 'msg' ? 'border-highlight shadow-neo-yellow' : 'border-white/15'
              }`}
              placeholder="Tell me about the role or project…"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="neo-btn w-full justify-center disabled:opacity-60"
          >
            {status === 'sending' ? (
              'Sending…'
            ) : (
              <>
                <Send size={18} strokeWidth={2.5} /> Send Message
              </>
            )}
          </button>

          <AnimatePresence>
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 font-btn text-sm text-accent border-2 border-accent/50 rounded-neo px-4 py-3"
              >
                <CheckCircle2 size={18} /> Message sent! I'll get back to you soon.
              </motion.div>
            )}
            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 font-btn text-sm text-accent2 border-2 border-accent2/50 rounded-neo px-4 py-3"
              >
                <AlertCircle size={18} /> Something went wrong. Please email me directly.
              </motion.div>
            )}
          </AnimatePresence>
        </motion.form>
      </div>
    </section>
  );
}
