import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Send, Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  const { ref, isInView } = useInView();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const field =
    'w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-5 py-3.5 text-white placeholder:text-dark-600 focus:outline-none focus:border-primary-500/40 focus:ring-1 focus:ring-primary-500/20 transition-all text-sm';

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary-500/5 rounded-full blur-[120px]" />

      <div ref={ref} className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-primary-400 font-medium text-sm tracking-wider uppercase mb-4">
            Contact
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Let's create something <span className="gradient-text">amazing</span>
          </h2>
          <p className="mt-4 text-dark-400 max-w-xl mx-auto text-lg">
            Have a project in mind? I'd love to hear about it.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Info sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="glass-card p-8">
              <h3 className="text-lg font-semibold text-white mb-6">Get in touch</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-primary-400" />
                  </div>
                  <div>
                    <p className="text-sm text-dark-500 mb-1">Email</p>
                    <p className="text-dark-200">hello@ariastudio.design</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                    <Phone size={18} className="text-primary-400" />
                  </div>
                  <div>
                    <p className="text-sm text-dark-500 mb-1">Phone</p>
                    <p className="text-dark-200">+1 (555) 234-5678</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} className="text-primary-400" />
                  </div>
                  <div>
                    <p className="text-sm text-dark-500 mb-1">Location</p>
                    <p className="text-dark-200">Portland, OR — Remote Worldwide</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card p-8">
              <h3 className="text-lg font-semibold text-white mb-3">Working hours</h3>
              <p className="text-dark-400 text-sm leading-relaxed">
                Mon – Fri: 9am – 6pm PST
                <br />
                Weekend inquiries welcome — I respond by Monday.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 md:p-10 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <input
                  type="text"
                  placeholder="Your name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={field}
                />
                <input
                  type="email"
                  placeholder="Your email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={field}
                />
              </div>
              <input
                type="text"
                placeholder="Subject"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className={field}
              />
              <textarea
                placeholder="Tell me about your project..."
                required
                rows={6}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${field} resize-none`}
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary-500 text-white font-medium hover:bg-primary-400 transition-all hover:shadow-lg hover:shadow-primary-500/25 hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                {submitted ? 'Message Sent!' : 'Send Message'}
                <Send size={16} />
              </button>
              {submitted && (
                <p className="text-accent-400 text-sm mt-2">
                  Thanks for reaching out! I'll get back to you within 24 hours.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
