import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { Moon, Sun, Menu, X, TrendingUp } from 'lucide-react';
import { ANNOUNCEMENTS, CONTACT } from '../config';

export const Ticker = () => (
  <div className="bg-gradient-to-r from-teal-deep via-brand-700 to-teal-deep text-white overflow-hidden relative z-[60]">
    <div className="flex whitespace-nowrap animate-marquee py-2">
      {[0, 1].map((copy) => (
        <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
          {ANNOUNCEMENTS.map((item, i) => (
            <span key={i} className="mx-8 text-xs md:text-sm font-medium tracking-wide inline-flex items-center">
              {item}
              <span className="ml-8 text-brand-300">✦</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

const NAV_LINKS = [
  { name: 'Courses', href: '#courses' },
  { name: 'Results', href: '#results' },
  { name: 'PDF Bank', href: '#pdf-bank' },
  { name: 'Free Videos', href: '#videos' },
  { name: 'Mentor', href: '#mentor' },
  { name: 'Contact', href: '#inquiry' },
];

export const Navbar = ({ darkMode, setDarkMode }: { darkMode: boolean; setDarkMode: (v: boolean) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
      className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/85 dark:bg-ink-950/85 backdrop-blur-xl shadow-lg shadow-slate-900/5 dark:shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      {/* Scroll progress bar */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-teal-deep to-brand-400 origin-left"
        style={{ scaleX: progress }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <a href="#" className="flex items-center gap-2.5 group">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-deep to-brand-500 flex items-center justify-center text-white shadow-lg shadow-brand-500/25 group-hover:scale-105 transition-transform">
              <TrendingUp size={20} strokeWidth={2.5} />
            </span>
            <span className="leading-tight">
              <span className="font-display font-bold text-lg md:text-xl tracking-tight text-slate-900 dark:text-white block">
                Economics <span className="text-gradient">Mantra</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 font-medium hidden sm:block">
                by Jyoti Narula
              </span>
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-teal-deep dark:hover:text-brand-300 transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1.5 left-0 w-0 h-[2px] rounded bg-gradient-to-r from-teal-deep to-brand-400 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 transition-colors text-slate-600 dark:text-slate-400"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <a
              href="#inquiry"
              className="shine bg-gradient-to-r from-teal-deep to-brand-500 text-white px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_25px_rgba(6,182,212,0.4)]"
            >
              Book Free Demo
            </a>
          </div>

          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full text-slate-600 dark:text-slate-400"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-slate-700 dark:text-slate-300"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/95 dark:bg-ink-950/95 backdrop-blur-xl border-t border-slate-100 dark:border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-3 text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-brand-50 dark:hover:bg-white/5 hover:text-teal-deep dark:hover:text-brand-300 rounded-lg"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-3 px-3 flex flex-col gap-2">
                <a
                  href="#inquiry"
                  onClick={() => setMobileOpen(false)}
                  className="w-full bg-gradient-to-r from-teal-deep to-brand-500 text-white px-6 py-3 rounded-xl font-semibold text-center"
                >
                  Book Free Demo
                </a>
                <a
                  href={CONTACT.phoneHref}
                  className="w-full border-2 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 px-6 py-3 rounded-xl font-semibold text-center"
                >
                  Call {CONTACT.phone}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
