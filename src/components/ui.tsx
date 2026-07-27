import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type ReactNode } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'motion/react';

/* Scroll-triggered reveal wrapper */
export const Reveal = ({
  children,
  delay = 0,
  y = 32,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

/* Animated number counter — counts up when scrolled into view */
export const Counter = ({ value, suffix = '' }: { value: number; suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
};

/* Section heading with eyebrow chip + title + description */
export const SectionHeading = ({
  eyebrow,
  title,
  accent,
  description,
  align = 'center',
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  align?: 'center' | 'left';
}) => (
  <div className={`max-w-3xl mb-14 md:mb-16 ${align === 'center' ? 'mx-auto text-center' : ''}`}>
    <Reveal>
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-brand-50 text-teal-deep dark:bg-brand-500/10 dark:text-brand-300 border border-brand-200/60 dark:border-brand-500/20 mb-5">
        <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse" />
        {eyebrow}
      </span>
    </Reveal>
    <Reveal delay={0.1}>
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white leading-tight tracking-tight">
        {title} {accent && <span className="text-gradient">{accent}</span>}
      </h2>
    </Reveal>
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
      className={`h-1.5 w-24 rounded-full bg-gradient-to-r from-teal-deep to-brand-400 mt-6 ${
        align === 'center' ? 'mx-auto origin-center' : 'origin-left'
      }`}
    />
    {description && (
      <Reveal delay={0.2}>
        <p className={`mt-5 text-lg text-slate-600 dark:text-slate-400 ${align === 'center' ? 'mx-auto' : ''} max-w-2xl`}>
          {description}
        </p>
      </Reveal>
    )}
  </div>
);

/* 3D tilt-on-hover card — follows the pointer with springy rotation */
export const TiltCard = ({
  children,
  className = '',
  max = 8,
  scale = 1.02,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  scale?: number;
}) => {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 220, damping: 18 });
  const sry = useSpring(ry, { stiffness: 220, damping: 18 });

  const handleMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(px * max * 2);
    rx.set(-py * max * 2);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={reset}
      whileHover={{ scale }}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900, transformStyle: 'preserve-3d' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* Twinkling particle field for section backgrounds */
const PARTICLES = [
  { left: '6%', top: '18%', size: 6, delay: '0s' },
  { left: '14%', top: '68%', size: 4, delay: '0.7s' },
  { left: '24%', top: '32%', size: 5, delay: '1.4s' },
  { left: '38%', top: '82%', size: 4, delay: '2.1s' },
  { left: '48%', top: '12%', size: 6, delay: '0.4s' },
  { left: '58%', top: '58%', size: 4, delay: '1.8s' },
  { left: '70%', top: '26%', size: 5, delay: '1.1s' },
  { left: '80%', top: '74%', size: 6, delay: '2.6s' },
  { left: '88%', top: '40%', size: 4, delay: '0.9s' },
  { left: '94%', top: '14%', size: 5, delay: '1.9s' },
];

export const Particles = ({ color = 'bg-brand-400/60' }: { color?: string }) => (
  <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
    {PARTICLES.map((p, i) => (
      <span
        key={i}
        className={`absolute rounded-full twinkle ${color}`}
        style={{ left: p.left, top: p.top, width: p.size, height: p.size, animationDelay: p.delay }}
      />
    ))}
  </div>
);

/* Word-by-word rising text reveal for headlines */
export const AnimatedWords = ({
  text,
  className = '',
  delayStart = 0,
}: {
  text: string;
  className?: string;
  delayStart?: number;
}) => (
  <>
    {text.split(' ').map((word, i) => (
      <span key={i} className="inline-block overflow-hidden align-bottom pb-1 -mb-1">
        <motion.span
          className={`inline-block ${className}`}
          initial={{ y: '115%' }}
          animate={{ y: 0 }}
          transition={{ duration: 0.65, delay: delayStart + i * 0.09, ease: [0.22, 0.61, 0.36, 1] }}
        >
          {word}
          {' '}
        </motion.span>
      </span>
    ))}
  </>
);

/* Decorative aurora blob background for sections */
export const Aurora = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
    <div className="absolute -top-32 -right-32 w-[32rem] h-[32rem] rounded-full bg-brand-400/20 dark:bg-brand-500/10 blur-3xl animate-blob" />
    <div className="absolute -bottom-40 -left-32 w-[36rem] h-[36rem] rounded-full bg-teal-deep/15 dark:bg-teal-deep/20 blur-3xl animate-blob" style={{ animationDelay: '-8s' }} />
  </div>
);
