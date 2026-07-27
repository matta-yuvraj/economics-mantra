import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { CONTACT, COURSES } from '../config';
import { Reveal } from './ui';

/* On submit the inquiry opens WhatsApp with a pre-filled message to the
   institute's number — no backend needed, leads land straight on the phone. */
export const Inquiry = () => {
  const [form, setForm] = useState({ name: '', phone: '', course: '', mode: 'Offline (Yamuna Nagar)', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = [
      `Hello Economics Mantra! 👋`,
      `I'd like to enquire about a course.`,
      ``,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Course: ${form.course}`,
      `Preferred mode: ${form.mode}`,
      form.message ? `Message: ${form.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
    setSent(true);
    setTimeout(() => setSent(false), 6000);
  };

  const contactCards = [
    { icon: <Phone size={20} />, label: 'Call us directly', value: CONTACT.phone, href: CONTACT.phoneHref },
    { icon: <MessageCircle size={20} />, label: 'WhatsApp us', value: CONTACT.phone, href: `https://wa.me/${CONTACT.whatsapp}` },
    { icon: <Mail size={20} />, label: 'Email us', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: <MapPin size={20} />, label: 'Visit the centre', value: 'Vishwakarma Mohalla, Yamuna Nagar, Haryana', href: CONTACT.mapUrl },
  ];

  return (
    <section id="inquiry" className="relative py-24 overflow-hidden scroll-mt-24">
      {/* Deep gradient backdrop */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-deep via-brand-800 to-ink-950" aria-hidden="true" />
      <div className="absolute inset-0 dot-grid opacity-20" aria-hidden="true" />
      <div className="absolute -top-32 right-0 w-[30rem] h-[30rem] rounded-full bg-brand-400/20 blur-3xl animate-blob" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left — pitch + contact cards */}
          <div className="text-white">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-white/10 text-brand-200 border border-white/20 mb-6">
                Admission Inquiry
              </span>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight mb-5">
                Your topper journey starts with <span className="font-accent text-gradient-gold">one message.</span>
              </h2>
              <p className="text-brand-100/90 text-lg max-w-xl mb-10">
                Tell us which class or exam you're preparing for — we'll call you back with batch timings, fees and a
                free demo class slot.
              </p>
            </Reveal>

            <div className="grid sm:grid-cols-2 gap-4">
              {contactCards.map((card, i) => (
                <motion.a
                  key={card.label}
                  href={card.href}
                  target={card.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 bg-white/10 hover:bg-white/[0.16] border border-white/15 rounded-2xl p-4 backdrop-blur-sm transition-colors group"
                >
                  <span className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center text-brand-200 group-hover:scale-110 transition-transform shrink-0">
                    {card.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-brand-200/80">{card.label}</span>
                    <span className="block font-semibold text-sm truncate">{card.value}</span>
                  </span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <Reveal delay={0.15}>
            <div className="bg-white dark:bg-ink-900 rounded-[2rem] p-8 md:p-10 shadow-2xl relative overflow-hidden">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex flex-col items-center justify-center text-center py-16"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', delay: 0.15 }}
                      className="w-20 h-20 bg-emerald-100 dark:bg-emerald-500/15 rounded-full flex items-center justify-center mb-6"
                    >
                      <CheckCircle2 size={40} className="text-emerald-500" />
                    </motion.div>
                    <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-2">
                      Opening WhatsApp…
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 max-w-sm">
                      Just hit send on WhatsApp and we'll get back to you within a few hours. You can also call us
                      directly at {CONTACT.phone}.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-1.5">
                      Request a Callback
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-7">
                      Takes 30 seconds. Zero spam — just batch details.
                    </p>
                    <form className="space-y-4" onSubmit={handleSubmit}>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="inq-name" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                            Student name
                          </label>
                          <input
                            id="inq-name"
                            type="text"
                            required
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            placeholder="Full name"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-ink-950 text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                          />
                        </div>
                        <div>
                          <label htmlFor="inq-phone" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                            Phone / WhatsApp
                          </label>
                          <input
                            id="inq-phone"
                            type="tel"
                            required
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            placeholder="+91 XXXXX XXXXX"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-ink-950 text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="inq-course" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          Course of interest
                        </label>
                        <select
                          id="inq-course"
                          required
                          value={form.course}
                          onChange={(e) => setForm({ ...form, course: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-ink-950 text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                        >
                          <option value="">Select a course</option>
                          {COURSES.map((c) => (
                            <option key={c.title} value={c.title}>
                              {c.title}
                            </option>
                          ))}
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div>
                        <span className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          Preferred mode
                        </span>
                        <div className="grid grid-cols-2 gap-3">
                          {['Offline (Yamuna Nagar)', 'Online (Live)'].map((mode) => (
                            <button
                              type="button"
                              key={mode}
                              onClick={() => setForm({ ...form, mode })}
                              className={`px-4 py-3 rounded-xl text-sm font-semibold border-2 transition-all ${
                                form.mode === mode
                                  ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/15 text-teal-deep dark:text-brand-300'
                                  : 'border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:border-brand-300'
                              }`}
                            >
                              {mode}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label htmlFor="inq-msg" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          Message <span className="font-normal text-slate-400">(optional)</span>
                        </label>
                        <textarea
                          id="inq-msg"
                          rows={2}
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          placeholder="Anything specific you'd like to ask?"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-ink-950 text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400 resize-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="shine animate-pulse-glow w-full bg-gradient-to-r from-teal-deep to-brand-500 text-white font-bold py-4 rounded-xl transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98] flex justify-center items-center gap-2.5"
                      >
                        <Send size={18} />
                        Send Inquiry on WhatsApp
                      </button>
                      <p className="text-xs text-center text-slate-400 dark:text-slate-500">
                        Opens WhatsApp with your details pre-filled — nothing is sent until you press send.
                      </p>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
