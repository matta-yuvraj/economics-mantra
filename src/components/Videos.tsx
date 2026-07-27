import { motion } from 'motion/react';
import { Play, Youtube } from 'lucide-react';
import { VIDEOS, CONTACT } from '../config';
import { SectionHeading, Reveal } from './ui';

export const Videos = () => (
  <section id="videos" className="relative py-24 bg-slate-50/70 dark:bg-ink-900/40 scroll-mt-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Free Video Lectures"
        title="232+ lectures."
        accent="Zero cost."
        description="Sample the teaching before you enroll — full chapters, PYQ marathons and board strategy, free on YouTube."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
        {VIDEOS.map((video, idx) => (
          <motion.a
            key={video.link}
            href={video.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: idx * 0.12, duration: 0.6 }}
            className="group block"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-lg mb-5 aspect-video bg-slate-200 dark:bg-ink-800">
              <img
                src={video.thumb}
                alt={video.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent group-hover:from-black/40 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="relative w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-brand-500 transition-all duration-300 shadow-xl">
                  <span className="absolute inset-0 rounded-full bg-white/25 animate-ping" aria-hidden="true" />
                  <Play size={22} className="ml-1 relative" fill="currentColor" />
                </span>
              </div>
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 bg-black/70 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                <Youtube size={13} className="text-red-500" /> Free on YouTube
              </span>
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white leading-snug group-hover:text-teal-deep dark:group-hover:text-brand-300 transition-colors line-clamp-2">
              {video.title}
            </h3>
          </motion.a>
        ))}
      </div>

      <Reveal delay={0.2} className="text-center mt-14">
        <a
          href={CONTACT.youtube}
          target="_blank"
          rel="noopener noreferrer"
          className="shine inline-flex items-center gap-3 bg-white dark:bg-ink-900 border-2 border-slate-200 dark:border-white/10 px-8 py-4 rounded-2xl font-bold text-slate-800 dark:text-white hover:border-red-400 transition-colors"
        >
          <Youtube size={22} className="text-red-500" />
          Explore all 232+ videos on YouTube
        </a>
      </Reveal>
    </div>
  </section>
);
