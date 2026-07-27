import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, Instagram, Mail, MapPin, MessageCircle, Phone, TrendingUp, Youtube } from 'lucide-react';
import { CONTACT, COURSES } from '../config';

export const Footer = () => (
  <footer className="bg-ink-950 text-slate-300 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
        <div className="md:col-span-5">
          <a href="#" className="flex items-center gap-2.5 mb-5">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-deep to-brand-500 flex items-center justify-center text-white">
              <TrendingUp size={20} strokeWidth={2.5} />
            </span>
            <span className="font-display font-bold text-xl text-white">
              Economics <span className="text-gradient">Mantra</span>
            </span>
          </a>
          <p className="text-slate-400 max-w-sm mb-6 leading-relaxed">
            27+ years of making Economics simple, scoring and unforgettable. Class XI–XII · CUET · CA Foundation · UPSC
            · UG & PG. Online + Offline.
          </p>
          <div className="flex gap-3">
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gradient-to-br hover:from-pink-500 hover:to-purple-500 hover:text-white hover:border-transparent hover:-translate-y-1.5 transition-all duration-300"
            >
              <Instagram size={19} />
            </a>
            <a
              href={CONTACT.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-red-600 hover:text-white hover:border-transparent hover:-translate-y-1.5 transition-all duration-300"
            >
              <Youtube size={19} />
            </a>
            <a
              href={`https://wa.me/${CONTACT.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#25D366] hover:text-white hover:border-transparent hover:-translate-y-1.5 transition-all duration-300"
            >
              <MessageCircle size={19} />
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              aria-label="Email"
              className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-500 hover:text-white hover:border-transparent hover:-translate-y-1.5 transition-all duration-300"
            >
              <Mail size={19} />
            </a>
          </div>
        </div>

        <div className="md:col-span-3">
          <h4 className="text-white font-display font-semibold mb-5 text-sm uppercase tracking-wider">Courses</h4>
          <ul className="space-y-2.5">
            {COURSES.map((c) => (
              <li key={c.title}>
                <a href="#courses" className="inline-block text-sm text-slate-400 hover:text-brand-300 hover:translate-x-1 transition-all duration-300">
                  {c.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h4 className="text-white font-display font-semibold mb-5 text-sm uppercase tracking-wider">Explore</h4>
          <ul className="space-y-2.5">
            {[
              { name: 'Results', href: '#results' },
              { name: 'PDF Bank', href: '#pdf-bank' },
              { name: 'Free Videos', href: '#videos' },
              { name: 'Meet the Mentor', href: '#mentor' },
              { name: 'Admission Inquiry', href: '#inquiry' },
            ].map((link) => (
              <li key={link.name}>
                <a href={link.href} className="inline-block text-sm text-slate-400 hover:text-brand-300 hover:translate-x-1 transition-all duration-300">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h4 className="text-white font-display font-semibold mb-5 text-sm uppercase tracking-wider">Contact</h4>
          <ul className="space-y-4 text-sm">
            <li>
              <a href={CONTACT.mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2.5 text-slate-400 hover:text-brand-300 transition-colors">
                <MapPin size={16} className="mt-0.5 shrink-0 text-brand-400" />
                Vishwakarma Mohalla, Yamuna Nagar, Haryana 135001
              </a>
            </li>
            <li>
              <a href={CONTACT.phoneHref} className="flex items-center gap-2.5 text-slate-400 hover:text-brand-300 transition-colors">
                <Phone size={16} className="shrink-0 text-brand-400" />
                {CONTACT.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2.5 text-slate-400 hover:text-brand-300 transition-colors break-all">
                <Mail size={16} className="shrink-0 text-brand-400" />
                {CONTACT.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500">
        <p>© {new Date().getFullYear()} Economics Mantra by Jyoti Narula. All rights reserved.</p>
        <p className="font-accent text-slate-400">Demand excellence. Supply effort.</p>
      </div>
    </div>
  </footer>
);

export const FloatingWidgets = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* WhatsApp */}
      <a
        href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent('Hello Economics Mantra! I want to know more about your courses.')}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 group"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25" aria-hidden="true" />
        <span className="relative flex w-14 h-14 rounded-full bg-[#25D366] text-white items-center justify-center shadow-lg shadow-green-500/30 hover:scale-110 transition-transform duration-300">
          <MessageCircle size={26} />
        </span>
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white dark:bg-ink-800 text-slate-800 dark:text-white px-4 py-2 rounded-xl text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl pointer-events-none">
          Chat with us on WhatsApp
        </span>
      </a>

      {/* Back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="fixed bottom-24 right-[1.65rem] z-50 w-11 h-11 rounded-full glass-card text-teal-deep dark:text-brand-300 flex items-center justify-center hover:scale-110 transition-transform"
          >
            <ArrowUp size={19} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};
