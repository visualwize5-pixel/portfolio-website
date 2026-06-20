import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Marcus Hale',
    role: 'CEO, Ember Coffee Co.',
    text: 'Aria completely transformed our brand. The identity she created feels authentic, bold, and unmistakably us. Our customers instantly connected with the new look — sales jumped 40% in the first quarter after launch.',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
  },
  {
    name: 'Sofia Chen',
    role: 'Founder, Pulse Fitness',
    text: "Working with Aria was a game-changer. She didn't just design screens — she understood our users and crafted an experience that feels intuitive from the first tap. Our app store ratings went from 3.2 to 4.7.",
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
  },
  {
    name: 'David Okonkwo',
    role: 'Art Director, Wildlands Magazine',
    text: 'Her illustrations brought our stories to life in ways we never imagined. Every piece is rich with detail and emotion. Aria has an extraordinary ability to translate abstract concepts into visual poetry.',
    avatar: 'https://images.pexels.com/photos/937481/pexels-photo-937481.jpeg?auto=compress&cs=tinysrgb&w=100',
  },
  {
    name: 'Lena Voss',
    role: 'CMO, Noir Fragrances',
    text: "The luxury aesthetic Aria captured for our brand is phenomenal. From the logo to the packaging, every touchpoint exudes sophistication. She has a rare talent for balancing elegance with modern edge.",
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const { ref, isInView } = useInView();

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const t = testimonials[current];

  return (
    <section id="testimonials" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-primary-500/5 rounded-full blur-[100px]" />

      <div ref={ref} className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-primary-400 font-medium text-sm tracking-wider uppercase mb-4">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Kind words from <span className="gradient-text">clients</span>
          </h2>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="glass-card p-10 md:p-14 text-center"
            >
              <Quote size={36} className="mx-auto text-primary-500/30 mb-6" />
              <p className="text-xl md:text-2xl text-dark-200 leading-relaxed max-w-3xl mx-auto italic">
                "{t.text}"
              </p>
              <div className="mt-8 flex items-center justify-center gap-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-500/20"
                />
                <div className="text-left">
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="text-sm text-dark-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-dark-400 hover:text-white hover:border-white/20 transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === current ? 'bg-primary-400 w-6' : 'bg-dark-700'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-dark-400 hover:text-white hover:border-white/20 transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
