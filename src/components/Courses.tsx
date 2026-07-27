import { motion } from 'motion/react';
import { Check, Crown, MonitorSmartphone } from 'lucide-react';
import { COURSES, COMPARISON } from '../config';
import { SectionHeading, Aurora, Reveal, TiltCard } from './ui';

export const Courses = () => (
  <section id="courses" className="relative py-24 scroll-mt-24">
    <Aurora />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <SectionHeading
        eyebrow="Courses Offered"
        title="One subject. Every exam."
        accent="Mastered."
        description="From board exams to India's toughest entrances — if it's Economics, we teach it better than anyone."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {COURSES.map((course, idx) => (
          <motion.div
            key={course.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: (idx % 3) * 0.12 }}
          >
          <TiltCard
            max={6}
            className={`relative h-full rounded-3xl p-8 group transition-shadow duration-300 ${
              course.popular
                ? 'gradient-border bg-white dark:bg-ink-900 shadow-xl shadow-brand-500/10 hover:shadow-2xl hover:shadow-brand-500/20'
                : 'bg-white dark:bg-ink-900 border border-slate-100 dark:border-white/10 shadow-lg hover:shadow-2xl'
            }`}
          >
            {course.popular && (
              <span className="absolute -top-3.5 right-6 inline-flex items-center gap-1.5 bg-gradient-to-r from-gold-500 to-gold-400 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg shadow-gold-500/30">
                <Crown size={13} /> Most Popular
              </span>
            )}
            <div className="wiggle-on-hover w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100 dark:from-white/10 dark:to-white/5 flex items-center justify-center text-3xl mb-6 transition-transform duration-300">
              {course.emoji}
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-deep dark:text-brand-300 mb-1.5">
              {course.subtitle}
            </p>
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3">{course.title}</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-5">{course.description}</p>
            <ul className="space-y-2.5 mb-6">
              {course.features.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <span className="w-5 h-5 rounded-full bg-brand-50 dark:bg-brand-500/15 text-teal-deep dark:text-brand-300 flex items-center justify-center shrink-0">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 mb-6">
              {course.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 bg-slate-50 dark:bg-white/5 text-slate-500 dark:text-slate-400 text-xs rounded-lg font-medium border border-slate-100 dark:border-white/5"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between pt-5 border-t border-slate-100 dark:border-white/10">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <MonitorSmartphone size={14} /> {course.mode}
              </span>
              <a
                href="#inquiry"
                className="text-sm font-bold text-teal-deep dark:text-brand-300 hover:text-brand-500 transition-colors inline-flex items-center gap-1 group/link"
              >
                Enquire
                <span className="group-hover/link:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          </TiltCard>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const METHODOLOGY = [
  { icon: '🧠', title: 'Concept-First Teaching', desc: 'Real-life examples and visual aids that make theories stick — no rote learning.' },
  { icon: '📝', title: 'Relentless Practice', desc: 'PYQs, sample papers and weekly tests until the exam feels like revision.' },
  { icon: '🔍', title: 'Answer-Sheet Training', desc: 'Learn exactly how examiners award marks with topper answer-sheet analysis.' },
  { icon: '🎯', title: 'Personal Attention', desc: "Small batches where ma'am tracks every student's weak chapters personally." },
];

export const Methodology = () => (
  <section className="relative py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="The Mantra Method"
        title="How we turn confusion into"
        accent="confidence."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
        {METHODOLOGY.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55, delay: index * 0.12 }}
            whileHover={{ y: -10 }}
            className="relative bg-white dark:bg-ink-900 rounded-3xl p-8 shadow-lg hover:shadow-2xl border border-slate-100 dark:border-white/10 transition-shadow duration-300 group overflow-hidden"
          >
            <span className="absolute top-4 right-6 font-display text-6xl font-extrabold text-slate-50 dark:text-white/5 select-none" aria-hidden="true">
              {index + 1}
            </span>
            <div className="wiggle-on-hover relative w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-deep to-brand-500 flex items-center justify-center text-3xl mb-6 shadow-lg shadow-brand-500/25 transition-transform duration-300">
              {card.icon}
            </div>
            <h3 className="relative font-display text-lg font-bold text-slate-900 dark:text-white mb-3">{card.title}</h3>
            <p className="relative text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{card.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export const WhyUs = () => (
  <section className="relative py-24 bg-slate-50/70 dark:bg-ink-900/40">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="The Specialist Advantage"
        title="Why toppers pick a specialist over"
        accent="mass coaching."
        description="Big platforms teach everyone the same way. We teach you, the way you learn best."
      />

      <Reveal>
        <div className="overflow-x-auto rounded-3xl shadow-2xl shadow-slate-900/5 dark:shadow-black/30">
          <table className="w-full min-w-[640px] bg-white dark:bg-ink-900 rounded-3xl overflow-hidden">
            <thead>
              <tr className="border-b border-slate-100 dark:border-white/10">
                <th className="text-left p-5 md:p-6 text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-1/3"></th>
                <th className="p-5 md:p-6 bg-gradient-to-b from-brand-50 to-transparent dark:from-brand-500/10">
                  <span className="font-display font-bold text-lg text-gradient">{COMPARISON.us}</span>
                </th>
                <th className="p-5 md:p-6">
                  <span className="font-display font-semibold text-lg text-slate-400 dark:text-slate-500">
                    {COMPARISON.them}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.rows.map((row, i) => (
                <motion.tr
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: i * 0.09, duration: 0.5 }}
                  className="border-b border-slate-50 dark:border-white/5 last:border-0 hover:bg-brand-50/30 dark:hover:bg-white/[0.03] transition-colors"
                >
                  <td className="p-5 md:p-6 font-semibold text-slate-800 dark:text-slate-200 text-sm md:text-base">
                    {row.feature}
                  </td>
                  <td className="p-5 md:p-6 text-center bg-brand-50/40 dark:bg-brand-500/5">
                    <span className="inline-flex items-start gap-2 text-sm md:text-base font-medium text-teal-deep dark:text-brand-300 text-left">
                      <Check size={18} strokeWidth={3} className="shrink-0 mt-0.5" />
                      {row.us}
                    </span>
                  </td>
                  <td className="p-5 md:p-6 text-center text-sm md:text-base text-slate-400 dark:text-slate-500">
                    {row.them}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </div>
  </section>
);
