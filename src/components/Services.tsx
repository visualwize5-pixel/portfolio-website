import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { PenTool, Layout, Camera, Figma, Box, Type } from 'lucide-react';

const services = [
  {
    icon: PenTool,
    title: 'Brand Identity',
    description:
      'Complete visual identity systems including logos, color palettes, typography, and brand guidelines that tell your story.',
  },
  {
    icon: Layout,
    title: 'UI/UX Design',
    description:
      'Intuitive, beautiful interfaces for web and mobile applications designed with user experience at the core.',
  },
  {
    icon: Camera,
    title: 'Illustration',
    description:
      'Custom illustrations that add personality and warmth — from editorial pieces to brand mascots and iconography.',
  },
  {
    icon: Figma,
    title: 'Print Design',
    description:
      'High-impact print materials: business cards, brochures, packaging, and posters crafted with meticulous attention to detail.',
  },
  {
    icon: Box,
    title: 'Packaging',
    description:
      'Packaging design that stands out on the shelf and creates an unforgettable unboxing experience for your customers.',
  },
  {
    icon: Type,
    title: 'Typography',
    description:
      'Custom lettering and typographic systems that give your brand a distinctive voice and visual rhythm.',
  },
];

export default function Services() {
  const { ref, isInView } = useInView();

  return (
    <section id="services" className="section-padding relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-500/5 rounded-full blur-[120px]" />

      <div ref={ref} className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-primary-400 font-medium text-sm tracking-wider uppercase mb-4">
            Services
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            What I <span className="gradient-text">bring</span> to the table
          </h2>
          <p className="mt-4 text-dark-400 max-w-xl mx-auto text-lg">
            End-to-end design solutions tailored to elevate your brand and engage your audience.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-8 group hover-lift cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-5 group-hover:bg-primary-500/20 transition-colors">
                <s.icon size={22} className="text-primary-400 group-hover:text-primary-300 transition-colors" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{s.title}</h3>
              <p className="text-dark-400 leading-relaxed text-sm">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
