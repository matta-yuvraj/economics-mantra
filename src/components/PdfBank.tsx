import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, FileText, FolderOpen } from 'lucide-react';
import { PDF_BANK, PDF_CATEGORIES } from '../config';
import { SectionHeading, Aurora } from './ui';

const TYPE_STYLES: Record<string, string> = {
  Notes: 'bg-brand-50 text-teal-deep dark:bg-brand-500/15 dark:text-brand-300',
  PYQs: 'bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300',
  Practice: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  'Mock Test': 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
  'Sample Paper': 'bg-gold-500/10 text-gold-600 dark:bg-gold-500/15 dark:text-gold-300',
};

export const PdfBank = () => {
  const [active, setActive] = useState('All');
  const items = active === 'All' ? PDF_BANK : PDF_BANK.filter((p) => p.category === active);

  return (
    <section id="pdf-bank" className="relative py-24 scroll-mt-24">
      <Aurora />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="Free PDF Bank"
          title="Notes, PYQs & papers —"
          accent="all in one vault."
          description="Expertly crafted study material, distilled from 27+ years of teaching. Download, print, master."
        />

        {/* Category filter tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {PDF_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`relative px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
                active === cat
                  ? 'text-white'
                  : 'text-slate-600 dark:text-slate-400 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-brand-400 hover:text-teal-deep dark:hover:text-brand-300'
              }`}
            >
              {active === cat && (
                <motion.span
                  layoutId="pdf-tab"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-teal-deep to-brand-500 shadow-lg shadow-brand-500/25"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          ))}
        </div>

        {/* PDF cards */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {items.map((pdf) => (
              <motion.a
                layout
                key={pdf.title}
                href={pdf.href}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35 }}
                className="group bg-white dark:bg-ink-900 rounded-2xl p-6 border border-slate-100 dark:border-white/10 shadow-md hover:shadow-xl hover:border-brand-300 dark:hover:border-brand-500/40 hover:-translate-y-1 transition-all duration-300 flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-50 to-brand-100 dark:from-brand-500/20 dark:to-brand-500/5 text-teal-deep dark:text-brand-300 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <FileText size={22} />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-slate-900 dark:text-white leading-snug mb-2 group-hover:text-teal-deep dark:group-hover:text-brand-300 transition-colors">
                    {pdf.title}
                  </h3>
                  <div className="flex items-center flex-wrap gap-2">
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${TYPE_STYLES[pdf.type] ?? TYPE_STYLES.Notes}`}>
                      {pdf.type}
                    </span>
                    <span className="text-xs text-slate-400 dark:text-slate-500">{pdf.pages}</span>
                  </div>
                </div>
                <span className="w-9 h-9 rounded-full bg-slate-50 dark:bg-white/5 text-slate-400 flex items-center justify-center shrink-0 group-hover:bg-gradient-to-r group-hover:from-teal-deep group-hover:to-brand-500 group-hover:text-white transition-all">
                  <Download size={16} className="dl-bob" />
                </span>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="text-center mt-12">
          <p className="inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <FolderOpen size={16} className="text-brand-500" />
            New material added regularly — enrolled students get the complete premium vault.
          </p>
        </div>
      </div>
    </section>
  );
};
