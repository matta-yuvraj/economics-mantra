import { motion } from 'motion/react';
import { Medal, Trophy } from 'lucide-react';
import { TOPPERS, STATS } from '../config';
import { Counter, Particles, Reveal, TiltCard } from './ui';

/* Results — dark, gold-accented "wall of fame" */
export const Results = () => (
  <section id="results" className="relative py-24 bg-ink-950 text-white overflow-hidden scroll-mt-24">
    {/* Backdrop */}
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 dot-grid opacity-30" />
      <div className="absolute -top-32 left-1/4 w-[30rem] h-[30rem] rounded-full bg-gold-500/10 blur-3xl animate-blob" />
      <div className="absolute -bottom-40 right-0 w-[34rem] h-[34rem] rounded-full bg-brand-500/10 blur-3xl animate-blob" style={{ animationDelay: '-7s' }} />
    </div>
    <Particles color="bg-gold-400/70" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <Reveal>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-gold-500/10 text-gold-300 border border-gold-500/25 mb-5">
            <Trophy size={13} />
            The Wall of Fame
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
            Results that <span className="text-gradient-gold">speak louder</span> than promises.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-5 text-lg text-slate-400 max-w-2xl mx-auto">
            National and district toppers, every single year — with half our students crossing 90 marks.
          </p>
        </Reveal>
      </div>

      {/* Headline numbers */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
        {STATS.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm p-6 text-center hover:bg-white/10 hover:border-gold-500/30 transition-colors"
          >
            <div className="font-display text-3xl md:text-4xl font-extrabold text-gold-300 mb-1.5">
              <Counter value={stat.value} suffix={stat.suffix} />
            </div>
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Topper cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {TOPPERS.map((topper, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: (i % 3) * 0.12, duration: 0.55 }}
          >
          <TiltCard
            max={7}
            className="shine relative h-full rounded-3xl bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/10 p-7 hover:border-gold-500/40 transition-colors group"
          >
            {topper.note && (
              <span className="absolute -top-3 right-6 inline-flex items-center gap-1 bg-gradient-to-r from-gold-500 to-gold-400 text-ink-950 text-xs font-extrabold px-3.5 py-1 rounded-full shadow-lg shadow-gold-500/25">
                <Medal size={12} /> {topper.note}
              </span>
            )}
            <div className="flex items-center gap-4 mb-5">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-500/30 to-gold-600/10 border border-gold-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Trophy size={22} className="text-gold-300" />
              </div>
              <div>
                <p className="font-display font-bold text-white leading-tight">{topper.name}</p>
                <p className="text-sm text-slate-400">
                  {topper.exam} · {topper.year}
                </p>
              </div>
            </div>
            <div className="flex items-end justify-between">
              <span className="font-display text-4xl font-extrabold text-gradient-gold">{topper.score}</span>
              <span className="text-xs text-slate-500 uppercase tracking-widest mb-1.5">Economics</span>
            </div>
          </TiltCard>
          </motion.div>
        ))}
      </div>

      <Reveal delay={0.2} className="text-center mt-12">
        <p className="font-accent text-xl text-slate-300">
          Next year, this wall could carry <span className="text-gold-300">your name</span>.
        </p>
        <a
          href="#inquiry"
          className="shine animate-pulse-glow-gold inline-block mt-6 bg-gradient-to-r from-gold-500 to-gold-400 text-ink-950 px-8 py-3.5 rounded-2xl font-bold transition-transform duration-300 hover:scale-105 active:scale-95"
        >
          Join the Toppers' Batch
        </a>
      </Reveal>
    </div>
  </section>
);
