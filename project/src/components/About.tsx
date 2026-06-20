import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Award, Palette, Users } from 'lucide-react';

const stats = [
  { icon: Palette, label: 'Projects Completed', value: '150+' },
  { icon: Users, label: 'Happy Clients', value: '80+' },
  { icon: Award, label: 'Design Awards', value: '12' },
];

export default function About() {
  const { ref, isInView } = useInView();

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 bg-primary-500/5 rounded-full blur-[100px]" />

      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image / Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
              <img
                src="https://images.pexels.com/photos/1966452/pexels-photo-1966452.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Aria working at her design studio"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/60 via-transparent to-transparent" />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 glass-card p-5 glow-primary">
              <p className="text-3xl font-bold gradient-text">8+</p>
              <p className="text-sm text-dark-400 mt-1">Years of Experience</p>
            </div>
          </motion.div>

          {/* Content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-primary-400 font-medium text-sm tracking-wider uppercase mb-4"
            >
              About Me
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight"
            >
              Design is how I
              <br />
              <span className="gradient-text">speak</span> to the world
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-dark-400 leading-relaxed text-lg"
            >
              With over 8 years of experience in graphic design, I specialize in
              creating visual identities that resonate. From startups seeking their
              first logo to established brands needing a fresh perspective, I bring
              strategic thinking and artistic precision to every project.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-4 text-dark-500 leading-relaxed"
            >
              My approach combines research-driven strategy with creative intuition,
              ensuring every design decision serves both aesthetic and business goals.
              I believe great design isn't just beautiful — it's purposeful.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-10 grid grid-cols-3 gap-6"
            >
              {stats.map((s) => (
                <div key={s.label} className="glass-card p-5 text-center hover-lift">
                  <s.icon size={20} className="mx-auto text-primary-400 mb-2" />
                  <p className="text-2xl font-bold text-white">{s.value}</p>
                  <p className="text-xs text-dark-500 mt-1">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
