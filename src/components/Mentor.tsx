import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap, Quote } from 'lucide-react';
import { FOUNDER, FOUNDER_PHOTO, TESTIMONIALS } from '../config';
import { SectionHeading, Reveal, Aurora } from './ui';

export const Mentor = () => (
  <section id="mentor" className="relative py-24 overflow-hidden scroll-mt-24">
    <Aurora />
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <SectionHeading
        eyebrow="Meet Your Mentor"
        title="The teacher behind"
        accent="every topper."
      />

      <Reveal>
        <div className="glass-card rounded-[2.5rem] p-8 md:p-14">
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-14">
            {/* Photo — uses FOUNDER_PHOTO from src/config.ts */}
            <div className="w-full md:w-2/5 shrink-0">
              <div className="gradient-border relative rounded-3xl overflow-hidden aspect-square max-w-xs mx-auto bg-white dark:bg-ink-900 shadow-2xl">
                {FOUNDER_PHOTO ? (
                  <img src={FOUNDER_PHOTO} alt={FOUNDER.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full dot-grid bg-gradient-to-br from-brand-50 to-brand-100 dark:from-ink-800 dark:to-ink-900 flex flex-col items-center justify-center gap-4">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-teal-deep to-brand-500 flex items-center justify-center shadow-xl">
                      <span className="font-display font-extrabold text-3xl text-white">JN</span>
                    </div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-widest">Photo coming soon</p>
                  </div>
                )}
              </div>
            </div>

            <div className="w-full md:w-3/5 text-center md:text-left">
              <h3 className="font-display text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
                {FOUNDER.name}
              </h3>
              <p className="text-teal-deep dark:text-brand-300 font-semibold tracking-wide uppercase text-sm mt-1 mb-6">
                {FOUNDER.title}
              </p>

              <blockquote className="relative font-accent text-lg md:text-xl text-slate-700 dark:text-slate-300 leading-relaxed mb-8">
                <Quote size={36} className="absolute -top-4 -left-2 md:-left-8 text-brand-200 dark:text-brand-500/30 rotate-180 animate-float" />
                {FOUNDER.message}
              </blockquote>

              <div className="grid sm:grid-cols-2 gap-3">
                {FOUNDER.credentials.map((cred, i) => (
                  <motion.div
                    key={cred}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 bg-white/60 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-xl px-4 py-3 text-left"
                  >
                    <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-deep to-brand-500 text-white flex items-center justify-center shrink-0">
                      <GraduationCap size={15} />
                    </span>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{cred}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export const Testimonials = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), 5500);
    return () => clearInterval(timer);
  }, []);

  const t = TESTIMONIALS[index];

  return (
    <section className="relative py-24 bg-slate-50/70 dark:bg-ink-900/40 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Student Love"
          title="What our students"
          accent="say about us."
        />

        <div className="relative min-h-[280px] md:min-h-[240px]">
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.97 }}
              transition={{ duration: 0.5 }}
              className="glass-card rounded-3xl p-8 md:p-12 text-center"
            >
              <Quote size={40} className="mx-auto text-brand-300 dark:text-brand-500/40 rotate-180 mb-6" />
              <blockquote className="font-accent text-xl md:text-2xl text-slate-800 dark:text-slate-200 leading-relaxed mb-8">
                {t.quote}
              </blockquote>
              <figcaption>
                <p className="font-display font-bold text-slate-900 dark:text-white">{t.name}</p>
                <p className="text-sm text-teal-deep dark:text-brand-300 font-medium mt-0.5">{t.role}</p>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2.5 mt-8">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Testimonial ${i + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === index ? 'w-8 bg-gradient-to-r from-teal-deep to-brand-500' : 'w-2.5 bg-slate-300 dark:bg-slate-600 hover:bg-brand-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
