import type { ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Award, BadgeCheck, GraduationCap, Play, Sparkles, Star } from 'lucide-react';
import { TUTOR_PHOTO, CONTACT, STATS } from '../config';
import { AnimatedWords, Counter, Particles, TiltCard } from './ui';

const FloatingBadge = ({
  className,
  icon,
  title,
  sub,
  delay = 0,
}: {
  className: string;
  icon: ReactNode;
  title: string;
  sub: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay, duration: 0.5, ease: 'backOut' }}
    className={`absolute glass-card rounded-2xl px-4 py-3 items-center gap-3 ${className}`}
  >
    <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-deep to-brand-500 text-white flex items-center justify-center shrink-0">
      {icon}
    </span>
    <span>
      <span className="block font-display font-bold text-sm text-slate-900 dark:text-white leading-tight">{title}</span>
      <span className="block text-xs text-slate-500 dark:text-slate-400">{sub}</span>
    </span>
  </motion.div>
);

/* Tutor portrait — renders the photo from config, or an elegant placeholder
   frame until the photo is added (see TUTOR_PHOTO in src/config.ts). */
const TutorPortrait = () => (
  <div className="relative w-full max-w-md mx-auto">
    {/* Rotating conic glow behind the frame */}
    <div className="absolute inset-6 rounded-[2.5rem] bg-gradient-to-tr from-teal-deep via-brand-400 to-gold-400 opacity-25 blur-2xl animate-spin-slow" aria-hidden="true" />

    <TiltCard max={6} scale={1.01} className="gradient-border relative rounded-[2.5rem] bg-white dark:bg-ink-900 shadow-2xl shadow-brand-900/20 overflow-hidden aspect-[4/5]">
      {TUTOR_PHOTO ? (
        <img src={TUTOR_PHOTO} alt="Jyoti Narula — Founder, Economics Mantra" className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full dot-grid bg-gradient-to-br from-brand-50 via-white to-brand-100 dark:from-ink-900 dark:via-ink-800 dark:to-ink-900 flex flex-col items-center justify-center gap-6 p-8 text-center">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-teal-deep to-brand-500 flex items-center justify-center shadow-xl shadow-brand-500/30">
            <span className="font-display font-extrabold text-5xl text-white tracking-tight">JN</span>
          </div>
          <div>
            <p className="font-display font-bold text-2xl text-slate-900 dark:text-white">Jyoti Narula</p>
            <p className="font-accent text-lg text-teal-deep dark:text-brand-300 mt-1">The Economics Mantra</p>
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-widest">27+ Years of Excellence</p>
        </div>
      )}
      {/* Bottom caption bar — only over a real photo */}
      {TUTOR_PHOTO && (
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-5 pt-14">
          <p className="font-display font-bold text-white text-lg leading-tight">Jyoti Narula</p>
          <p className="text-brand-200 text-sm">Founder · XI–XII Economics Specialist · CUET Mentor</p>
        </div>
      )}
    </TiltCard>

    <FloatingBadge
      className="flex -left-4 md:-left-12 top-10 animate-float"
      icon={<Award size={18} />}
      title="100% Results"
      sub="Year after year"
      delay={0.6}
    />
    <FloatingBadge
      className="hidden sm:flex -right-3 md:-right-10 bottom-28 animate-float-delayed"
      icon={<Star size={18} />}
      title="Toppers Every Year"
      sub="National & District"
      delay={0.8}
    />
    <FloatingBadge
      className="flex left-1/2 -translate-x-1/2 -bottom-6 animate-float"
      icon={<GraduationCap size={18} />}
      title="27+ Years"
      sub="Teaching Economics"
      delay={1}
    />
  </div>
);

export const Hero = () => {
  const { scrollY } = useScroll();
  const portraitY = useTransform(scrollY, [0, 700], [0, 80]);
  const copyY = useTransform(scrollY, [0, 700], [0, -40]);

  return (
  <section className="relative overflow-hidden pt-10 md:pt-16 pb-24 md:pb-28">
    {/* Background layers */}
    <div className="absolute inset-0 dot-grid opacity-60" aria-hidden="true" />
    <Particles />
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div className="absolute -top-40 -left-40 w-[38rem] h-[38rem] rounded-full bg-brand-400/25 dark:bg-brand-500/10 blur-3xl animate-blob" />
      <div className="absolute top-20 -right-40 w-[34rem] h-[34rem] rounded-full bg-teal-deep/20 dark:bg-teal-deep/15 blur-3xl animate-blob" style={{ animationDelay: '-6s' }} />
      <div className="absolute -bottom-48 left-1/3 w-[30rem] h-[30rem] rounded-full bg-gold-400/15 dark:bg-gold-500/5 blur-3xl animate-blob" style={{ animationDelay: '-11s' }} />
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-10 items-center">
        {/* Left — copy (drifts up slightly on scroll) */}
        <motion.div style={{ y: copyY }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-white/5 border border-brand-200 dark:border-brand-500/20 shadow-sm mb-7"
          >
            <Sparkles size={15} className="text-gold-500" />
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              Admissions Open — Batch 2026–27
            </span>
          </motion.div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-[1.08] tracking-tight">
            <AnimatedWords text="Economics isn't hard." delayStart={0.15} />
            <br />
            <AnimatedWords text="It just needs the" className="text-gradient" delayStart={0.5} />
            <AnimatedWords text="right mantra." className="font-accent text-gradient-gold" delayStart={0.85} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed"
          >
            Learn Class XI–XII Economics, CUET, CA Foundation & UPSC from{' '}
            <strong className="text-slate-800 dark:text-slate-200">Jyoti Narula</strong> — 27+ years of teaching, 100%
            results, and toppers every single year. Personal attention that no mass-coaching platform can match.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-9 flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#inquiry"
              className="shine group animate-pulse-glow bg-gradient-to-r from-teal-deep to-brand-500 text-white px-8 py-4 rounded-2xl font-bold text-lg text-center transition-transform duration-300 hover:scale-[1.03] active:scale-95"
            >
              Book a Free Demo Class
            </a>
            <a
              href="#videos"
              className="group flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-semibold text-lg border-2 border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:border-brand-400 hover:text-teal-deep dark:hover:text-brand-300 transition-colors"
            >
              <span className="w-9 h-9 rounded-full bg-brand-50 dark:bg-white/10 flex items-center justify-center text-teal-deep dark:text-brand-300 group-hover:scale-110 transition-transform">
                <Play size={16} className="ml-0.5" fill="currentColor" />
              </span>
              Watch Free Lectures
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400"
          >
            <BadgeCheck size={18} className="text-brand-500 shrink-0" />
            <span>
              Online + Offline · {CONTACT.address.split(',').slice(-2).join(',').trim()} · Hindi + English medium
            </span>
          </motion.div>
        </motion.div>

        {/* Right — tutor portrait (parallax drift on scroll) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          style={{ y: portraitY }}
          className="relative pb-10"
        >
          <TutorPortrait />
        </motion.div>
      </div>
    </div>

    {/* Scroll-down indicator */}
    <motion.a
      href="#courses"
      aria-label="Scroll down"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.6, duration: 0.8 }}
      className="hidden lg:flex absolute bottom-5 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-slate-400 dark:text-slate-500 hover:text-teal-deep dark:hover:text-brand-300 transition-colors"
    >
      <span className="w-6 h-10 rounded-full border-2 border-current flex justify-center pt-1.5">
        <span className="w-1 h-2 rounded-full bg-brand-500" style={{ animation: 'scroll-wheel 1.8s ease-in-out infinite' }} />
      </span>
    </motion.a>
  </section>
  );
};

export const StatsBand = () => (
  <section className="relative -mt-10 z-20 mb-8">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="glass-card rounded-3xl p-8 md:p-10 grid grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {STATS.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 + i * 0.12, duration: 0.55 }}
            whileHover={{ scale: 1.08, y: -5 }}
            className="text-center cursor-default"
          >
            <div className="font-display text-4xl md:text-5xl font-extrabold text-gradient mb-2">
              <Counter value={stat.value} suffix={stat.suffix} />
            </div>
            <div className="text-xs md:text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);
